"use client";

import { useRef, useState, useEffect } from "react";
import type { Video } from "@/lib/types";
import { Heart, MessageCircle, Play, Pause } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "./ui/button";

interface VideoPlayerProps {
    video: Video;
    isActive: boolean;
}

export default function VideoPlayer({ video, isActive }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isClient, setIsClient] = useState(false)
 
  useEffect(() => {
    setIsClient(true)
  }, [])

  const togglePlay = () => {
    const videoElement = videoRef.current;
    if (videoElement) {
      if (videoElement.paused) {
        videoElement.play().catch(() => setIsPlaying(false));
      } else {
        videoElement.pause();
      }
    }
  };

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    videoElement.addEventListener('play', handlePlay);
    videoElement.addEventListener('pause', handlePause);
    
    // Attempt to play when the component becomes active
    if (isActive) {
        // We must have this check, otherwise the video will replay on every scroll
        if (!isPlaying) {
            videoElement.play().catch(() => setIsPlaying(false));
        }
    } else {
        videoElement.pause();
    }

    return () => {
      videoElement.removeEventListener('play', handlePlay);
      videoElement.removeEventListener('pause',handlePause);
    };
  }, [isActive, isPlaying]);


  return (
    <div className="relative h-full w-full bg-black" onClick={togglePlay}>
       {isClient && (
        <video
            ref={videoRef}
            src={video.src}
            loop
            playsInline
            muted
            className="h-full w-full object-contain"
        />
       )}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none transition-opacity duration-300">
            <Play className="h-20 w-20 text-white/70 fill-white/70" />
        </div>
      )}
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
