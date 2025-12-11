'use client';

import SignInTab from '@/app/auth/login/_components/SignInTab';
import SignUpTab from '@/app/auth/login/_components/SignUpTab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { authClient } from '@/lib/better-auth/auth-client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { toast } from 'sonner';

const LogInPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('register') ? 'sign-up' : 'sign-in';
  const isError = searchParams.has('error');

  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (session) router.push('/');
  }, [session, router]);

  useEffect(() => {
    if (isError) {
      setTimeout(() => {
        toast.error('Failed to sign in');
      });
    }
  }, [isError]);

  if (isPending) return null;

  return (
    <main className="mx-auto my-6 px-4 max-w-md">
      <Tabs defaultValue={defaultTab}>
        <TabsList>
          <TabsTrigger value="sign-in">Sign In</TabsTrigger>
          <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="sign-in">
          <SignInTab />
        </TabsContent>
        <TabsContent value="sign-up">
          <SignUpTab />
        </TabsContent>
      </Tabs>
    </main>
  );
};

export default LogInPage;
