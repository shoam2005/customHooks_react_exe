// סעיף 10: useWindowSize
import React from 'react';
import { useWindowSize } from '../hooks/useWindowsize';
export function WindowSize() {
  const { width, height } = useWindowSize();

  return (
    <div>
      <h3>Window Size Demo</h3>
      <p>Width: {width}px | Height: {height}px</p>
    </div>
  );
}