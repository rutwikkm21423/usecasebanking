import React, { useEffect, useState } from 'react';
import './HelpAgentModal.css';

const HelpAgentModal = ({ onClose }) => {
  const [callState, setCallState] = useState('idle'); // idle, calling, connected, ended
  const [isMuted, setIsMuted] = useState(false);
  const [callDuration, setCallDuration] = useState(0);

  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    let interval = null;
    if (callState === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [callState]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && callState === 'idle') {
      onClose();
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCallAgent = async () => {
    setCallState('calling');
    
    // Simulate calling - replace with actual API call
    setTimeout(() => {
      setCallState('connected');
      // Here you would initialize your voice agent connection
      // Example: initializeVoiceAgent();
    }, 2000);
  };

  const handleEndCall = () => {
    setCallState('ended');
    // Here you would disconnect the voice agent
    // Example: disconnectVoiceAgent();
    
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
    // Here you would toggle mute on the voice agent
    // Example: toggleMute(!isMuted);
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-container">
        <div className="modal-header">
          <h2 className="modal-title">Voice Agent</h2>
          {callState === 'idle' && (
            <button className="modal-close-button" onClick={onClose} aria-label="Close modal">
              ×
            </button>
          )}
        </div>
        <div className="modal-content">
          <div className="agent-avatar">
            <div className={`avatar-circle ${callState === 'connected' ? 'pulsing' : ''} ${callState === 'calling' ? 'ringing' : ''}`}>
              <span className="avatar-icon">
                {callState === 'idle' && '📞'}
                {callState === 'calling' && '📞'}
                {callState === 'connected' && '🎤'}
                {callState === 'ended' && '📞'}
              </span>
            </div>
            <p className="agent-name">Banking Voice Assistant</p>
            {callState === 'connected' && (
              <p className="call-status connected">Connected</p>
            )}
            {callState === 'calling' && (
              <p className="call-status calling">Connecting...</p>
            )}
            {callState === 'ended' && (
              <p className="call-status ended">Call Ended</p>
            )}
          </div>

          <div className="voice-controls">
            {callState === 'idle' && (
              <div className="call-idle-state">
                <p className="welcome-message">
                  Connect with our voice assistant for instant help with your banking needs.
                </p>
                <button className="call-agent-button" onClick={handleCallAgent}>
                  <span className="call-icon">📞</span>
                  <span>Call Agent</span>
                </button>
              </div>
            )}

            {callState === 'calling' && (
              <div className="call-calling-state">
                <p className="calling-message">Connecting to agent...</p>
                <div className="calling-animation">
                  <div className="ring"></div>
                  <div className="ring"></div>
                  <div className="ring"></div>
                </div>
              </div>
            )}

            {callState === 'connected' && (
              <div className="call-connected-state">
                <div className="call-timer">
                  <span className="timer-label">Call Duration</span>
                  <span className="timer-value">{formatTime(callDuration)}</span>
                </div>
                <div className="call-controls">
                  <button 
                    className={`control-button mute-button ${isMuted ? 'active' : ''}`}
                    onClick={handleMuteToggle}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    <span className="control-icon">
                      {isMuted ? '🔇' : '🎤'}
                    </span>
                    <span className="control-label">{isMuted ? 'Unmute' : 'Mute'}</span>
                  </button>
                  <button 
                    className="control-button end-call-button"
                    onClick={handleEndCall}
                    aria-label="End Call"
                  >
                    <span className="control-icon">📞</span>
                    <span className="control-label">End Call</span>
                  </button>
                </div>
              </div>
            )}

            {callState === 'ended' && (
              <div className="call-ended-state">
                <p className="ended-message">Thank you for using our voice assistant!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpAgentModal;