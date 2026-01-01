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
import { DialogClose, DialogFooter } from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const inviteUserSchema = z.object({
  email: z.email('Invalid email address'),
  role: z.enum(['member', 'admin'], 'Invalid role'),
});

const InviteUserForm = ({
  organizationId,
  type = 'dialog',
  onSuccess,
}: {
  organizationId: string;
  type: 'dialog';
  onSuccess?: () => void;
}) => {
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof inviteUserSchema>>({
    resolver: zodResolver(inviteUserSchema),
    defaultValues: {
      email: '',
      role: 'member',
    },
  });

  const { mutate, isPending: isSubmitting } = useMutation({
    mutationFn: (data: z.infer<typeof inviteUserSchema>) => {
      return authClient.organization.inviteMember(
        {
          email: data.email,
          role: data.role,
        },
        { throw: true }
      );
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['organizations', organizationId, 'invitations'],
        exact: true,
      });
      onSuccess?.();
    },
    onError: () => {
      toast.error('Failed to invite user');
    },
  });

  async function onSubmit(data: z.infer<typeof inviteUserSchema>) {
    mutate(data);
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
                placeholder="Email"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Role</FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  className="w-full"
                >
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {type === 'dialog' && (
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={isSubmitting}>
              Invite
            </Button>
          </DialogFooter>
        )}
      </FieldGroup>
    </form>
  );
};

export default InviteUserForm;
