

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, Role, Genre, Chat } from '../types';
import { sendMessageToAI, getOrCreateChat } from '../services/geminiService';
import { GENRE_CONFIGS, GENRES } from '../constants';
import ChatMessage from './ChatMessage';
import LoadingSpinner from './LoadingSpinner';
import { SendIcon } from './Icons';

const ChatInterface: React.FC = () => {
  const [genre, setGenre] = useState<Genre>('creative');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const config = GENRE_CONFIGS[genre];
    // Reset state for the new genre
    setError(null);
    setInput('');
    
    // Create new chat session
    try {
      chatRef.current = getOrCreateChat(config.systemInstruction);
      setMessages([{ id: 'init', role: Role.MODEL, text: config.initialMessage }]);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : String(e);
      setError(`Failed to initialize chat: ${errorMessage}. Please check your API key and refresh.`);
      console.error(e);
    } 
    // Ensure loading is false after genre switch, even if it was true before
    setIsLoading(false);
  }, [genre]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = useCallback(async (e?: React.FormEvent<HTMLFormElement>) => {
    if(e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      text: input,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    if (!chatRef.current) {
        setError("Chat is not initialized. Please select a genre.");
        setIsLoading(false);
        return;
    }

    const responseText = await sendMessageToAI(chatRef.current, input);

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: Role.MODEL,
      text: responseText,
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(false);

  }, [input, isLoading]);

  return (
    <div className="flex flex-col flex-1 bg-gray-800/50 rounded-lg border border-purple-500/20 overflow-hidden shadow-2xl shadow-purple-900/20">
      <div className="p-4 border-b border-purple-500/20 bg-gray-900/40">
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {GENRES.map((g) => (
                <button
                    key={g}
                    onClick={() => setGenre(g)}
                    aria-label={`Switch to ${GENRE_CONFIGS[g].label} genre`}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 ${
                        genre === g
                        ? 'bg-purple-600 text-white shadow-lg'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                >
                    {GENRE_CONFIGS[g].label}
                </button>
            ))}
        </div>
      </div>
      <div className="flex-1 p-6 space-y-6 overflow-y-auto">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <LoadingSpinner />
              </div>
              <div className="flex-1 bg-gray-700/80 rounded-lg p-4 animate-pulse">
                  <div className="h-4 bg-gray-600 rounded w-1/4"></div>
              </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
       {error && <div className="p-4 text-center text-red-400 bg-red-900/50">{error}</div>}
      <div className="p-4 bg-gray-900/70 border-t border-purple-500/20 backdrop-blur-sm">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder={GENRE_CONFIGS[genre]?.placeholder || 'Select a genre to begin...'}
            rows={1}
            className="flex-1 p-3 bg-gray-700 rounded-lg border border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 focus:outline-none transition-all duration-300 resize-none text-gray-200 placeholder-gray-500"
            aria-label="Chat input"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
            className="p-3 rounded-full bg-purple-600 hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500"
          >
            <SendIcon className="w-6 h-6 text-white" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
