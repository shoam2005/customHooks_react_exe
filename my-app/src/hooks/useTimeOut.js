import { useState, useEffect, useRef, useCallback } from 'react';

export function useTimeout(callback, delayMs, initialEnabled ) {
  const [isScheduled, setIsScheduled] = useState(initialEnabled);
  const savedCallback = useRef(callback);
  const timerRef = useRef(null);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setIsScheduled(false);
  }, []);

  const start = useCallback(() => {
    cancel();
    setIsScheduled(true);
  }, [cancel]);

  useEffect(() => {
    if (!isScheduled || delayMs === null) return;

    timerRef.current = setTimeout(() => {
      savedCallback.current();
      setIsScheduled(false);
    }, delayMs);

    return () => clearTimeout(timerRef.current);
  }, [delayMs, isScheduled]);

  return { start, cancel, isScheduled };
}