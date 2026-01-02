import { sendOrganizationEmail } from '@/lib/resend/client';
import OrganizationInvitationEmail from '@/lib/resend/emails/components/OrganizationInvitationEmail';
import { User } from 'better-auth';
import { Invitation, Organization } from 'better-auth/plugins';

export const sendOrganizationInviteEmail = async ({
  email,
  invitation,
  inviter,
  organization,
}: {
  email: string;
  invitation: Invitation;
  inviter: { user: User };
  organization: Organization;
}) => {
  const url = `${process.env.NEXT_PUBLIC_BASE_URL}/organization/invites/${invitation.id}`;

  await sendOrganizationEmail({
    to: email,
    subject: `You're invited to join the ${organization.name} organization`,
    react: OrganizationInvitationEmail({
      email,
      url,
      invitation,
      inviter,
      organization,
    }),
  });
};
