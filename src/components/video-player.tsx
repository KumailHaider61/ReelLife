"use client";

import { useRef, useEffect } from "react";
import type { Video } from "@/lib/types";
import { Heart, MessageCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "./ui/button";

interface VideoPlayerProps {
    video: Video;
    isPlaying: boolean;
}

export default function VideoPlayer({ video, isPlaying }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isPlaying) {
      videoElement.play().catch(error => {
        // Autoplay was prevented. This can happen if the user hasn't interacted with the page yet.
        // The initial play button should handle this for the first video.
        console.error("Video play failed:", error);
      });
    } else {
      videoElement.pause();
    }
  }, [isPlaying]);

  return (
    <div className="relative h-full w-full bg-black">
      <video
          ref={videoRef}
          src={video.src}
          loop
          playsInline
          muted
          className="h-full w-full object-contain"
          preload="auto"
      />
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent text-white pointer-events-none">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={video.user.avatar} />
            <AvatarFallback>{(video.user.name || '').charAt(0)}</AvatarFallback>
          </Avatar>
          <p className="font-semibold font-headline text-lg">{video.user.name}</p>
        </div>
        <p className="mt-2 text-sm">{video.caption}</p>
      </div>
      <div className="absolute right-2 bottom-20 flex flex-col items-center gap-4 pointer-events-auto">
        <div className="flex flex-col items-center gap-1 text-white">
          <Button size="icon" variant="ghost" className="rounded-full h-12 w-12 bg-black/30 hover:bg-black/50">
            <Heart className="h-7 w-7" />
          </Button>
          <span className="text-sm font-bold">{video.likes}</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-white">
           <Button size="icon" variant="ghost" className="rounded-full h-12 w-12 bg-black/30 hover:bg-black/50">
            <MessageCircle className="h-7 w-7" />
          </Button>
          <span className="text-sm font-bold">{video.comments}</span>
        </div>
      </div>
    </div>
  );
}
