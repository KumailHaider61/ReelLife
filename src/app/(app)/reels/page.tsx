"use client";

import { useEffect, useState, useRef } from "react";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { dummyVideos } from "@/lib/videos";
import VideoPlayer from "@/components/video-player";
import type { Video } from "@/lib/types";
import { Play } from "lucide-react";

const TOTAL_VIDEOS_IN_LOOP = 20; // A large number for a virtually infinite loop

export default function ReelsPage() {
  const { user } = useAuth();
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isInitiated, setIsInitiated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    videoRefs.current = videoRefs.current.slice(0, TOTAL_VIDEOS_IN_LOOP);
  }, []);


  useEffect(() => {
    if (user && user.role !== "consumer") {
      redirect("/profile");
    }
  }, [user]);

  const handleScroll = () => {
    const container = containerRef.current;
    if (container) {
      const { scrollTop, clientHeight } = container;
      const index = Math.round(scrollTop / clientHeight);
      
      if (index !== currentVideo) {
        setCurrentVideo(index);
      }
    }
  };

  useEffect(() => {
    if (!isInitiated || videoRefs.current.length === 0) return;

    videoRefs.current.forEach((video, index) => {
        if (video) {
            if (index === currentVideo) {
                video.play().catch(err => {
                    console.error("Error playing video:", err)
                    // If play fails (e.g. due to browser policy), we might need to show the play button again.
                    setIsInitiated(false); 
                });
            } else {
                video.pause();
                video.currentTime = 0;
            }
        }
    });

  }, [currentVideo, isInitiated]);

  const handleInitialPlay = () => {
    const firstVideo = videoRefs.current[0];
    if (firstVideo) {
        firstVideo.play().then(() => {
            setIsInitiated(true);
        }).catch(err => console.error("Initial play failed:", err));
    }
  }
  
  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="h-screen w-full flex justify-center bg-black overflow-hidden relative">
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="relative h-full w-full max-w-[450px] overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar"
      >
        {Array.from({ length: TOTAL_VIDEOS_IN_LOOP }).map((_, index) => {
          const video = dummyVideos[index % dummyVideos.length];
          return (
            <section
              key={index}
              className="h-full w-full snap-start flex-shrink-0 relative"
            >
              <VideoPlayer 
                video={video}
                videoRef={(el) => (videoRefs.current[index] = el)}
              />
            </section>
          )
        })}
      </div>

      {!isInitiated && (
         <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
            <button onClick={handleInitialPlay} className="transition-transform hover:scale-110 focus:outline-none">
                <Play className="h-24 w-24 text-white/80 fill-white/80" />
            </button>
        </div>
      )}
    </div>
  );
}
