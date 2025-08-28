"use client";

import { useEffect, useState } from "react";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { dummyVideos } from "@/lib/videos";
import VideoPlayer from "@/components/video-player";
import type { Video } from "@/lib/types";

export default function ReelsPage() {
  const { user } = useAuth();
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    if (user && user.role !== "consumer") {
      redirect("/profile");
    }
  }, [user]);

  useEffect(() => {
    // Create a looping effect by duplicating the video list
    if (dummyVideos.length > 0) {
        const extendedVideos = [...dummyVideos, ...dummyVideos, ...dummyVideos];
        setVideos(extendedVideos);
    }
  }, []);

  return (
    <div className="h-screen w-full flex justify-center bg-black overflow-hidden">
      <div className="relative h-full w-full max-w-[450px] overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar">
        {videos.map((video, index) => (
          <section
            key={`${video.id}-${index}`}
            className="h-full w-full snap-start flex-shrink-0 relative"
          >
            <VideoPlayer video={video} isFirst={index === 0} />
          </section>
        ))}
      </div>
    </div>
  );
}
