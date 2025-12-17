import {
  AccountCard,
  LinkAccountCard,
} from '@/app/profile/_components/AccountCard';
import { Card, CardContent } from '@/components/ui/card';
import { auth } from '@/lib/better-auth/auth';
import { SUPPORT_OAUTH_PROVIDERS } from '@/lib/better-auth/oauth-provider';
import { headers } from 'next/headers';

const AccountsTab = async () => {
  const linkedAccount = await auth.api.listUserAccounts({
    headers: await headers(),
  });

  const currentAccount = linkedAccount.filter(
    (a) => a.providerId !== 'credential'
  );

  const canLinkProvider = SUPPORT_OAUTH_PROVIDERS.filter(
    (provider) => !currentAccount.some((a) => a.providerId === provider)
  );

  return (
    <Card>
      <CardContent className="space-y-8">
        <div>
          <h3 className="mb-4 font-semibold">Linked Accounts</h3>
          <div className="space-y-4">
            {currentAccount.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No linked accounts
                </CardContent>
              </Card>
            )}
            {currentAccount.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Link Other Accounts</h3>
          <div className="space-y-4">
            {canLinkProvider.map((provider) => (
              <LinkAccountCard key={provider} provider={provider} />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AccountsTab;
