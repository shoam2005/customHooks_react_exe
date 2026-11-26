// סעיף 8: useTimeout
import React, { useState } from 'react';
import { useTimeout } from '../hooks/useTimeOut';
export function TimeoutDemo() {
  const [message, setMessage] = useState('Waiting...');
  const { start, cancel, isScheduled } = useTimeout(() => {
    setMessage('Executed after 3 seconds!');
  }, 3000, false);

  const handleStart = () => {
    setMessage('Timer started...');
    start();
  };

  return (
    <div>
      <h3>Timeout Demo</h3>
      <p>Status: {message}</p>
      <p>Scheduled: {isScheduled ? 'Yes' : 'No'}</p>
      <button onClick={handleStart}>Start (3s)</button>
      <button onClick={cancel}>Cancel</button>
    </div>
  );
}