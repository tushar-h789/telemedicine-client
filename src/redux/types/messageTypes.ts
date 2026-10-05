export interface Message {
  id: number;
  text: string;
  sender: string;
  timestamp: Date;
  isAudio?: boolean;
  isVideo?: boolean;
  audioDuration?: string;
  audioUrl?: string;
  videoUrl?: string;
  imageUrl?: string;
  userId?: string;
}

export interface User {
  id: string;  // Add this line
  img: string;
  name: string;
  time: string;
  title: string;
  lastMessage: string;
  unread?: number;
  isOnline?: boolean;
  isLoading?: boolean;
}

export interface MessageState {
  selectedUser: User | null;
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}