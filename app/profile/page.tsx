import AccountsTab from '@/app/profile/_components/AccountsTab';
import DangerTab from '@/app/profile/_components/DangerTab';
import LoadingCard from '@/app/profile/_components/LoadingCard';
import ProfileTab from '@/app/profile/_components/ProfileTab';
import SecurityTab from '@/app/profile/_components/SecurityTab';
import SessionsTab from '@/app/profile/_components/SessionsTab';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { auth } from '@/lib/better-auth/auth';
import AuthErrorToast from '@/lib/better-auth/components/AuthErrorToast';
import { getShortName } from '@/lib/utils';
import {
  ArrowLeftIcon,
  KeyIcon,
  LinkIcon,
  ShieldIcon,
  Trash2Icon,
  UserIcon,
} from 'lucide-react';
import { headers } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ReactNode, Suspense } from 'react';

const ProfilePage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return redirect('/auth/login');

  return (
    <main className="max-w-4xl mx-auto my-6 px-4">
      <AuthErrorToast />
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <ArrowLeftIcon className="size-4" />
          Back to Home
        </Link>
      </div>
      <div className="flex items-center gap-4 mb-6">
        <Avatar className="size-16">
          <AvatarImage src={session.user.image ?? ''} alt={session.user.name} />
          <AvatarFallback className="bg-neutral-600">
            {getShortName(session.user.name)}
          </AvatarFallback>
        </Avatar>

        <div>
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-bold">{session.user.name}</h2>
            {/* TODO: user role */}
            <Badge>{'user'}</Badge>
          </div>
          <p className="text-muted-foreground">{session.user.email}</p>
        </div>
      </div>

      <Tabs defaultValue="profile" className="*:data-[state=inactive]:hidden">
        <TabsList className="w-full">
          <TabsTrigger value="profile">
            <UserIcon />
            <span className="max-sm:hidden">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="security">
            <ShieldIcon />
            <span className="max-sm:hidden">Security</span>
          </TabsTrigger>
          <TabsTrigger value="sessions">
            <KeyIcon />
            <span className="max-sm:hidden">Sessions</span>
          </TabsTrigger>
          <TabsTrigger value="accounts">
            <LinkIcon />
            <span className="max-sm:hidden">Accounts</span>
          </TabsTrigger>
          <TabsTrigger value="danger">
            <Trash2Icon />
            <span className="max-sm:hidden">Danger</span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <ProfileTab user={session.user} />
        </TabsContent>
        <TabsContent value="security" forceMount>
          <SecurityTab user={session.user} />
        </TabsContent>
        <TabsContent value="sessions">
          <SuspenseTab>
            <SessionsTab currentSession={session.session} />
          </SuspenseTab>
        </TabsContent>
        <TabsContent value="accounts">
          <SuspenseTab>
            <AccountsTab />
          </SuspenseTab>
        </TabsContent>
        <TabsContent value="danger">
          <DangerTab />
        </TabsContent>
      </Tabs>
    </main>
  );
};

const SuspenseTab = ({ children }: { children: ReactNode }) => {
  return (
    <Suspense fallback={<LoadingCard className="min-h-[50vh]" />}>
      {children}
    </Suspense>
  );
};

export default ProfilePage;
