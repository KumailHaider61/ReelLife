"use client";

import { useEffect, useState, useRef } from "react";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { dummyVideos } from "@/lib/videos";
import VideoPlayer from "@/components/video-player";
import { Play } from "lucide-react";

export default function ReelsPage() {
  const { user } = useAuth();
  const [isInitiated, setIsInitiated] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  
  const observer = useRef<IntersectionObserver | null>(null);
  const videoRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    if (user && user.role !== "consumer") {
      redirect("/profile");
    }
  }, [user]);

  useEffect(() => {
    // Disconnect previous observer if it exists
    if (observer.current) {
      observer.current.disconnect();
    }

    // Create a new observer only after the component has mounted and videos are available
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // When a video becomes visible, set it as the one to play
            const videoId = (entry.target as HTMLElement).dataset.videoId;
            if (videoId) {
                setPlayingVideoId(videoId);
            }
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the video is visible
    );

    // Observe all the video elements
    const currentRefs = videoRefs.current;
    currentRefs.forEach((videoEl) => {
      if (videoEl) {
        observer.current?.observe(videoEl);
      }
    });

    // Cleanup function to disconnect the observer
    return () => {
      observer.current?.disconnect();
    };
  }, [dummyVideos, isInitiated]); // Re-run when videos or initiated state changes

  const handleInitialPlay = () => {
    setIsInitiated(true);
    // If no video is playing yet, play the first one
    if(!playingVideoId && dummyVideos.length > 0) {
        setPlayingVideoId(dummyVideos[0].id);
    }
  };

  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="h-screen w-full flex justify-center bg-black overflow-hidden relative">
      <div
        className="relative h-full w-full max-w-[450px] overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar"
      >
        {dummyVideos.map((video) => (
          <div
            key={video.id}
            ref={(el) => {
              if (el) videoRefs.current.set(video.id, el);
              else videoRefs.current.delete(video.id);
            }}
            data-video-id={video.id}
            className="h-full w-full snap-start flex-shrink-0 relative"
          >
            <VideoPlayer
              video={video}
              isPlaying={isInitiated && playingVideoId === video.id}
            />
          </div>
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
