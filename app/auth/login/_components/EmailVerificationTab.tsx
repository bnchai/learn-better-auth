'use client';

import { useAuthContext } from '@/app/auth/login/_providers/AuthProvider';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useCountDown } from '@/hooks/useCountDown';
import { authClient } from '@/lib/better-auth/auth-client';
import { useRouter } from 'next/navigation';
import { useEffect, useTransition } from 'react';

const EmailVerificationTab = () => {
  const router = useRouter();
  const { email } = useAuthContext();
  const { count: resendCountdown, start: startResendCountDown } =
    useCountDown(30);

  useEffect(() => {
    if (!email) {
      router.replace('/auth/login');
    }
  }, [email, router]);

  const [isPending, startTransition] = useTransition();

  const handleSendVerificationEmail = () => {
    startResendCountDown();
    startTransition(async () => {
      await authClient.sendVerificationEmail({
        email,
        callbackURL: '/',
      });
    });
  };

  if (!email) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Verify Your Email</CardTitle>
        <CardDescription className="text-gray-300">{email}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          We sent you a verification link. Please check your email and click the
          link to verify your account.
        </p>
      </CardContent>
      <CardFooter>
        <Button
          variant="outline"
          disabled={isPending || resendCountdown > 0}
          className="w-full"
          onClick={handleSendVerificationEmail}
        >
          Resend Email {resendCountdown > 0 && `(${resendCountdown})`}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EmailVerificationTab;
