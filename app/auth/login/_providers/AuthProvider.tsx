'use client';

import { createContext, ReactNode, useContext, useState } from 'react';

interface IAuthContext {
  email: string;
  setEmail: (email: string) => void;
}

const AuthContext = createContext<IAuthContext | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [email, setEmail] = useState('');

  return (
    <AuthContext
      value={{
        email,
        setEmail,
      }}
    >
      {children}
    </AuthContext>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);

  if (!context)
    throw new Error('useLoginContext must be inside of the AuthProvider');

  return context;
};
