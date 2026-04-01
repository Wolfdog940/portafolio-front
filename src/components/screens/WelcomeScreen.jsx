import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, gradients } from '../../styles/theme';
import { keyframes, animationCombos } from '../../styles/animations';
import { SYSTEM_TEXTS } from '../../utils/constants';
import { Scanlines } from '../shared/Scanlines';

export const WelcomeScreen = ({ onStart }) => {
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
        overflow: 'hidden',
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
          zIndex: 500,
        }}
      />

      {/* Efecto scanlines de CRT */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: gradients.scanlines,
          pointerEvents: 'none',
          zIndex: 1000,
        }}
      />

      {/* Logo OUM estilo IBM con rayas */}
      <Box
        sx={{
          display: 'flex',
          gap: spacing.md,
          animation: animationCombos.flickerFadeIn,
          filter: 'contrast(1.2) brightness(1.1)',
          textShadow: shadows.textStrong,
          ...keyframes.fadeIn,
          ...keyframes.flicker,
          position: 'relative',
        }}
      >
        {['O', 'U', 'M'].map((letter, index) => (
          <Box
            key={letter}
            sx={{
              fontSize: fontSizes.logo,
              fontWeight: 900,
              fontFamily: fonts.primary,
              position: 'relative',
              width: letter === 'M' ? '220px' : '180px',
              height: '300px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box
              sx={{
                fontSize: fontSizes.logo,
                fontWeight: 900,
                lineHeight: 0.9,
                background: gradients.ibmStripes,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter: 'blur(0.3px)',
                textShadow: `2px 2px 0px rgba(0, 255, 65, 0.5)`,
              }}
            >
              {letter}
            </Box>
          </Box>
        ))}
        
        {/* Símbolo de marca registrada */}
        <Box
          sx={{
            position: 'absolute',
            top: '10px',
            right: '-35px',
            width: '30px',
            height: '30px',
            border: `3px solid ${colors.primary}`,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'flicker 0.15s infinite alternate',
            boxShadow: `0 0 10px ${colors.primary}`,
            ...keyframes.flicker,
          }}
        >
          <Typography
            sx={{
              color: colors.primary,
              fontSize: '18px',
              fontFamily: fonts.primary,
              fontWeight: 900,
              textShadow: `0 0 5px ${colors.primary}`,
              lineHeight: 1,
              marginTop: '2px',
            }}
          >
            R
          </Typography>
        </Box>
      </Box>

      {/* Texto debajo */}
      <Typography
        sx={{
          color: colors.primary,
          fontSize: fontSizes.xxlarge,
          marginTop: spacing.xxxl,
          letterSpacing: '12px',
          fontFamily: fonts.primary,
          fontWeight: 'bold',
          animation: 'fadeIn 1.5s ease-in 0.5s both, flicker 0.15s infinite alternate',
          textShadow: shadows.textStrong,
          filter: 'blur(0.3px)',
          ...keyframes.fadeIn,
          ...keyframes.flicker,
        }}
      >
        {SYSTEM_TEXTS.name}
      </Typography>

      {/* Botón INICIAR SISTEMA */}
      <Button
        onClick={onStart}
        sx={{
          marginTop: '80px',
          padding: `18px ${spacing.xxxl}`,
          fontSize: fontSizes.xlarge,
          fontFamily: fonts.primary,
          fontWeight: 'bold',
          color: colors.background,
          backgroundColor: colors.primary,
          border: `${borders.medium} solid ${colors.primary}`,
          borderRadius: borders.radius.medium,
          letterSpacing: '6px',
          boxShadow: shadows.button,
          cursor: 'pointer',
          animation: 'fadeIn 2s ease-in 1s both, buttonPulse 2s infinite',
          ...keyframes.fadeIn,
          ...keyframes.buttonPulse,
          '&:hover': {
            backgroundColor: '#00cc33',
            transform: 'scale(1.1)',
            boxShadow: '0 0 40px rgba(0, 255, 65, 1), inset 0 0 20px rgba(0, 255, 65, 0.5)',
          },
          '&:active': {
            transform: 'scale(0.98)',
          },
          textShadow: `0 0 5px ${colors.background}`,
          filter: 'blur(0.2px)',
        }}
      >
        {SYSTEM_TEXTS.buttonText}
      </Button>
    </Box>
  );
};
