"use client";

import { useEffect } from "react";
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
    <div className="relative h-screen flex justify-center items-center bg-black/90 overflow-hidden">
      <div className="relative h-[95vh] max-h-[800px] w-full max-w-[450px] aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl">
        <div className="h-full w-full overflow-y-auto snap-y snap-mandatory scroll-smooth">
          {dummyVideos.map((video, index) => (
            <div key={video.id} className="h-full w-full snap-start relative flex items-center justify-center">
              <VideoPlayer video={video} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
