'use client';

import ChangePasswordForm from '@/app/profile/_components/forms/ChangePasswordForm';
import LoadingCard from '@/app/profile/_components/LoadingCard';
import PasskeysSettingSection from '@/app/profile/_components/PasskeysSettingSection';
import TwoFactorSetting from '@/app/profile/_components/TwoFactorSetting';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { authClient, User } from '@/lib/better-auth/auth-client';
import { useEffect, useState, useTransition } from 'react';
import { toast } from 'sonner';

const SecurityTab = ({ user }: { user: User }) => {
  const [hasPasswordAccount, setHasPasswordAccount] = useState(false);
  const [isPasswordResetSent, setIsPasswordResetSent] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const isTwoFactorEnabled = user.twoFactorEnabled ?? false;

  const fetchAccounts = async () => {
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
      setIsError(false);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load accounts');
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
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
    return <LoadingCard className="min-h-[50vh]" />;
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center gap-4">
          <p>Something went wrong</p>
          <Button variant="outline" onClick={fetchAccounts}>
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

      {hasPasswordAccount && (
        <Card>
          <CardHeader className="flex items-center justify-between gap-2">
            <CardTitle>Two-Factor Authentication</CardTitle>
            <Badge variant={isTwoFactorEnabled ? 'default' : 'secondary'}>
              {isTwoFactorEnabled ? 'Enabled' : 'Disabled'}
            </Badge>
          </CardHeader>
          <CardContent>
            <TwoFactorSetting user={user} />
          </CardContent>
        </Card>
      )}

      <PasskeysSettingSection />
    </div>
  );
};

export default SecurityTab;
