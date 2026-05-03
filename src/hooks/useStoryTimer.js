import { useEffect, useRef, useState } from 'react';

/**
 * Manages story auto-advance timer and progress tracking
 * @param {number} duration - Story duration in milliseconds
 * @param {function} onComplete - Callback when story duration completes
 * @returns {number} Progress percentage (0-100)
 */
export function useStoryTimer(duration, onComplete) {
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    setProgress(0);

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        const increment = 100 / (duration / 100);
        const newProgress = prev + increment;

        if (newProgress >= 100) {
          clearInterval(timerRef.current);
          onComplete?.();
          return 100;
        }
        return newProgress;
      });
    }, 100);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [duration, onComplete]);

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  return { progress, clearTimer };
}