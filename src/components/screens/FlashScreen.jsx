import React from 'react';
import { Box } from '@mui/material';
import { colors } from '../../styles/theme';
import { keyframes } from '../../styles/animations';

export const FlashScreen = () => {
  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        backgroundColor: colors.primary,
        animation: 'flash 0.15s ease-in-out',
        ...keyframes.flash,
      }}
    />
  );
};
