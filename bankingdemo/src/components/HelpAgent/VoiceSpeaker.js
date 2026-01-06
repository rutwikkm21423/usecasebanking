import React, { useState, useEffect } from 'react';
import { useVoiceCall } from '../../contexts/VoiceCallContext';
import './VoiceSpeaker.css';

const VoiceSpeaker = () => {
  const { isConnected, isSpeaking, callDuration, formatTime, disconnectCall, isFormOpen } = useVoiceCall();
  const [isHovered, setIsHovered] = useState(false);
  const [showEndCall, setShowEndCall] = useState(true);

  useEffect(() => {
    // Show end call button immediately when connected
    if (isConnected) {
      setShowEndCall(true);
    }
  }, [isConnected]);

  // Hide speaker on main page when form is open
  if (!isConnected || isFormOpen) {
    return null;
  }

  return (
    <div
      className="voice-speaker-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`speaker-visualization ${isSpeaking ? 'speaking' : ''}`}>
        <div className="speaker-circle">
          <div className="speaker-center"></div>
          {isSpeaking && (
            <>
              <div className="audio-wave wave1"></div>
              <div className="audio-wave wave2"></div>
              <div className="audio-wave wave3"></div>
              <div className="audio-wave wave4"></div>
            </>
          )}
        </div>
      </div>
      
      <div className={`call-timer-display ${isHovered ? 'expanded' : ''}`}>
        <span className="timer-value">{formatTime(callDuration)}</span>
        <span className="timer-label">Call Duration</span>
      </div>
      
      <div className={`end-call-overlay ${isHovered ? 'expanded' : ''}`}>
        <button className="end-call-btn" onClick={disconnectCall}>
          <span className="end-call-icon">📞</span>
          <span className={`end-call-text ${isHovered ? 'visible' : ''}`}>End Call</span>
        </button>
      </div>
    </div>
  );
};

export default VoiceSpeaker;

