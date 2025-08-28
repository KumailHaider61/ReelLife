"use client";

import { useEffect, useState, useRef } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Video, Edit, Camera } from "lucide-react";

interface UploadedVideo {
    id: string;
    name: string;
    src: string;
}

const UPLOADED_VIDEOS_KEY = "reellife_uploaded_videos";

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [uploadedVideos, setUploadedVideos] = useState<UploadedVideo[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [editedDescription, setEditedDescription] = useState("");
  const [editedAvatar, setEditedAvatar] = useState("");
  const avatarInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) {
        setEditedName(user.name || user.username);
        setEditedDescription(user.description || "");
        setEditedAvatar(user.avatar);
        if (user.role === 'creator') {
            const allUploadedVideos = JSON.parse(localStorage.getItem(UPLOADED_VIDEOS_KEY) || "{}");
            const userVideos = allUploadedVideos[user.id] || [];
            setUploadedVideos(userVideos.reverse()); // Show newest first
        }
    }
  }, [user]);
  
  if (!user) {
    return null; // Or a loading spinner
  }

  const handleEdit = () => {
      setIsEditing(true);
  }

  const handleCancel = () => {
      setIsEditing(false);
      setEditedName(user.name);
      setEditedDescription(user.description || "");
      setEditedAvatar(user.avatar);
  }

  const handleSave = () => {
      updateUser({ name: editedName, description: editedDescription, avatar: editedAvatar });
      setIsEditing(false);
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            setEditedAvatar(reader.result as string);
        };
        reader.readAsDataURL(file);
    }
  }


  return (
    <div className="container mx-auto p-4 md:p-8">
        <Card className="mb-8 p-6 shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-6 relative">
                <div className="relative">
                    <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-primary shadow-lg">
                        <AvatarImage src={isEditing ? editedAvatar : user.avatar} alt={user.name || user.username} />
                        <AvatarFallback className="text-4xl">{(user.name || user.username).charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    {isEditing && (
                        <>
                            <Button 
                                variant="outline" 
                                size="icon" 
                                className="absolute bottom-0 right-0 rounded-full bg-background"
                                onClick={() => avatarInputRef.current?.click()}
                            >
                                <Camera className="h-5 w-5"/>
                            </Button>
                            <Input 
                                type="file" 
                                accept="image/*"
                                ref={avatarInputRef}
                                className="hidden"
                                onChange={handleAvatarChange}
                            />
                        </>
                    )}
                </div>

                <div className="flex-1 text-center md:text-left">
                    {isEditing ? (
                        <div className="space-y-4">
                             <div>
                                <Label htmlFor="name" className="text-sm font-medium">Name</Label>
                                <Input id="name" value={editedName} onChange={(e) => setEditedName(e.target.value)} className="text-lg" />
                            </div>
                            <div>
                                <Label htmlFor="description" className="text-sm font-medium">Description</Label>
                                <Textarea id="description" value={editedDescription} onChange={(e) => setEditedDescription(e.target.value)} placeholder="Tell us about yourself..." />
                            </div>
                            <div className="flex gap-2 justify-center md:justify-start">
                                <Button onClick={handleSave}>Save</Button>
                                <Button variant="outline" onClick={handleCancel}>Cancel</Button>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <h1 className="text-4xl font-bold font-headline">{user.name || user.username}</h1>
                            <p className="text-muted-foreground">@{user.username}</p>
                            <p className="text-lg text-muted-foreground capitalize mt-1">{user.role}</p>
                            <p className="mt-4 text-foreground/80 max-w-prose">{user.description || "No description provided."}</p>
                            <Button variant="outline" size="sm" onClick={handleEdit} className="mt-4 absolute top-0 right-0">
                                <Edit className="mr-2 h-4 w-4" /> Edit Profile
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </Card>
      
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
