import React from 'react';
import { Box } from '@mui/material';
import { gradients } from '../../styles/theme';

export const Scanlines = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: gradients.scanlines,
        pointerEvents: 'none',
        zIndex: 1000,
      }}
    />
  );
};
