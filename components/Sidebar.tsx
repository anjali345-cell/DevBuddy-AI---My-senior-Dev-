
import React from 'react';
import { Chat } from '../types';

interface SidebarProps {
  chats: Chat[];
  activeChatId: string | null;
  isOpen: boolean;
  onToggle: () => void;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onDeleteChat: (id: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  chats,
  activeChatId,
  isOpen,
  onToggle,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  theme,
  onToggleTheme
}) => {
  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`
          fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onToggle}
        aria-hidden="true"
      />
      
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-muted border-r border-border transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
      <div className="flex flex-col h-full p-4">
        {/* New Chat Button */}
        <button
          onClick={onNewChat}
          className="flex items-center justify-start gap-3 w-full p-3 mb-6 rounded-lg border border-border hover:bg-accent transition-colors duration-200 hover:bg-gray-100/50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span className="font-medium">New Chat</span>
        </button>

        {/* Chat History List */}
        <div className="flex-1 overflow-y-auto space-y-1 pr-2">
          {chats.length === 0 ? (
            <div className="text-center py-10 opacity-50 text-sm">
              No chat history yet.
            </div>
          ) : (
            chats.map(chat => (
              <div 
                key={chat.id}
                className={`
                  group relative flex items-center gap-2 p-3 rounded-md cursor-pointer transition-all duration-200
                  ${activeChatId === chat.id ? 'bg-accent text-accent-foreground' : 'hover:bg-accent/50'}
                `}
                onClick={() => onSelectChat(chat.id)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                <span className="flex-1 truncate text-sm">
                  {chat.title}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteChat(chat.id);
                  }}
                  className="hidden group-hover:flex items-center justify-center p-1 rounded-md hover:bg-red-500/20 text-muted-foreground hover:text-red-500 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Bottom Actions */}
        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg hover:bg-accent transition-colors"
            title="Toggle Theme"
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            )}
          </button>
          <div className="text-xs font-semibold opacity-50 px-2 uppercase tracking-wider">
            DevBuddy v1.0
          </div>
        </div>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;
