import React from 'react';
import { Box, Typography } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows } from '../../styles/theme';

export const Avatar = ({ image, name, status }) => {
  return (
    <Box
      sx={{
        width: '250px',
        padding: spacing.lg,
        borderRight: `${borders.thin} solid ${colors.primary}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: spacing.md,
      }}
    >
      <Box
        component="img"
        src={image}
        alt={name}
        sx={{
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          border: `${borders.medium} solid ${colors.primary}`,
          boxShadow: shadows.glow(),
          objectFit: 'cover',
          filter: 'brightness(1.1)',
        }}
      />
      <Typography
        sx={{
          color: colors.primary,
          fontSize: fontSizes.large,
          fontFamily: fonts.primary,
          fontWeight: 'bold',
          textShadow: shadows.text,
          textAlign: 'center',
        }}
      >
        {name}
      </Typography>
      <Typography
        sx={{
          color: colors.primary,
          fontSize: fontSizes.tiny,
          fontFamily: fonts.primary,
          textShadow: shadows.text,
          textAlign: 'center',
          opacity: 0.7,
        }}
      >
        {status}
      </Typography>
    </Box>
  );
};
