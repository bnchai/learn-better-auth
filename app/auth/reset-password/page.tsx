'use client';

import ResetPasswordForm from '@/app/auth/reset-password/_components/ResetPasswordForm';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChevronLeftIcon } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const ResetPasswordPage = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  if (!token) {
    return (
      <main className="mx-auto my-6 px-4 max-w-lg">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-destructive">
              Error
            </CardTitle>
            <CardDescription>
              The password reset link is invalid or has expired.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <Button asChild>
              <Link href="/auth/login">Back to Login</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto my-6 px-4 max-w-lg">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="size-8 rounded-full" asChild>
              <Link href="/auth/login" replace>
                <ChevronLeftIcon className="size-5" />
              </Link>
            </Button>
            <CardTitle className="text-2xl font-bold">
              Reset Your Password
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ResetPasswordForm token={token} />
        </CardContent>
      </Card>
    </main>
  );
};

export default ResetPasswordPage;
