import { sendAuthEmail } from '@/lib/resend/client';
import ResetPasswordEmail from '@/lib/resend/emails/components/ResetPasswordEmail';
import VerificationEmail from '@/lib/resend/emails/components/VerificationEmail';
import { User } from 'better-auth';

export const sendEmailVerificationEmail = async ({
  user,
  url,
}: {
  user: User;
  url: string;
}) => {
  await sendAuthEmail({
    to: user.email,
    subject: 'Verify your email address',
    react: VerificationEmail({ user, url }),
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
