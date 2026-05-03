import React from 'react';
import '../styles/StoryHeader.css';

/**
 * Displays story header with user info
 */
function StoryHeader({ story, onMenuClick }) {
  return (
    <div className="story-header">
      <div className="story-user-info">
        <span className="story-avatar">{story.avatar}</span>
        <div className="story-meta">
          <p className="story-username">{story.user}</p>
          <p className="story-timestamp">{story.timestamp}</p>
        </div>
      </div>
      <button
        className="story-menu"
        onClick={onMenuClick}
        aria-label="More options"
      >
        ⋯
      </button>
    </div>
  );
}

export default StoryHeader;