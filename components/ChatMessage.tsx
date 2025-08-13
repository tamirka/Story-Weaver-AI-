
import React from 'react';
import { marked } from 'marked';
import { Message, Role } from '../types';
import { UserIcon, SparklesIcon } from './Icons';

// Basic security for marked
marked.setOptions({
  gfm: true,
  breaks: true,
  sanitize: true,
});

const ChatMessage: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.role === Role.USER;
  
  const createMarkup = (text: string) => {
    const rawMarkup = marked.parse(text) as string;
    return { __html: rawMarkup };
  };

  if (isUser) {
    return (
      <div className="flex items-start justify-end space-x-4">
        <div className="max-w-xl bg-blue-600/80 rounded-lg p-4 shadow-md">
          <p className="text-white whitespace-pre-wrap">{message.text}</p>
        </div>
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center">
          <UserIcon className="w-6 h-6 text-gray-300" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start space-x-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
        <SparklesIcon className="w-6 h-6 text-white" />
      </div>
      <div className="max-w-xl bg-gray-700/80 rounded-lg p-4 shadow-md prose prose-invert prose-sm md:prose-base prose-p:text-gray-300 prose-headings:text-purple-300 prose-strong:text-white prose-li:marker:text-purple-400">
         <div dangerouslySetInnerHTML={createMarkup(message.text)} />
      </div>
    </div>
  );
};

export default ChatMessage;