"use client";

import { useEffect, useState, useRef } from "react";
import { redirect } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { dummyVideos } from "@/lib/videos";
import { Play, Volume2, VolumeX } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function ReelsPage() {
  const { user } = useAuth();
  const [isInitiated, setIsInitiated] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (user && user.role !== "consumer") {
      redirect("/profile");
    }
  }, [user]);

  useEffect(() => {
    if (!isInitiated) return;

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const videoElement = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            videoElement.play().catch((e) => console.error("Play failed", e));
          } else {
            videoElement.pause();
            videoElement.currentTime = 0;
          }
        });
      },
      { threshold: 0.5 } // 50% of the video needs to be visible
    );

    const currentObserver = observer.current;
    videoRefs.current.forEach((videoEl) => {
      if (videoEl) {
        currentObserver.observe(videoEl);
      }
    });

    return () => {
      currentObserver.disconnect();
    };
  }, [isInitiated]);

  const handleInitialPlay = () => {
    setIsInitiated(true);
    // Unmute and try to play the first visible video
    setIsMuted(false);
    const firstVideo = videoRefs.current.get(dummyVideos[0].id);
    if(firstVideo) {
       firstVideo.play().catch(e => console.error("Initial play failed", e));
    }
  };

  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="h-screen w-full flex justify-center bg-black overflow-hidden relative">
      <div
        className="relative h-full w-full max-w-[450px] overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar"
      >
        {dummyVideos.map((video) => (
          <div
            key={video.id}
            className="h-full w-full snap-start flex-shrink-0 relative bg-black"
          >
            <video
              ref={(el) => {
                if (el) videoRefs.current.set(video.id, el);
                else videoRefs.current.delete(video.id);
              }}
              src={video.src}
              loop
              playsInline
              muted={isMuted}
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
            {isInitiated && (
                 <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setIsMuted(!isMuted)}
                    className="absolute top-4 right-4 rounded-full h-10 w-10 bg-black/30 hover:bg-black/50 text-white"
                >
                    {isMuted ? <VolumeX /> : <Volume2 />}
                </Button>
            )}
          </div>
        ))}
      </div>

      {!isInitiated && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
          <button onClick={handleInitialPlay} className="transition-transform hover:scale-110 focus:outline-none">
            <Play className="h-24 w-24 text-white/80 fill-white/80" />
          </button>
        </div>
      )}
    </div>
  );
}
