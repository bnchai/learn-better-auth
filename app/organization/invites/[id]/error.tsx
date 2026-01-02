'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const isApiError = error.name === 'APIError';
  const message = isApiError ? error.message : 'Something went wrong';

  const handleReset = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return (
    <main className="my-6 px-4 max-w-lg mx-auto">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Error</CardTitle>
          <CardDescription className="text-base">{message}</CardDescription>
        </CardHeader>
        <CardFooter className="justify-center">
          {isApiError ? (
            <Button asChild>
              <Link href="/">Go Back</Link>
            </Button>
          ) : (
            <Button disabled={isPending} onClick={handleReset}>
              Try again
            </Button>
          )}
        </CardFooter>
      </Card>
    </main>
  );
}
