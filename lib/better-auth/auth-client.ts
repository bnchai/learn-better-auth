import { createAuthClient } from 'better-auth/react';
import {
  inferAdditionalFields,
  twoFactorClient,
  adminClient,
} from 'better-auth/client/plugins';
import { passkeyClient } from '@better-auth/passkey/client';
import { auth } from '@/lib/better-auth/auth';
import { ac, admin, user } from '@/lib/better-auth/permissions';

export const authClient = createAuthClient({
  plugins: [
    inferAdditionalFields<typeof auth>(),
    twoFactorClient({
      onTwoFactorRedirect: () => {
        window.location.href = '/auth/2fa';
      },
    }),
    passkeyClient(),
    adminClient({
      ac,
      roles: {
        user,
        admin,
      },
    }),
  ],
});

export type User = typeof authClient.$Infer.Session.user;
export type Session = typeof authClient.$Infer.Session.session;
