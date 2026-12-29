'use client';

import { useState } from 'react';
import { chatAction } from '@/actions/chat';
import type { ChatMessage } from '@/types';

const OPENING: ChatMessage = {
  role: 'model',
  text: "Hi, I'm Seth, the Bold Ideas assistant. Ask me what a website, AI receptionist, automation or AI video would cost, or what would suit your business.",
};

/** Seth's conversation state, kept in the widget so closing the window keeps the history. */
export function useSethChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([OPENING]);
  const [isLoading, setIsLoading] = useState(false);

  const send = async (text: string) => {
    const userMsg = text.trim();
    if (!userMsg || isLoading) return;

    // The server keeps only the latest turns too; sending fewer keeps requests small.
    const history = messages.slice(-12).map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const { text: reply } = await chatAction(userMsg, history);
      setMessages((prev) => [...prev, { role: 'model', text: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'model', text: 'Connection interrupted.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  /** Adds a message from Seth, unless it is already the last one (e.g. the video was watched twice). */
  const say = (text: string) =>
    setMessages((prev) => (prev.at(-1)?.text === text ? prev : [...prev, { role: 'model', text }]));

  return { messages, isLoading, send, say };
}

export type SethChat = ReturnType<typeof useSethChat>;
