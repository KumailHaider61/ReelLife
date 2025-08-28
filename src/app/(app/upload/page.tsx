"use client";

import { useEffect, useRef, useState } from "react";
import { redirect, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud, Video } from "lucide-react";

const UPLOADED_VIDEOS_KEY = "reellife_uploaded_videos";

export default function UploadPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);


  useEffect(() => {
    if (user && user.role !== "creator") {
      redirect("/profile");
    }
  }, [user]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
       if (file.size > 500 * 1024 * 1024) { // 500MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please select a file smaller than 500MB.",
        });
        setSelectedFile(null);
        if(fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
        toast({
            variant: "destructive",
            title: "No file selected",
            description: "Please choose a video to upload.",
        });
      return;
    }
    
    if (!user) return;

    setIsUploading(true);

    const reader = new FileReader();
    reader.readAsDataURL(selectedFile);
    reader.onload = () => {
        const videoDataUrl = reader.result as string;

        const allUploadedVideos = JSON.parse(localStorage.getItem(UPLOADED_VIDEOS_KEY) || "{}");
        const userVideos = allUploadedVideos[user.id] || [];
        
        const newVideo = {
            id: `vid_${Date.now()}`,
            name: selectedFile.name,
            src: videoDataUrl,
        };

        userVideos.push(newVideo);
        allUploadedVideos[user.id] = userVideos;

        localStorage.setItem(UPLOADED_VIDEOS_KEY, JSON.stringify(allUploadedVideos));
        
        setIsUploading(false);
        toast({
            title: "Upload complete!",
            description: `"${selectedFile.name}" has been added to your profile.`,
        });
        router.push("/profile");
    };
    reader.onerror = () => {
        setIsUploading(false);
        toast({
            variant: "destructive",
            title: "Upload Failed",
            description: "There was an error reading the video file.",
        });
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Upload Video</CardTitle>
          <CardDescription>Share your creation with the world. Choose a video file to upload.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div 
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-2 text-sm text-gray-600">
              <span className="font-semibold text-primary">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">MP4, AVI, MOV (MAX. 500MB)</p>
            <Input 
              ref={fileInputRef}
              type="file" 
              accept="video/*" 
              className="hidden" 
              onChange={handleFileChange}
            />
          </div>

            {selectedFile && (
                <div className="p-3 bg-muted rounded-md flex items-center gap-3">
                    <Video className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm font-medium truncate">{selectedFile.name}</span>
                </div>
            )}

          <Button onClick={handleUpload} disabled={!selectedFile || isUploading} className="w-full">
            {isUploading ? "Uploading..." : "Upload and Publish"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
