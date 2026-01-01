'use client';

import InviteUserButton from '@/app/organization/_components/InviteUserButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { authClient } from '@/lib/better-auth/auth-client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Invitation } from 'better-auth/plugins';
import { toast } from 'sonner';

const filterByPending = (data?: Invitation[]) =>
  data?.filter((invitation) => invitation.status === 'pending');

const InvitationsTab = ({
  organizationId,
}: {
  organizationId?: string | null;
}) => {
  const {
    isLoading,
    isError,
    data: invitations,
    refetch,
  } = useQuery({
    queryKey: ['organizations', organizationId, 'invitations'],
    queryFn: () => {
      if (!organizationId) return;
      return authClient.organization.listInvitations(
        {
          query: { organizationId },
        },
        { throw: true }
      );
    },
    enabled: !!organizationId,
    select: filterByPending,
  });

  if (organizationId === null)
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          Please select organization
        </CardContent>
      </Card>
    );

  return (
    <div>
      <div className="py-4 flex items-center justify-between gap-2">
        <h3 className="text-lg font-medium">Invitations</h3>
        <InviteUserButton />
      </div>
      <Card>
        <CardContent>
          {isLoading && (
            <div className="py-8 text-center text-muted-foreground">
              <p className="animate-in fade-in duration-500">Loading...</p>
            </div>
          )}
          {isError && (
            <div className="py-8 flex flex-col items-center justify-center gap-4">
              <p className="text-center text-muted-foreground">
                Something went wrong
              </p>
              <Button variant="outline" onClick={() => refetch()}>
                Refresh
              </Button>
            </div>
          )}
          {invitations?.length === 0 && (
            <div className="py-8 text-center text-muted-foreground">
              <p>No invitations</p>
            </div>
          )}
          {invitations && invitations.length > 0 && organizationId && (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invitations?.map((member) => (
                  <InvitationRow
                    key={member.id}
                    organizationId={organizationId}
                    invitation={member}
                  />
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

const InvitationRow = ({
  organizationId,
  invitation,
}: {
  organizationId: string;
  invitation: Invitation;
}) => {
  const isAdmin = ['admin', 'owner'].includes(invitation.role);

  return (
    <TableRow>
      <TableCell>{invitation.email}</TableCell>
      <TableCell>
        <Badge variant={isAdmin ? 'default' : 'secondary'}>
          {invitation.role}
        </Badge>
      </TableCell>
      <TableCell>{invitation.expiresAt.toLocaleString()}</TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <CancelInvitationButton
            organizationId={organizationId}
            invitationId={invitation.id}
          />
        </div>
      </TableCell>
    </TableRow>
  );
};

const CancelInvitationButton = ({
  organizationId,
  invitationId,
}: {
  organizationId: string;
  invitationId: string;
}) => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: () => {
      return authClient.organization.cancelInvitation(
        { invitationId },
        { throw: true }
      );
    },
    onSuccess: async () => {
      toast.success('Cancel invitation successfully');
      await queryClient.invalidateQueries({
        queryKey: ['organizations', organizationId, 'invitations'],
        exact: true,
      });
    },
    onError: () => {
      toast.error('Failed to cancel invitation');
    },
  });

  return (
    <Button variant="destructive" disabled={isPending} onClick={() => mutate()}>
      Cancel
    </Button>
  );
};

export default InvitationsTab;
