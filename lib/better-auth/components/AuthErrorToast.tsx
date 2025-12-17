'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useEffectEvent } from 'react';
import { toast } from 'sonner';

const AuthErrorToast = ({ message }: { message?: string }) => {
  const searchParams = useSearchParams();
  const isError = searchParams.has('error');

  const onError = useEffectEvent(() => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete('error');

    setTimeout(() => {
      window.history.replaceState(null, '', `?${newSearchParams.toString()}`);
      toast.error(message || 'Something went wrong');
    });
  });

  useEffect(() => {
    if (isError) onError();
  }, [isError]);

  return null;
};

export default AuthErrorToast;
