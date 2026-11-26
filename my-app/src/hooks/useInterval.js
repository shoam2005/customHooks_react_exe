import { useState, useEffect, useRef } from 'react';
export function useInterval(callback,intervalms,enabled){


  const [isRunning, setIsRunning] = useState(enabled);
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!isRunning || intervalms === null) return;

    const id = setInterval(() => savedCallback.current(), intervalms);
    return () => clearInterval(id);
  }, [intervalms, isRunning]);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);

  return { start, stop, isRunning };

}