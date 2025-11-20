import React, { useState } from 'react';
import './HelpAgentButton.css';
import HelpAgentModal from './HelpAgentModal';

const HelpAgentButton = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <button className="help-agent-button" onClick={openModal}>
        <span className="button-icon">🎤</span>
        <span className="button-text">Help via Agent</span>
      </button>
      {isModalOpen && <HelpAgentModal onClose={closeModal} />}
    </>
  );
};

export default HelpAgentButton;