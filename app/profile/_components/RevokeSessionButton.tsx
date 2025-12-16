'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/better-auth/auth-client';
import { Trash2Icon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

export const RevokeSessionButton = ({ token }: { token: string }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRevokeSession = () => {
    startTransition(async () => {
      await authClient.revokeSession(
        { token },
        {
          onSuccess: () => {
            toast.success('Revoke session successfully');
            router.refresh();
          },
          onError: ({ error }) => {
            toast.error(error.message || 'Failed to revoke session');
          },
        }
      );
    });
  };

  return (
    <Button
      variant="destructive"
      disabled={isPending}
      onClick={handleRevokeSession}
    >
      <Trash2Icon />
    </Button>
  );
};

export const RevokeOtherSessionsButton = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRevokeOtherSessions = () => {
    startTransition(async () => {
      await authClient.revokeOtherSessions(undefined, {
        onSuccess: () => {
          toast.success('Revoke other session successfully');
          router.refresh();
        },
        onError: ({ error }) => {
          toast.error(error.message || 'Failed to revoke other sessions');
        },
      });
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Revoke Other Sessions</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm</AlertDialogTitle>
          <AlertDialogDescription>Revoke other sessions</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button
              variant="destructive"
              onClick={handleRevokeOtherSessions}
              disabled={isPending}
              className="text-white"
            >
              Revoke
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
