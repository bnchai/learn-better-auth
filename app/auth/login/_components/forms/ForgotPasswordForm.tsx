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
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/better-auth/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useState } from 'react';

const forgotPasswordSchema = z.object({
  email: z.email('Invalid Email Address'),
});

const ForgotPasswordForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof forgotPasswordSchema>>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  const [isSubmitted, setIsSubmitted] = useState(false);

  async function onSubmit(data: z.infer<typeof forgotPasswordSchema>) {
    await authClient.requestPasswordReset(
      {
        email: data.email,
        redirectTo: '/auth/reset-password',
      },
      {
        onSuccess: () => {
          setIsSubmitted(true);

          toast.success('Password reset successful', {
            description: 'You are being redirected to the login page...',
          });

          setTimeout(() => {
            router.replace('/auth/login');
          }, 1000);
        },
        onError: ({ error }) => {
          toast.error(error.message || 'Failed to reset password');
        },
      }
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="email"
                autoComplete="email webauthn"
                placeholder="Email address"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" disabled={isSubmitting || isSubmitted}>
          Reset Password
        </Button>
      </FieldGroup>
    </form>
  );
};

export default ForgotPasswordForm;
