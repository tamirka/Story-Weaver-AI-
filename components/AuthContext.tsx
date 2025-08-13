import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import { auth } from '../services/firebase';

interface AuthContextType {
  user: firebase.User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<firebase.User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // The auth object might be a mock if config is missing.
    // The `onAuthStateChanged` property will only exist on a real auth instance.
    if (auth?.onAuthStateChanged) {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
          setUser(currentUser);
          setLoading(false);
        });
        return () => unsubscribe();
    }
    
    // If auth is not available, stop loading and proceed in unauthenticated state.
    setLoading(false);
  }, []);

  const signInWithGoogle = async () => {
    // Guard against calling signIn on a mock auth object
    if (!auth?.signInWithPopup) {
      console.warn("Sign-in unavailable. Firebase is not configured.");
      return;
    }
    const provider = new firebase.auth.GoogleAuthProvider();
    try {
      await auth.signInWithPopup(provider);
    } catch (error) {
      console.error("Error during sign-in:", error);
      // Do not re-throw, as it might crash the app if not caught upstream.
    }
  };

  const signOut = async () => {
    // Guard against calling signOut on a mock auth object
    if (!auth?.signOut) {
      console.warn("Sign-out unavailable. Firebase is not configured.");
      return;
    }
    try {
      await auth.signOut();
    } catch (error) {
      console.error("Error during sign-out:", error);
    }
  };

  const value = {
    user,
    loading,
    signInWithGoogle,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
