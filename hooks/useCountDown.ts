'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export const useCountDown = (
  seconds: number,
  options?: {
    autoStart?: boolean;
  }
) => {
  const { autoStart = true } = options ?? {};

  const [count, setCount] = useState(seconds);
  const timerRef = useRef<NodeJS.Timeout>(null);

  const cancel = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const start = useCallback(() => {
    cancel();
    setCount(seconds);
    timerRef.current = setInterval(() => {
      setCount((count) => {
        if (count > 0) return count - 1;
        else cancel();
        return count;
      });
    }, 1000);
  }, [seconds, cancel]);

  useEffect(() => {
    if (autoStart) start();

    return () => cancel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    count,
    start,
  };
};
