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
import { authClient } from '@/lib/better-auth/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import PasswordInput from '@/components/PasswordInput';
import { useState } from 'react';

const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'Password should be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Password do not match',
    path: ['confirmPassword'],
  });

const ResetPasswordForm = ({ token }: { token: string }) => {
  const router = useRouter();

  const form = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  const [isSubmitted, setIsSubmitted] = useState(false);

  async function onSubmit(data: z.infer<typeof resetPasswordSchema>) {
    if (!token) {
      toast.error('The password reset link is invalid or has expired.');
      return;
    }

    await authClient.resetPassword(
      {
        newPassword: data.password,
        token,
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
        <Controller
          name="confirmPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
              <PasswordInput
                {...field}
                id={field.name}
                placeholder="Confirm Password"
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

export default ResetPasswordForm;
