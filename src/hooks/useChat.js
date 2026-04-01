import { useState, useEffect } from 'react';
import { CHAT_CONFIG, CHAT_RESPONSES, CHAT_INITIAL_MESSAGE } from '../utils/constants';
import sonriendo from '../assets/imagenesChat/sonriendo.png';
import hablando from '../assets/imagenesChat/hablando.png';
import serio from '../assets/imagenesChat/serio.png';

export const useChat = (showChat) => {
  const [chatMessages, setChatMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [oscarTyping, setOscarTyping] = useState(false);
  const [currentAvatar, setCurrentAvatar] = useState(sonriendo);

  const avatarImages = { sonriendo, hablando, serio };

  useEffect(() => {
    if (showChat && chatMessages.length === 0) {
      setTimeout(() => {
        typeOscarMessage(CHAT_INITIAL_MESSAGE);
      }, CHAT_CONFIG.initialMessageDelay);
    }
  }, [showChat]);

  const typeOscarMessage = (text) => {
    setOscarTyping(true);
    setChatMessages(prev => [...prev, { sender: 'OSCAR', text: '', typing: true }]);
    
    let charIndex = 0;
    
    const typeInterval = setInterval(() => {
      // Alternar entre imágenes mientras escribe
      const imageIndex = Math.floor(charIndex / CHAT_CONFIG.avatarChangeInterval) % 3;
      if (imageIndex === 0) setCurrentAvatar(sonriendo);
      else if (imageIndex === 1) setCurrentAvatar(hablando);
      else setCurrentAvatar(serio);

      if (charIndex < text.length) {
        setChatMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage && lastMessage.typing) {
            lastMessage.text = text.substring(0, charIndex + 1);
          }
          return newMessages;
        });
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setCurrentAvatar(sonriendo);
        setChatMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage) {
            lastMessage.typing = false;
          }
          return newMessages;
        });
        setOscarTyping(false);
      }
    }, CHAT_CONFIG.typingSpeed);
  };

  const handleChatSubmit = () => {
    if (!userInput.trim() || oscarTyping) return;
    
    setChatMessages(prev => [...prev, { sender: 'USER', text: userInput }]);
    
    setTimeout(() => {
      const randomResponse = CHAT_RESPONSES[Math.floor(Math.random() * CHAT_RESPONSES.length)];
      typeOscarMessage(randomResponse);
    }, CHAT_CONFIG.responseDelay);
    
    setUserInput('');
  };

  const handleChatKeyPress = (e) => {
    if (e.key === 'Enter' && !oscarTyping) {
      handleChatSubmit();
    }
  };

  const resetChat = () => {
    setChatMessages([]);
    setUserInput('');
    setOscarTyping(false);
    setCurrentAvatar(sonriendo);
  };

  return {
    chatMessages,
    userInput,
    setUserInput,
    oscarTyping,
    currentAvatar,
    avatarImages,
    handleChatSubmit,
    handleChatKeyPress,
    resetChat,
  };
};
