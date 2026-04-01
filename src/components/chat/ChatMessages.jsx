import React, { useEffect, useRef } from 'react';
import { Box, Typography } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders } from '../../styles/theme';
import { keyframes } from '../../styles/animations';

export const ChatMessages = ({ messages }) => {
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Box
      ref={chatRef}
      sx={{
        flex: 1,
        padding: spacing.lg,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.md,
        '&::-webkit-scrollbar': {
          width: '10px',
        },
        '&::-webkit-scrollbar-track': {
          background: colors.background,
        },
        '&::-webkit-scrollbar-thumb': {
          background: colors.primary,
          borderRadius: borders.radius.small,
        },
      }}
    >
      {messages.map((msg, index) => (
        <Box
          key={index}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: spacing.xs,
          }}
        >
          <Typography
            sx={{
              color: msg.sender === 'USER' ? colors.userColor : colors.primary,
              fontSize: fontSizes.small,
              fontFamily: fonts.primary,
              fontWeight: 'bold',
              textShadow: `0 0 5px ${msg.sender === 'USER' ? colors.userColor : colors.primary}`,
            }}
          >
            {msg.sender}:
          </Typography>
          <Typography
            sx={{
              color: colors.primary,
              fontSize: fontSizes.base,
              fontFamily: fonts.primary,
              textShadow: '0 0 3px ' + colors.primary,
              paddingLeft: spacing.md,
              filter: 'blur(0.3px)',
            }}
          >
            {msg.text}
            {msg.typing && (
              <Box
                component="span"
                sx={{
                  animation: 'blink 1s infinite',
                  ...keyframes.blink,
                }}
              >
                _
              </Box>
            )}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};
