import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows } from '../../styles/theme';
import { keyframes } from '../../styles/animations';

export const Terminal = ({ 
  currentPath, 
  commandHistory, 
  currentCommand, 
  onCommandChange, 
  onKeyPress 
}) => {
  const terminalRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commandHistory]);

  return (
    <Box
      ref={terminalRef}
      sx={{
        marginTop: spacing.xl,
        padding: spacing.lg,
        backgroundColor: 'rgba(0, 26, 0, 0.5)',
        border: `${borders.thin} solid ${colors.primary}`,
        borderRadius: borders.radius.medium,
        minHeight: '300px',
        maxHeight: '400px',
        overflow: 'auto',
        fontFamily: fonts.primary,
        fontSize: fontSizes.base,
        color: colors.primary,
        textShadow: shadows.text,
        filter: 'blur(0.3px)',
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
      {/* Historial de comandos */}
      {commandHistory.map((line, index) => (
        <Box key={index} sx={{ marginBottom: spacing.xs, whiteSpace: 'pre-wrap' }}>
          {line}
        </Box>
      ))}

      {/* Input de comando actual */}
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box component="span" sx={{ marginRight: spacing.xs }}>
          {currentPath}&gt;
        </Box>
        <Box
          component="input"
          value={currentCommand}
          onChange={(e) => onCommandChange(e.target.value)}
          onKeyPress={onKeyPress}
          autoFocus
          sx={{
            flex: 1,
            backgroundColor: 'transparent',
            border: 'none',
            outline: 'none',
            color: colors.primary,
            fontFamily: fonts.primary,
            fontSize: fontSizes.base,
            textShadow: shadows.text,
            caretColor: colors.primary,
            '&::selection': {
              backgroundColor: colors.primary,
              color: colors.black,
            },
          }}
        />
        <Box
          component="span"
          sx={{
            animation: 'blink 1s infinite',
            ...keyframes.blink,
          }}
        >
          _
        </Box>
      </Box>
    </Box>
  );
};
