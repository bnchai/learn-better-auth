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
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

const totpVerifySchema = z.object({
  code: z.string().min(1, 'Code is requied'),
});

export const TotpVerifyForm = ({
  className,
  onVerifySuccess,
  redirectOnSuccess,
  buttonClassName,
}: {
  className?: string;
  onVerifySuccess?: () => void;
  redirectOnSuccess?: boolean;
  buttonClassName?: string;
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
          if (redirectOnSuccess) router.replace('/');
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

        <Button
          type="submit"
          disabled={isSubmitting}
          className={cn('w-fit', buttonClassName)}
        >
          Verify
        </Button>
      </FieldGroup>
    </form>
  );
};
