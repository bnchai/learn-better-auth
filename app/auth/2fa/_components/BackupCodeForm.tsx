'use client';

import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { authClient } from '@/lib/better-auth/auth-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

const backupCodeSchema = z.object({
  code: z.string().min(1, 'Code is requied'),
});

export const BackupCodeForm = ({ className }: { className?: string }) => {
  const router = useRouter();
  const form = useForm<z.infer<typeof backupCodeSchema>>({
    resolver: zodResolver(backupCodeSchema),
    defaultValues: {
      code: '',
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(data: z.infer<typeof backupCodeSchema>) {
    await authClient.twoFactor.verifyBackupCode(
      { code: data.code },
      {
        onSuccess: () => {
          router.push('/');
        },
        onError: ({ error }) => {
          toast.error(error.message || 'Failed to verify backup code');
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
              <FieldLabel htmlFor={field.name}>Backup Code</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" disabled={isSubmitting}>
          Verify
        </Button>
      </FieldGroup>
    </form>
  );
};
