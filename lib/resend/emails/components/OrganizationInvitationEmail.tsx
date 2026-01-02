import { User } from 'better-auth';
import { Invitation, Organization } from 'better-auth/plugins';

const OrganizationInvitationEmail = ({
  email,
  url,
  inviter,
  organization,
}: {
  email: string;
  url: string;
  invitation: Invitation;
  inviter: { user: User };
  organization: Organization;
}) => {
  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      <h2 style={{ color: '#333' }}>
        You&apos;re invited to join the {organization.name} organization
      </h2>
      <p>Hello {email},</p>
      <p>
        {inviter.user.name} invited you to join the {organization.name}{' '}
        organization. Please click the button below to accept/reject the
        invitation:
      </p>
      <a
        href={url}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          textDecoration: 'none',
          borderRadius: 4,
          margin: '16px 0',
          padding: 12,
          display: 'inline-block',
        }}
      >
        Manage Invitation
      </a>
      <p>
        Best regards, <br />
        App Team
      </p>
    </div>
  );
};

export default OrganizationInvitationEmail;
