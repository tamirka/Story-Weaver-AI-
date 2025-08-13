import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import LandingPage from './components/LandingPage';
import { useAuth } from './components/AuthContext';
import FullScreenLoader from './components/FullScreenLoader';
import { SparklesIcon, HomeIcon, LogoutIcon, GoogleIcon } from './components/Icons';

const App: React.FC = () => {
  const [showApp, setShowApp] = useState(false);
  const { user, loading, signOut, signInWithGoogle } = useAuth();
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);

  const handleLaunch = () => {
    setShowApp(true);
  };

  if (loading) {
    return <FullScreenLoader />;
  }

  if (showApp) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/30 to-gray-900 text-gray-200">
        <div className="container mx-auto flex flex-col h-screen p-4 md:p-6">
          <header className="relative flex flex-col items-center justify-center mb-4 md:mb-6 p-4 border-b border-purple-500/20">
            <button
              onClick={() => setShowApp(false)}
              aria-label="Go to Home page"
              className="absolute top-1/2 -translate-y-1/2 left-4 md:left-6 flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 bg-gray-700/50 text-gray-300 hover:bg-gray-600/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500"
            >
              <HomeIcon className="w-5 h-5" />
              <span className="hidden md:inline">Home</span>
            </button>
            <div className="flex items-center">
              <SparklesIcon className="w-8 h-8 mr-3 text-purple-400" />
              <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 font-serif">
                Story Weaver AI
              </h1>
            </div>
             <p className="mt-2 text-md text-gray-400 font-sans">Select a genre to start weaving your tale.</p>
            
             <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-6">
                {user ? (
                    <div className="relative">
                        <button onClick={() => setUserMenuOpen(!isUserMenuOpen)} onBlur={() => setTimeout(() => setUserMenuOpen(false), 200)} className="rounded-full overflow-hidden w-10 h-10 border-2 border-purple-500/50 hover:border-purple-400 transition-all">
                            <img src={user.photoURL ?? `https://ui-avatars.com/api/?name=${user.email}&background=random`} alt="User avatar" className="w-full h-full object-cover" />
                        </button>
                        {isUserMenuOpen && (
                            <div className="absolute top-12 right-0 w-48 bg-gray-800 border border-purple-500/20 rounded-lg shadow-xl z-10">
                                <div className="p-2 border-b border-purple-500/10">
                                    <p className="text-sm font-medium text-white truncate">{user.displayName ?? 'User'}</p>
                                    <p className="text-xs text-gray-400 truncate">{user.email}</p>
                                </div>
                                <button onClick={signOut} className="w-full text-left flex items-center gap-2 p-2 hover:bg-purple-900/50 transition-colors">
                                    <LogoutIcon className="w-5 h-5 text-gray-400" />
                                    <span>Sign Out</span>
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <button
                        onClick={signInWithGoogle}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 bg-gray-700/50 text-gray-300 hover:bg-gray-600/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500"
                    >
                        <GoogleIcon className="w-5 h-5" />
                        <span className="hidden md:inline">Sign In</span>
                    </button>
                )}
            </div>

          </header>
          <ChatInterface />
        </div>
      </div>
    );
  }

  return <LandingPage onLaunchApp={handleLaunch} />;
};

export default App;