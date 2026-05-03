import React, { useMemo } from 'react';
import ProgressBar from './ProgressBar';
import StoryHeader from './StoryHeader';
import NavigationZone from './NavigationZone';
import { useStoryTimer } from '../hooks/useStoryTimer';
import { useStoryNavigation } from '../hooks/useStoryNavigation';
import '../styles/StoryViewer.css';

/**
 * Fullscreen story viewer with auto-advance and manual navigation
 */
function StoryViewer({
  story,
  storyIndex,
  totalStories,
  onNavigate,
  onClose,
  onMenuClick,
}) {
  const { progress, clearTimer } = useStoryTimer(story.duration, () => {
    handleNext();
  });

  const { goToPrevious, goToNext, canGoToPrevious, canGoToNext } =
    useStoryNavigation(storyIndex, totalStories, (newIndex) => {
      clearTimer();
      onNavigate(newIndex);
    });

  const handleNext = () => {
    if (canGoToNext) {
      goToNext();
    } else {
      onClose();
    }
  };

  const handlePrevious = () => {
    if (canGoToPrevious) {
      goToPrevious();
    } else {
      onClose();
    }
  };

  const displayTime = useMemo(() => {
    const remainingTime = ((100 - progress) / 100) * 5;
    return Math.max(0, Math.ceil(remainingTime));
  }, [progress]);

  return (
    <div className="story-viewer-container">
      <ProgressBar
        currentIndex={storyIndex}
        totalStories={totalStories}
        progress={progress}
      />

      <div
        className="story-image"
        style={{
          background: story.image,
        }}
      >
        <StoryHeader story={story} onMenuClick={onMenuClick} />

        <NavigationZone
          side="left"
          isDisabled={!canGoToPrevious}
          onClick={handlePrevious}
        />

        <NavigationZone
          side="right"
          isDisabled={!canGoToNext}
          onClick={handleNext}
        />

        <div className="story-footer">
          <p className="story-timer">Next in {displayTime}s</p>
        </div>
      </div>

      <div className="story-counter">
        {storyIndex + 1} / {totalStories}
      </div>

      <button
        className="close-button"
        onClick={onClose}
        aria-label="Close story"
      >
        ✕
      </button>
    </div>
  );
}

export default StoryViewer;