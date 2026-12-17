"use client";

import { useState } from 'react';
import { greetingVideo } from '@/data/greeting-video';
import { ChatWindow } from './chat/ChatWindow';
import { GreetingBubble } from './chat/GreetingBubble';
import { GreetingPlayer } from './chat/GreetingPlayer';
import { useGreetingVisibility } from './chat/useGreetingVisibility';
import { useSethChat } from './chat/useSethChat';

const AFTER_VIDEO = "Thanks for watching! Tell me a little about your business and what you'd like help with, and I'll point you to the right option.";

type View = 'closed' | 'video' | 'chat';

/**
 * Bottom-right launcher. With the welcome video on, first-time visitors see the
 * presenter waving in the bubble; tapping it plays the hello, which hands over to Seth.
 */
const ChatWidget = () => {
  const [view, setView] = useState<View>('closed');
  const chat = useSethChat();
  const greeting = useGreetingVisibility(greetingVideo.enabled);

  const openChatFromVideo = () => {
    greeting.markWatched();
    chat.say(AFTER_VIDEO);
    setView('chat');
  };

  const showVideoBubble = greeting.visible && view === 'closed';

  return (
    <div className="fixed bottom-4 right-4 z-[1000] sm:bottom-8 sm:right-8">
      <ChatWindow chat={chat} open={view === 'chat'} />

      {view === 'video' && (
        <GreetingPlayer
          video={greetingVideo}
          onChat={openChatFromVideo}
          onClose={() => setView('closed')}
          onEnded={greeting.markWatched}
        />
      )}

      {showVideoBubble ? (
        <GreetingBubble video={greetingVideo} onOpen={() => setView('video')} onDismiss={greeting.dismiss} />
      ) : (
        <button
          type="button"
          onClick={() => setView(view === 'closed' ? 'chat' : 'closed')}
          aria-label={view === 'closed' ? 'Chat with Seth, the Bold Ideas assistant' : 'Close'}
          aria-expanded={view !== 'closed'}
          className={`size-12 rounded-2xl sm:size-16 sm:rounded-3xl flex items-center justify-center transition-all duration-300 shadow-2xl ${view !== 'closed' ? 'bg-brand-navy rotate-90' : 'bg-brand-gold hover:scale-110'}`}
        >
          {view !== 'closed' ? (
            <svg className="size-6 sm:size-8 text-white" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 blur-lg rounded-full animate-pulse"></div>
              <svg className="size-6 sm:size-8 text-brand-navy relative" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5L2.5 21.5l4.5-.838A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.476 0-2.886-.313-4.156-.878l-3.156.586.586-3.156A7.962 7.962 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
              </svg>
            </div>
          )}
        </button>
      )}
    </div>
  );
};

export default ChatWidget;
