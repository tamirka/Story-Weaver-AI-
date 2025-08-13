import React, { useState } from 'react';
import { GENRE_CONFIGS } from '../constants';
import { SparklesIcon, BookOpenIcon, LightBulbIcon, ChatBubbleIcon, QuillPenIcon, FilmIcon, CubeIcon, QuoteIcon, GoogleIcon, LogoutIcon } from './Icons';
import { useAuth } from './AuthContext';

interface LandingPageProps {
  onLaunchApp: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLaunchApp }) => {
  const genres = Object.values(GENRE_CONFIGS);
  const { user, signInWithGoogle, signOut } = useAuth();
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);

  const handleSignIn = async () => {
    try {
        await signInWithGoogle();
    } catch (error) {
        console.error("Sign in failed:", error);
        // Optionally show an error message to the user
    }
  };
  
  return (
    <div className="bg-gray-900 text-gray-200 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-900/70 backdrop-blur-md border-b border-purple-500/10">
        <nav className="container mx-auto flex items-center justify-between p-4">
          <a href="#" className="flex items-center gap-2">
            <SparklesIcon className="w-7 h-7 text-purple-400" />
            <span className="text-xl font-bold font-serif text-white">Story Weaver AI</span>
          </a>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="hover:text-purple-300 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-purple-300 transition-colors">How It Works</a>
            <a href="#testimonials" className="hover:text-purple-300 transition-colors">Testimonials</a>
            <a href="#genres" className="hover:text-purple-300 transition-colors">Genres</a>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
                <>
                    <button
                        onClick={onLaunchApp}
                        className="hidden sm:block px-5 py-2.5 font-medium bg-purple-600 hover:bg-purple-700 focus:ring-4 focus:outline-none focus:ring-purple-800 rounded-lg transition-all duration-300 text-white shadow-lg shadow-purple-900/40 hover:shadow-xl hover:shadow-purple-900/30"
                    >
                        Launch App
                    </button>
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
                </>
            ) : (
                <button
                    onClick={handleSignIn}
                    className="flex items-center gap-2 px-4 py-2 font-medium bg-gray-800 hover:bg-gray-700 border border-gray-700 focus:ring-4 focus:outline-none focus:ring-purple-800 rounded-lg transition-all duration-300 text-white"
                >
                    <GoogleIcon className="w-5 h-5" />
                    <span>Sign In with Google</span>
                </button>
            )}
           </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="hero" className="relative text-center py-24 md:py-32 lg:py-40 bg-gradient-to-b from-gray-900 to-purple-900/20 overflow-hidden">
           <div className="absolute inset-0 bg-grid-purple-500/10 [mask-image:linear-gradient(to_bottom,white_5%,transparent_80%)]"></div>
          <div className="container mx-auto px-4 relative">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 font-serif mb-4">
              Unleash Your Imagination. Instantly.
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 mb-8">
              Story Weaver AI is your creative co-author. Break through writer's block with endless ideas, character development, and plot twists for any genre.
            </p>
            <button
              onClick={onLaunchApp}
              className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg transition-all duration-300 text-white shadow-2xl shadow-purple-500/30 transform hover:scale-105"
            >
              Start Weaving Your Story
            </button>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 md:py-28 bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-white">Features Designed for Creators</h2>
              <p className="text-gray-400 mt-2">Everything you need to bring your stories to life.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20 text-center transform hover:-translate-y-2 transition-transform duration-300">
                <div className="inline-block p-4 bg-purple-500/20 rounded-full mb-4">
                  <BookOpenIcon className="w-8 h-8 text-purple-300" />
                </div>
                <h3 className="text-xl font-bold font-serif text-white mb-2">Genre Specialization</h3>
                <p className="text-gray-400">Master any style, from epic Fantasy and futuristic Sci-Fi to chilling Horror and heartfelt Romance.</p>
              </div>
              <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20 text-center transform hover:-translate-y-2 transition-transform duration-300">
                <div className="inline-block p-4 bg-purple-500/20 rounded-full mb-4">
                  <LightBulbIcon className="w-8 h-8 text-purple-300" />
                </div>
                <h3 className="text-xl font-bold font-serif text-white mb-2">Creative Spark</h3>
                <p className="text-gray-400">Never face a blank page again. Get instant story prompts, character ideas, and shocking plot twists.</p>
              </div>
              <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20 text-center transform hover:-translate-y-2 transition-transform duration-300">
                <div className="inline-block p-4 bg-purple-500/20 rounded-full mb-4">
                  <ChatBubbleIcon className="w-8 h-8 text-purple-300" />
                </div>
                <h3 className="text-xl font-bold font-serif text-white mb-2">Interactive Collaboration</h3>
                <p className="text-gray-400">Chat with your AI partner to refine ideas and build your narrative, message by message.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Who It's For Section */}
        <section id="who-its-for" className="py-20 md:py-28 bg-gradient-to-b from-gray-900 to-purple-900/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-white">For Every Kind of Storyteller</h2>
              <p className="text-gray-400 mt-2 max-w-2xl mx-auto">Whether you're a seasoned author or a tabletop enthusiast, Story Weaver AI adapts to your creative needs.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-gray-800/50 p-8 rounded-lg border border-purple-500/20 flex flex-col items-center text-center">
                 <div className="inline-block p-4 bg-purple-500/20 rounded-full mb-4">
                   <QuillPenIcon className="w-8 h-8 text-purple-300" />
                 </div>
                 <h3 className="text-xl font-bold font-serif text-white mb-2">Novelists & Authors</h3>
                 <p className="text-gray-400">Flesh out your characters, outline complex plots, and find the perfect words to bring your world to life.</p>
              </div>
              <div className="bg-gray-800/50 p-8 rounded-lg border border-purple-500/20 flex flex-col items-center text-center">
                 <div className="inline-block p-4 bg-purple-500/20 rounded-full mb-4">
                   <FilmIcon className="w-8 h-8 text-purple-300" />
                 </div>
                 <h3 className="text-xl font-bold font-serif text-white mb-2">Screenwriters</h3>
                 <p className="text-gray-400">Brainstorm compelling dialogue, structure your three-act story, and create unforgettable scenes.</p>
              </div>
              <div className="bg-gray-800/50 p-8 rounded-lg border border-purple-500/20 flex flex-col items-center text-center">
                 <div className="inline-block p-4 bg-purple-500/20 rounded-full mb-4">
                   <CubeIcon className="w-8 h-8 text-purple-300" />
                 </div>
                 <h3 className="text-xl font-bold font-serif text-white mb-2">Game Masters & Players</h3>
                 <p className="text-gray-400">Generate immersive worlds, dynamic NPCs, and thrilling quests for your next tabletop adventure.</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 md:py-28 bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-white">Craft Your Story in 3 Simple Steps</h2>
            </div>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
                <div className="text-center max-w-xs">
                    <div className="text-4xl font-bold text-purple-400 mb-2">1.</div>
                    <h3 className="text-xl font-semibold mb-2 text-white">Choose Your Genre</h3>
                    <p className="text-gray-400">Select a style to set the tone and personality of your AI co-author.</p>
                </div>
                 <div className="text-2xl text-gray-600 hidden md:block">&rarr;</div>
                <div className="text-center max-w-xs">
                    <div className="text-4xl font-bold text-purple-400 mb-2">2.</div>
                    <h3 className="text-xl font-semibold mb-2 text-white">Provide a Prompt</h3>
                    <p className="text-gray-400">Give the AI a starting point—an idea, a character, a scene, anything!</p>
                </div>
                <div className="text-2xl text-gray-600 hidden md:block">&rarr;</div>
                <div className="text-center max-w-xs">
                    <div className="text-4xl font-bold text-purple-400 mb-2">3.</div>
                    <h3 className="text-xl font-semibold mb-2 text-white">Weave Your Tale</h3>
                    <p className="text-gray-400">Chat with the AI to develop your story collaboratively, in real time.</p>
                </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 md:py-28 bg-gradient-to-b from-gray-900 to-purple-900/10">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-serif text-white">Loved by Creators</h2>
                    <p className="text-gray-400 mt-2">See what others are saying about Story Weaver AI.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20">
                        <QuoteIcon className="w-8 h-8 text-purple-400 mb-4" />
                        <blockquote className="text-gray-300 italic">"I was completely stuck on my novel's second act. Story Weaver AI didn't just give me one idea, it gave me five amazing ones! It's like having a brainstorming partner available 24/7."</blockquote>
                        <div className="flex items-center mt-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center font-bold text-white text-xl">A</div>
                            <div className="ml-4">
                                <p className="font-semibold text-white">Alex Chen</p>
                                <p className="text-sm text-gray-400">Fantasy Author</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/20">
                        <QuoteIcon className="w-8 h-8 text-purple-400 mb-4" />
                        <blockquote className="text-gray-300 italic">"As a DM, my prep time has been cut in half. I can generate unique NPCs, plot hooks, and even entire city descriptions in minutes. My players have never been more engaged."</blockquote>
                        <div className="flex items-center mt-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center font-bold text-white text-xl">S</div>
                            <div className="ml-4">
                                <p className="font-semibold text-white">Samira Jones</p>
                                <p className="text-sm text-gray-400">Dungeon Master</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Genres Section */}
        <section id="genres" className="py-20 md:py-28 bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-white">Explore a Universe of Genres</h2>
              <p className="text-gray-400 mt-2">Find the perfect voice for your next story.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {genres.map(genre => (
                <div key={genre.label} className="px-5 py-2.5 bg-gray-800 rounded-full text-gray-300 font-medium border border-gray-700">
                  {genre.label}
                </div>
              ))}
            </div>
             <div className="text-center mt-12">
                <button
                    onClick={onLaunchApp}
                    className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg transition-all duration-300 text-white shadow-2xl shadow-purple-500/30 transform hover:scale-105"
                >
                    Start Creating Now
                </button>
             </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-purple-500/10">
        <div className="container mx-auto p-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Story Weaver AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;