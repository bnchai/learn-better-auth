'use client';

import z from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import PasswordInput from '@/components/PasswordInput';
import { authClient } from '@/lib/better-auth/auth-client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAuthContext } from '@/app/auth/login/_providers/AuthProvider';
import Link from 'next/link';

const signInSchema = z.object({
  email: z.email('Invalid Email Address'),
  password: z.string().min(8, 'Password should be at least 8 characters'),
});

const SignInForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { setEmail: setVerifyEmail } = useAuthContext();

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(data: z.infer<typeof signInSchema>) {
    await authClient.signIn.email(data, {
      onSuccess: () => {
        router.push('/');
      },
      onError: ({ error }) => {
        if (error.code === 'EMAIL_NOT_VERIFIED') {
          setVerifyEmail(data.email);
          router.push('/auth/login?step=email-verification');
          return;
        }

        toast.error(error.message || 'Failed to sign in');
      },
    });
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
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldContent className="flex-row items-center justify-between">
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  className="underline"
                  asChild
                >
                  <Link href="/auth/login?step=forgot-password">
                    Forgot password?
                  </Link>
                </Button>
              </FieldContent>
              <PasswordInput
                {...field}
                id={field.name}
                autoComplete="current-password webauthn"
                placeholder="Password"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Signing In...' : 'Sign In'}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default SignInForm;
