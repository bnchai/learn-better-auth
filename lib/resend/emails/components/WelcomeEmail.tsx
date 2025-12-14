import { User } from 'better-auth';

const WelcomeEmail = ({ user }: { user: User }) => {
  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        maxWidth: '600px',
        margin: '0 auto',
      }}
    >
      <h2 style={{ color: '#333' }}>Welcome to Our App!</h2>
      <p>Hello {user.name},</p>
      <p>
        Thank you for signing up for our app! We&apos;re excited to have you on
        board.
      </p>
      <p>
        Best regards, <br />
        App Team
      </p>
    </div>
  );
};

export default WelcomeEmail;
