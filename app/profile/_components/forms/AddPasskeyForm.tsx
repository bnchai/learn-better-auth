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
import { toast } from 'sonner';

const addPasskeySchema = z.object({
  name: z.string().min(1, 'Name is required'),
});

const AddPasskeyForm = ({
  className,
  onSuccess,
}: {
  className?: string;
  onSuccess?: () => void;
}) => {
  const form = useForm<z.infer<typeof addPasskeySchema>>({
    resolver: zodResolver(addPasskeySchema),
    defaultValues: {
      name: '',
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  const onSubmit = async (data: z.infer<typeof addPasskeySchema>) => {
    await authClient.passkey.addPasskey(
      { name: data.name },
      {
        onSuccess: () => {
          toast.success('Add passkey successfully');
          onSuccess?.();
        },
        onError: () => {
          toast.error('Failed to add passkey');
        },
      }
    );
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className={className}>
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

        <Button type="submit" disabled={isSubmitting}>
          Add Passkey
        </Button>
      </FieldGroup>
    </form>
  );
};

export default AddPasskeyForm;
