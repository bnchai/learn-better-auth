'use client';

import UpdateProfileForm from '@/app/profile/_components/forms/UpdateProfileForm';
import { Card, CardContent } from '@/components/ui/card';
import { User } from '@/lib/better-auth/auth-client';

const ProfileTab = ({ user }: { user: User }) => {
  return (
    <Card>
      <CardContent>
        <UpdateProfileForm user={user} className="max-w-lg mx-auto" />
      </CardContent>
    </Card>
  );
};

export default ProfileTab;
