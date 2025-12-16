import { createAuthClient } from 'better-auth/react';
import { inferAdditionalFields } from 'better-auth/client/plugins';
import { auth } from '@/lib/better-auth/auth';

export const authClient = createAuthClient({
  plugins: [inferAdditionalFields<typeof auth>()],
});

export type User = typeof authClient.$Infer.Session.user;
export type Session = typeof authClient.$Infer.Session.session;
