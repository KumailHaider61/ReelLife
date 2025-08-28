"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Video } from "lucide-react";

interface UploadedVideo {
    id: string;
    name: string;
    src: string;
}

const UPLOADED_VIDEOS_KEY = "reellife_uploaded_videos";

export default function ProfilePage() {
  const { user } = useAuth();
  const [uploadedVideos, setUploadedVideos] = useState<UploadedVideo[]>([]);

  useEffect(() => {
    if (user && user.role === 'creator') {
        const allUploadedVideos = JSON.parse(localStorage.getItem(UPLOADED_VIDEOS_KEY) || "{}");
        const userVideos = allUploadedVideos[user.id] || [];
        setUploadedVideos(userVideos.reverse()); // Show newest first
    }
  }, [user]);

  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="flex flex-col md:flex-row items-center gap-6 mb-8">
        <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-primary shadow-lg">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="text-4xl">{(user.name || user.username).charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold font-headline">{user.name || user.username}</h1>
          <p className="text-muted-foreground">@{user.username}</p>
          <p className="text-lg text-muted-foreground capitalize mt-1">{user.role}</p>
        </div>
      </header>
      
      {user.role === 'creator' ? (
        <Tabs defaultValue="videos" className="w-full">
          <TabsList>
            <TabsTrigger value="videos">My Videos</TabsTrigger>
          </TabsList>
          <TabsContent value="videos">
            {uploadedVideos.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {uploadedVideos.map((video) => (
                    <Card key={video.id} className="overflow-hidden group">
                    <CardContent className="p-0 aspect-w-9 aspect-h-16">
                        <video 
                        src={video.src} 
                        muted 
                        loop
                        playsInline
                        onMouseOver={e => e.currentTarget.play()}
                        onMouseOut={e => e.currentTarget.pause()}
                        className="w-full h-full object-cover"
                        />
                    </CardContent>
                    </Card>
                ))}
                </div>
            ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <Video className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-lg font-semibold font-headline">No Videos Yet</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Start uploading to see your videos here.
                    </p>
                </div>
            )}
          </TabsContent>
        </Tabs>
      ) : (
        <Card>
            <CardContent className="pt-6">
                <p className="text-center text-muted-foreground">Welcome to your profile. Start exploring reels!</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
