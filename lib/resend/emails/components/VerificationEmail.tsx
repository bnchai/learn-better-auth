import { User } from 'better-auth';

const VerificationEmail = ({ user, url }: { user: User; url: string }) => {
  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      <h2 style={{ color: '#333' }}>Verify Your Email</h2>
      <p>Hello {user.name},</p>
      <p>
        Thank you for signing up! Please verify your email address by clicking
        the button below:
      </p>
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
