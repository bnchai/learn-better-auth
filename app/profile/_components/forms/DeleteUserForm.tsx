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
  AlertDialogCancel,
  AlertDialogFooter,
} from '@/components/ui/alert-dialog';

const deleteUserSchema = z.object({
  password: z.string().min(8, 'Password should be at least 8 characters'),
});

const DeleteUserForm = ({
  isAlertDialog,
  className,
}: {
  isAlertDialog?: boolean;
  className?: string;
}) => {
  const router = useRouter();

  const form = useForm<z.infer<typeof deleteUserSchema>>({
    resolver: zodResolver(deleteUserSchema),
    defaultValues: {
      password: '',
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(data: z.infer<typeof deleteUserSchema>) {
    await authClient.deleteUser(
      {
        password: data.password,
      },
      {
        onSuccess: () => {
          toast.success('Delete user successfully');
          router.push('/');
        },
        onError: ({ error }) => {
          toast.error(error.message || 'Failed to delete user');
        },
      }
    );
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

        {isAlertDialog ? (
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button
              type="submit"
              variant="destructive"
              disabled={isSubmitting}
              className="text-white"
            >
              Delete User Permanently
            </Button>
          </AlertDialogFooter>
        ) : (
          <Button
            type="submit"
            variant="destructive"
            disabled={isSubmitting}
            className="w-fit"
          >
            Delete User Permanently
          </Button>
        )}
      </FieldGroup>
    </form>
  );
};

export default DeleteUserForm;
