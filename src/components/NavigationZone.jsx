import React from 'react';
import '../styles/NavigationZone.css';

/**
 * Invisible clickable zones for navigating between stories
 * @param {string} side - 'left' or 'right'
 * @param {boolean} isDisabled - Whether navigation is disabled
 * @param {function} onClick - Handler for navigation
 */
function NavigationZone({ side, isDisabled, onClick }) {
  return (
    <button
      className={`story-nav-zone story-nav-${side}`}
      onClick={onClick}
      disabled={isDisabled}
      aria-label={side === 'left' ? 'Previous story' : 'Next story'}
    />
  );
}

export default NavigationZone;