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
import { SupportOAuthProvider } from '@/lib/better-auth/oauth-provider';
import { Account } from 'better-auth';
import { Trash2Icon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

export const LinkAccountButton = ({
  provider,
}: {
  provider: SupportOAuthProvider;
}) => {
  const handleLinkAccount = async () => {
    await authClient.linkSocial(
      {
        provider,
        callbackURL: '/profile',
        errorCallbackURL: '/profile',
      },
      {
        onError: () => {
          toast.error('Something went wrong');
        },
      }
    );
  };

  return (
    <Button variant="outline" onClick={handleLinkAccount}>
      Link
    </Button>
  );
};

export const UnlinkAccountButton = ({ account }: { account: Account }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleUnlinkAccount = () => {
    startTransition(async () => {
      await authClient.unlinkAccount(
        {
          providerId: account.providerId,
          accountId: account.accountId,
        },
        {
          onSuccess: () => {
            toast.success('Unlink account successfully');
            router.refresh();
          },
          onError: () => {
            toast.error('Failed to unlink account');
          },
        }
      );
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">
          <Trash2Icon />
          Unlink
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm</AlertDialogTitle>
          <AlertDialogDescription>
            Unlink {account.providerId} account?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button
              variant="destructive"
              onClick={handleUnlinkAccount}
              disabled={isPending}
              className="text-white"
            >
              Unlink
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
