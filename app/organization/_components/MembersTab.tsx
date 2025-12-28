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
import { delay } from '@/lib/timer';
import { User } from 'better-auth';
import { Member } from 'better-auth/plugins';
import { Trash2Icon } from 'lucide-react';
import { useEffect, useState, useTransition } from 'react';
import { toast } from 'sonner';

type MemberWithUser = Member & {
  user: Pick<User, 'id' | 'name' | 'email' | 'image'>;
};

const MembersTab = ({ organizationId }: { organizationId?: string | null }) => {
  const [isClient, setIsClient] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [members, setMembers] = useState<MemberWithUser[]>();
  const [fetchId, setFetchId] = useState(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!organizationId) return;

    let ignore = false;
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchMembers = async (organizationId: string) => {
      setIsLoading(true);
      setIsError(false);
      setMembers(undefined);

      const wait = delay(500, { signal });

      try {
        const data = await authClient.organization.listMembers(
          {
            query: {
              organizationId,
              limit: 100,
              offset: 0,
              sortBy: 'createdAt',
              sortDirection: 'desc',
            },
          },
          { throw: true, signal }
        );

        await wait;
        if (!ignore) {
          setMembers(data?.members);
        }
      } catch (error) {
        if (!ignore) {
          console.error(error);
          setIsError(true);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchMembers(organizationId);

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [organizationId, fetchId]);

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
            <Button
              variant="outline"
              onClick={() => setFetchId((prev) => prev + 1)}
            >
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
              {members?.map((member) => (
                <MemberRow
                  key={member.id}
                  organizationId={organizationId}
                  member={member}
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
}: {
  member: MemberWithUser;
  organizationId: string;
}) => {
  const isAdmin = ['admin', 'owner'].includes(member.role);

  return (
    <TableRow>
      <TableCell>{member.user.name}</TableCell>
      <TableCell>{member.user.email}</TableCell>
      <TableCell>
        <Badge variant={isAdmin ? 'default' : 'secondary'}>{member.role}</Badge>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <DeleteMemberButton
            organizationId={organizationId}
            memberId={member.id}
          />
        </div>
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
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleDeleteMember = () => {
    startTransition(async () => {
      await authClient.organization.removeMember(
        {
          memberIdOrEmail: memberId,
          organizationId,
        },
        {
          onSuccess: () => {
            toast.success('Delete member successfully');
          },
          onError: () => {
            toast.error('Failed to delete member');
          },
        }
      );
    });
  };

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
            onClick={handleDeleteMember}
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
