
export interface Comment {
  id: string;
  author: 'Me' | 'Partner';
  content: string;
  timestamp: number;
  replies?: Comment[];
}

export interface LoveEvent {
  id: string;
  title: string;
  startTime: string;
  endTime?: string;
  moodScore: number;
  description: string;
  location?: string;
  tags: string[];
  images: string[];
  comments: Comment[];
  likes: number;
}

export type UserRole = 'Me' | 'Partner';
