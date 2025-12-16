import { RevokeOtherSessionsButton } from '@/app/profile/_components/RevokeSessionButton';
import SessionCard from '@/app/profile/_components/SessionCard';
import { Card, CardContent } from '@/components/ui/card';
import { auth, Session } from '@/lib/better-auth/auth';
import { headers } from 'next/headers';

const SessionsTab = async ({ currentSession }: { currentSession: Session }) => {
  const sessions = await auth.api.listSessions({
    headers: await headers(),
  });

  const otherSession = sessions.filter(
    (session) => session.id !== currentSession.id
  );

  return (
    <Card>
      <CardContent>
        <div className="space-y-4">
          <h3 className="font-semibold">Current Session</h3>
          <SessionCard session={currentSession} isCurrentSession />
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Other Active Sessions</h3>
            <RevokeOtherSessionsButton />
          </div>
          <div className="space-y-4">
            {otherSession.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No other active sessions
                </CardContent>
              </Card>
            )}
            {otherSession.map((session) => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SessionsTab;
