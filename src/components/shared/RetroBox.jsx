import React from 'react';
import { Box } from '@mui/material';
import { colors, borders, shadows } from '../../styles/theme';

export const RetroBox = ({ children, sx = {}, ...props }) => {
  return (
    <Box
      sx={{
        border: `${borders.thick} solid ${colors.primary}`,
        borderRadius: borders.radius.xlarge,
        boxShadow: shadows.glowInset,
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};
