"use client";

import { useEffect, useState, useRef } from "react";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { dummyVideos } from "@/lib/videos";
import VideoPlayer from "@/components/video-player";
import type { Video } from "@/lib/types";
import { Play } from "lucide-react";

export default function ReelsPage() {
  const { user } = useAuth();
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isInitiated, setIsInitiated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<{[key: string]: HTMLVideoElement | null}>({});

  useEffect(() => {
    if (user && user.role !== "consumer") {
      redirect("/profile");
    }
  }, [user]);

  useEffect(() => {
    // Create a looping list of videos for infinite scroll effect
    if (dummyVideos.length > 0) {
        const extendedVideos = [...dummyVideos, ...dummyVideos, ...dummyVideos, ...dummyVideos, ...dummyVideos];
        setVideos(extendedVideos);
    }
  }, []);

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
    if (!isInitiated || videos.length === 0) return;

    // Pause all videos first
    Object.values(videoRefs.current).forEach(video => {
        if (video) video.pause();
    });

    // Play the current one
    const currentVideoId = `${videos[currentVideo]?.id}-${currentVideo}`;
    const videoElement = videoRefs.current[currentVideoId];
    if (videoElement) {
        videoElement.play().catch(err => {
            console.error("Error playing video:", err)
            setIsInitiated(false); // Force user to re-initiate on error
        });
    }

  }, [currentVideo, isInitiated, videos]);

  const handleInitialPlay = () => {
    const videoElement = videoRefs.current[`${videos[0]?.id}-0`];
    if (videoElement) {
        videoElement.play().then(() => {
            setIsInitiated(true);
        }).catch(err => console.error("Initial play failed:", err));
    }
  }

  return (
    <div className="h-screen w-full flex justify-center bg-black overflow-hidden relative">
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="relative h-full w-full max-w-[450px] overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar"
      >
        {videos.map((video, index) => (
          <section
            key={`${video.id}-${index}`}
            className="h-full w-full snap-start flex-shrink-0 relative"
          >
            <VideoPlayer 
              video={video}
              videoRef={(el) => videoRefs.current[`${video.id}-${index}`] = el}
             />
          </section>
        ))}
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
