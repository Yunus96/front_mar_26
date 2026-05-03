import React, { useState } from 'react';
import StoryList from './components/StoryList';
import StoryViewer from './components/StoryViewer';
import { STORIES_DATA } from './data/stories';
import './styles/App.css';

/**
 * Main app component for Instagram Stories feature
 * Manages story selection and view modes
 */
function App() {
  const [selectedStoryId, setSelectedStoryId] = useState(STORIES_DATA[0].id);
  const [isViewingStory, setIsViewingStory] = useState(false);

  const currentStoryIndex = STORIES_DATA.findIndex(
    (s) => s.id === selectedStoryId
  );
  const currentStory = STORIES_DATA[currentStoryIndex];

  const handleSelectStory = (storyId) => {
    setSelectedStoryId(storyId);
    setIsViewingStory(true);
  };

  const handleNavigateToIndex = (newIndex) => {
    setSelectedStoryId(STORIES_DATA[newIndex].id);
  };

  const handleCloseStory = () => {
    setIsViewingStory(false);
  };

  const handleMenuClick = () => {
    // Future: add menu functionality (report, mute, etc.)
    console.log('Menu clicked for story:', currentStory.user);
  };

  return (
    <div className="app">
      {!isViewingStory ? (
        <StoryList
          stories={STORIES_DATA}
          selectedId={selectedStoryId}
          onSelectStory={handleSelectStory}
        />
      ) : (
        <div className="story-viewer-wrapper">
          <StoryViewer
            story={currentStory}
            storyIndex={currentStoryIndex}
            totalStories={STORIES_DATA.length}
            onNavigate={handleNavigateToIndex}
            onClose={handleCloseStory}
            onMenuClick={handleMenuClick}
          />
        </div>
      )}
    </div>
  );
}

export default App;