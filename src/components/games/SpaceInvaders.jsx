import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { colors, fonts, fontSizes, spacing, borders, shadows, opacity } from '../../styles/theme';

export const SpaceInvaders = ({ onClose }) => {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [victory, setVictory] = useState(false);
  const [showExitSummary, setShowExitSummary] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [wave, setWave] = useState(1);
  
  const canvasRef = useRef(null);
  const gameStateRef = useRef({
    player: { x: 320, y: 390, width: 40, height: 30, speed: 6 },
    bullets: [],
    aliens: [],
    alienBullets: [],
    alienDirection: 1,
    alienMoveTimer: 0,
    alienShootTimer: 0,
    score: 0,
    lives: 3,
    wave: 1,
    alienSpeed: 30,
    shootFrequency: 60,
    animationId: null,
    isRunning: false,
    alienFrame: 0,
    canShoot: true,
  });

  // Cargar high score
  useEffect(() => {
    const saved = localStorage.getItem('spaceInvadersHighScore');
    if (saved) setHighScore(parseInt(saved));
  }, []);

  // Guardar high score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('spaceInvadersHighScore', score.toString());
    }
  }, [score, highScore]);

  // Inicializar aliens
  const initAliens = () => {
    const aliens = [];
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 11; col++) {
        aliens.push({
          x: col * 60 + 100,
          y: row * 50 + 50,
          width: 40,
          height: 30,
          alive: true,
          type: row < 2 ? 'squid' : row < 4 ? 'crab' : 'octopus',
        });
      }
    }
    return aliens;
  };

  // Dibujar jugador
  const drawPlayer = (ctx, player) => {
    ctx.fillStyle = colors.primary;
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 10;

    // Cañón
    ctx.fillRect(player.x + 16, player.y, 8, 8);
    // Base del cañón
    ctx.fillRect(player.x + 12, player.y + 8, 16, 8);
    // Cuerpo de la nave
    ctx.fillRect(player.x, player.y + 16, 40, 14);

    ctx.shadowBlur = 0;
  };

  // Dibujar alien
  const drawAlien = (ctx, alien, frame) => {
    if (!alien.alive) return;

    ctx.fillStyle = colors.primary;
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 8;

    const { x, y, type } = alien;

    switch (type) {
      case 'squid':
        // Alien superior (pulpo)
        if (frame % 2 === 0) {
          ctx.fillRect(x + 12, y, 16, 4);
          ctx.fillRect(x + 8, y + 4, 24, 12);
          ctx.fillRect(x + 4, y + 16, 8, 8);
          ctx.fillRect(x + 28, y + 16, 8, 8);
        } else {
          ctx.fillRect(x + 12, y, 16, 4);
          ctx.fillRect(x + 8, y + 4, 24, 12);
          ctx.fillRect(x, y + 16, 8, 8);
          ctx.fillRect(x + 32, y + 16, 8, 8);
        }
        break;
      case 'crab':
        // Alien medio (cangrejo)
        if (frame % 2 === 0) {
          ctx.fillRect(x + 4, y, 8, 4);
          ctx.fillRect(x + 28, y, 8, 4);
          ctx.fillRect(x + 8, y + 4, 24, 16);
          ctx.fillRect(x + 8, y + 20, 8, 6);
          ctx.fillRect(x + 24, y + 20, 8, 6);
        } else {
          ctx.fillRect(x, y, 8, 4);
          ctx.fillRect(x + 32, y, 8, 4);
          ctx.fillRect(x + 8, y + 4, 24, 16);
          ctx.fillRect(x + 4, y + 20, 8, 6);
          ctx.fillRect(x + 28, y + 20, 8, 6);
        }
        break;
      case 'octopus':
        // Alien inferior (medusa)
        if (frame % 2 === 0) {
          ctx.fillRect(x + 8, y, 24, 4);
          ctx.fillRect(x + 4, y + 4, 32, 12);
          ctx.fillRect(x + 4, y + 16, 8, 8);
          ctx.fillRect(x + 16, y + 16, 8, 8);
          ctx.fillRect(x + 28, y + 16, 8, 8);
        } else {
          ctx.fillRect(x + 8, y, 24, 4);
          ctx.fillRect(x + 4, y + 4, 32, 12);
          ctx.fillRect(x, y + 16, 8, 8);
          ctx.fillRect(x + 16, y + 16, 8, 8);
          ctx.fillRect(x + 32, y + 16, 8, 8);
        }
        break;
    }

    ctx.shadowBlur = 0;
  };

  // Dibujar bala
  const drawBullet = (ctx, bullet) => {
    ctx.fillStyle = colors.primary;
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 15;
    ctx.fillRect(bullet.x, bullet.y, 3, 10);
    ctx.shadowBlur = 0;
  };

  // Dibujar bala enemiga
  const drawAlienBullet = (ctx, bullet) => {
    ctx.fillStyle = colors.primary;
    ctx.shadowColor = colors.primary;
    ctx.shadowBlur = 10;
    if (bullet.frame % 2 === 0) {
      ctx.fillRect(bullet.x, bullet.y, 4, 8);
    } else {
      ctx.fillRect(bullet.x - 2, bullet.y, 8, 4);
    }
    ctx.shadowBlur = 0;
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

    // Dibujar jugador
    drawPlayer(ctx, state.player);

    // Actualizar y dibujar balas del jugador
    state.bullets = state.bullets.filter(bullet => {
      bullet.y -= 8;
      if (bullet.y < 0) return false;

      // Colisión con aliens
      let hit = false;
      state.aliens.forEach(alien => {
        if (alien.alive &&
            bullet.x > alien.x && bullet.x < alien.x + alien.width &&
            bullet.y > alien.y && bullet.y < alien.y + alien.height) {
          alien.alive = false;
          hit = true;
          state.score += alien.type === 'squid' ? 30 : alien.type === 'crab' ? 20 : 10;
          setScore(state.score);
        }
      });

      if (!hit) {
        drawBullet(ctx, bullet);
      }
      return !hit;
    });

    // Mover aliens
    state.alienMoveTimer++;
    if (state.alienMoveTimer > state.alienSpeed) {
      state.alienMoveTimer = 0;
      state.alienFrame = (state.alienFrame + 1) % 2;

      let shouldMoveDown = false;
      state.aliens.forEach(alien => {
        if (!alien.alive) return;
        alien.x += state.alienDirection * 10;
        if (alien.x <= 0 || alien.x >= canvas.width - alien.width) {
          shouldMoveDown = true;
        }
      });

      if (shouldMoveDown) {
        state.alienDirection *= -1;
        state.aliens.forEach(alien => {
          if (alien.alive) {
            alien.y += 20;
            if (alien.y + alien.height >= state.player.y) {
              setGameOver(true);
              setGameStarted(false);
              state.isRunning = false;
              cancelAnimationFrame(state.animationId);
            }
          }
        });
      }
    }

    // Dibujar aliens
    state.aliens.forEach(alien => {
      drawAlien(ctx, alien, state.alienFrame);
    });

    // Aliens disparan
    state.alienShootTimer++;
    if (state.alienShootTimer > state.shootFrequency) {
      state.alienShootTimer = 0;
      const aliveAliens = state.aliens.filter(a => a.alive);
      if (aliveAliens.length > 0) {
        const shooter = aliveAliens[Math.floor(Math.random() * aliveAliens.length)];
        state.alienBullets.push({
          x: shooter.x + shooter.width / 2,
          y: shooter.y + shooter.height,
          frame: 0,
        });
      }
    }

    // Actualizar balas enemigas
    state.alienBullets = state.alienBullets.filter(bullet => {
      bullet.y += 4;
      bullet.frame = (bullet.frame || 0) + 1;
      if (bullet.y > canvas.height) return false;

      // Colisión con jugador
      if (bullet.x > state.player.x && bullet.x < state.player.x + state.player.width &&
          bullet.y > state.player.y && bullet.y < state.player.y + state.player.height) {
        state.lives--;
        setLives(state.lives);
        if (state.lives <= 0) {
          setGameOver(true);
          setGameStarted(false);
          state.isRunning = false;
          cancelAnimationFrame(state.animationId);
        }
        return false;
      }

      drawAlienBullet(ctx, bullet);
      return true;
    });

    // Verificar victoria - nueva oleada
    if (state.aliens.every(a => !a.alive)) {
      state.wave++;
      setWave(state.wave);
      state.aliens = initAliens();
      // Aumentar dificultad
      state.alienSpeed = Math.max(10, 30 - state.wave * 2);
      state.shootFrequency = Math.max(20, 60 - state.wave * 5);
      // Bonus por completar oleada
      state.score += state.wave * 100;
      setScore(state.score);
    }

    // Continuar loop
    state.animationId = requestAnimationFrame(gameLoop);
  };

  // Control de teclado y ratón
  useEffect(() => {
    const keysPressed = {};

    const handleKeyDown = (e) => {
      keysPressed[e.code] = true;
      const state = gameStateRef.current;

      if (e.code === 'Space') {
        e.preventDefault();
        if (gameStarted && !gameOver && !showExitSummary && !victory && state.canShoot) {
          state.bullets.push({
            x: state.player.x + state.player.width / 2,
            y: state.player.y,
          });
          state.canShoot = false;
        }
        if (!gameStarted && !gameOver && !showExitSummary && !victory) {
          startGame();
        }
      }

      if (e.code === 'Enter') {
        e.preventDefault();
        if (!showExitSummary && (!gameStarted || gameOver || victory)) {
          startGame();
        }
      }

      if (e.code === 'Escape') {
        e.preventDefault();
        if (gameStarted && !gameOver && !showExitSummary && !victory) {
          setShowExitSummary(true);
          setGameStarted(false);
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
      const state = gameStateRef.current;
      if (e.code === 'Space') {
        state.canShoot = true;
      }
    };

    // Control de ratón
    const handleMouseMove = (e) => {
      if (!gameStarted || gameOver || showExitSummary || victory) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const state = gameStateRef.current;
      
      state.player.x = Math.max(0, Math.min(760, mouseX - state.player.width / 2));
    };

    const handleMouseClick = (e) => {
      if (!gameStarted || gameOver || showExitSummary || victory) return;
      
      const state = gameStateRef.current;
      if (state.canShoot) {
        state.bullets.push({
          x: state.player.x + state.player.width / 2,
          y: state.player.y,
        });
        state.canShoot = false;
        setTimeout(() => {
          state.canShoot = true;
        }, 100);
      }
    };

    // Movimiento continuo
    const movePlayer = () => {
      if (!gameStarted || gameOver || showExitSummary || victory) return;
      
      const state = gameStateRef.current;
      if (keysPressed['ArrowLeft'] && state.player.x > 0) {
        state.player.x -= state.player.speed;
      }
      if (keysPressed['ArrowRight'] && state.player.x < 760) {
        state.player.x += state.player.speed;
      }
    };

    const moveInterval = setInterval(movePlayer, 16);

    const canvas = canvasRef.current;

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    if (canvas) {
      canvas.addEventListener('mousemove', handleMouseMove);
      canvas.addEventListener('click', handleMouseClick);
    }
    
    return () => {
      clearInterval(moveInterval);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('click', handleMouseClick);
      }
    };
  }, [gameStarted, gameOver, showExitSummary, victory, onClose]);

  const startGame = () => {
    const state = gameStateRef.current;
    
    state.player = { x: 320, y: 390, width: 40, height: 30, speed: 6 };
    state.bullets = [];
    state.aliens = initAliens();
    state.alienBullets = [];
    state.alienDirection = 1;
    state.alienMoveTimer = 0;
    state.alienShootTimer = 0;
    state.alienFrame = 0;
    state.score = 0;
    state.lives = 3;
    state.wave = 1;
    state.alienSpeed = 30;
    state.shootFrequency = 60;
    state.isRunning = true;
    state.canShoot = true;

    setScore(0);
    setLives(3);
    setWave(1);
    setGameStarted(true);
    setGameOver(false);
    setVictory(false);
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
      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ color: colors.primary, fontSize: fontSizes.large, fontFamily: fonts.primary, fontWeight: 'bold', textShadow: shadows.text }}>
          PUNTUACIÓN: {score}
        </Typography>
        <Typography sx={{ color: colors.primary, fontSize: fontSizes.large, fontFamily: fonts.primary, fontWeight: 'bold', textShadow: shadows.text }}>
          OLEADA: {wave}
        </Typography>
        <Typography sx={{ color: colors.primary, fontSize: fontSizes.large, fontFamily: fonts.primary, fontWeight: 'bold', textShadow: shadows.text }}>
          VIDAS: {lives}
        </Typography>
        <Typography sx={{ color: colors.primary, fontSize: fontSizes.large, fontFamily: fonts.primary, fontWeight: 'bold', textShadow: shadows.text }}>
          RECORD: {highScore}
        </Typography>
      </Box>

      {/* Canvas */}
      <Box sx={{ position: 'relative', border: `${borders.medium} solid ${colors.primary}`, boxShadow: shadows.glowInset }}>
        <canvas ref={canvasRef} width={800} height={450} style={{ display: 'block', backgroundColor: colors.black }} />

        {/* Overlays */}
        {(!gameStarted || gameOver || victory || showExitSummary) && (
          <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0, 0, 0, 0.85)', gap: spacing.lg }}>
            {(gameOver || victory || showExitSummary) && (
              <>
                <Typography sx={{ color: victory ? colors.primary : showExitSummary ? colors.primary : colors.errorColor, fontSize: '48px', fontFamily: fonts.primary, fontWeight: 'bold', textShadow: victory || showExitSummary ? `0 0 20px ${colors.primary}` : `0 0 20px ${colors.errorColor}`, animation: 'flicker 0.15s infinite alternate' }}>
                  {victory ? '¡VICTORIA!' : showExitSummary ? 'JUEGO TERMINADO' : 'GAME OVER'}
                </Typography>
                <Typography sx={{ color: colors.primary, fontSize: fontSizes.xlarge, fontFamily: fonts.primary, fontWeight: 'bold', textShadow: shadows.text }}>
                  PUNTUACIÓN: {score}
                </Typography>
                {score >= highScore && score > 0 && (
                  <Typography sx={{ color: colors.primary, fontSize: fontSizes.large, fontFamily: fonts.primary, textShadow: shadows.textStrong, animation: 'pulse 1s infinite' }}>
                    ¡NUEVO RÉCORD!
                  </Typography>
                )}
              </>
            )}
            {!showExitSummary && (
              <Typography sx={{ color: colors.primary, fontSize: fontSizes.large, fontFamily: fonts.primary, textShadow: shadows.text }}>
                {gameOver || victory ? 'Presiona ENTER para reintentar' : 'Presiona ENTER para iniciar'}
              </Typography>
            )}
            {showExitSummary && (
              <Button onClick={onClose} sx={{ color: colors.primary, borderColor: colors.primary, border: `${borders.medium} solid`, padding: `${spacing.sm} ${spacing.xl}`, fontSize: fontSizes.xlarge, fontFamily: fonts.primary, fontWeight: 'bold', backgroundColor: colors.background, textShadow: shadows.text, boxShadow: `0 0 15px rgba(0, 255, 65, ${opacity.low})`, animation: 'pulse 2s infinite', marginTop: spacing.lg, '&:hover': { backgroundColor: `rgba(0, 255, 65, ${opacity.veryLow})`, boxShadow: `0 0 25px rgba(0, 255, 65, ${opacity.medium})`, transform: 'scale(1.05)' }, transition: 'all 0.3s ease' }}>
                ✕ CERRAR Y SALIR [ESC]
              </Button>
            )}
            {!showExitSummary && (
              <Typography sx={{ color: colors.primary, fontSize: fontSizes.base, fontFamily: fonts.primary, textShadow: shadows.text, opacity: 0.7 }}>
                FLECHAS: mover | ESPACIO/CLICK: disparar | RATÓN: mover | ESC: salir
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
            if (gameStarted && !gameOver && !showExitSummary && !victory) {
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

export default SpaceInvaders;
