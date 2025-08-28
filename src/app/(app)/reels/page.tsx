"use client";

import { useEffect, useRef } from "react";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { dummyVideos } from "@/lib/videos";
import VideoPlayer from "@/components/video-player";

export default function ReelsPage() {
  const { user } = useAuth();

  useEffect(() => {
    if (user && user.role !== "consumer") {
      redirect("/profile");
    }
  }, [user]);

  return (
    <div className="h-screen w-full flex justify-center bg-black overflow-hidden">
        <div 
          className="relative h-full w-full max-w-[450px] overflow-y-auto snap-y snap-mandatory scroll-smooth"
        >
        {dummyVideos.map((video, index) => (
          <section key={video.id} className="h-full w-full snap-start flex-shrink-0 relative">
            <VideoPlayer video={video} isFirst={index === 0} />
          </section>
        ))}
      </div>
    </div>
  );
}
