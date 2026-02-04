
import React, { useRef, useEffect } from 'react';
import { Chat } from '../types';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';

interface ChatAreaProps {
  chat: Chat | undefined;
  isLoading: boolean;
  error: string | null;
  onSendMessage: (content: string) => void;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const ChatArea: React.FC<ChatAreaProps> = ({
  chat,
  isLoading,
  error,
  onSendMessage,
  onToggleSidebar,
  isSidebarOpen
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [chat?.messages, isLoading]);

  return (
    <div className="flex flex-col h-full bg-background relative overflow-hidden">
      {/* Mobile Header */}
      <header className="flex items-center justify-between p-4 lg:hidden border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-30">
        <button onClick={onToggleSidebar} className="p-2 -ml-2 rounded-md hover:bg-accent">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
        <h1 className="text-sm font-bold truncate max-w-[200px]">
          {chat?.title || "DevBuddy AI"}
        </h1>
        <div className="w-10"></div> {/* Spacer */}
      </header>

      {/* Message List */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 space-y-8"
      >
        {!chat || chat.messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">How can I help you today?</h2>
            <p className="text-muted-foreground text-lg">
              I'm your senior full stack developer buddy. I can help with debugging, architectural decisions, explaining complex concepts, or just pair programming.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-8">
              {["Explain Redux like I'm 5", "How to optimize React performance?", "Help me debug an async loop", "Best practices for API design"].map(suggestion => (
                <button 
                  key={suggestion}
                  onClick={() => onSendMessage(suggestion)}
                  className="p-4 text-left border border-border rounded-xl hover:bg-accent transition-colors text-sm font-medium"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8 pb-10">
            {chat.messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            
            {isLoading && (
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 animate-pulse">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4"></path><path d="m16.2 4.8 2.9 2.9"></path><path d="M18 12h4"></path><path d="m19.1 16.2-2.9 2.9"></path><path d="M12 18v4"></path><path d="m4.8 19.1 2.9-2.9"></path><path d="M2 12h4"></path><path d="m7.8 7.8-2.9-2.9"></path></svg>
                </div>
                <div className="space-y-2 pt-1">
                  <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
                  <div className="h-4 w-48 bg-muted rounded animate-pulse"></div>
                  <div className="h-4 w-32 bg-muted rounded animate-pulse"></div>
                </div>
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                <span>{error}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input Form */}
      <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatArea;
