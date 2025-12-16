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
import { Checkbox } from '@/components/ui/checkbox';

const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(8, 'Password should be at least 8 characters'),
  newPassword: z.string().min(8, 'Password should be at least 8 characters'),
  revokeOtherSessions: z.boolean(),
});

const ChangePasswordForm = ({ className }: { className?: string }) => {
  const form = useForm<z.infer<typeof changePasswordSchema>>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      revokeOtherSessions: false,
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(data: z.infer<typeof changePasswordSchema>) {
    const requestRevokeSessions = data.revokeOtherSessions;
    const step = {
      changePasswordSuccess: false,
      revokeSessionsSuccess: false,
    };

    try {
      const { error: changePasswordError } =
        await authClient.changePassword(data);

      if (changePasswordError) throw changePasswordError;
      step.changePasswordSuccess = true;

      if (!requestRevokeSessions) return;

      const { error: revokeSessionsError } =
        await authClient.revokeOtherSessions();

      if (revokeSessionsError) throw revokeSessionsError;
      step.revokeSessionsSuccess = true;
    } catch (error) {
      console.error('Failed to change password', error);
    } finally {
      if (step.changePasswordSuccess) {
        toast.success('Password changed successfully');
        form.reset();
      }

      if (requestRevokeSessions && !step.revokeSessionsSuccess) {
        toast.error('Failed to logout other sessions');
      }
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className={className}>
      <FieldGroup>
        <Controller
          name="currentPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Current Password</FieldLabel>
              <PasswordInput
                {...field}
                id={field.name}
                placeholder="Current Password"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="newPassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>New Password</FieldLabel>
              <PasswordInput
                {...field}
                id={field.name}
                placeholder="New Password"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="revokeOtherSessions"
          control={form.control}
          render={({ field }) => (
            <Field orientation="horizontal">
              <Checkbox
                id={field.name}
                checked={field.value}
                onCheckedChange={field.onChange}
              />
              <FieldLabel htmlFor={field.name} className="font-normal">
                Log out other sessions
              </FieldLabel>
            </Field>
          )}
        />

        <Button type="submit" disabled={isSubmitting} className="w-fit">
          Change Password
        </Button>
      </FieldGroup>
    </form>
  );
};

export default ChangePasswordForm;
