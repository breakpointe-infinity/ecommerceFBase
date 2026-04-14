"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged, db, doc, getDoc, setDoc } from '@/lib/firebase';
import { getUserRole } from '@/app/actions/inventory';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin' | 'technician';
  company?: string;
}

interface AuthContextType {
  user: User | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAILS = ['croda3005@gmail.com', 'crodaemail@gmail.com', 'kghudson88001@gmail.com'];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const email = firebaseUser.email || '';
          
          // Check Neon DB for role, fallback to hardcoded list, then 'user'
          let role: 'user' | 'admin' = 'user';
          if (ADMIN_EMAILS.includes(email)) {
            role = 'admin';
          } else {
            try {
              const dbRole = await getUserRole(email);
              if (dbRole === 'admin') role = 'admin';
            } catch (e) {
              console.error("Failed to fetch role from Neon DB", e);
            }
          }

          // Still sync with Firebase for other parts of the app that might use it
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);
          
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              id: firebaseUser.uid,
              email: email,
              name: userData.name || firebaseUser.displayName || '',
              role: role,
              company: userData.company
            });
          } else {
            // Create new user profile
            const newUser = {
              uid: firebaseUser.uid,
              email: email,
              name: firebaseUser.displayName || '',
              role: role,
              createdAt: new Date().toISOString()
            };
            await setDoc(userDocRef, newUser);
            setUser({
              id: firebaseUser.uid,
              email: newUser.email,
              name: newUser.name,
              role: role
            });
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
