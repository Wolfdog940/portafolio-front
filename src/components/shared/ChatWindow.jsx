import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, opacity, gradients } from '../../styles/theme';
import { keyframes } from '@mui/system'; // Usa keyframes de MUI
import { Avatar } from '../chat/Avatar';
import { ChatMessages } from '../chat/ChatMessages';
import { ChatInput } from '../chat/ChatInput';

export const ChatWindow = ({
  currentPath,
  onClose,
  chatMessages,
  userInput,
  onUserInputChange,
  onChatKeyPress,
  oscarTyping,
  currentAvatar,
}) => {
  const fadeIn = keyframes`
    0% { opacity: 0; }
    100% { opacity: 1; }
  `;

  return (
    <>
      {/* Overlay semitransparente */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.65)',
          zIndex: 1999,
        }}
      />

      {/* Chat window */}
      <Box
        sx={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80%',
          maxWidth: '900px',
          height: '80%',
          maxHeight: '700px',
          background: gradients.scanlines,
          border: `${borders.thick} solid ${colors.primary}`,
          borderRadius: borders.radius.large,
          boxShadow: `inset 0 0 50px rgba(0, 255, 65, ${opacity.veryLow}), 0 0 40px rgba(0, 255, 65, 0.6)`,
          zIndex: 2000,
          display: 'flex',
          flexDirection: 'column',
          animation: `${fadeIn} 0.3s ease-out`,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: `${spacing.md} ${spacing.lg}`,
            borderBottom: `${borders.thin} solid ${colors.primary}`,
            backgroundColor: `rgba(0, 255, 65, ${opacity.veryLow / 3})`,
          }}
        >
          <Typography
            sx={{
              color: colors.primary,
              fontSize: fontSizes.large,
              fontFamily: fonts.primary,
              fontWeight: 'bold',
              textShadow: shadows.text,
            }}
          >
            [{currentPath}\\CHAT.EXE]
          </Typography>
          <IconButton
            onClick={onClose}
            sx={{
              color: colors.primary,
              fontSize: fontSizes.huge,
              fontWeight: 'bold',
              width: '40px',
              height: '40px',
              '&:hover': { transform: 'scale(0.9)' },
              transition: 'transform 0.2s ease',
            }}
          >
            ✕
          </IconButton>
        </Box>

        {/* Área de chat */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            overflowY: 'auto',
            '&::-webkit-scrollbar': { width: '10px' },
            '&::-webkit-scrollbar-track': { background: colors.background },
            '&::-webkit-scrollbar-thumb': {
              background: colors.primary,
              borderRadius: borders.radius.small,
            },
          }}
        >
          {/* Avatar de Oscar */}
          <Avatar
            image={currentAvatar}
            name="OSCAR"
            status={oscarTyping ? 'Escribiendo...' : 'En línea'}
          />

          {/* Mensajes del chat e input */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <ChatMessages messages={chatMessages} />

            <ChatInput
              value={userInput}
              onChange={(e) => onUserInputChange(e.target.value)}
              onKeyPress={onChatKeyPress}
              disabled={oscarTyping}
              placeholder="Escribe tu mensaje..."
            />
          </Box>
        </Box>
      </Box>
    </>
  );
};