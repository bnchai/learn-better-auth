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
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useState, useTransition } from 'react';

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

  const [showDisableDialog, setShowDisableDialog] = useState(false);
  const [isDisablePending, startDisableTransition] = useTransition();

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
        onError: ({ error }) => {
          toast.error(error.message || 'Failed to disable two factor');
        },
      }
    );
  };

  async function onSubmit(data: z.infer<typeof twoFactorEnableSchema>) {
    if (isEnabled) {
      setShowDisableDialog(true);
      return;
    }

    await handleEnableTwoFactor(data.password);
  }

  function onDisableConfirm() {
    startDisableTransition(async () => {
      await handleDisableTwoFactor(form.getValues('password'));
      setShowDisableDialog(false);
    });
  }

  return (
    <>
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
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            variant={isEnabled ? 'destructive' : 'default'}
            className="w-fit"
          >
            {isEnabled ? 'Disable' : 'Enable'}
          </Button>
        </FieldGroup>
      </form>

      <AlertDialog
        open={showDisableDialog}
        onOpenChange={(o) => setShowDisableDialog(o)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm</AlertDialogTitle>
            <AlertDialogDescription>
              Disable Two-Factor Authentication?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={isDisablePending}
              onClick={onDisableConfirm}
              className="text-white"
            >
              Disable
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
