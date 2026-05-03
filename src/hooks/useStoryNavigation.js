import { useCallback } from 'react';

/**
 * Manages story navigation (next/previous)
 * @param {number} currentIndex - Current story index
 * @param {number} totalStories - Total number of stories
 * @param {function} onNavigate - Callback with new index
 * @param {function} onBoundary - Callback when reaching boundary (first/last)
 * @returns {object} Navigation handlers
 */
export function useStoryNavigation(currentIndex, totalStories, onNavigate, onBoundary) {
  const goToPrevious = useCallback(() => {
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1);
    } else {
      onBoundary?.('start');
    }
  }, [currentIndex, onNavigate, onBoundary]);

  const goToNext = useCallback(() => {
    if (currentIndex < totalStories - 1) {
      onNavigate(currentIndex + 1);
    } else {
      onBoundary?.('end');
    }
  }, [currentIndex, totalStories, onNavigate, onBoundary]);

  const canGoToPrevious = currentIndex > 0;
  const canGoToNext = currentIndex < totalStories - 1;

  return {
    goToPrevious,
    goToNext,
    canGoToPrevious,
    canGoToNext,
  };
}