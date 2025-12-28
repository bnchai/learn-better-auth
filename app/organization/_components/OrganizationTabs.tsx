'use client';

import MembersTab from '@/app/organization/_components/MembersTab';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { authClient } from '@/lib/better-auth/auth-client';

const OrganizationTabs = () => {
  const { data: session } = authClient.useSession();
  const activeOrganizationId = session?.session.activeOrganizationId;

  return (
    <Tabs defaultValue="members">
      <TabsList className="w-full">
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="invitations">Invitations</TabsTrigger>
        <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
      </TabsList>
      <TabsContent value="members">
        <MembersTab organizationId={activeOrganizationId} />
      </TabsContent>
      <TabsContent value="invitations">Invitations</TabsContent>
      <TabsContent value="subscriptions">Subscriptions</TabsContent>
    </Tabs>
  );
};

export default OrganizationTabs;
