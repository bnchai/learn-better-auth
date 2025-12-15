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
import { authClient, User } from '@/lib/better-auth/auth-client';
import { toast } from 'sonner';
import { DatePicker } from '@/components/DatePicker';
import { useRouter } from 'next/navigation';
import UpdateEmailDialog from '@/app/profile/_components/UpdateEmailDialog';

const updateProfileSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  birthday: z.date('Birthday is required'),
});

const UpdateProfileForm = ({
  user,
  className,
}: {
  user: User;
  className?: string;
}) => {
  const router = useRouter();
  const form = useForm<z.infer<typeof updateProfileSchema>>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      name: user.name,
      birthday: user.birthday,
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(data: z.infer<typeof updateProfileSchema>) {
    await authClient.updateUser(
      {
        name: data.name,
        birthday: data.birthday,
      },
      {
        onSuccess: () => {
          toast.success('Profile updated successfully');
          router.refresh();
        },
        onError: ({ error }) => {
          toast.error(error.message || 'Failed to update profile');
        },
      }
    );
  }

  return (
    <form onSubmit={(e) => e.preventDefault()} className={className}>
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Name</FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder="Name"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Field>
          <FieldContent className="flex flex-row items-center gap-2 justify-between">
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <UpdateEmailDialog user={user} />
          </FieldContent>
          <Input id="email" type="email" value={user.email} disabled />
        </Field>
        <Controller
          name="birthday"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Birthday</FieldLabel>
              <DatePicker
                disabled={field.disabled}
                value={field.value}
                onChange={field.onChange}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          onClick={form.handleSubmit(onSubmit)}
          className="w-fit"
        >
          Update Profile
        </Button>
      </FieldGroup>
    </form>
  );
};

export default UpdateProfileForm;
