import React from 'react';
import { SparklesIcon } from './Icons';

const FullScreenLoader: React.FC = () => (
  <div className="fixed inset-0 bg-gray-900 flex flex-col items-center justify-center z-[999]">
    <div className="relative flex items-center justify-center">
      <div className="absolute h-24 w-24 bg-purple-500/30 rounded-full animate-ping"></div>
      <SparklesIcon className="w-16 h-16 text-purple-400" />
    </div>
    <p className="mt-6 text-lg text-gray-300 font-serif">Loading Story Weaver...</p>
  </div>
);

export default FullScreenLoader;
