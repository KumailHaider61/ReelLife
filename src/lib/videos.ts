import type { Video } from './types';

export const dummyVideos: Video[] = [
    {
      id: "vid_1",
      src: "https://assets.mixkit.co/videos/preview/mixkit-woman-in-a-floral-summery-dress-walking-in-a-meadow-51147-large.mp4",
      caption: "Walking in a meadow 🌸 #summer #nature",
      user: {
        name: "nature_walks",
        avatar: "https://i.pravatar.cc/150?u=nature_walks",
      },
      likes: 2345,
      comments: 123,
    },
    {
      id: "vid_2",
      src: "https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-shore-of-a-beach-at-dusk-50920-large.mp4",
      caption: "Peaceful waves at dusk 🌅 #beach #sunset",
      user: {
        name: "sunset_chaser",
        avatar: "https://i.pravatar.cc/150?u=sunset_chaser",
      },
      likes: 5432,
      comments: 432,
    },
    {
      id: "vid_3",
      src: "https://assets.mixkit.co/videos/preview/mixkit-woman-running-on-the-sand-of-the-beach-at-sunset-50915-large.mp4",
      caption: "Beach run! 🏃‍♀️ #fitness #ocean",
      user: {
        name: "fit_runner",
        avatar: "https://i.pravatar.cc/150?u=fit_runner",
      },
      likes: 3123,
      comments: 212,
    },
    {
      id: "vid_4",
      src: "https://assets.mixkit.co/videos/preview/mixkit-surfer-celebrating-in-the-water-50921-large.mp4",
      caption: "Caught a great wave today! 🏄‍♂️ #surfing #goodvibes",
      user: {
        name: "surfer_dude",
        avatar: "https://i.pravatar.cc/150?u=surfer_dude",
      },
      likes: 7890,
      comments: 654,
    },
  ];
