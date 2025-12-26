import { db } from '@/drizzle/db';
import { admin as adminPlugin, twoFactor } from 'better-auth/plugins';
import { passkey } from '@better-auth/passkey';
import { betterAuth } from 'better-auth';
import { createAuthMiddleware } from 'better-auth/api';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import {
  sendEmailVerificationEmail,
  sendResetPasswordEmail,
  sendWelcomeEmail,
} from '@/lib/resend/emails/auth-email';
import { ac, admin, user } from '@/lib/better-auth/permissions';

export const auth = betterAuth({
  appName: 'Learn BetterAuth',
  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  user: {
    changeEmail: {
      enabled: true,
      // sendChangeEmailConfirmation: async ({ user, url }) => {
      //   await sendEmailVerificationEmail({ user, url, type: 'change-email' });
      // },
    },
    deleteUser: {
      enabled: true,
    },
    additionalFields: {
      birthday: {
        type: 'date',
        // required: true,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      await sendResetPasswordEmail({ user, url });
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmailVerificationEmail({
        user,
        url,
        type: user.emailVerified ? 'change-email' : 'sign-up',
      });
    },
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      // mapProfileToUser: (profile) => {
      //   return {
      //     foo: profile.bar
      //   };
      // },
    },
    discord: {
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    },
  },
  plugins: [
    nextCookies(),
    twoFactor(),
    passkey(),
    adminPlugin({
      ac,
      roles: {
        user,
        admin,
      },
    }),
  ],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60, // 1 minutes
    },
  },
  hooks: {
    after: createAuthMiddleware(async (ctx) => {
      if (
        ctx.path.startsWith('/sign-up') ||
        ctx.path.startsWith('/verify-email')
      ) {
        const newSession = ctx.context.newSession;

        if (newSession) {
          await sendWelcomeEmail({ user: newSession.user });
        }
      }
    }),
  },
});

export type User = typeof auth.$Infer.Session.user;
export type Session = typeof auth.$Infer.Session.session;
