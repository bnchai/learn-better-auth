'use client';

import ForgotPasswordForm from '@/app/auth/login/_components/forms/ForgotPasswordForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronLeftIcon } from 'lucide-react';
import Link from 'next/link';

const ForgotPasswordTab = () => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="size-8 rounded-full" asChild>
            <Link href="/auth/login" replace>
              <ChevronLeftIcon className="size-5" />
            </Link>
          </Button>
          <CardTitle className="text-2xl font-bold">Forgot Password</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ForgotPasswordForm />
      </CardContent>
    </Card>
  );
};

export default ForgotPasswordTab;
