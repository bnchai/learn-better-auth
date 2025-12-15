import { User } from 'better-auth';

export type VerifyEmailType = 'sign-up' | 'change-email';

const VerificationEmail = ({
  user,
  url,
  type = 'sign-up',
}: {
  user: User;
  url: string;
  type?: VerifyEmailType;
}) => {
  const verifyTitle: Record<VerifyEmailType, string> = {
    'sign-up': 'Verify Your Email',
    'change-email': 'Change Email Confirmation',
  };

  const verifyMessage: Record<VerifyEmailType, string> = {
    'sign-up': 'Thank you for signing up!',
    'change-email': `Email change verification for account: ${user.name}.`,
  };

  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      <h2 style={{ color: '#333' }}>{verifyTitle[type]}</h2>
      <p>Hello {user.name},</p>
      <p>{verifyMessage[type]}</p>
      <p>Please verify your email address by clicking the button below:</p>
      <a
        href={url}
        style={{
          backgroundColor: '#28a745',
          color: 'white',
          textDecoration: 'none',
          borderRadius: 4,
          margin: '16px 0',
          padding: 12,
          display: 'inline-block',
        }}
      >
        Verify Email
      </a>
      <p>If you didn&apos;t create an account, please ignore this email.</p>
      <p>This link will expire in 1 hour.</p>
      <p>
        Best regards, <br />
        App Team
      </p>
    </div>
  );
};

export default VerificationEmail;
