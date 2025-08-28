"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { dummyVideos } from "@/lib/videos";
import VideoPlayer from "@/components/video-player";
import type { Video } from "@/lib/types";

export default function ReelsPage() {
  const { user } = useAuth();
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentVideo, setCurrentVideo] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user && user.role !== "consumer") {
      redirect("/profile");
    }
  }, [user]);

  useEffect(() => {
    // Create a looping list of videos for infinite scroll effect
    if (dummyVideos.length > 0) {
        const extendedVideos = [...dummyVideos, ...dummyVideos, ...dummyVideos];
        setVideos(extendedVideos);
    }
  }, []);

  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (container) {
      const { scrollTop, clientHeight } = container;
      const index = Math.round(scrollTop / clientHeight);
      setCurrentVideo(index);
    }
  }, []);


  return (
    <div className="h-screen w-full flex justify-center bg-black overflow-hidden">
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
              isActive={index === currentVideo}
             />
          </section>
        ))}
      </div>
    </div>
  );
}
