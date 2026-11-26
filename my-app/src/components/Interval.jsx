// סעיף 7: useInterval

import React from 'react';
import { useState } from 'react';
import { useInterval } from '../hooks/useInterval';

export function Interval() {
  const [seconds, setSeconds] = useState(0);
  const { start, stop, isRunning } = useInterval(() => {
    setSeconds((s) => s + 1);
  }, 1000,true);

  return (
    <div>
      <h3>Interval </h3>
      <p>Timer: {seconds}s ({isRunning ? 'Running' : 'Stopped'})</p>
      <button onClick={start} disabled={isRunning}>Start</button>
      <button onClick={stop} disabled={!isRunning}>Stop</button>
    </div>
  );
}