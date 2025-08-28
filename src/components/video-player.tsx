"use client";

import { useRef, useState, useEffect } from "react";
import type { Video } from "@/lib/types";
import { Heart, MessageCircle, Play, Pause } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "./ui/button";

export default function VideoPlayer({ video }: { video: Video }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    // Function to attempt to play the video
    const attemptPlay = () => {
      videoElement.play().then(() => {
        setIsPlaying(true);
      }).catch(error => {
        // Autoplay was prevented.
        setIsPlaying(false);
      });
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    videoElement.addEventListener('play', handlePlay);
    videoElement.addEventListener('pause', handlePause);
    
    // Set up the observer to play/pause when scrolling
    if (observerRef.current) {
        observerRef.current.disconnect();
    }
    
    observerRef.current = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                attemptPlay();
            } else {
                videoElement.pause();
            }
        },
        { threshold: 0.5 } // Trigger when 50% of the video is visible
    );

    observerRef.current.observe(videoElement);

    // If the video is already intersecting when the observer is created, play it.
    if (videoElement.getBoundingClientRect().top < window.innerHeight && videoElement.getBoundingClientRect().bottom > 0) {
        attemptPlay();
    }


    return () => {
      if (videoElement) {
        videoElement.removeEventListener('play', handlePlay);
        videoElement.removeEventListener('pause', handlePause);
      }
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [video.src]); // Rerun effect if video source changes

  const togglePlay = () => {
    const videoElement = videoRef.current;
    if (videoElement) {
      if (videoElement.paused) {
        videoElement.play();
      } else {
        videoElement.pause();
      }
    }
  };


  return (
    <div className="relative h-full w-full" onClick={togglePlay}>
      <video
        ref={videoRef}
        src={video.src}
        loop
        playsInline
        muted // Muted is essential for autoplay in most browsers
        className="h-full w-full object-cover"
      />
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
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
