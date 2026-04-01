import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, opacity } from '../../styles/theme';

export const DoomGame = ({ onClose }) => {
  const [isPaused, setIsPaused] = useState(false);
  // No se necesita js-dos ni refs para iframe


  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        setIsPaused(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: spacing.md,
        gap: spacing.sm,
      }}
    >

      {/* Game Container */}
      <Box 
        sx={{ 
          position: 'relative', 
          border: `${borders.medium} solid ${colors.primary}`, 
          boxShadow: shadows.glowInset,
          width: '800px',
          height: '450px',
          backgroundColor: colors.black,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {isPaused && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0, 0, 0, 0.95)',
              gap: spacing.lg,
              zIndex: 10,
            }}
          >
            <Typography
              sx={{
                color: colors.primary,
                fontSize: '48px',
                fontFamily: fonts.primary,
                fontWeight: 'bold',
                textShadow: `0 0 20px ${colors.primary}`,
                animation: 'flicker 0.15s infinite alternate',
              }}
            >
              JUEGO PAUSADO
            </Typography>
            <Box sx={{ display: 'flex', gap: spacing.lg }}>
              <Button
                onClick={() => setIsPaused(false)}
                sx={{
                  color: colors.primary,
                  borderColor: colors.primary,
                  border: `${borders.medium} solid`,
                  padding: `${spacing.sm} ${spacing.xl}`,
                  fontSize: fontSizes.large,
                  fontFamily: fonts.primary,
                  fontWeight: 'bold',
                  backgroundColor: colors.background,
                  textShadow: shadows.text,
                  boxShadow: `0 0 15px rgba(0, 255, 65, ${opacity.low})`,
                  '&:hover': {
                    backgroundColor: `rgba(0, 255, 65, ${opacity.veryLow})`,
                    boxShadow: `0 0 25px rgba(0, 255, 65, ${opacity.medium})`,
                    transform: 'scale(1.05)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                ▶ CONTINUAR
              </Button>
              <Button
                onClick={onClose}
                sx={{
                  color: colors.primary,
                  borderColor: colors.primary,
                  border: `${borders.medium} solid`,
                  padding: `${spacing.sm} ${spacing.xl}`,
                  fontSize: fontSizes.large,
                  fontFamily: fonts.primary,
                  fontWeight: 'bold',
                  backgroundColor: colors.background,
                  textShadow: shadows.text,
                  boxShadow: `0 0 15px rgba(0, 255, 65, ${opacity.low})`,
                  animation: 'pulse 2s infinite',
                  '&:hover': {
                    backgroundColor: `rgba(0, 255, 65, ${opacity.veryLow})`,
                    boxShadow: `0 0 25px rgba(0, 255, 65, ${opacity.medium})`,
                    transform: 'scale(1.05)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                ✕ SALIR
              </Button>
            </Box>
          </Box>
        )}

        <div
          id="emulate"
          style={{
            width: '75%',
            height: '100%',
            minWidth: 0,
            minHeight: 0,
            background: colors.black,
            border: 'none',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: shadows.glowInset,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <iframe
            src="https://archive.org/embed/msdos_DOOM_1993?autoplay=1&controls=0"
            title="DOOM (1993)"
            frameBorder="0"
            allowFullScreen
            style={{
              width: '100%',
              height: '100%',
              maxWidth: '800px',
              maxHeight: '450px',
              border: 'none',
              filter: 'contrast(1.4) brightness(1.1) sepia(0.7) hue-rotate(70deg) saturate(3.5) drop-shadow(0 0 24px #00ff41) drop-shadow(0 0 48px #00ff41)',
              background: colors.black,
              pointerEvents: isPaused ? 'none' : 'auto',
              transition: 'filter 0.3s',
              display: 'block',
            }}
          ></iframe>
          {/* Overlay scanlines */}
          <div style={{
            pointerEvents: 'none',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            maxWidth: '800px',
            maxHeight: '450px',
            margin: 'auto',
            background: 'repeating-linear-gradient(transparent, transparent 2px, rgba(0,255,65,0.10) 3px, transparent 4px)',
            opacity: 0.5,
            zIndex: 2,
            mixBlendMode: 'screen',
          }} />
        </div>
      </Box>

      {/* Botones de control */}
      <Box
        sx={{
          display: 'flex',
          gap: spacing.lg,
          justifyContent: 'center',
          marginTop: spacing.sm,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            color: colors.primary,
            borderColor: colors.primary,
            border: `${borders.medium} solid`,
            padding: `${spacing.sm} ${spacing.xl}`,
            fontSize: fontSizes.large,
            fontFamily: fonts.primary,
            fontWeight: 'bold',
            backgroundColor: colors.background,
            textShadow: shadows.text,
            boxShadow: `0 0 15px rgba(0, 255, 65, ${opacity.low})`,
            '&:hover': {
              transform: 'scale(0.95)',
            },
            transition: 'all 0.3s ease',
          }}
        >
          ✕ SALIR [ESC]
        </Button>
      </Box>

      {/* Info */}
      <Typography
        sx={{
          color: colors.primary,
          fontSize: fontSizes.small,
          fontFamily: fonts.primary,
          textShadow: shadows.text,
          opacity: 0.6,
          textAlign: 'center',
          maxWidth: '600px',
          marginTop: spacing.md,
        }}
      >
        El juego se iniciará automáticamente. Click en pantalla para activar. 
        Controles: WASD/Flechas (mover), CTRL (disparar), ESPACIO (usar/abrir). ESC para pausar.
      </Typography>
    </Box>
  );
};

export default DoomGame;
