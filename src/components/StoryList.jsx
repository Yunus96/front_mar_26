import React, { useRef } from 'react';
import StoryThumbnail from './StoryThumbnail';
import '../styles/StoryList.css';

/**
 * Horizontal scrollable list of story thumbnails
 */
function StoryList({ stories, selectedId, onSelectStory }) {
  const scrollContainerRef = useRef(null);

  return (
    <div className="story-list">
      <h2 className="story-list-title">Stories</h2>
      <div className="stories-scroll-container" ref={scrollContainerRef}>
        {stories.map((story) => (
          <StoryThumbnail
            key={story.id}
            story={story}
            isActive={selectedId === story.id}
            onClick={onSelectStory}
          />
        ))}
      </div>
    </div>
  );
}

export default StoryList;