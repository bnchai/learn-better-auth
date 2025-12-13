import { User } from 'better-auth';

const ResetPasswordEmail = ({ user, url }: { user: User; url: string }) => {
  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      <h2 style={{ color: '#333' }}>Reset Your Password</h2>
      <p>Hello {user.name},</p>
      <p>
        You requested to reset your password. Click the button below to reset
        it:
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
        Reset Password
      </a>
      <p>If you didn&apos;t request this, please ignore this email.</p>
      <p>This link will expire in 1 hour.</p>
      <p>
        Best regards, <br />
        App Team
      </p>
    </div>
  );
};

export default ResetPasswordEmail;
