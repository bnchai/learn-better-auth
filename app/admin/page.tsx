import UserRow from '@/app/admin/_components/UserRow';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { auth } from '@/lib/better-auth/auth';
import { ArrowLeftIcon, UsersIcon } from 'lucide-react';
import { headers } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';

const AdminPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return redirect('/auth/login');

  const { success: hasAccess } = await auth.api.userHasPermission({
    headers: await headers(),
    body: {
      role: 'admin',
      permission: {
        user: ['list'],
      },
    },
  });

  if (!hasAccess) return redirect('/');

  const users = await auth.api.listUsers({
    headers: await headers(),
    query: {
      limit: 100,
      sortBy: 'createdAt',
      sortDirection: 'desc',
    },
  });

  return (
    <main className="my-6 px-4 container mx-auto">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center gap-2">
          <ArrowLeftIcon className="size-4" />
          Back to Home
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UsersIcon className="size-5" /> Users ({users.total})
          </CardTitle>
          <CardDescription>
            Manage user accounts, roles and permissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.users.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  isCurrentUser={user.id === session.user.id}
                />
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
};

export default AdminPage;
