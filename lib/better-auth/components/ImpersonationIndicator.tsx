'use client';

import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/better-auth/auth-client';
import { UserXIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

const ImpersonationIndicator = () => {
  const router = useRouter();
  const { data: session, refetch } = authClient.useSession();

  const handleStopImpersonating = async () => {
    await authClient.admin.stopImpersonating(undefined, {
      onSuccess: () => {
        router.push('/admin');
        refetch();
      },
    });
  };

  if (!session?.session.impersonatedBy) return null;

  return (
    <div className="sticky top-0 z-50 py-2 px-4 flex items-center justify-between w-full bg-red-400">
      <p>
        Impersonate: {session.user.name} ({session.user.email})
      </p>
      <Button onClick={handleStopImpersonating}>
        <UserXIcon className="size-4" />
        Exit
      </Button>
    </div>
  );
};

export default ImpersonationIndicator;
