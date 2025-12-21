'use client';

import LoadingCard from '@/app/profile/_components/LoadingCard';
import {
  AddPasskeyButton,
  DeletePasskeyButton,
} from '@/app/profile/_components/PasskeyButton';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { authClient } from '@/lib/better-auth/auth-client';
import { Passkey } from '@better-auth/passkey';
import { useEffect, useState } from 'react';

const PasskeysSettingSection = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [passkeys, setPasskeys] = useState<Passkey[]>();

  const fetchPasskeys = async () => {
    setIsLoading(true);

    try {
      const data = await authClient.passkey.listUserPasskeys({
        fetchOptions: {
          throw: true,
        },
      });

      setPasskeys(data);
      setIsError(false);
    } catch (error) {
      console.error(error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPasskeys();
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Passkeys</CardTitle>
        <CardAction>
          <AddPasskeyButton
            onSuccess={() => {
              fetchPasskeys();
            }}
          />
        </CardAction>
      </CardHeader>
      <CardContent>
        <PasskeySettingContent
          isLoading={isLoading}
          isError={isError}
          passkeys={passkeys}
          fetchPasskeys={fetchPasskeys}
        />
      </CardContent>
    </Card>
  );
};

const PasskeySettingContent = ({
  isLoading,
  isError,
  passkeys,
  fetchPasskeys,
}: {
  isLoading: boolean;
  isError: boolean;
  passkeys: Passkey[] | undefined;
  fetchPasskeys: () => void;
}) => {
  if (isLoading && !passkeys) {
    return <LoadingCard />;
  }

  if (!passkeys || isError) {
    return (
      <Card className="py-10">
        <CardContent className="flex flex-col items-center justify-center gap-4">
          <p>Something went wrong</p>
          <Button variant="outline" onClick={fetchPasskeys}>
            Refresh
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {passkeys.length === 0 && (
        <Card className="py-8">
          <CardHeader className="text-center">
            <CardTitle>No passkeys yet</CardTitle>
            <CardDescription>
              Add your first passkey for secure, passwordless authentication.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center items-center">
            <AddPasskeyButton
              onSuccess={() => {
                fetchPasskeys();
              }}
            />
          </CardContent>
        </Card>
      )}
      {passkeys.map((passkey) => (
        <Card key={passkey.id}>
          <CardHeader>
            <CardTitle>{passkey.name}</CardTitle>
            <CardDescription>
              Created {passkey.createdAt.toLocaleDateString()}
            </CardDescription>
            <CardAction>
              <DeletePasskeyButton
                {...passkey}
                onSuccess={() => fetchPasskeys()}
              />
            </CardAction>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
};

export default PasskeysSettingSection;
