'use client';

import { RevokeSessionButton } from '@/app/profile/_components/RevokeSessionButton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Session } from '@/lib/better-auth/auth-client';
import { getBrowserNameByUA } from '@/lib/utils';
import { MonitorIcon, SmartphoneIcon } from 'lucide-react';
import { UAParser } from 'ua-parser-js';

const SessionCard = ({
  session,
  isCurrentSession,
}: {
  session: Session;
  isCurrentSession?: boolean;
}) => {
  const ua = UAParser(session.userAgent ?? undefined);
  const browserName = getBrowserNameByUA(ua);
  const DeviceIcon = ua.device.is('mobile') ? SmartphoneIcon : MonitorIcon;

  const formatDate = (date: Date) => {
    return date.toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <Card className="px-6 flex-row items-center gap-2">
      <div className="flex-1 space-y-4">
        <CardHeader className="px-0">
          <div className="flex flex-col sm:flex-row justify-between gap-3">
            <CardTitle>{browserName}</CardTitle>
            {isCurrentSession && (
              <Badge className="py-1">Current Session</Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="px-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-4">
              <DeviceIcon className="size-8" />
              <div className="text-sm text-muted-foreground">
                <p>Created: {formatDate(session.createdAt)}</p>
                <p>Expires: {formatDate(session.expiresAt)}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </div>
      {!isCurrentSession && <RevokeSessionButton token={session.token} />}
    </Card>
  );
};

export default SessionCard;
