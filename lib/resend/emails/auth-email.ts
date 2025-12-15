import { sendAuthEmail } from '@/lib/resend/client';
import ResetPasswordEmail from '@/lib/resend/emails/components/ResetPasswordEmail';
import VerificationEmail, {
  VerifyEmailType,
} from '@/lib/resend/emails/components/VerificationEmail';
import WelcomeEmail from '@/lib/resend/emails/components/WelcomeEmail';
import { User } from 'better-auth';

export const sendEmailVerificationEmail = async ({
  user,
  url,
  type,
}: {
  user: User;
  url: string;
  type?: VerifyEmailType;
}) => {
  await sendAuthEmail({
    to: user.email,
    subject: 'Verify your email address',
    react: VerificationEmail({ user, url, type }),
  });
};

export const sendResetPasswordEmail = async ({
  user,
  url,
}: {
  user: User;
  url: string;
}) => {
  await sendAuthEmail({
    to: user.email,
    subject: 'Reset your password',
    react: ResetPasswordEmail({ user, url }),
  });
};

export const sendWelcomeEmail = async ({ user }: { user: User }) => {
  await sendAuthEmail({
    to: user.email,
    subject: 'Welcome to Our App!',
    react: WelcomeEmail({ user }),
  });
};
