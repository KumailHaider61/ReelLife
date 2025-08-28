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
      // This is a common pattern for smooth scrolling on feeds
      const handleWheel = (e: WheelEvent) => {
        e.preventDefault();
        const element = e.currentTarget as HTMLDivElement;
        element.scrollBy({
          top: e.deltaY > 0 ? element.clientHeight : -element.clientHeight,
          behavior: 'smooth',
        });
      };
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => {
        container.removeEventListener('wheel', handleWheel);
      };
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
