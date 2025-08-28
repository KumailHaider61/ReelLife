import type { Video } from './types';

export const dummyVideos: Video[] = [
  {
    id: '1',
    src: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
    user: {
      name: 'naturelover',
      avatar: 'https://i.pravatar.cc/150?u=naturelover',
    },
    likes: 1234,
    comments: 56,
  },
  {
    id: '2',
    src: 'https://test-videos.co.uk/vids/elephantsdream/mp4/h264/360/Elephants_Dream_360_10s_1MB.mp4',
    user: {
      name: 'beachvibes',
      avatar: 'https://i.pravatar.cc/150?u=beachvibes',
    },
    likes: 5678,
    comments: 123,
  },
];
