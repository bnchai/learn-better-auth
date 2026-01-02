'use client';

import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/better-auth/auth-client';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

const AcceptInviteButton = ({
  invitationId,
  organizationId,
}: {
  invitationId: string;
  organizationId: string;
}) => {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const handleAccept = () => {
    startTransition(async () => {
      await authClient.organization.acceptInvitation(
        { invitationId },
        {
          onSuccess: async () => {
            await authClient.organization.setActive({
              organizationId,
            });
            router.replace('/organization');
          },
          onError: () => {
            toast.error('Failed to accept invitation');
          },
        }
      );
    });
  };

  const handleReject = () => {
    startTransition(async () => {
      await authClient.organization.rejectInvitation(
        { invitationId },
        {
          onSuccess: () => {
            router.replace('/');
          },
          onError: () => {
            toast.error('Failed to reject invitation');
          },
        }
      );
    });
  };

  return (
    <div className="w-full flex items-center gap-4">
      <Button disabled={isPending} onClick={handleAccept} className="flex-1">
        Accept
      </Button>
      <Button
        disabled={isPending}
        onClick={handleReject}
        variant="destructive"
        className="flex-1"
      >
        Reject
      </Button>
    </div>
  );
};
export default AcceptInviteButton;
