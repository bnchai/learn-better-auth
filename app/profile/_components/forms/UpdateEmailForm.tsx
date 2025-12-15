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
import { authClient, User } from '@/lib/better-auth/auth-client';
import { toast } from 'sonner';
import { Ref, useCallback, useState } from 'react';

export interface UpdateEmailFormHandle {
  submit: () => void;
}

const updateEmailSchema = z.object({
  email: z.email('Invalid Email Address'),
});

const UpdateEmailForm = ({
  user,
  className,
  showSubmitButton = true,
  ref,
  onSubmit: onSubmitCallback,
  onSuccess,
  onError,
}: {
  user: User;
  className?: string;
  showSubmitButton?: boolean;
  ref?: Ref<HTMLFormElement>; // ref?: Ref<UpdateEmailFormHandle>;
  onSubmit?: () => void;
  onSuccess?: (email: string) => void;
  onError?: (error: string) => void;
}) => {
  const form = useForm<z.infer<typeof updateEmailSchema>>({
    resolver: zodResolver(updateEmailSchema),
    defaultValues: {
      email: user.email,
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = useCallback(
    async (data: z.infer<typeof updateEmailSchema>) => {
      onSubmitCallback?.();

      await authClient.changeEmail(
        {
          newEmail: data.email,
        },
        {
          onSuccess: () => {
            toast.success('Success ', {
              description: 'Please confirm your new email address',
            });
            setIsSubmitted(true);
            onSuccess?.(data.email);
          },
          onError: ({ error }) => {
            const message = error.message || 'Failed to update email';
            toast.error(message);
            onError?.(message);
          },
        }
      );
    },
    [onSubmitCallback, onSuccess, onError]
  );

  // useImperativeHandle(ref, () => {
  //   return {
  //     submit() {
  //       form.handleSubmit(onSubmit)();
  //     },
  //   };
  // }, [form, onSubmit]);

  const isDisabled = isSubmitting || isSubmitted;

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className={className}
      ref={ref}
    >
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
                placeholder="Email address"
                aria-invalid={fieldState.invalid}
                disabled={isDisabled}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {showSubmitButton && (
          <Button type="submit" disabled={isDisabled}>
            Update Email
          </Button>
        )}
      </FieldGroup>
    </form>
  );
};

export default UpdateEmailForm;
