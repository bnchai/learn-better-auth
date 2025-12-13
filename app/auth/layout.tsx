import { AuthProvider } from '@/app/auth/login/_providers/AuthProvider';
import { ReactNode } from 'react';

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return <AuthProvider>{children}</AuthProvider>;
};

export default AuthLayout;
