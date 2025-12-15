'use client';

import ChangePasswordForm from '@/app/profile/_components/forms/ChangePasswordForm';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { authClient, User } from '@/lib/better-auth/auth-client';
import { Loader2Icon } from 'lucide-react';
import { useEffect, useState, useTransition } from 'react';
import { toast } from 'sonner';

const SecurityTab = ({ user }: { user: User }) => {
  const [hasPasswordAccount, setHasPasswordAccount] = useState(false);
  const [isPasswordResetSent, setIsPasswordResetSent] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);

    try {
      const { data: accounts, error: accountsError } =
        await authClient.listAccounts();

      if (accountsError) {
        throw new Error('Failed to load accounts');
      }

      const hasPasswordAccount = accounts.some(
        (v) => v.providerId === 'credential'
      );

      setHasPasswordAccount(hasPasswordAccount);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load data');
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const [isResettingPassword, startResettingPassword] = useTransition();

  const handlePasswordReset = () => {
    startResettingPassword(async () => {
      await authClient.requestPasswordReset(
        {
          email: user.email,
          redirectTo: '/auth/reset-password',
        },
        {
          onSuccess: () => {
            toast.success('Password reset email sent');
            setIsPasswordResetSent(true);
          },
          onError: () => {
            toast.error('Failed to reset password');
          },
        }
      );
    });
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center">
          <Loader2Icon className="size-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center gap-4">
          <p>Something went wrong</p>
          <Button variant="outline" onClick={fetchData}>
            Refresh
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {hasPasswordAccount ? (
        <Card>
          <CardHeader>
            <CardTitle>Change Password</CardTitle>
            <CardDescription>
              Update your password for improve security.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChangePasswordForm className="max-w-lg" />
          </CardContent>
        </Card>
      ) : (
        <Card className="flex-col sm:flex-row">
          <CardHeader className="flex-1">
            <CardTitle>Set Password</CardTitle>
            <CardDescription>
              We will send you a password reset email to set up a password
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              disabled={isResettingPassword || isPasswordResetSent}
              onClick={handlePasswordReset}
            >
              {isPasswordResetSent ? 'Email Sent' : 'Send Password Reset Email'}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SecurityTab;
