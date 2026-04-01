import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, opacity } from '../../styles/theme';
import { DINO_GAME_CONFIG } from '../../utils/constants';

export const DinoGameCanvas = ({ onClose }) => {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [showExitSummary, setShowExitSummary] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const canvasRef = useRef(null);
  const gameStateRef = useRef({
    dino: {
      x: 50,
      y: 0,
      width: 44,
      height: 47,
      jumping: false,
      ducking: false,
      velocity: 0,
      frame: 0,
      frameCounter: 0,
    },
    obstacles: [],
    clouds: [],
    ground: [],
    speed: 6,
    score: 0,
    obstacleTimer: 0,
    cloudTimer: 0,
    animationId: null,
    isRunning: false, // Nueva propiedad para controlar el loop
  });

  // Cargar high score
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

  // Dibujar dinosaurio con estilo pixel art
  const drawDino = (ctx, dino) => {
    const { x, y, width, height, jumping, ducking, frame } = dino;
    const groundY = 300;
    const dinoY = groundY - height + y;

    ctx.fillStyle = colors.primary;
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 10;

    if (ducking) {
      // Dinosaurio agachado
      const duckHeight = 30;
      const duckY = groundY - duckHeight;
      
      // Cuerpo largo
      ctx.fillRect(x + 10, duckY, 34, 18);
      // Cabeza extendida
      ctx.fillRect(x, duckY + 4, 14, 10);
      // Ojo
      ctx.fillStyle = colors.black;
      ctx.fillRect(x + 4, duckY + 6, 3, 3);
      ctx.fillStyle = colors.primary;
      // Cola
      ctx.fillRect(x + 44, duckY + 6, 8, 6);
      // Piernas agachadas
      ctx.fillRect(x + 20 + (frame % 2) * 14, duckY + 18, 8, 12);
    } else if (jumping) {
      // Dinosaurio saltando (T-Rex estilo Chrome)
      // Cola
      ctx.fillRect(x, dinoY + 18, 10, 8);
      // Cuerpo
      ctx.fillRect(x + 10, dinoY + 16, 18, 28);
      // Cuello
      ctx.fillRect(x + 22, dinoY + 10, 8, 12);
      // Cabeza
      ctx.fillRect(x + 22, dinoY, 14, 14);
      // Hocico
      ctx.fillRect(x + 36, dinoY + 4, 6, 8);
      // Ojo
      ctx.fillStyle = colors.black;
      ctx.fillRect(x + 28, dinoY + 4, 4, 4);
      ctx.fillStyle = colors.primary;
      // Boca
      ctx.fillRect(x + 36, dinoY + 10, 4, 2);
      // Brazos pequeños
      ctx.fillRect(x + 10, dinoY + 26, 6, 8);
      // Piernas recogidas
      ctx.fillRect(x + 14, dinoY + 38, 8, 6);
      ctx.fillRect(x + 20, dinoY + 38, 8, 6);
    } else {
      // Dinosaurio corriendo (T-Rex estilo Chrome)
      // Cola
      ctx.fillRect(x, dinoY + 18, 10, 8);
      // Cuerpo
      ctx.fillRect(x + 10, dinoY + 16, 18, 28);
      // Cuello
      ctx.fillRect(x + 22, dinoY + 10, 8, 12);
      // Cabeza
      ctx.fillRect(x + 22, dinoY, 14, 14);
      // Hocico
      ctx.fillRect(x + 36, dinoY + 4, 6, 8);
      // Ojo
      ctx.fillStyle = colors.black;
      ctx.fillRect(x + 28, dinoY + 4, 4, 4);
      ctx.fillStyle = colors.primary;
      // Boca abierta
      ctx.fillRect(x + 36, dinoY + 10, 4, 2);
      // Brazos pequeños
      ctx.fillRect(x + 10, dinoY + 26, 6, 8);
      // Piernas alternadas
      if (frame % 2 === 0) {
        ctx.fillRect(x + 14, dinoY + 34, 8, 13);
        ctx.fillRect(x + 20, dinoY + 38, 8, 9);
      } else {
        ctx.fillRect(x + 14, dinoY + 38, 8, 9);
        ctx.fillRect(x + 20, dinoY + 34, 8, 13);
      }
    }

    ctx.shadowBlur = 0;
  };

  // Dibujar cactus
  const drawCactus = (ctx, obstacle) => {
    const { x, type } = obstacle;
    const groundY = 300;

    ctx.fillStyle = colors.primary;
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 10;

    switch (type) {
      case 'small':
        // Cactus pequeño
        ctx.fillRect(x + 6, groundY - 35, 6, 35);
        ctx.fillRect(x, groundY - 30, 6, 12);
        ctx.fillRect(x + 12, groundY - 20, 6, 12);
        break;
      case 'large':
        // Cactus grande
        ctx.fillRect(x + 8, groundY - 50, 8, 50);
        ctx.fillRect(x, groundY - 40, 8, 16);
        ctx.fillRect(x + 16, groundY - 35, 8, 16);
        ctx.fillRect(x, groundY - 25, 8, 8);
        break;
      case 'double':
        // Cactus doble
        ctx.fillRect(x + 4, groundY - 35, 6, 35);
        ctx.fillRect(x, groundY - 30, 6, 12);
        ctx.fillRect(x + 20, groundY - 35, 6, 35);
        ctx.fillRect(x + 26, groundY - 25, 6, 12);
        break;
    }

    ctx.shadowBlur = 0;
  };

  // Dibujar pterodáctilo
  const drawPterodactyl = (ctx, obstacle) => {
    const { x, y, frame } = obstacle;

    ctx.fillStyle = colors.primary;
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 10;

    // Cuerpo
    ctx.fillRect(x + 8, y + 8, 16, 12);
    // Cabeza
    ctx.fillRect(x + 20, y + 4, 12, 8);
    // Pico
    ctx.fillRect(x + 28, y + 8, 4, 4);
    // Cola
    ctx.fillRect(x, y + 14, 8, 4);

    // Alas batiendo
    if (frame % 2 === 0) {
      ctx.fillRect(x + 8, y, 8, 8);
      ctx.fillRect(x + 8, y + 20, 8, 8);
    } else {
      ctx.fillRect(x + 4, y + 4, 12, 4);
      ctx.fillRect(x + 4, y + 20, 12, 4);
    }

    ctx.shadowBlur = 0;
  };

  // Dibujar nube
  const drawCloud = (ctx, cloud) => {
    const { x, y } = cloud;

    ctx.fillStyle = colors.primary;
    ctx.globalAlpha = 0.2;

    ctx.fillRect(x + 10, y, 20, 8);
    ctx.fillRect(x + 5, y + 8, 30, 8);
    ctx.fillRect(x, y + 16, 40, 8);

    ctx.globalAlpha = 1;
  };

  // Dibujar suelo
  const drawGround = (ctx, width) => {
    const groundY = 300;

    ctx.strokeStyle = colors.primary;
    ctx.lineWidth = 2;
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 5;

    // Línea del suelo
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();

    // Líneas decorativas
    for (let i = 0; i < width; i += 40) {
      ctx.fillRect(i, groundY + 5, 20, 2);
    }

    ctx.shadowBlur = 0;
  };

  // Game loop
  const gameLoop = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const state = gameStateRef.current;

    // Verificar si el juego debe continuar
    if (!state.isRunning) {
      return;
    }

    // Limpiar canvas
    ctx.fillStyle = colors.black;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dibujar suelo
    drawGround(ctx, canvas.width);

    // Actualizar y dibujar nubes
    state.clouds = state.clouds.filter(cloud => cloud.x > -50);
    state.clouds.forEach(cloud => {
      cloud.x -= 2;
      drawCloud(ctx, cloud);
    });

    // Generar nuevas nubes
    state.cloudTimer += 1;
    if (state.cloudTimer > 100) {
      state.cloudTimer = 0;
      state.clouds.push({
        x: canvas.width,
        y: Math.random() * 100 + 40,
      });
    }

    // Física del dinosaurio
    const dino = state.dino;
    if (dino.jumping) {
      dino.velocity += 0.8; // Gravedad
      dino.y += dino.velocity;

      if (dino.y >= 0) {
        dino.y = 0;
        dino.jumping = false;
        dino.velocity = 0;
      }
    }

    // Animación de correr
    if (!dino.jumping) {
      dino.frameCounter += 1;
      if (dino.frameCounter > 8) {
        dino.frameCounter = 0;
        dino.frame = (dino.frame + 1) % 2;
      }
    }

    // Dibujar dinosaurio
    drawDino(ctx, dino);

    // Actualizar y dibujar obstáculos
    state.obstacles = state.obstacles.filter(obs => obs.x > -60);
    state.obstacles.forEach(obs => {
      obs.x -= state.speed;
      if (obs.type === 'pterodactyl') {
        obs.frame = (obs.frame || 0) + 1;
        drawPterodactyl(ctx, obs);
      } else {
        drawCactus(ctx, obs);
      }

      // Colisión
      const dinoBox = {
        x: dino.x + 5,
        y: 300 - dino.height + dino.y + 5,
        width: dino.width - 10,
        height: (dino.ducking ? 30 : dino.height) - 10,
      };

      const obsBox = {
        x: obs.x + 5,
        y: obs.type === 'pterodactyl' ? obs.y + 5 : 300 - obs.height + 5,
        width: obs.width - 10,
        height: obs.height - 10,
      };

      if (
        dinoBox.x < obsBox.x + obsBox.width &&
        dinoBox.x + dinoBox.width > obsBox.x &&
        dinoBox.y < obsBox.y + obsBox.height &&
        dinoBox.y + dinoBox.height > obsBox.y
      ) {
        setGameOver(true);
        setGameStarted(false);
        state.isRunning = false; // Detener el loop
        cancelAnimationFrame(state.animationId);
        return;
      }
    });

    // Generar nuevos obstáculos
    state.obstacleTimer += 1;
    const minInterval = Math.max(50, 90 - Math.floor(state.score / 100));
    if (state.obstacleTimer > minInterval) {
      state.obstacleTimer = 0;
      const rand = Math.random();

      if (rand < 0.3) {
        // Pterodáctilo
        state.obstacles.push({
          x: canvas.width,
          y: Math.random() > 0.5 ? 200 : 240,
          type: 'pterodactyl',
          width: 46,
          height: 40,
          frame: 0,
        });
      } else if (rand < 0.6) {
        state.obstacles.push({
          x: canvas.width,
          type: 'small',
          width: 18,
          height: 45,
        });
      } else if (rand < 0.85) {
        state.obstacles.push({
          x: canvas.width,
          type: 'large',
          width: 24,
          height: 60,
        });
      } else {
        state.obstacles.push({
          x: canvas.width,
          type: 'double',
          width: 32,
          height: 45,
        });
      }
    }

    // Incrementar score y velocidad
    state.score += 1;
    setScore(state.score);
    if (state.score % 100 === 0 && state.speed < 12) {
      state.speed += 0.5;
    }

    // Continuar loop
    state.animationId = requestAnimationFrame(gameLoop);
  };

  // Control de teclado
  useEffect(() => {
    const handleKeyDown = (e) => {
      const state = gameStateRef.current;
      const dino = state.dino;

      if (e.code === 'Space') {
        e.preventDefault();
        if (gameStarted && !gameOver && !showExitSummary && !dino.jumping && dino.y === 0) {
          dino.jumping = true;
          dino.velocity = -15;
        }
        if (!gameStarted && !gameOver && !showExitSummary) {
          startGame();
        }
        if (gameOver && !showExitSummary) {
          startGame();
        }
      }

      if (e.code === 'ArrowDown') {
        e.preventDefault();
        if (gameStarted && !gameOver && !dino.jumping) {
          dino.ducking = true;
        }
      }

      if (e.code === 'Enter') {
        e.preventDefault();
        if (!showExitSummary && (!gameStarted || gameOver)) {
          startGame();
        }
      }

      if (e.code === 'Escape') {
        e.preventDefault();
        if (gameStarted && !gameOver && !showExitSummary) {
          // Si hay juego activo, mostrar resumen primero
          setShowExitSummary(true);
          setGameStarted(false);
          const state = gameStateRef.current;
          state.isRunning = false; // Detener el loop
          if (state.animationId) {
            cancelAnimationFrame(state.animationId);
          }
        } else {
          // Si no hay juego activo o ya está en resumen, cerrar
          onClose();
        }
      }
    };

    const handleKeyUp = (e) => {
      const state = gameStateRef.current;
      if (e.code === 'ArrowDown') {
        e.preventDefault();
        state.dino.ducking = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameStarted, gameOver, showExitSummary, onClose]);

  const startGame = () => {
    const state = gameStateRef.current;
    
    // Reset state
    state.dino = {
      x: 50,
      y: 0,
      width: 44,
      height: 47,
      jumping: false,
      ducking: false,
      velocity: 0,
      frame: 0,
      frameCounter: 0,
    };
    state.obstacles = [];
    state.clouds = [
      { x: 300, y: 80 },
      { x: 500, y: 120 },
    ];
    state.speed = 6;
    state.score = 0;
    state.obstacleTimer = 0;
    state.cloudTimer = 0;
    state.isRunning = true; // Iniciar el loop

    setScore(0);
    setGameStarted(true);
    setGameOver(false);
    setShowExitSummary(false);

    // Iniciar loop
    state.animationId = requestAnimationFrame(gameLoop);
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

      {/* Game Canvas */}
      <Box
        sx={{
          position: 'relative',
          border: `${borders.medium} solid ${colors.primary}`,
          boxShadow: shadows.glowInset,
        }}
      >
        <canvas
          ref={canvasRef}
          width={1000}
          height={350}
          style={{
            display: 'block',
            backgroundColor: colors.black,
          }}
        />

        {/* Game Over / Start Screen / Exit Summary */}
        {(!gameStarted || gameOver || showExitSummary) && (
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
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              gap: spacing.lg,
            }}
          >
            {(gameOver || showExitSummary) && (
              <>
                <Typography
                  sx={{
                    color: showExitSummary ? colors.primary : colors.errorColor,
                    fontSize: '48px',
                    fontFamily: fonts.primary,
                    fontWeight: 'bold',
                    textShadow: showExitSummary ? `0 0 20px ${colors.primary}` : `0 0 20px ${colors.errorColor}`,
                    animation: 'flicker 0.15s infinite alternate',
                  }}
                >
                  {showExitSummary ? 'JUEGO TERMINADO' : 'GAME OVER'}
                </Typography>
                <Typography
                  sx={{
                    color: colors.primary,
                    fontSize: fontSizes.xlarge,
                    fontFamily: fonts.primary,
                    fontWeight: 'bold',
                    textShadow: shadows.text,
                  }}
                >
                  PUNTUACIÓN: {Math.floor(score / 10)}
                </Typography>
                {Math.floor(score / 10) >= Math.floor(highScore / 10) && score > 0 && (
                  <Typography
                    sx={{
                      color: colors.primary,
                      fontSize: fontSizes.large,
                      fontFamily: fonts.primary,
                      textShadow: shadows.textStrong,
                      animation: 'pulse 1s infinite',
                    }}
                  >
                    ¡NUEVO RÉCORD!
                  </Typography>
                )}
              </>
            )}
            {!showExitSummary && (
              <Typography
                sx={{
                  color: colors.primary,
                  fontSize: fontSizes.large,
                  fontFamily: fonts.primary,
                  textShadow: shadows.text,
                }}
              >
                {gameOver ? 'Presiona ENTER para reintentar' : 'Presiona ENTER para iniciar'}
              </Typography>
            )}
            {showExitSummary && (
              <Button
                onClick={onClose}
                sx={{
                  color: colors.primary,
                  borderColor: colors.primary,
                  border: `${borders.medium} solid`,
                  padding: `${spacing.sm} ${spacing.xl}`,
                  fontSize: fontSizes.xlarge,
                  fontFamily: fonts.primary,
                  fontWeight: 'bold',
                  backgroundColor: colors.background,
                  textShadow: shadows.text,
                  boxShadow: `0 0 15px rgba(0, 255, 65, ${opacity.low})`,
                  animation: 'pulse 2s infinite',
                  marginTop: spacing.lg,
                  '&:hover': {
                    backgroundColor: `rgba(0, 255, 65, ${opacity.veryLow})`,
                    boxShadow: `0 0 25px rgba(0, 255, 65, ${opacity.medium})`,
                    transform: 'scale(1.05)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                ✕ CERRAR Y SALIR [ESC]
              </Button>
            )}
            {!showExitSummary && (
              <Typography
                sx={{
                  color: colors.primary,
                  fontSize: fontSizes.base,
                  fontFamily: fonts.primary,
                  textShadow: shadows.text,
                  opacity: 0.7,
                }}
              >
                ESPACIO: saltar | FLECHA ABAJO: agacharse | ESC: salir
              </Typography>
            )}
          </Box>
        )}
      </Box>

      {/* Botones de control */}
      <Box
        sx={{
          display: 'flex',
          gap: spacing.lg,
          justifyContent: 'center',
          marginTop: spacing.md,
        }}
      >
        {!gameStarted && (
          <Button
            onClick={startGame}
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
            ▶ INICIAR JUEGO [ENTER]
          </Button>
        )}
        <Button
          onClick={() => {
            if (gameStarted && !gameOver && !showExitSummary) {
              // Si hay juego activo, mostrar resumen primero
              setShowExitSummary(true);
              setGameStarted(false);
              const state = gameStateRef.current;
              state.isRunning = false; // Detener el loop
              if (state.animationId) {
                cancelAnimationFrame(state.animationId);
              }
            } else {
              // Si no hay juego activo o ya está en resumen, cerrar
              onClose();
            }
          }}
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
    </Box>
  );
};

export default DinoGameCanvas;
