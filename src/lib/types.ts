export type UserRole = "creator" | "consumer";

export interface User {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  avatar: string;
  description?: string;
}

export interface Video {
  id: string;
  src: string;
  caption: string;
  user: {
    name: string;
    avatar: string;
  };
  likes: number;
  comments: number;
}
