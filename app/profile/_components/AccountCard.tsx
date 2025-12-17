'use client';

import {
  LinkAccountButton,
  UnlinkAccountButton,
} from '@/app/profile/_components/LinkAccountButton';
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from '@/components/ui/card';
import {
  OAUTH_PROVIDER,
  SupportOAuthProvider,
} from '@/lib/better-auth/oauth-provider';
import { Account } from 'better-auth';
import { Shield } from 'lucide-react';

export const AccountCard = ({ account }: { account: Account }) => {
  const provider = OAUTH_PROVIDER[
    account.providerId as SupportOAuthProvider
  ] ?? {
    name: account.providerId,
    Icon: Shield,
  };

  const providerIcon = (
    <provider.Icon color={provider.iconColor} className="size-8" />
  );

  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        {providerIcon}
        <div className="flex-1">
          <CardTitle className="mb-1">{provider.name}</CardTitle>
          <CardDescription>
            Linked on {account.createdAt.toLocaleDateString()}
          </CardDescription>
        </div>

        <UnlinkAccountButton account={account} />
      </CardContent>
    </Card>
  );
};

export const LinkAccountCard = ({
  provider: providerName,
}: {
  provider: SupportOAuthProvider;
}) => {
  const provider = OAUTH_PROVIDER[providerName as SupportOAuthProvider];
  if (!provider) return null;

  const providerIcon = (
    <provider.Icon color={provider.iconColor} className="size-8" />
  );

  return (
    <Card>
      <CardContent className="flex items-center gap-4">
        {providerIcon}
        <div className="flex-1">
          <CardTitle className="mb-1">{provider.name}</CardTitle>
          <CardDescription>
            Connect your {providerName} account for easier sign-in
          </CardDescription>
        </div>

        <LinkAccountButton provider={providerName} />
      </CardContent>
    </Card>
  );
};
