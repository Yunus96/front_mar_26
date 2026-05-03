import React from 'react';
import '../styles/ProgressBar.css';

/**
 * Displays progress bars for multiple stories
 * @param {number} currentIndex - Currently viewing story index
 * @param {number} totalStories - Total number of stories
 * @param {number} progress - Progress of current story (0-100)
 */
function ProgressBar({ currentIndex, totalStories, progress }) {
  return (
    <div className="progress-bars">
      {Array.from({ length: totalStories }).map((_, idx) => (
        <div
          key={idx}
          className={`progress-bar ${idx < currentIndex ? 'completed' : idx === currentIndex ? 'active' : ''}`}
        >
          <div
            className="progress-fill"
            style={{
              width: idx === currentIndex ? `${progress}%` : idx < currentIndex ? '100%' : '0%',
            }}
          />
        </div>
      ))}
    </div>
  );
}

export default ProgressBar;