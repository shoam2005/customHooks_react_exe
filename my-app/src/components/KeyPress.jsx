// סעיף 11: useKeyPress
import React from 'react';
import { useKeyPress } from '../hooks/useKeyPress';

export function KeyPressDemo() {
  const isShiftPressed = useKeyPress('Shift');
  const isEscapePressed = useKeyPress('Escape');

  return (
    <div>
      <h3>Key Press Demo</h3>
      <p>Is Shift Pressed: {isShiftPressed ? 'YES' : 'NO'}</p>
      <p>Is Escape Pressed: {isEscapePressed ? 'YES' : 'NO'}</p>
    </div>
  );
}