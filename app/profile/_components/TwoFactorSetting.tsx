'use client';

import { TotpVerifyForm } from '@/app/auth/2fa/_components/TotpVerifyForm';
import {
  TwoFactorEnableForm,
  TwoFactorEnableResponse,
} from '@/app/auth/2fa/_components/TwoFactorEnableForm';
import { Button } from '@/components/ui/button';
import { User } from '@/lib/better-auth/auth-client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import QRCode from 'react-qr-code';

type EnableState =
  | {
      name: 'enable-setting';
    }
  | {
      name: 'qr-verify' | 'enable-success';
      data: TwoFactorEnableResponse;
    };

const TwoFactorSetting = ({ user }: { user: User }) => {
  const router = useRouter();
  const [step, setStep] = useState<EnableState>({
    name: 'enable-setting',
  });

  if (step.name === 'qr-verify')
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          Scan this QR code with your authenticator app and enter the code below
        </p>
        <QRCode size={256} value={step.data.totpURI} />
        <TotpVerifyForm
          onVerifySuccess={() => {
            setStep({ name: 'enable-success', data: step.data });
            router.refresh();
          }}
          className="max-w-lg"
        />
      </div>
    );

  if (step.name === 'enable-success')
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">
          Save these backup codes in a safe place. You can use them to access
          your account.
        </p>
        <div className="grid grid-cols-2 gap-2 mb-6">
          {step.data.backupCodes.map((code, index) => (
            <p key={index}>{code}</p>
          ))}
        </div>
        <Button
          variant="outline"
          onClick={() => setStep({ name: 'enable-setting' })}
        >
          Done
        </Button>
      </div>
    );

  return (
    <TwoFactorEnableForm
      isEnabled={user.twoFactorEnabled ?? false}
      onTwoFactorEnable={(data) => {
        setStep({ name: 'qr-verify', data });
      }}
      className="max-w-lg"
    />
  );
};

export default TwoFactorSetting;
