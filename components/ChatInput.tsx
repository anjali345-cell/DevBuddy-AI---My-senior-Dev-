
import React, { useState, useRef, useEffect } from 'react';

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (text.trim() && !isLoading) {
      onSendMessage(text);
      setText('');
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [text]);

  return (
    <div className="p-3 md:p-8 bg-gradient-to-t from-background via-background to-transparent">
      <div className="max-w-4xl mx-auto relative group">
        <textarea
          ref={textareaRef}
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask your senior dev buddy anything..."
          disabled={isLoading}
          className={`
            w-full p-4 pr-14 rounded-2xl border border-border bg-muted/20 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none overflow-y-auto
            ${isLoading ? 'opacity-50 cursor-not-allowed' : 'opacity-100'}
          `}
        />
        <button
          onClick={handleSend}
          disabled={!text.trim() || isLoading}
          className={`
            absolute right-3 bottom-3 p-2 rounded-xl transition-all duration-200
            ${text.trim() && !isLoading 
              ? 'bg-primary text-primary-foreground hover:scale-110 active:scale-95' 
              : 'bg-muted text-muted-foreground opacity-50 cursor-not-allowed'}
          `}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        </button>
      </div>
      <p className="text-center text-[10px] text-muted-foreground mt-2 uppercase tracking-widest opacity-40 font-bold">
        Powered by Gemini 3 Flash &middot; Professional Development Assistance
      </p>
    </div>
  );
};

export default ChatInput;
