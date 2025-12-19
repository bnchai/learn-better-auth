import { BackupCodeForm } from '@/app/auth/2fa/_components/BackupCodeForm';
import { TotpVerifyForm } from '@/app/auth/2fa/_components/TotpVerifyForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { auth } from '@/lib/better-auth/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

const TwoFactorPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (session) return redirect('/');

  return (
    <main className="my-6 px-4">
      <Card className="mx-auto max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Two-Factor Authentication
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="totp">
            <TabsList className="w-full mb-4">
              <TabsTrigger value="totp">Authenticator</TabsTrigger>
              <TabsTrigger value="backup-code">Backup Code</TabsTrigger>
            </TabsList>
            <TabsContent value="totp">
              <TotpVerifyForm redirectOnSuccess buttonClassName="w-full" />
            </TabsContent>
            <TabsContent value="backup-code">
              <BackupCodeForm />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </main>
  );
};

export default TwoFactorPage;
