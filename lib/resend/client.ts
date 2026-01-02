import { ReactNode } from 'react';
import { Resend } from 'resend';

export const resend = new Resend(process.env.RESEND_API_KEY);

export function sendAuthEmail({
  to,
  subject,
  html,
  react,
}: {
  to: string;
  subject: string;
  html?: string;
  react?: ReactNode;
}) {
  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to,
    subject,
    html,
    react,
  });
}

export function sendOrganizationEmail({
  to,
  subject,
  html,
  react,
}: {
  to: string;
  subject: string;
  html?: string;
  react?: ReactNode;
}) {
  return resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to,
    subject,
    html,
    react,
  });
}
