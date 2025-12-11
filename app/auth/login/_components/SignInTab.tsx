import SignInForm from '@/app/auth/login/_components/forms/SignInForm';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { authClient } from '@/lib/better-auth/auth-client';
import { SiGithub, SiDiscord } from 'react-icons/si';
import { toast } from 'sonner';

const SignInTab = () => {
  async function handleUsePasskey() {
    // TODO: handlePasskey
    console.log('handleUsePasskey');
  }

  async function handleOAuthSignIn(provider: 'github' | 'discord') {
    await authClient.signIn.social(
      {
        provider,
        callbackURL: '/',
        errorCallbackURL: '/auth/login',
      },
      {
        onError: ({ error }) => {
          toast.error(error.message || 'Failed to sign in');
        },
      }
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Sign In</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <SignInForm />
        <Button variant="outline" onClick={handleUsePasskey}>
          Use Passkey
        </Button>
      </CardContent>
      <Separator />
      <CardFooter>
        <div className="w-full grid grid-cols-2 gap-4">
          <Button variant="outline" onClick={() => handleOAuthSignIn('github')}>
            <SiGithub /> Github
          </Button>
          <Button
            variant="outline"
            onClick={() => handleOAuthSignIn('discord')}
          >
            <SiDiscord color="#5865F2" /> Discord
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default SignInTab;
