'use client';

import z from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Button } from '@/components/ui/button';
import PasswordInput from '@/components/PasswordInput';
import { authClient } from '@/lib/better-auth/auth-client';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';

const twoFactorEnableSchema = z.object({
  password: z.string().min(8, 'Password should be at least 8 characters'),
});

export type TwoFactorEnableResponse = {
  totpURI: string;
  backupCodes: string[];
};

export const TwoFactorEnableForm = ({
  isEnabled,
  className,
  onTwoFactorEnable,
}: {
  isEnabled: boolean;
  className?: string;
  onTwoFactorEnable?: (data: TwoFactorEnableResponse) => void;
}) => {
  const router = useRouter();

  const form = useForm<z.infer<typeof twoFactorEnableSchema>>({
    resolver: zodResolver(twoFactorEnableSchema),
    defaultValues: {
      password: '',
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  const handleEnableTwoFactor = async (password: string) => {
    const { data } = await authClient.twoFactor.enable(
      { password },
      {
        onError: () => {
          toast.error('Failed to enable two factor');
        },
      }
    );

    if (data) onTwoFactorEnable?.(data);
  };

  const handleDisableTwoFactor = async (password: string) => {
    await authClient.twoFactor.disable(
      { password },
      {
        onSuccess: () => {
          toast.success('Disable two factor successfully');
          form.reset();
          router.refresh();
        },
        onError: () => {
          toast.error('Failed to disable two factor');
        },
      }
    );
  };

  async function onSubmit(data: z.infer<typeof twoFactorEnableSchema>) {
    const handleSubmit = isEnabled
      ? handleDisableTwoFactor
      : handleEnableTwoFactor;
    await handleSubmit(data.password);
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className={className}>
      <FieldGroup>
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Password</FieldLabel>
              <PasswordInput
                {...field}
                id={field.name}
                placeholder="Password"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" disabled={isSubmitting} className="w-fit">
          {isEnabled ? 'Disable' : 'Enable'}
        </Button>
      </FieldGroup>
    </form>
  );
};

const totpVerifySchema = z.object({
  code: z.string().min(1, 'Code is requied'),
});

export const TotpVerifyForm = ({
  className,
  onVerifySuccess,
}: {
  className?: string;
  onVerifySuccess?: () => void;
}) => {
  const router = useRouter();
  const form = useForm<z.infer<typeof totpVerifySchema>>({
    resolver: zodResolver(totpVerifySchema),
    defaultValues: {
      code: '',
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(data: z.infer<typeof totpVerifySchema>) {
    await authClient.twoFactor.verifyTotp(
      { code: data.code },
      {
        onSuccess: () => {
          router.refresh();
          onVerifySuccess?.();
        },
        onError: () => {
          toast.error('Failed to verify two factor');
        },
      }
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className={className}>
      <FieldGroup>
        <Controller
          name="code"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Code</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" disabled={isSubmitting} className="w-fit">
          Submit
        </Button>
      </FieldGroup>
    </form>
  );
};
