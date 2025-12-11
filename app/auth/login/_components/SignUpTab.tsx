import SignUpForm from '@/app/auth/login/_components/forms/SignUpForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SignUpTab = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Sign Up</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <SignUpForm />
      </CardContent>
    </Card>
  );
};

export default SignUpTab;
