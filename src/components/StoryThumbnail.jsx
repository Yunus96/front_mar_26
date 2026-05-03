import React from 'react';
import '../styles/StoryThumbnail.css';

/**
 * Displays a single story thumbnail
 */
function StoryThumbnail({ story, isActive, onClick }) {
  const handleClick = () => {
    onClick(story.id);
  };

  return (
    <button
      className={`story-thumbnail ${isActive ? 'active' : ''}`}
      onClick={handleClick}
      aria-label={`View story from ${story.user}`}
    >
      <div className="thumbnail-avatar">{story.avatar}</div>
      <p className="thumbnail-name">{story.user.split('_')[0]}</p>
    </button>
  );
}

export default StoryThumbnail;