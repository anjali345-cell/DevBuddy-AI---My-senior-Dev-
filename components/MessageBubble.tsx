
import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex gap-4 md:gap-6 ${isAssistant ? '' : 'flex-row-reverse'}`}>
      <div 
        className={`
          w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center flex-shrink-0
          ${isAssistant ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}
        `}
      >
        {isAssistant ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        )}
      </div>
      
      <div className={`flex-1 min-w-0 ${isAssistant ? '' : 'text-right'}`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="font-bold text-sm">
            {isAssistant ? 'Senior Developer AI' : 'Junior Dev (You)'}
          </span>
          <span className="text-[10px] opacity-40">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        
        <div 
          className={`
            prose prose-sm md:prose-base dark:prose-invert max-w-none leading-relaxed break-words
            ${isAssistant ? 'bg-muted/30 p-4 rounded-2xl' : 'bg-primary/5 p-4 rounded-2xl'}
          `}
        >
          {/* Simple manual text formatting for markdown as we shouldn't rely on huge external libraries for a quick demo, 
              but standard production would use react-markdown. Let's do a basic render or assume markdown text. */}
          <div className="whitespace-pre-wrap">
            {message.content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
