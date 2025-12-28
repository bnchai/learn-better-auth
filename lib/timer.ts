export const delay = async (
  ms: number,
  options?: { signal?: AbortSignal; onTimeout?: () => void }
) => {
  return new Promise<void>((resolve, reject) => {
    const { signal, onTimeout } = options ?? {};

    if (signal?.aborted) return reject(signal.reason);

    const timer = setTimeout(() => {
      cleanup();
      resolve();
      onTimeout?.();
    }, ms);

    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };

    const cleanup = () => signal?.removeEventListener('abort', onAbort);

    signal?.addEventListener('abort', onAbort, { once: true });
  }).catch(() => {});
};
