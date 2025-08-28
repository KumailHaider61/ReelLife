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
        if (e.deltaY > 0) {
          // Scrolling down
          container.scrollBy({ top: container.clientHeight, behavior: 'smooth' });
        } else {
          // Scrolling up
          container.scrollBy({ top: -container.clientHeight, behavior: 'smooth' });
        }
        e.preventDefault();
      };
      // We listen to wheel event to scroll whole pages at a time.
      container.addEventListener('wheel', handleWheel);
      return () => container.removeEventListener('wheel', handleWheel);
    }
  }, []);

  return (
    <div className="relative h-screen flex justify-center items-center bg-black/90 overflow-hidden">
      <div 
        ref={containerRef}
        className="relative h-full w-full overflow-y-auto snap-y snap-mandatory scroll-smooth"
      >
        {dummyVideos.map((video, index) => (
          <div key={video.id} className="h-full w-full snap-center flex items-center justify-center relative">
             <div className="relative h-[95vh] max-h-[800px] w-full max-w-[450px] aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl">
              <VideoPlayer video={video} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
