import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, opacity } from '../../styles/theme';

export const Pong = ({ onClose }) => {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [showExitSummary, setShowExitSummary] = useState(false);
  const [playerScore, setPlayerScore] = useState(0);
  const [cpuScore, setCpuScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const canvasRef = useRef(null);
  const gameStateRef = useRef({
    ball: { x: 400, y: 225, vx: 5, vy: 5, size: 8 },
    player: { x: 50, y: 185, width: 12, height: 80, speed: 8 },
    cpu: { x: 738, y: 185, width: 12, height: 80, speed: 5 },
    playerScore: 0,
    cpuScore: 0,
    animationId: null,
    isRunning: false,
    ballTrail: [],
  });

  const WINNING_SCORE = 10;

  // Cargar high score
  useEffect(() => {
    const saved = localStorage.getItem('pongHighScore');
    if (saved) setHighScore(parseInt(saved));
  }, []);

  // Guardar high score
  useEffect(() => {
    if (playerScore > highScore) {
      setHighScore(playerScore);
      localStorage.setItem('pongHighScore', playerScore.toString());
    }
  }, [playerScore, highScore]);

  // Dibujar paleta
  const drawPaddle = (ctx, paddle) => {
    ctx.fillStyle = colors.primary;
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 15;
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
    ctx.shadowBlur = 0;
  };

  // Dibujar bola
  const drawBall = (ctx, ball) => {
    // Trail de la bola
    ctx.fillStyle = colors.primary;
    gameStateRef.current.ballTrail.forEach((pos, i) => {
      ctx.globalAlpha = 0.1 + (i / gameStateRef.current.ballTrail.length) * 0.4;
      ctx.shadowColor = colors.primary;
      ctx.shadowBlur = 10;
      ctx.fillRect(pos.x - ball.size / 2, pos.y - ball.size / 2, ball.size, ball.size);
    });
    ctx.globalAlpha = 1;

    // Bola principal
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 20;
    ctx.fillRect(ball.x - ball.size / 2, ball.y - ball.size / 2, ball.size, ball.size);
    ctx.shadowBlur = 0;
  };

  // Dibujar línea central
  const drawCenterLine = (ctx, height) => {
    ctx.strokeStyle = colors.primary;
    ctx.globalAlpha = 0.3;
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(400, 0);
    ctx.lineTo(400, height);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  };

  // Game loop
  const gameLoop = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const state = gameStateRef.current;

    if (!state.isRunning) return;

    // Limpiar canvas
    ctx.fillStyle = colors.black;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Línea central
    drawCenterLine(ctx, canvas.height);

    // Mover bola
    state.ball.x += state.ball.vx;
    state.ball.y += state.ball.vy;

    // Trail de la bola
    state.ballTrail.push({ x: state.ball.x, y: state.ball.y });
    if (state.ballTrail.length > 5) {
      state.ballTrail.shift();
    }

    // Rebote en paredes superior/inferior
    if (state.ball.y <= 0 || state.ball.y >= canvas.height) {
      state.ball.vy *= -1;
    }

    // Colisión con paleta del jugador
    if (state.ball.x <= state.player.x + state.player.width &&
        state.ball.x >= state.player.x &&
        state.ball.y >= state.player.y &&
        state.ball.y <= state.player.y + state.player.height) {
      state.ball.vx = Math.abs(state.ball.vx);
      const hitPos = (state.ball.y - state.player.y) / state.player.height;
      state.ball.vy = (hitPos - 0.5) * 10;
    }

    // Colisión con paleta CPU
    if (state.ball.x >= state.cpu.x &&
        state.ball.x <= state.cpu.x + state.cpu.width &&
        state.ball.y >= state.cpu.y &&
        state.ball.y <= state.cpu.y + state.cpu.height) {
      state.ball.vx = -Math.abs(state.ball.vx);
      const hitPos = (state.ball.y - state.cpu.y) / state.cpu.height;
      state.ball.vy = (hitPos - 0.5) * 10;
    }

    // Punto para CPU
    if (state.ball.x < 0) {
      state.cpuScore++;
      setCpuScore(state.cpuScore);
      resetBall(state);
      if (state.cpuScore >= WINNING_SCORE) {
        setGameOver(true);
        setGameStarted(false);
        state.isRunning = false;
        cancelAnimationFrame(state.animationId);
      }
    }

    // Punto para Jugador
    if (state.ball.x > canvas.width) {
      state.playerScore++;
      setPlayerScore(state.playerScore);
      resetBall(state);
      if (state.playerScore >= WINNING_SCORE) {
        setGameOver(true);
        setGameStarted(false);
        state.isRunning = false;
        cancelAnimationFrame(state.animationId);
      }
    }

    // IA de CPU (seguir la bola)
    const cpuCenter = state.cpu.y + state.cpu.height / 2;
    if (state.ball.x > canvas.width / 2) {
      if (cpuCenter < state.ball.y - 10) {
        state.cpu.y += state.cpu.speed;
      } else if (cpuCenter > state.ball.y + 10) {
        state.cpu.y -= state.cpu.speed;
      }
    }

    // Límites de CPU
    if (state.cpu.y < 0) state.cpu.y = 0;
    if (state.cpu.y > canvas.height - state.cpu.height) {
      state.cpu.y = canvas.height - state.cpu.height;
    }

    // Dibujar
    drawPaddle(ctx, state.player);
    drawPaddle(ctx, state.cpu);
    drawBall(ctx, state.ball);

    // Continuar loop
    state.animationId = requestAnimationFrame(gameLoop);
  };

  const resetBall = (state) => {
    state.ball.x = 400;
    state.ball.y = 225;
    state.ball.vx = (Math.random() > 0.5 ? 1 : -1) * 5;
    state.ball.vy = (Math.random() - 0.5) * 6;
    state.ballTrail = [];
  };

  // Control de teclado y ratón
  useEffect(() => {
    const keysPressed = {};

    const handleKeyDown = (e) => {
      keysPressed[e.code] = true;

      if (e.code === 'Enter') {
        e.preventDefault();
        if (!showExitSummary && (!gameStarted || gameOver)) {
          startGame();
        }
      }

      if (e.code === 'Escape') {
        e.preventDefault();
        if (gameStarted && !gameOver && !showExitSummary) {
          setShowExitSummary(true);
          setGameStarted(false);
          const state = gameStateRef.current;
          state.isRunning = false;
          if (state.animationId) {
            cancelAnimationFrame(state.animationId);
          }
        } else {
          onClose();
        }
      }
    };

    const handleKeyUp = (e) => {
      delete keysPressed[e.code];
    };

    // Control de ratón
    const handleMouseMove = (e) => {
      if (!gameStarted || gameOver || showExitSummary) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const rect = canvas.getBoundingClientRect();
      const mouseY = e.clientY - rect.top;
      const state = gameStateRef.current;
      
      state.player.y = Math.max(0, Math.min(370, mouseY - state.player.height / 2));
    };

    // Movimiento continuo
    const movePlayer = () => {
      if (!gameStarted || gameOver || showExitSummary) return;
      
      const state = gameStateRef.current;
      if (keysPressed['ArrowUp'] && state.player.y > 0) {
        state.player.y -= state.player.speed;
      }
      if (keysPressed['ArrowDown'] && state.player.y < 370) {
        state.player.y += state.player.speed;
      }
    };

    const moveInterval = setInterval(movePlayer, 16);

    const canvas = canvasRef.current;

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    if (canvas) {
      canvas.addEventListener('mousemove', handleMouseMove);
    }
    
    return () => {
      clearInterval(moveInterval);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [gameStarted, gameOver, showExitSummary, onClose]);

  const startGame = () => {
    const state = gameStateRef.current;
    
    state.ball = { x: 400, y: 225, vx: 5, vy: 5, size: 8 };
    state.ballTrail = [];
    state.player = { x: 50, y: 185, width: 12, height: 80, speed: 8 };
    state.cpu = { x: 738, y: 185, width: 12, height: 80, speed: 5 };
    state.playerScore = 0;
    state.cpuScore = 0;
    state.isRunning = true;

    setPlayerScore(0);
    setCpuScore(0);
    setGameStarted(true);
    setGameOver(false);
    setShowExitSummary(false);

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
        padding: spacing.md,
        gap: spacing.sm,
      }}
    >
      {/* Header */}
      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
        <Typography sx={{ color: colors.primary, fontSize: '48px', fontFamily: fonts.primary, fontWeight: 'bold', textShadow: shadows.text }}>
          {playerScore}
        </Typography>
        <Typography sx={{ color: colors.primary, fontSize: fontSizes.large, fontFamily: fonts.primary, fontWeight: 'bold', textShadow: shadows.text }}>
          RECORD: {highScore}
        </Typography>
        <Typography sx={{ color: colors.primary, fontSize: '48px', fontFamily: fonts.primary, fontWeight: 'bold', textShadow: shadows.text }}>
          {cpuScore}
        </Typography>
      </Box>

      {/* Canvas */}
      <Box sx={{ position: 'relative', border: `${borders.medium} solid ${colors.primary}`, boxShadow: shadows.glowInset }}>
        <canvas ref={canvasRef} width={800} height={450} style={{ display: 'block', backgroundColor: colors.black }} />

        {/* Overlays */}
        {(!gameStarted || gameOver || showExitSummary) && (
          <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0, 0, 0, 0.85)', gap: spacing.lg }}>
            {(gameOver || showExitSummary) && (
              <>
                <Typography sx={{ color: playerScore >= WINNING_SCORE ? colors.primary : showExitSummary ? colors.primary : colors.errorColor, fontSize: '48px', fontFamily: fonts.primary, fontWeight: 'bold', textShadow: playerScore >= WINNING_SCORE || showExitSummary ? `0 0 20px ${colors.primary}` : `0 0 20px ${colors.errorColor}`, animation: 'flicker 0.15s infinite alternate' }}>
                  {playerScore >= WINNING_SCORE ? '¡VICTORIA!' : showExitSummary ? 'JUEGO PAUSADO' : '¡DERROTA!'}
                </Typography>
                <Typography sx={{ color: colors.primary, fontSize: fontSizes.xlarge, fontFamily: fonts.primary, fontWeight: 'bold', textShadow: shadows.text }}>
                  {playerScore} - {cpuScore}
                </Typography>
                {playerScore > highScore && playerScore > 0 && (
                  <Typography sx={{ color: colors.primary, fontSize: fontSizes.large, fontFamily: fonts.primary, textShadow: shadows.textStrong, animation: 'pulse 1s infinite' }}>
                    ¡NUEVO RÉCORD!
                  </Typography>
                )}
              </>
            )}
            {!showExitSummary && (
              <Typography sx={{ color: colors.primary, fontSize: fontSizes.large, fontFamily: fonts.primary, textShadow: shadows.text }}>
                {gameOver ? 'Presiona ENTER para reintentar' : 'Presiona ENTER para iniciar'}
              </Typography>
            )}
            {showExitSummary && (
              <Button onClick={onClose} sx={{ color: colors.primary, borderColor: colors.primary, border: `${borders.medium} solid`, padding: `${spacing.sm} ${spacing.xl}`, fontSize: fontSizes.xlarge, fontFamily: fonts.primary, fontWeight: 'bold', backgroundColor: colors.background, textShadow: shadows.text, boxShadow: `0 0 15px rgba(0, 255, 65, ${opacity.low})`, animation: 'pulse 2s infinite', marginTop: spacing.lg, '&:hover': { backgroundColor: `rgba(0, 255, 65, ${opacity.veryLow})`, boxShadow: `0 0 25px rgba(0, 255, 65, ${opacity.medium})`, transform: 'scale(1.05)' }, transition: 'all 0.3s ease' }}>
                ✕ CERRAR Y SALIR [ESC]
              </Button>
            )}
            {!showExitSummary && (
              <Typography sx={{ color: colors.primary, fontSize: fontSizes.base, fontFamily: fonts.primary, textShadow: shadows.text, opacity: 0.7 }}>
                FLECHAS: mover | RATÓN: mover | ESC: salir | Primero en {WINNING_SCORE} puntos gana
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
              setShowExitSummary(true);
              setGameStarted(false);
              const state = gameStateRef.current;
              state.isRunning = false;
              if (state.animationId) {
                cancelAnimationFrame(state.animationId);
              }
            } else {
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

export default Pong;
