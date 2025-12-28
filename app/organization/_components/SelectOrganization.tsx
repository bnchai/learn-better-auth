'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { authClient } from '@/lib/better-auth/auth-client';
import { useTransition } from 'react';
import { toast } from 'sonner';

const SelectOrganization = () => {
  const { data: session } = authClient.useSession();
  const { data: organizations, isPending: isLoadingOrganization } =
    authClient.useListOrganizations();

  const activeOrganizationId = session?.session.activeOrganizationId;

  const [isSetActivePending, startSetActiveTransition] = useTransition();

  const handleChangeActiveOrganization = (organizationId: string) => {
    startSetActiveTransition(async () => {
      await authClient.organization.setActive(
        { organizationId },
        {
          onError: () => {
            toast.error('Failed to switch organization');
          },
        }
      );
    });
  };

  return (
    <Select
      disabled={isLoadingOrganization || isSetActivePending}
      value={activeOrganizationId ?? ''}
      onValueChange={handleChangeActiveOrganization}
    >
      <SelectTrigger className="w-full" suppressHydrationWarning>
        <SelectValue placeholder={session ? 'Select an organization' : ''} />
      </SelectTrigger>
      <SelectContent>
        {organizations?.map((organization) => (
          <SelectItem key={organization.id} value={organization.id}>
            {organization.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default SelectOrganization;
