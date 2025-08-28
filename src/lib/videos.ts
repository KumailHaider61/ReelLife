import type { Video } from './types';

export const dummyVideos: Video[] = [
  {
    id: '1',
    src: 'https://assets.mixkit.co/videos/preview/mixkit-woman-in-a-floral-summery-dress-walking-in-a-meadow-51147-large.mp4',
    user: {
      name: 'meadow_stroll',
      avatar: 'https://i.pravatar.cc/150?u=meadow_stroll',
    },
    likes: 1234,
    comments: 56,
  },
  {
    id: '2',
    src: 'https://assets.mixkit.co/videos/preview/mixkit-girl-in-a-leather-jacket-and-sunglasses-walking-in-a-field-of-s-51160-large.mp4',
    user: {
      name: 'field_fashion',
      avatar: 'https://i.pravatar.cc/150?u=field_fashion',
    },
    likes: 5678,
    comments: 123,
  },
   {
    id: '3',
    src: 'https://assets.mixkit.co/videos/preview/mixkit-man-dancing-on-the-street-51159-large.mp4',
    user: {
      name: 'street_dancer',
      avatar: 'https://i.pravatar.cc/150?u=street_dancer',
    },
    likes: 2458,
    comments: 98,
  },
  {
    id: '4',
    src: 'https://assets.mixkit.co/videos/preview/mixkit-woman-running-in-the-countryside-51158-large.mp4',
    user: {
      name: 'country_runner',
      avatar: 'https://i.pravatar.cc/150?u=country_runner',
    },
    likes: 8345,
    comments: 211,
  },
];
