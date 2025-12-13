'use client';

import EmailVerificationTab from '@/app/auth/login/_components/EmailVerificationTab';
import SignInTab from '@/app/auth/login/_components/SignInTab';
import SignUpTab from '@/app/auth/login/_components/SignUpTab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { authClient } from '@/lib/better-auth/auth-client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

type AuthTab = 'sign-in' | 'sign-up' | 'email-verification';

const getTab = (step: string): AuthTab => {
  switch (step) {
    case 'register':
      return 'sign-up';
    case 'email-verification':
      return 'email-verification';
    default:
      return 'sign-in';
  }
};

const LogInPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const step = searchParams.get('step') ?? 'sign-in';
  const isError = searchParams.has('error');

  const { data: session, isPending } = authClient.useSession();

  const [displayTab, setDisplayTab] = useState<AuthTab>(() => getTab(step));
  const [prevStep, setPrevStep] = useState(step);

  if (step !== prevStep) {
    setDisplayTab(getTab(step));
    setPrevStep(step);
  }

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
    <main className="mx-auto my-6 px-4 max-w-lg">
      <Tabs
        value={displayTab}
        onValueChange={(v) => setDisplayTab(v as AuthTab)}
      >
        {(displayTab === 'sign-in' || displayTab === 'sign-up') && (
          <TabsList>
            <TabsTrigger value="sign-in">Sign In</TabsTrigger>
            <TabsTrigger value="sign-up">Sign Up</TabsTrigger>
          </TabsList>
        )}
        <TabsContent value="sign-in">
          <SignInTab />
        </TabsContent>
        <TabsContent value="sign-up">
          <SignUpTab />
        </TabsContent>
        <TabsContent value="email-verification">
          <EmailVerificationTab />
        </TabsContent>
      </Tabs>
    </main>
  );
};

export default LogInPage;
