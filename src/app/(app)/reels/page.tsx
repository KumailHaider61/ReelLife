"use client";

import { useEffect, useRef } from "react";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { dummyVideos } from "@/lib/videos";
import VideoPlayer from "@/components/video-player";

export default function ReelsPage() {
  const { user } = useAuth();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user && user.role !== "consumer") {
      redirect("/profile");
    }
  }, [user]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      const handleWheel = (e: WheelEvent) => {
        e.preventDefault();
        container.scrollBy({ 
          top: e.deltaY > 0 ? container.clientHeight : -container.clientHeight, 
          behavior: 'smooth' 
        });
      };
      
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
    }
  }, []);

  return (
    <div className="h-screen w-full flex justify-center bg-black overflow-hidden">
        <div 
          ref={containerRef}
          className="relative h-full w-full max-w-[450px] overflow-y-auto snap-y snap-mandatory scroll-smooth"
        >
        {dummyVideos.map((video) => (
          <section key={video.id} className="h-full w-full snap-start flex-shrink-0 relative">
            <VideoPlayer video={video} />
          </section>
        ))}
      </div>
    </div>
  );
}
