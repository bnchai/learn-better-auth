'use client';

import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/better-auth/auth-client';
import { useEffect } from 'react';
import { toast } from 'sonner';

const PasskeyButton = () => {
  const handleUsePasskey = async (autoFill?: boolean) => {
    await authClient.signIn.passkey(
      {
        autoFill,
      },
      {
        onError: () => {
          toast.error('Failed to sign in with passkey');
        },
      }
    );
  };

  useEffect(() => {
    if (
      !PublicKeyCredential.isConditionalMediationAvailable ||
      !PublicKeyCredential.isConditionalMediationAvailable()
    ) {
      return;
    }

    // preload passkeys
    handleUsePasskey(true);
  }, []);

  return (
    <Button variant="outline" onClick={() => handleUsePasskey()}>
      Use Passkey
    </Button>
  );
};

export default PasskeyButton;
