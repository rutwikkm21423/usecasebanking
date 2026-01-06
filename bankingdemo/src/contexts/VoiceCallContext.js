import React, { createContext, useContext, useState, useEffect } from 'react';

const VoiceCallContext = createContext();

export const useVoiceCall = () => {
  const context = useContext(VoiceCallContext);
  if (!context) {
    throw new Error('useVoiceCall must be used within VoiceCallProvider');
  }
  return context;
};

export const VoiceCallProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isConnected) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isConnected]);

  useEffect(() => {
    let speakingInterval = null;
    if (isConnected) {
      // Start speaking after 1 second of connection
      const speakTimer = setTimeout(() => {
        setIsSpeaking(true);
        // Simulate speaking pattern: speak for 4 seconds, pause for 2 seconds
        speakingInterval = setInterval(() => {
          setIsSpeaking(true);
          setTimeout(() => {
            setIsSpeaking(false);
          }, 4000);
        }, 6000);
      }, 1000);

      return () => {
        clearTimeout(speakTimer);
        if (speakingInterval) clearInterval(speakingInterval);
      };
    } else {
      setIsSpeaking(false);
    }
  }, [isConnected]);

  const connectCall = () => {
    setIsConnected(true);
    setCallDuration(0);
  };

  const disconnectCall = () => {
    setIsConnected(false);
    setIsSpeaking(false);
    setCallDuration(0);
  };

  const setSpeaking = (speaking) => {
    setIsSpeaking(speaking);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const setFormOpen = (open) => {
    setIsFormOpen(open);
  };

  return (
    <VoiceCallContext.Provider
      value={{
        isConnected,
        isSpeaking,
        callDuration,
        formatTime,
        connectCall,
        disconnectCall,
        setSpeaking,
        isFormOpen,
        setFormOpen,
      }}
    >
      {children}
    </VoiceCallContext.Provider>
  );
};

