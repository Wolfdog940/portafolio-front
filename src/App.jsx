import React, { useState } from 'react';
import { MATRIX_CONFIG } from './utils/constants';
import { useLoading } from './hooks/useLoading';
import { useTerminal } from './hooks/useTerminal';
import { useChat } from './hooks/useChat';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { LoadingScreen } from './components/screens/LoadingScreen';
import { MatrixScreen } from './components/screens/MatrixScreen';
import { FlashScreen } from './components/screens/FlashScreen';
import { SystemScreen } from './components/screens/SystemScreen';
import { ChatWindow } from './components/shared/ChatWindow';
import { CVWindow } from './components/shared/CVWindow';
import { GamesWindow } from './components/shared/GamesWindow';

function App() {
  // Estados de navegación entre pantallas
  const [systemStarted, setSystemStarted] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);
  const [matrixComplete, setMatrixComplete] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showCV, setShowCV] = useState(false);
  const [showGames, setShowGames] = useState(false);

  // Custom hooks para lógica de negocio
  const { loading, progress, loadingText } = useLoading();
  const {
    currentPath,
    commandHistory,
    currentCommand,
    setCurrentCommand,
    handleKeyPress,
    resetConfirmation,
    resetToSystem,
  } = useTerminal();
  
  const {
    chatMessages,
    userInput,
    setUserInput,
    oscarTyping,
    currentAvatar,
    handleChatKeyPress,
    resetChat,
  } = useChat(showChat);

  // Handlers
  const handleSystemStart = () => {
    setSystemStarted(true);
    setShowMatrix(true);
    setTimeout(() => {
      setShowFlash(true);
      setTimeout(() => {
        setShowFlash(false);
        setMatrixComplete(true);
      }, MATRIX_CONFIG.flashDuration);
    }, MATRIX_CONFIG.duration);
  };

  const handleChatOpen = () => {
    setShowChat(true);
  };

  const handleChatClose = () => {
    setShowChat(false);
    resetChat();
    resetConfirmation();
    resetToSystem();
  };

  const handleCVOpen = () => {
    setShowCV(true);
  };

  const handleCVClose = () => {
    setShowCV(false);
    resetConfirmation();
    resetToSystem();
  };

  const handleGamesOpen = () => {
    setShowGames(true);
  };

  const handleGamesClose = () => {
    setShowGames(false);
    resetConfirmation();
    resetToSystem();
  };

  // Render condicional de pantallas
  if (loading) {
    return <LoadingScreen progress={progress} loadingText={loadingText} />;
  }

  if (systemStarted && showMatrix && !matrixComplete) {
    return <MatrixScreen />;
  }

  if (showFlash) {
    return <FlashScreen />;
  }

  if (systemStarted && matrixComplete) {
    return (
      <>
        <SystemScreen
          currentPath={currentPath}
          commandHistory={commandHistory}
          currentCommand={currentCommand}
          onCommandChange={setCurrentCommand}
          onKeyPress={(e) => handleKeyPress(e, handleChatOpen, handleCVOpen, handleGamesOpen)}
        />
        
        {showChat && (
          <ChatWindow
            currentPath={currentPath}
            onClose={handleChatClose}
            chatMessages={chatMessages}
            userInput={userInput}
            onUserInputChange={setUserInput}
            onChatKeyPress={handleChatKeyPress}
            oscarTyping={oscarTyping}
            currentAvatar={currentAvatar}
          />
        )}
        
        {showCV && (
          <CVWindow
            currentPath={currentPath}
            onClose={handleCVClose}
          />
        )}
        
        {showGames && (
          <GamesWindow
            currentPath={currentPath}
            onClose={handleGamesClose}
          />
        )}
      </>
    );
  }

  return <WelcomeScreen onStart={handleSystemStart} />;
}

export default App;
