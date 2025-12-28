'use client';

import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/better-auth/auth-client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

const Home = () => {
  const { data: session, isPending } = authClient.useSession();

  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    authClient.admin
      .hasPermission({
        permission: {
          user: ['list'],
        },
      })
      .then(({ data }) => {
        setIsAdmin(data?.success ?? false);
      });
  }, []);

  useEffect(() => {
    if (isInitialLoading && !isPending) setIsInitialLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPending]);

  const handleSignOut = () => {
    authClient.signOut({
      fetchOptions: {
        onError: ({ error }) => {
          toast.error(error.message || 'Failed to sign out');
        },
      },
    });
  };

  if (isInitialLoading) {
    return <div>Loading...</div>;
  }

  return (
    <main className="mx-auto my-6 px-4 max-w-md">
      {session ? (
        <>
          <h1 className="text-center text-3xl font-bold">
            Welcome {session.user.name}
          </h1>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/profile">Manage Profile</Link>
            </Button>
            {isAdmin && (
              <Button variant="outline" size="lg" asChild>
                <Link href="/admin">Admin</Link>
              </Button>
            )}
            <Button variant="outline" size="lg" asChild>
              <Link href="/organization">Organization</Link>
            </Button>
            <Button variant="destructive" size="lg" onClick={handleSignOut}>
              Sign Out
            </Button>
          </div>
        </>
      ) : (
        <>
          <h1 className="text-center text-3xl font-bold">Welcome to My App</h1>
          <div className="mt-6 flex items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/auth/login?step=register">Sign Up</Link>
            </Button>
          </div>
        </>
      )}
    </main>
  );
};

export default Home;
