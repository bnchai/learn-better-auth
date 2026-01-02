import AcceptInviteButton from '@/app/organization/invites/[id]/_components/AcceptInviteButton';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { auth } from '@/lib/better-auth/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

const InvitationDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const invitationId = (await params).id;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect('/auth/login');

  const invitation = await auth.api.getInvitation({
    query: { id: invitationId },
    headers: await headers(),
  });

  return (
    <main className="my-6 py-4 max-w-lg mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Organization Invitation</CardTitle>
          <CardDescription>
            You have been invited to join
            <span className="px-2 underline">
              {invitation.organizationName}
            </span>
            as a {invitation.role}.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <AcceptInviteButton
            organizationId={invitation.organizationId}
            invitationId={invitation.id}
          />
        </CardFooter>
      </Card>
    </main>
  );
};

export default InvitationDetailPage;
