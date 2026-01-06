import React, { useEffect, useState } from 'react';
import { useVoiceCall } from '../../contexts/VoiceCallContext';
import './HelpAgentModal.css';

const HelpAgentModal = ({ onClose, agentType = 'voice' }) => {
  const { connectCall, disconnectCall, setSpeaking, isSpeaking } = useVoiceCall();
  const [callState, setCallState] = useState('idle'); // idle, calling, connected, ended
  const [isMuted, setIsMuted] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [chatMessages, setChatMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');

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

  useEffect(() => {
    // Simulate speaking when connected to voice agent
    if (callState === 'connected' && agentType === 'voice') {
      // Start speaking after 1 second of connection
      const speakTimer = setTimeout(() => {
        setSpeaking(true);
      }, 1000);

      // Simulate speaking pattern: speak for 4 seconds, pause for 2 seconds
      const speakingInterval = setInterval(() => {
        setSpeaking(true);
        setTimeout(() => {
          setSpeaking(false);
        }, 4000);
      }, 6000);

      return () => {
        clearTimeout(speakTimer);
        clearInterval(speakingInterval);
      };
    } else {
      setSpeaking(false);
    }
  }, [callState, agentType, setSpeaking]);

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
      connectCall(); // Connect globally
      // Close modal after connection so speaker is visible on page
      setTimeout(() => {
        onClose();
      }, 500);
      // Here you would initialize your voice agent connection
      // Example: initializeVoiceAgent();
    }, 2000);
  };

  const handleEndCall = () => {
    setCallState('ended');
    disconnectCall(); // Disconnect globally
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

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    // Add user message
    setChatMessages(prev => [...prev, { type: 'user', text: inputMessage }]);
    setInputMessage('');
    
    // Simulate agent response
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        type: 'agent', 
        text: 'Thank you for your message. How can I assist you with your banking needs today?' 
      }]);
    }, 1000);
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-container">
        <div className="modal-header">
          <h2 className="modal-title">
            {agentType === 'chat' ? 'Chat Agent' : 'Voice Banking Agent'}
          </h2>
          {callState === 'idle' && (
            <button className="modal-close-button" onClick={onClose} aria-label="Close modal">
              ×
            </button>
          )}
        </div>
        <div className="modal-content">
          <div className="agent-avatar">
            {callState === 'connected' && agentType === 'voice' ? (
              <div className={`speaker-container ${isSpeaking ? 'speaking' : ''}`}>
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
            ) : (
              <div className={`avatar-circle ${callState === 'calling' ? 'ringing' : ''}`}>
                <span className="avatar-icon">
                  {callState === 'idle' && '📞'}
                  {callState === 'calling' && '📞'}
                  {callState === 'ended' && '📞'}
                </span>
              </div>
            )}
            <p className="agent-name">
              {agentType === 'chat' ? 'Banking Chat Assistant' : 'Banking Voice Assistant'}
            </p>
            {callState === 'connected' && (
              <p className="call-status connected">
                {isSpeaking ? 'Speaking...' : 'Connected'}
              </p>
            )}
            {callState === 'calling' && (
              <p className="call-status calling">Connecting...</p>
            )}
            {callState === 'ended' && (
              <p className="call-status ended">Call Ended</p>
            )}
          </div>

          <div className="voice-controls">
            {callState === 'idle' && agentType === 'voice' && (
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
            
            {callState === 'idle' && agentType === 'chat' && (
              <div className="chat-idle-state">
                <p className="welcome-message">
                  Start a conversation with our chat assistant for instant help with your banking needs.
                </p>
                <div className="chat-container">
                  <div className="chat-messages">
                    {chatMessages.length === 0 ? (
                      <div className="chat-placeholder">
                        <p>Start chatting with our agent...</p>
                      </div>
                    ) : (
                      chatMessages.map((msg, idx) => (
                        <div key={idx} className={`chat-message ${msg.type}`}>
                          <p>{msg.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="chat-input-container">
                    <input
                      type="text"
                      className="chat-input"
                      placeholder="Type your message..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && inputMessage.trim()) {
                          handleSendMessage();
                        }
                      }}
                    />
                    <button 
                      className="send-button"
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim()}
                    >
                      <span>Send</span>
                    </button>
                  </div>
                </div>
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