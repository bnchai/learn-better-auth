'use client';

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { TableCell, TableRow } from '@/components/ui/table';
import { authClient } from '@/lib/better-auth/auth-client';
import { UserWithRole } from 'better-auth/plugins';
import { MoreHorizontalIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { toast } from 'sonner';

const UserRow = ({
  user,
  isCurrentUser,
}: {
  user: UserWithRole;
  isCurrentUser: boolean;
}) => {
  const router = useRouter();
  const userId = user.id;

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const { refetch } = authClient.useSession();

  const handleImpersonate = async () => {
    await authClient.admin.impersonateUser(
      { userId },
      {
        onSuccess: () => {
          router.push('/');
          refetch();
        },
        onError: () => {
          toast.error('Failed to impersonate user');
        },
      }
    );
  };

  const handleRevokeSessions = async () => {
    await authClient.admin.revokeUserSessions(
      { userId },
      {
        onSuccess: () => {
          toast.success('User sessions revoked');
        },
        onError: () => {
          toast.error('Failed to revoke user sessions');
        },
      }
    );
  };

  const handleBanUser = async () => {
    await authClient.admin.banUser(
      { userId },
      {
        onSuccess: () => {
          toast.success('Ban user successfully');
          router.refresh();
        },
        onError: () => {
          toast.error('Failed to ban user');
        },
      }
    );
  };

  const handleUnBanUser = async () => {
    await authClient.admin.unbanUser(
      { userId },
      {
        onSuccess: () => {
          toast.success('Unban user successfully');
          router.refresh();
        },
        onError: () => {
          toast.error('Failed to unban user');
        },
      }
    );
  };

  const [isPendingDeleteUser, startDeleteUserTransition] = useTransition();
  const handleDeleteUser = () => {
    startDeleteUserTransition(async () => {
      await authClient.admin.removeUser(
        { userId },
        {
          onSuccess: () => {
            toast.success('Delete user successfully');
            router.refresh();
            setOpenDeleteDialog(false);
          },
          onError: () => {
            toast.error('Failed to delete user');
          },
        }
      );
    });
  };

  return (
    <TableRow key={user.id}>
      <TableCell>
        <div className="font-medium">{user.name}</div>
        <div className="text-muted-foreground">{user.email}</div>
        <div className="mt-2 flex items-center gap-2">
          {user.banned && <Badge variant="destructive">Banned</Badge>}
          <Badge variant="secondary">
            {user.emailVerified ? 'Verified' : 'Unverified'}
          </Badge>
          {isCurrentUser && <Badge>You</Badge>}
        </div>
      </TableCell>
      <TableCell>
        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
          {user.role}
        </Badge>
      </TableCell>
      <TableCell>{user.createdAt.toLocaleString()}</TableCell>
      <TableCell>
        {!isCurrentUser && (
          <>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontalIcon className="size-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={handleImpersonate}>
                  Impersonate
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleRevokeSessions}>
                  Revoke Sessions
                </DropdownMenuItem>
                {user.banned ? (
                  <DropdownMenuItem onClick={handleUnBanUser}>
                    Unban User
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onClick={handleBanUser}>
                    Ban User
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => setOpenDeleteDialog(true)}
                >
                  Delete User
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <AlertDialog
              open={openDeleteDialog}
              onOpenChange={(o) => setOpenDeleteDialog(o)}
            >
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete User</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this user? This action
                    cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <Button
                    variant="destructive"
                    disabled={isPendingDeleteUser}
                    onClick={handleDeleteUser}
                    className="dark:hover:bg-destructive/80"
                  >
                    {isPendingDeleteUser ? 'Deleting...' : 'Delete'}
                  </Button>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </>
        )}
      </TableCell>
    </TableRow>
  );
};

export default UserRow;
