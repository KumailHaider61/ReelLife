
import type { Video } from './types';

// NOTE: These videos are placeholders and should be replaced in the `public/videos` directory.
export const dummyVideos: Video[] = [
    {
      id: "1",
      src: "/videos/video1.mp4",
      caption: "A beautiful day out! ☀️ #nature #sunny",
      user: {
        name: "naturelover",
        avatar: "https://i.pravatar.cc/150?u=naturelover",
      },
      likes: 1523,
      comments: 82,
    },
    {
      id: "2",
      src: "/videos/video2.mp4",
      caption: "Morning run vibes 🏃‍♀️ #fitness #motivation",
      user: {
        name: "fitfam",
        avatar: "https://i.pravatar.cc/150?u=fitfam",
      },
      likes: 4890,
      comments: 156,
    },
    {
      id: "3",
      src: "/videos/video3.mp4",
      caption: "Exploring the city streets 🏙️ #urban #explore",
      user: {
        name: "urbanstyle",
        avatar: "https://i.pravatar.cc/150?u=urbanstyle",
      },
      likes: 7234,
      comments: 298,
    },
    {
      id: "4",
      src: "/videos/video4.mp4",
      caption: "Quality time with family ❤️ #family #love",
      user: {
        name: "familyadventures",
        avatar: "https://i.pravatar.cc/150?u=familyadventures",
      },
      likes: 3125,
      comments: 112,
    },
  ];
