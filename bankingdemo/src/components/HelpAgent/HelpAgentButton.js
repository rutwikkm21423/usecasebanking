import React, { useState, useEffect } from 'react';
import { useVoiceCall } from '../../contexts/VoiceCallContext';
import './HelpAgentButton.css';
import HelpAgentModal from './HelpAgentModal';

const HelpAgentButton = () => {
  const { isConnected, connectCall, setSpeaking } = useVoiceCall();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [agentType, setAgentType] = useState(null); // 'voice' or 'chat'
  const [isConnecting, setIsConnecting] = useState(false);

  // Hide button when voice call is connected
  if (isConnected) {
    return (
      <>
        {isModalOpen && <HelpAgentModal onClose={() => setIsModalOpen(false)} agentType={agentType} />}
      </>
    );
  }

  const openModal = (type) => {
    if (type === 'voice') {
      // Directly connect voice agent without modal
      setIsConnecting(true);
      // Simulate connection delay
      setTimeout(() => {
        connectCall();
        setIsConnecting(false);
      }, 2000);
    } else {
      // Open modal for chat
      setAgentType(type);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setAgentType(null);
  };

  return (
    <>
      <div 
        className="help-agent-container"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button className="help-agent-button">
          <span className="button-icon">🎤</span>
          <span className="button-text">Help via Agent</span>
        </button>
        
        {isHovered && (
          <div className="help-agent-menu">
            <button 
              className="menu-option chat-option"
              onClick={() => openModal('chat')}
            >
              <span className="option-icon">💬</span>
              <span className="option-text">
                <span className="option-title">Chat with Agent</span>
                <span className="option-subtitle">Text-based assistance</span>
              </span>
            </button>
            <button 
              className="menu-option voice-option"
              onClick={() => openModal('voice')}
              disabled={isConnecting}
            >
              <span className="option-icon">🎤</span>
              <span className="option-text">
                <span className="option-title">Voice Banking Agent</span>
                <span className="option-subtitle">Voice-based assistance</span>
              </span>
            </button>
          </div>
        )}
      </div>
      {isModalOpen && <HelpAgentModal onClose={closeModal} agentType={agentType} />}
    </>
  );
};

export default HelpAgentButton;