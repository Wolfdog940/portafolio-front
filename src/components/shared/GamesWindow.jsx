import React, { useState } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, opacity, gradients } from '../../styles/theme';
import { GAMES_LIST } from '../../utils/constants';
import { keyframes } from '@mui/system';
import { DinoGameCanvas } from '../games/DinoGameCanvas';
import { SpaceInvaders } from '../games/SpaceInvaders';
import { Pong } from '../games/Pong';
import { DoomGame } from '../games/DoomGame';

export const GamesWindow = ({ currentPath, onClose }) => {
  const [selectedGame, setSelectedGame] = useState(null);

  const handleGameSelect = (gameId) => setSelectedGame(gameId);
  const handleGameClose = () => setSelectedGame(null);

  const fadeIn = keyframes`
    0% { opacity: 0; }
    100% { opacity: 1; }
  `;

  return (
    <>
      {/* Overlay */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.65)',
          zIndex: 1999,
        }}
      />

      {/* Ventana de juegos */}
      <Box
        sx={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: selectedGame ? '90%' : '70%',
          maxWidth: selectedGame ? '1200px' : '800px',
          height: selectedGame ? '85%' : '60%',
          maxHeight: selectedGame ? '800px' : '600px',
          background: gradients.scanlines,
          border: `${borders.thick} solid ${colors.primary}`,
          borderRadius: borders.radius.large,
          boxShadow: `inset 0 0 50px rgba(0, 255, 65, ${opacity.veryLow}), 0 0 40px rgba(0, 255, 65, 0.6)`,
          zIndex: 2000,
          display: 'flex',
          flexDirection: 'column',
          animation: `${fadeIn} 0.3s ease-out`,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: `${spacing.md} ${spacing.lg}`,
            borderBottom: `${borders.thin} solid ${colors.primary}`,
            backgroundColor: `rgba(0, 255, 65, ${opacity.veryLow / 3})`,
          }}
        >
          <Typography
            sx={{
              color: colors.primary,
              fontSize: fontSizes.large,
              fontFamily: fonts.primary,
              fontWeight: 'bold',
              textShadow: shadows.text,
            }}
          >
            [{currentPath}\\{selectedGame ? GAMES_LIST.find(g => g.id === selectedGame)?.name : 'JUEGOS'}]
          </Typography>
          <IconButton
            onClick={selectedGame ? handleGameClose : onClose}
            sx={{
              color: colors.primary,
              fontSize: fontSizes.huge,
              fontWeight: 'bold',
              width: '40px',
              height: '40px',
              '&:hover': { transform: 'scale(0.9)' },
              transition: 'transform 0.2s ease',
            }}
          >
            ✕
          </IconButton>
        </Box>

        {/* Contenido */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            '&::-webkit-scrollbar': { width: '10px' },
            '&::-webkit-scrollbar-track': { background: colors.background },
            '&::-webkit-scrollbar-thumb': { background: colors.primary, borderRadius: borders.radius.small },
          }}
        >
          {!selectedGame ? (
            // Lista de juegos
            <Box sx={{ padding: spacing.xl, display: 'flex', flexDirection: 'column', gap: spacing.lg }}>
              <Typography
                sx={{
                  color: colors.primary,
                  fontSize: fontSizes.xlarge,
                  fontFamily: fonts.primary,
                  fontWeight: 'bold',
                  textShadow: shadows.text,
                  textAlign: 'center',
                  marginBottom: spacing.lg,
                }}
              >
                ═══ LISTA DE JUEGOS DISPONIBLES ═══
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
                {GAMES_LIST.map((game) => (
                  <Box
                    key={game.id}
                    onClick={() => handleGameSelect(game.id)}
                    sx={{
                      padding: spacing.lg,
                      border: `${borders.thin} solid ${colors.primary}`,
                      borderRadius: borders.radius.small,
                      backgroundColor: 'rgba(0, 255, 65, 0.05)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      '&:hover': {
                        backgroundColor: 'rgba(0, 255, 65, 0.15)',
                        boxShadow: shadows.glow(),
                        transform: 'translateX(10px)',
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        color: colors.primary,
                        fontSize: fontSizes.large,
                        fontFamily: fonts.primary,
                        fontWeight: 'bold',
                        textShadow: shadows.text,
                        marginBottom: spacing.xs,
                      }}
                    >
                      ▶ {game.name}
                    </Typography>
                    <Typography
                      sx={{
                        color: colors.primary,
                        fontSize: fontSizes.base,
                        fontFamily: fonts.primary,
                        opacity: opacity.medium,
                        paddingLeft: spacing.lg,
                      }}
                    >
                      {game.displayName}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Typography
                sx={{
                  color: colors.primary,
                  fontSize: fontSizes.small,
                  fontFamily: fonts.primary,
                  textAlign: 'center',
                  marginTop: spacing.xl,
                  opacity: opacity.medium,
                }}
              >
                Haz clic en un juego para ejecutarlo
              </Typography>
            </Box>
          ) : (
            // Juego seleccionado
            <>
              {selectedGame === 'dino' && <DinoGameCanvas onClose={handleGameClose} />}
              {selectedGame === 'space-invaders' && <SpaceInvaders onClose={handleGameClose} />}
              {selectedGame === 'pong' && <Pong onClose={handleGameClose} />}
              {selectedGame === 'doom' && <DoomGame onClose={handleGameClose} />}
            </>
          )}
        </Box>
      </Box>
    </>
  );
};