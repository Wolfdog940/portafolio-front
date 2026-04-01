import React from 'react';
import { Box, Typography } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, gradients } from '../../styles/theme';
import { keyframes } from '../../styles/animations';
import { SYSTEM_INFO, SYSTEM_TEXTS } from '../../utils/constants';
import { Terminal } from '../shared/Terminal';

export const SystemScreen = ({
  currentPath,
  commandHistory,
  currentCommand,
  onCommandChange,
  onKeyPress,
}) => {
  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        backgroundColor: colors.background,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        animation: 'fadeInSystem 1.5s ease-in',
        ...keyframes.fadeInSystem,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: gradients.scanlines,
          pointerEvents: 'none',
          zIndex: 1000,
        },
      }}
    >
      {/* Pantalla con borde verde redondeado */}
      <Box
        sx={{
          width: 'calc(100% - 40px)',
          height: 'calc(100% - 40px)',
          border: `${borders.thick} solid ${colors.primary}`,
          borderRadius: borders.radius.xlarge,
          background: gradients.scanlines,
          boxShadow: shadows.glowInset,
          padding: spacing.xxl,
          overflowY: 'auto',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          gap: spacing.lg,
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
        <Typography
          sx={{
            color: colors.primary,
            fontSize: fontSizes.huge,
            fontFamily: fonts.primary,
            textShadow: shadows.text,
            filter: 'blur(0.3px)',
            marginBottom: spacing.lg,
            textAlign: 'center',
            animation: 'flicker 0.15s infinite alternate, slideIn 0.8s ease-out',
            ...keyframes.flicker,
            ...keyframes.slideIn,
          }}
        >
          ╔══════════════════════════════════╗
        </Typography>
        
        <Typography
          sx={{
            color: colors.primary,
            fontSize: fontSizes.xxlarge,
            fontFamily: fonts.primary,
            textShadow: shadows.text,
            filter: 'blur(0.3px)',
            textAlign: 'center',
            animation: 'flicker 0.15s infinite alternate, slideIn 0.8s ease-out 0.2s backwards',
            ...keyframes.flicker,
            ...keyframes.slideIn,
          }}
        >
          {SYSTEM_TEXTS.title}
        </Typography>

        <Typography
          sx={{
            color: colors.primary,
            fontSize: fontSizes.huge,
            fontFamily: fonts.primary,
            textShadow: shadows.text,
            filter: 'blur(0.3px)',
            marginBottom: spacing.xl,
            textAlign: 'center',
            animation: 'flicker 0.15s infinite alternate, slideIn 0.8s ease-out 0.4s backwards',
            ...keyframes.flicker,
            ...keyframes.slideIn,
          }}
        >
          ╚══════════════════════════════════╝
        </Typography>

        <Typography
          sx={{
            color: colors.primary,
            fontSize: fontSizes.medium,
            fontFamily: fonts.primary,
            textShadow: shadows.text,
            filter: 'blur(0.3px)',
            lineHeight: 1.8,
            animation: 'flicker 0.15s infinite alternate, typeIn 1.5s ease-out 0.6s backwards',
            ...keyframes.flicker,
            ...keyframes.typeIn,
          }}
        >
          &gt; SISTEMA INICIADO CORRECTAMENTE<br />
          &gt; MEMORIA: {SYSTEM_INFO.memory}<br />
          &gt; PROCESADOR: {SYSTEM_INFO.processor}<br />
          &gt; INTERFAZ: {SYSTEM_INFO.interface}<br />
          &gt; ESTADO: {SYSTEM_INFO.status}<br />
          <br />
          &gt; {SYSTEM_TEXTS.readyForCommands}...
        </Typography>

        {/* Terminal CMD */}
        <Terminal
          currentPath={currentPath}
          commandHistory={commandHistory}
          currentCommand={currentCommand}
          onCommandChange={onCommandChange}
          onKeyPress={onKeyPress}
        />

        {/* Ayuda rápida */}
        <Typography
          sx={{
            color: colors.primary,
            fontSize: fontSizes.small,
            fontFamily: fonts.primary,
            textShadow: shadows.text,
            filter: 'blur(0.3px)',
            marginTop: spacing.lg,
            opacity: 0.7,
            textAlign: 'center',
          }}
        >
          {SYSTEM_TEXTS.helpText}
        </Typography>
      </Box>
    </Box>
  );
};
