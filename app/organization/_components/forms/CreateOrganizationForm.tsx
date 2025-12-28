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
import { createSlug } from '@/lib/utils';
import { DialogClose, DialogFooter } from '@/components/ui/dialog';

const createOrganizationSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
});

const CreateOrganizationForm = ({
  type = 'default',
  onSuccess,
}: {
  type?: 'default' | 'dialog';
  onSuccess?: () => void;
}) => {
  const form = useForm<z.infer<typeof createOrganizationSchema>>({
    resolver: zodResolver(createOrganizationSchema),
    defaultValues: {
      name: '',
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(data: z.infer<typeof createOrganizationSchema>) {
    const slug = createSlug(data.name);
    await authClient.organization.create(
      {
        name: data.name,
        slug,
      },
      {
        onSuccess: () => onSuccess?.(),
        onError: ({ error }) => {
          toast.error(error.message || 'Failed to create organization');
        },
      }
    );
  }

  const submitButton = (
    <Button type="submit" disabled={isSubmitting}>
      {isSubmitting ? 'Creating...' : 'Create'}
    </Button>
  );

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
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

        {type === 'default' && submitButton}
        {type === 'dialog' && (
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            {submitButton}
          </DialogFooter>
        )}
      </FieldGroup>
    </form>
  );
};

export default CreateOrganizationForm;
