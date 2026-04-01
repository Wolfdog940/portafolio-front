import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows } from '../../styles/theme';
import { DINO_GAME_CONFIG } from '../../utils/constants';

export const DinoGame = ({ onClose }) => {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [dinoY, setDinoY] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [obstacles, setObstacles] = useState([]);
  const [clouds, setClouds] = useState([]);
  const [dinoFrame, setDinoFrame] = useState(0);
  
  const gameLoopRef = useRef(null);
  const velocityRef = useRef(0);
  const obstacleCounterRef = useRef(0);
  const cloudCounterRef = useRef(0);
  const animationCounterRef = useRef(0);

  // Cargar high score del localStorage
  useEffect(() => {
    const saved = localStorage.getItem('dinoHighScore');
    if (saved) setHighScore(parseInt(saved));
  }, []);

  // Guardar high score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('dinoHighScore', score.toString());
    }
  }, [score, highScore]);

  // Control de salto e inicio
  useEffect(() => {
    const handleKeyPress = (e) => {
      // ESPACIO solo para saltar durante el juego (y solo si está en el suelo)
      if (e.code === 'Space' && !isJumping && gameStarted && !gameOver && dinoY === 0) {
        e.preventDefault(); // Prevenir scroll de la página
        setIsJumping(true);
        velocityRef.current = -DINO_GAME_CONFIG.jumpPower;
      }
      // ENTER para iniciar el juego
      if (e.code === 'Enter' && !gameStarted) {
        e.preventDefault();
        startGame();
      }
      // ENTER para reiniciar después de game over
      if (e.code === 'Enter' && gameOver) {
        e.preventDefault();
        startGame();
      }
      // ESCAPE para salir
      if (e.code === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isJumping, gameStarted, gameOver, onClose, dinoY]);

  // Game loop
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    gameLoopRef.current = setInterval(() => {
      // Alternar frame del dinosaurio (animación de correr)
      if (!isJumping) {
        animationCounterRef.current += 1;
        if (animationCounterRef.current >= 10) {
          animationCounterRef.current = 0;
          setDinoFrame(prev => (prev + 1) % 2);
        }
      }

      // Física del salto
      if (isJumping) {
        velocityRef.current += DINO_GAME_CONFIG.gravity;
        setDinoY(prev => {
          const newY = prev + velocityRef.current;
          if (newY >= 0) {
            setIsJumping(false);
            velocityRef.current = 0;
            return 0;
          }
          return newY;
        });
      }

      // Mover nubes
      setClouds(prev => {
        const updated = prev
          .map(cloud => ({ ...cloud, x: cloud.x - 1 }))
          .filter(cloud => cloud.x > -60);
        return updated;
      });

      // Generar nuevas nubes ocasionalmente
      cloudCounterRef.current += 20;
      if (cloudCounterRef.current >= 3000) {
        cloudCounterRef.current = 0;
        setClouds(prev => [...prev, { 
          x: 800, 
          y: Math.random() * 150 + 50, 
          id: Date.now() 
        }]);
      }

      // Mover obstáculos
      setObstacles(prev => {
        const updated = prev
          .map(obs => ({ ...obs, x: obs.x - DINO_GAME_CONFIG.obstacleSpeed }))
          .filter(obs => obs.x > -50);
        
        // Detectar colisión
        const collision = updated.some(obs => {
          const dinoLeft = 50;
          const dinoRight = dinoLeft + DINO_GAME_CONFIG.dinoWidth;
          const dinoBottom = DINO_GAME_CONFIG.groundHeight - dinoY;
          const dinoTop = dinoBottom - DINO_GAME_CONFIG.dinoHeight;

          const obsLeft = obs.x;
          const obsRight = obs.x + obs.width;
          
          // Calcular posición del obstáculo según su tipo
          let obsTop, obsBottom;
          if (obs.type === 'flying') {
            obsBottom = obs.flyHeight;
            obsTop = obsBottom - obs.height;
          } else {
            obsTop = DINO_GAME_CONFIG.groundHeight;
            obsBottom = obsTop - obs.height;
          }

          return (
            dinoRight > obsLeft + 5 &&
            dinoLeft < obsRight - 5 &&
            dinoBottom > obsBottom + 5 &&
            dinoTop < obsTop - 5
          );
        });

        if (collision) {
          setGameOver(true);
          setGameStarted(false);
          if (gameLoopRef.current) {
            clearInterval(gameLoopRef.current);
          }
        }

        return updated;
      });

      // Generar nuevos obstáculos
      obstacleCounterRef.current += 20;
      if (obstacleCounterRef.current >= DINO_GAME_CONFIG.obstacleInterval) {
        obstacleCounterRef.current = 0;
        
        // Decidir tipo de obstáculo
        const rand = Math.random();
        let newObstacle;
        
        if (rand < 0.3) {
          // Pterodáctilo volador
          newObstacle = {
            x: 800,
            type: 'flying',
            width: 46,
            height: 40,
            flyHeight: Math.random() > 0.5 ? 120 : 80,
            id: Date.now()
          };
        } else if (rand < 0.6) {
          // Cactus pequeño
          newObstacle = {
            x: 800,
            type: 'cactus-small',
            width: 17,
            height: 35,
            id: Date.now()
          };
        } else if (rand < 0.85) {
          // Cactus mediano
          newObstacle = {
            x: 800,
            type: 'cactus-medium',
            width: 25,
            height: 50,
            id: Date.now()
          };
        } else {
          // Cactus doble
          newObstacle = {
            x: 800,
            type: 'cactus-double',
            width: 34,
            height: 50,
            id: Date.now()
          };
        }
        
        setObstacles(prev => [...prev, newObstacle]);
      }

      // Incrementar score
      setScore(prev => prev + 1);
    }, 20);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [gameStarted, gameOver, isJumping, dinoY]);

  const startGame = () => {
    setGameStarted(true);
    setGameOver(false);
    setScore(0);
    setDinoY(0);
    setIsJumping(false);
    setDinoFrame(0);
    setObstacles([]);
    setClouds([{x: 400, y: 80, id: 1}, {x: 600, y: 120, id: 2}]);
    velocityRef.current = 0;
    obstacleCounterRef.current = 0;
    cloudCounterRef.current = 0;
    animationCounterRef.current = 0;
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameOver(false);
    setScore(0);
    setDinoY(0);
    setIsJumping(false);
    setDinoFrame(0);
    setObstacles([]);
    setClouds([]);
    velocityRef.current = 0;
    obstacleCounterRef.current = 0;
    cloudCounterRef.current = 0;
    animationCounterRef.current = 0;
  };

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: spacing.xl,
        gap: spacing.lg,
      }}
    >
      {/* Header con stats */}
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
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
          PUNTUACIÓN: {Math.floor(score / 10)}
        </Typography>
        <Typography
          sx={{
            color: colors.primary,
            fontSize: fontSizes.large,
            fontFamily: fonts.primary,
            fontWeight: 'bold',
            textShadow: shadows.text,
          }}
        >
          RECORD: {Math.floor(highScore / 10)}
        </Typography>
      </Box>

      {/* Game Area */}
      <Box
        sx={{
          width: '800px',
          height: '400px',
          border: `${borders.medium} solid ${colors.primary}`,
          backgroundColor: colors.black,
          position: 'relative',
          overflow: 'hidden',
          boxShadow: shadows.glowInset,
        }}
      >
        {/* Suelo */}
        <Box
          sx={{
            position: 'absolute',
            bottom: `${DINO_GAME_CONFIG.groundHeight - 2}px`,
            left: 0,
            width: '100%',
            height: '2px',
            backgroundColor: colors.primary,
            boxShadow: `0 0 10px ${colors.primary}`,
          }}
        />

        {/* Nubes de fondo */}
        {clouds.map(cloud => (
          <Box
            key={cloud.id}
            sx={{
              position: 'absolute',
              left: `${cloud.x}px`,
              top: `${cloud.y}px`,
              color: colors.primary,
              fontSize: '24px',
              opacity: 0.3,
              fontFamily: fonts.primary,
              animation: 'float 4s ease-in-out infinite',
              '@keyframes float': {
                '0%, 100%': { transform: 'translateY(0px)' },
                '50%': { transform: 'translateY(-5px)' },
              },
            }}
          >
            ☁
          </Box>
        ))}

        {/* Dinosaurio */}
        <Box
          sx={{
            position: 'absolute',
            left: '50px',
            bottom: `${DINO_GAME_CONFIG.groundHeight - dinoY}px`,
            width: `${DINO_GAME_CONFIG.dinoWidth}px`,
            height: `${DINO_GAME_CONFIG.dinoHeight}px`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'flex-end',
          }}
        >
          <Typography
            sx={{
              color: colors.primary,
              fontSize: '10px',
              fontFamily: fonts.primary,
              fontWeight: 'bold',
              textShadow: `0 0 10px ${colors.primary}`,
              lineHeight: 0.9,
              whiteSpace: 'pre',
            }}
          >
            {isJumping ? (
              // Frame de salto
              '        ████\n' +
              '      ██████\n' +
              '      ██████\n' +
              '      ██████\n' +
              '██    ██████\n' +
              '████  ██████\n' +
              '██████████  \n' +
              '  ████████  \n' +
              '    ██  ██  \n' +
              '    ██  ██  '
            ) : dinoFrame === 0 ? (
              // Frame 1 de correr
              '        ████\n' +
              '      ██████\n' +
              '      ██████\n' +
              '      ██████\n' +
              '██    ██████\n' +
              '████  ██████\n' +
              '██████████  \n' +
              '  ████████  \n' +
              '    ██      \n' +
              '      ██    '
            ) : (
              // Frame 2 de correr
              '        ████\n' +
              '      ██████\n' +
              '      ██████\n' +
              '      ██████\n' +
              '██    ██████\n' +
              '████  ██████\n' +
              '██████████  \n' +
              '  ████████  \n' +
              '      ██    \n' +
              '    ██      '
            )}
          </Typography>
        </Box>

        {/* Obstáculos */}
        {obstacles.map(obs => (
          <Box
            key={obs.id}
            sx={{
              position: 'absolute',
              left: `${obs.x}px`,
              bottom: obs.type === 'flying' ? `${obs.flyHeight}px` : `${DINO_GAME_CONFIG.groundHeight}px`,
              width: `${obs.width}px`,
              height: `${obs.height}px`,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            {obs.type === 'flying' && (
              <Typography
                sx={{
                  color: colors.primary,
                  fontSize: '10px',
                  fontFamily: fonts.primary,
                  fontWeight: 'bold',
                  textShadow: `0 0 10px ${colors.primary}`,
                  lineHeight: 0.9,
                  whiteSpace: 'pre',
                  animation: 'flap 0.3s infinite alternate',
                  '@keyframes flap': {
                    '0%': { transform: 'scaleY(1)' },
                    '100%': { transform: 'scaleY(0.9)' },
                  },
                }}
              >
                {'    ██    \n'}
                {'  ██████  \n'}
                {'████████  \n'}
                {'  ██████  '}
              </Typography>
            )}
            {obs.type === 'cactus-small' && (
              <Typography
                sx={{
                  color: colors.primary,
                  fontSize: '10px',
                  fontFamily: fonts.primary,
                  fontWeight: 'bold',
                  textShadow: `0 0 10px ${colors.primary}`,
                  lineHeight: 0.9,
                  whiteSpace: 'pre',
                  animation: 'sway 2s ease-in-out infinite',
                  '@keyframes sway': {
                    '0%, 100%': { transform: 'rotate(0deg)' },
                    '50%': { transform: 'rotate(2deg)' },
                  },
                }}
              >
                {'  ██  \n'}
                {'  ██  \n'}
                {'██████\n'}
                {'  ██  '}
              </Typography>
            )}
            {obs.type === 'cactus-medium' && (
              <Typography
                sx={{
                  color: colors.primary,
                  fontSize: '10px',
                  fontFamily: fonts.primary,
                  fontWeight: 'bold',
                  textShadow: `0 0 10px ${colors.primary}`,
                  lineHeight: 0.9,
                  whiteSpace: 'pre',
                  animation: 'sway 2.5s ease-in-out infinite',
                  '@keyframes sway': {
                    '0%, 100%': { transform: 'rotate(0deg)' },
                    '50%': { transform: 'rotate(-2deg)' },
                  },
                }}
              >
                {'    ██    \n'}
                {'  ██████  \n'}
                {'    ██    \n'}
                {'    ██    \n'}
                {'    ██    '}
              </Typography>
            )}
            {obs.type === 'cactus-double' && (
              <Typography
                sx={{
                  color: colors.primary,
                  fontSize: '10px',
                  fontFamily: fonts.primary,
                  fontWeight: 'bold',
                  textShadow: `0 0 10px ${colors.primary}`,
                  lineHeight: 0.9,
                  whiteSpace: 'pre',
                  animation: 'sway 3s ease-in-out infinite',
                  '@keyframes sway': {
                    '0%, 100%': { transform: 'rotate(0deg)' },
                    '50%': { transform: 'rotate(1deg)' },
                  },
                }}
              >
                {'  ██    ██  \n'}
                {'██████████  \n'}
                {'  ██    ██  \n'}
                {'  ██    ██  \n'}
                {'  ██    ██  '}
              </Typography>
            )}
          </Box>
        ))}

        {/* Game Over / Start Screen */}
        {(!gameStarted || gameOver) && (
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
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              gap: spacing.lg,
            }}
          >
            {gameOver && (
              <>
                <Typography
                  sx={{
                    color: colors.errorColor,
                    fontSize: fontSizes.massive,
                    fontFamily: fonts.primary,
                    fontWeight: 'bold',
                    textShadow: `0 0 20px ${colors.errorColor}`,
                    animation: 'flicker 0.15s infinite alternate',
                  }}
                >
                  GAME OVER
                </Typography>
                <Typography
                  sx={{
                    color: colors.primary,
                    fontSize: fontSizes.xlarge,
                    fontFamily: fonts.primary,
                    fontWeight: 'bold',
                    textShadow: shadows.text,
                    marginTop: spacing.md,
                  }}
                >
                  PUNTUACIÓN: {Math.floor(score / 10)}
                </Typography>
                {Math.floor(score / 10) >= Math.floor(highScore / 10) && highScore > 0 && (
                  <Typography
                    sx={{
                      color: colors.primary,
                      fontSize: fontSizes.large,
                      fontFamily: fonts.primary,
                      textShadow: shadows.textStrong,
                      marginTop: spacing.xs,
                      animation: 'pulse 1s infinite',
                    }}
                  >
                    ¡NUEVO RÉCORD!
                  </Typography>
                )}
              </>
            )}
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.xlarge,
                fontFamily: fonts.primary,
                textShadow: shadows.text,
              }}
            >
              {gameOver ? 'Presiona ENTER para reintentar' : 'Presiona ENTER para iniciar'}
            </Typography>
            <Typography
              sx={{
                color: colors.primary,
                fontSize: fontSizes.base,
                fontFamily: fonts.primary,
                textShadow: shadows.text,
                opacity: 0.7,
              }}
            >
              Usa ESPACIO para saltar | ESC para salir
            </Typography>
          </Box>
        )}
      </Box>

      {/* Botones de control */}
      <Box
        sx={{
          display: 'flex',
          gap: spacing.lg,
        }}
      >
        <Button
          onClick={gameStarted ? resetGame : startGame}
          sx={{
            padding: `${spacing.sm} ${spacing.xl}`,
            fontSize: fontSizes.base,
            fontFamily: fonts.primary,
            fontWeight: 'bold',
            color: colors.background,
            backgroundColor: colors.primary,
            border: `${borders.thin} solid ${colors.primary}`,
            borderRadius: borders.radius.small,
            boxShadow: shadows.glow(),
            '&:hover': {
              backgroundColor: '#00cc33',
              boxShadow: shadows.glowStrong,
            },
          }}
        >
          {gameStarted ? 'REINICIAR' : 'INICIAR JUEGO'}
        </Button>
        <Button
          onClick={onClose}
          sx={{
            padding: `${spacing.sm} ${spacing.xl}`,
            fontSize: fontSizes.base,
            fontFamily: fonts.primary,
            fontWeight: 'bold',
            color: colors.primary,
            backgroundColor: 'transparent',
            border: `${borders.thin} solid ${colors.primary}`,
            borderRadius: borders.radius.small,
            '&:hover': {
              backgroundColor: 'rgba(0, 255, 65, 0.1)',
            },
          }}
        >
          SALIR [ESC]
        </Button>
      </Box>
    </Box>
  );
};
