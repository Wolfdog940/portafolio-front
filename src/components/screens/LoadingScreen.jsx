import React from 'react';
import { Box, Typography } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows } from '../../styles/theme';
import { keyframes } from '../../styles/animations';
import { RetroBox } from '../shared/RetroBox';
import { Scanlines } from '../shared/Scanlines';

export const LoadingScreen = ({ progress, loadingText }) => {
  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        backgroundColor: colors.background,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: fonts.primary,
        position: 'relative',
      }}
    >
      {/* Borde verde redondeado */}
      <Box
        sx={{
          position: 'absolute',
          top: spacing.lg,
          left: spacing.lg,
          right: spacing.lg,
          bottom: spacing.lg,
          border: `${borders.thick} solid ${colors.primary}`,
          borderRadius: borders.radius.xlarge,
          boxShadow: shadows.glowInset,
          pointerEvents: 'none',
        }}
      />

      {/* Scanlines */}
      <Scanlines />

      <Box sx={{ width: '600px', maxWidth: '90%', zIndex: 1 }}>
        <Typography
          sx={{
            color: colors.primary,
            fontSize: fontSizes.base,
            marginBottom: spacing.lg,
            letterSpacing: '3px',
            textAlign: 'center',
            textShadow: shadows.text,
            filter: 'blur(0.3px)',
            animation: 'flicker 0.15s infinite alternate',
            ...keyframes.flicker,
          }}
        >
          {loadingText}
        </Typography>
        
        <Box
          sx={{
            width: '100%',
            height: '30px',
            border: `3px solid ${colors.primary}`,
            padding: '4px',
            position: 'relative',
            boxShadow: shadows.glow(colors.primary, 0.5),
          }}
        >
          <Box
            sx={{
              width: `${progress}%`,
              height: '100%',
              backgroundColor: colors.primary,
              transition: 'width 0.1s linear',
              boxShadow: shadows.text,
            }}
          />
        </Box>
        
        <Typography
          sx={{
            color: colors.primary,
            fontSize: fontSizes.small,
            marginTop: spacing.md,
            textAlign: 'center',
            letterSpacing: '2px',
            textShadow: shadows.text,
            filter: 'blur(0.3px)',
          }}
        >
          [{progress}%]
        </Typography>
      </Box>
    </Box>
  );
};
