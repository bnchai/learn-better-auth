'use client';

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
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
import { User } from 'better-auth';
import { Member } from 'better-auth/plugins';
import { Trash2Icon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

type MemberWithUser = Member & {
  user: Pick<User, 'id' | 'name' | 'email' | 'image'>;
};

const MembersTab = ({ organizationId }: { organizationId?: string | null }) => {
  const [isClient, setIsClient] = useState(false);

  const { data: userRole } = useQuery({
    queryKey: ['organization-role', organizationId],
    queryFn: async () => {
      const { role } = await authClient.organization.getActiveMember({
        fetchOptions: {
          throw: true,
        },
      });

      return role;
    },
    enabled: !!organizationId,
  });

  const {
    isLoading,
    isError,
    data: members,
    refetch,
  } = useQuery({
    queryKey: ['organizations', organizationId, 'members'],
    queryFn: () => {
      if (!organizationId) return;
      return authClient.organization.listMembers(
        {
          query: {
            organizationId,
            limit: 100,
            offset: 0,
            sortBy: 'createdAt',
            sortDirection: 'desc',
          },
        },
        { throw: true }
      );
    },
    enabled: !!organizationId,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  if (!isClient) return null;
  if (organizationId === null)
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          Please select organization
        </CardContent>
      </Card>
    );

  return (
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

        {members && organizationId && (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.members.map((member) => (
                <MemberRow
                  key={member.id}
                  organizationId={organizationId}
                  member={member}
                  userRole={userRole}
                />
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};

const MemberRow = ({
  member,
  organizationId,
  userRole,
}: {
  member: MemberWithUser;
  organizationId: string;
  userRole?: 'member' | 'admin' | 'owner';
}) => {
  const { data: session } = authClient.useSession();
  const isAdmin = ['admin', 'owner'].includes(member.role);

  const canManageUser = userRole === 'admin' || userRole === 'owner';

  return (
    <TableRow>
      <TableCell>{member.user.name}</TableCell>
      <TableCell>{member.user.email}</TableCell>
      <TableCell>
        <Badge variant={isAdmin ? 'default' : 'secondary'}>{member.role}</Badge>
      </TableCell>
      <TableCell>
        {canManageUser && (
          <div className="flex items-center gap-2">
            {member.userId !== session?.user.id && (
              <DeleteMemberButton
                organizationId={organizationId}
                memberId={member.id}
              />
            )}
          </div>
        )}
      </TableCell>
    </TableRow>
  );
};

const DeleteMemberButton = ({
  memberId,
  organizationId,
}: {
  memberId: string;
  organizationId: string;
}) => {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: () => {
      return authClient.organization.removeMember(
        {
          memberIdOrEmail: memberId,
          organizationId,
        },
        {
          throw: true,
        }
      );
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['organizations', organizationId, 'members'],
        exact: true,
      });
      toast.success('Delete member successfully');
    },
    onError: () => {
      toast.error('Failed to delete member');
    },
  });

  const [isOpen, setIsOpen] = useState(false);

  return (
    <AlertDialog open={isOpen} onOpenChange={(o) => setIsOpen(o)}>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full cursor-pointer"
        >
          <Trash2Icon className="size-5 text-destructive" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete User</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this user? This action cannot be
            undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button
            variant="destructive"
            disabled={isPending}
            onClick={() => mutate()}
            className="dark:hover:bg-destructive/80"
          >
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default MembersTab;
