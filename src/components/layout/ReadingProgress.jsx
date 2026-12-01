import React from 'react';

export function ReadingProgress({ progress }) {
  return (
    <div className="reading-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
