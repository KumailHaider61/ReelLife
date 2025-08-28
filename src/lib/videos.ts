import type { Video } from './types';

// NOTE: Using a third-party service for videos. These may become unavailable at any time.
export const dummyVideos: Video[] = [
    {
      id: "1",
      src: "https://assets.mixkit.co/videos/preview/mixkit-a-girl-looking-at-the-ocean-from-a-cliff-44759-large.mp4",
      caption: "Chasing the horizon 🌅 #travel #ocean #adventure",
      user: {
        name: "naturelover",
        avatar: "https://i.pravatar.cc/150?u=naturelover",
      },
      likes: 1234,
      comments: 56,
    },
    {
      id: "2",
      src: "https://assets.mixkit.co/videos/preview/mixkit-woman-running-past-the-camera-on-a-running-track-34173-large.mp4",
      caption: "Putting in the miles! #fitness #running #workout",
      user: {
        name: "fitfam",
        avatar: "https://i.pravatar.cc/150?u=fitfam",
      },
      likes: 4567,
      comments: 123,
    },
    {
      id: "3",
      src: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-with-a-rebel-look-in-a-parking-lot-34179-large.mp4",
      caption: "City vibes and street style. #urban #fashion #style",
      user: {
        name: "urbanstyle",
        avatar: "https://i.pravatar.cc/150?u=urbanstyle",
      },
      likes: 7890,
      comments: 245,
    },
    {
      id: "4",
      src: "https://assets.mixkit.co/videos/preview/mixkit-mother-with-her-little-son-playing-in-a-meadow-39862-large.mp4",
      caption: "Precious moments with my little one. ❤️ #family #love #momlife",
      user: {
        name: "familyadventures",
        avatar: "https://i.pravatar.cc/150?u=familyadventures",
      },
      likes: 2345,
      comments: 89,
    },
  ];
