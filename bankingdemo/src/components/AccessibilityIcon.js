import React from 'react';
import './AccessibilityIcon.css';

const AccessibilityIcon = () => {
  return (
    <div className="accessibility-icon">
      <button 
        className="accessibility-button"
        aria-label="Accessibility options"
        title="Accessibility"
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="4" r="2" fill="white"/>
          <path 
            d="M12 6C8.69 6 6 8.69 6 12C6 15.31 8.69 18 12 18C15.31 18 18 15.31 18 12C18 8.69 15.31 6 12 6Z" 
            stroke="white" 
            strokeWidth="2" 
            fill="none"
          />
          <path 
            d="M12 10L8 14L12 18L16 14L12 10Z" 
            stroke="white" 
            strokeWidth="2" 
            fill="none"
          />
        </svg>
      </button>
    </div>
  );
};

export default AccessibilityIcon;