
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { generateResponse } from './geminiService';
import { Chat, Message, AppState } from './types';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'devbuddy_chat_v1';

const App: React.FC = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load initial state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed: AppState = JSON.parse(saved);
        setChats(parsed.chats || []);
        setActiveChatId(parsed.activeChatId || null);
        setTheme(parsed.theme || 'dark');
      } catch (e) {
        console.error("Failed to parse storage", e);
      }
    }

    // Apply initial theme
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = saved ? JSON.parse(saved).theme : (systemPrefersDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    const state: AppState = { chats, activeChatId, isSidebarOpen, theme };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [chats, activeChatId, isSidebarOpen, theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const createNewChat = () => {
    const newChat: Chat = {
      id: uuidv4(),
      title: 'New Discussion',
      messages: [],
      updatedAt: Date.now(),
    };
    setChats(prev => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  };

  const deleteChat = (id: string) => {
    setChats(prev => prev.filter(c => c.id !== id));
    if (activeChatId === id) {
      setActiveChatId(null);
    }
  };

  const sendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    let currentChatId = activeChatId;
    
    // Create chat if none active
    if (!currentChatId) {
      const newChat: Chat = {
        id: uuidv4(),
        title: content.slice(0, 30) + (content.length > 30 ? '...' : ''),
        messages: [],
        updatedAt: Date.now(),
      };
      setChats(prev => [newChat, ...prev]);
      currentChatId = newChat.id;
      setActiveChatId(newChat.id);
    }

    const userMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    // Update state with user message
    setChats(prev => prev.map(c => {
      if (c.id === currentChatId) {
        // Auto-update title if it's the first message
        const title = c.messages.length === 0 ? content.slice(0, 40) : c.title;
        return {
          ...c,
          title,
          messages: [...c.messages, userMessage],
          updatedAt: Date.now()
        };
      }
      return c;
    }));

    setIsLoading(true);
    setError(null);

    try {
      const chat = chats.find(c => c.id === currentChatId) || { messages: [] };
      const history = chat.messages.map(m => ({ role: m.role, content: m.content }));
      
      const aiResponse = await generateResponse(content, history);

      const assistantMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: aiResponse,
        timestamp: Date.now(),
      };

      setChats(prev => prev.map(c => {
        if (c.id === currentChatId) {
          return {
            ...c,
            messages: [...c.messages, assistantMessage],
            updatedAt: Date.now()
          };
        }
        return c;
      }));
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please check your API connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const activeChat = chats.find(c => c.id === activeChatId);

  return (
    <div className="flex h-screen h-[100dvh] w-full bg-background overflow-hidden text-foreground">
      <Sidebar 
        chats={chats}
        activeChatId={activeChatId}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        onSelectChat={setActiveChatId}
        onNewChat={createNewChat}
        onDeleteChat={deleteChat}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="flex-1 flex flex-col min-w-0 relative">
        <ChatArea 
          chat={activeChat}
          isLoading={isLoading}
          error={error}
          onSendMessage={sendMessage}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          isSidebarOpen={isSidebarOpen}
        />
      </main>
    </div>
  );
};

export default App;
