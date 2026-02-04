
export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}

export interface AppState {
  chats: Chat[];
  activeChatId: string | null;
  isSidebarOpen: boolean;
  theme: 'light' | 'dark';
}
