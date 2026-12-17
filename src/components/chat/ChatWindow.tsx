'use client';

import { useEffect, useRef, useState } from 'react';
import type { SethChat } from './useSethChat';

type Props = {
  chat: SethChat;
  open: boolean;
};

/** Seth's chat panel. Stays mounted while closed so the conversation survives. */
export function ChatWindow({ chat, open }: Props) {
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat.messages, open]);

  // Focus the box on desktop only: on phones it would throw the keyboard over the conversation.
  useEffect(() => {
    if (open && window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  const handleSend = () => {
    if (!input.trim() || chat.isLoading) return;
    chat.send(input);
    setInput('');
  };

  return (
    <div
      role="dialog"
      aria-label="Chat with Seth"
      hidden={!open}
      className="absolute bottom-16 right-0 w-[calc(100vw-2rem)] max-w-[380px] h-[min(550px,calc(100dvh-6rem))] sm:bottom-20 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-brand-navy/5 flex-col animate-scale-up origin-bottom-right [&:not([hidden])]:flex"
    >
      <div className="bg-brand-navy p-6 flex items-center space-x-4">
        <div className="w-3 h-3 rounded-full bg-brand-gold animate-pulse"></div>
        <div>
          <h4 className="text-white text-xs font-black uppercase tracking-widest">Seth</h4>
          <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest">AI assistant · replies instantly</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50" aria-live="polite">
        {chat.messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] px-5 py-3 rounded-[1.5rem] text-sm leading-relaxed shadow-sm ${
                msg.role === 'user'
                  ? 'bg-brand-navy text-white font-bold rounded-tr-none'
                  : 'bg-white text-brand-navy rounded-tl-none border border-brand-navy/5'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {chat.isLoading && (
          <div className="flex justify-start">
            <div className="bg-white px-5 py-3 rounded-2xl border border-brand-navy/5 flex gap-1">
              <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-brand-gold rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="p-6 bg-white border-t border-brand-navy/5">
        <div className="flex items-center space-x-2 bg-slate-100 border border-slate-200 rounded-2xl px-4 py-1">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Seth..."
            aria-label="Message Seth"
            maxLength={1000}
            className="flex-1 bg-transparent border-none py-3 text-sm text-brand-navy focus:ring-0 outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={chat.isLoading}
            aria-label="Send message"
            className="text-brand-navy hover:text-brand-gold transition-colors p-1"
          >
            <svg className="w-6 h-6" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
