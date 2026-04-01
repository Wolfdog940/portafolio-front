import React from 'react';
import { Box, Typography } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, opacity } from '../../styles/theme';
import { keyframes } from '../../styles/animations';
import { MATRIX_CONFIG } from '../../utils/constants';
import { Scanlines } from '../shared/Scanlines';

export const MatrixScreen = () => {
  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        backgroundColor: colors.black,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Contenedor con borde verde redondeado */}
      <Box
        sx={{
          width: 'calc(100% - 40px)',
          height: 'calc(100% - 40px)',
          border: `${borders.thick} solid ${colors.primary}`,
          borderRadius: borders.radius.xlarge,
          boxShadow: shadows.glowInset,
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: colors.black,
          animation: `fadeOutMatrix 1s ease-out ${MATRIX_CONFIG.fadeOutDelay}ms forwards`,
          ...keyframes.fadeOutMatrix,
        }}
      >
        {/* Efecto Matrix - Lluvia de caracteres */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            padding: `0 ${spacing.lg}`,
            gap: '8px',
          }}
        >
          {[...Array(MATRIX_CONFIG.columns)].map((_, colIndex) => (
            <Box
              key={colIndex}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                fontSize: fontSizes.base,
                fontFamily: fonts.primary,
                color: colors.primary,
                opacity: opacity.high,
                animation: `fall ${2 + (colIndex % 4) * 0.5}s linear infinite`,
                animationDelay: `${-colIndex * 0.1}s`,
                textShadow: shadows.text,
                lineHeight: 1.2,
                ...keyframes.fall,
              }}
            >
              {[...Array(MATRIX_CONFIG.charactersPerColumn)].map((_, charIndex) => {
                const randomChar = MATRIX_CONFIG.characters[
                  Math.floor(Math.random() * MATRIX_CONFIG.characters.length)
                ];
                const charOpacity = charIndex === 0 ? 1 : Math.max(0.1, 1 - (charIndex * 0.04));
                return (
                  <span key={charIndex} style={{ opacity: charOpacity }}>
                    {randomChar}
                  </span>
                );
              })}
            </Box>
          ))}
        </Box>

        {/* Scanlines */}
        <Scanlines />

        {/* Texto "CARGANDO SISTEMA" */}
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 600,
            textAlign: 'center',
          }}
        >
          <Typography
            sx={{
              color: colors.primary,
              fontSize: fontSizes.massive,
              fontFamily: fonts.primary,
              fontWeight: 'bold',
              textShadow: shadows.textStrong,
              letterSpacing: '8px',
              animation: 'pulse 1.5s infinite',
              ...keyframes.pulse,
            }}
          >
            CARGANDO SISTEMA...
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
