"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { generateObstaclePattern, type GenerateObstaclePatternOutput } from '@/ai/flows/ai-powered-dynamic-obstacles';
import { GRAVITY, JUMP_STRENGTH, SPAWN_RATE, OBSTACLE_WIDTH, PLAYER_SIZE, INITIAL_GAME_SPEED, MAX_GAME_SPEED, SPEED_INCREMENT } from '@/lib/game-constants';
import { StartScreen } from './StartScreen';
import { GameOverOverlay } from './GameOverOverlay';
import { ScoreBoard } from './ScoreBoard';
import { Obstacle } from './Obstacle';
import { Clouds } from './Clouds';

type GameState = 'START' | 'PLAYING' | 'GAMEOVER';

interface ObstacleData {
  id: number;
  x: number;
  gapTop: number;
  gapHeight: number;
}

export function SkyTapGame() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [obstacles, setObstacles] = useState<ObstacleData[]>([]);
  const [playerPosition, setPlayerPosition] = useState(300);
  const [screenSize, setScreenSize] = useState({ width: 0, height: 0 });
  
  // Refs for high-frequency physics to avoid re-renders
  const gameLoopRef = useRef<number>(null);
  const playerYRef = useRef(300);
  const velocityRef = useRef(0);
  const lastSpawnRef = useRef(0);
  const obstaclesRef = useRef<ObstacleData[]>([]);
  const scoreRef = useRef(0);
  const gameSpeedRef = useRef(INITIAL_GAME_SPEED);
  const obstaclesAvoidedRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load high score
  useEffect(() => {
    const saved = localStorage.getItem('sky-tap-highscore');
    if (saved) setHighScore(parseInt(saved));

    const updateSize = () => {
      if (containerRef.current) {
        setScreenSize({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const resetGame = useCallback(() => {
    playerYRef.current = screenSize.height / 2;
    velocityRef.current = 0;
    obstaclesRef.current = [];
    scoreRef.current = 0;
    obstaclesAvoidedRef.current = 0;
    gameSpeedRef.current = INITIAL_GAME_SPEED;
    setScore(0);
    setObstacles([]);
    setPlayerPosition(playerYRef.current);
    setGameState('PLAYING');
  }, [screenSize]);

  const jump = useCallback(() => {
    if (gameState === 'PLAYING') {
      velocityRef.current = JUMP_STRENGTH;
    } else if (gameState === 'START') {
      resetGame();
    }
  }, [gameState, resetGame]);

  const gameOver = useCallback(() => {
    setGameState('GAMEOVER');
    if (scoreRef.current > highScore) {
      setHighScore(scoreRef.current);
      localStorage.setItem('sky-tap-highscore', scoreRef.current.toString());
    }
  }, [highScore]);

  const spawnObstacle = useCallback(async () => {
    const performanceFeedback = scoreRef.current > 10 ? "player is doing well" : "player started recently";
    
    let pattern: GenerateObstaclePatternOutput;
    try {
      // AI Powered obstacle generation
      pattern = await generateObstaclePattern({
        score: scoreRef.current,
        obstaclesAvoided: obstaclesAvoidedRef.current,
        gameSpeed: gameSpeedRef.current,
        playerPerformanceFeedback: performanceFeedback
      });
    } catch (e) {
      // Fallback
      pattern = {
        gapYPosition: 0.3 + Math.random() * 0.4,
        gapHeightPercentage: 0.25,
        difficultySuggestion: 'same'
      };
    }

    const gapHeight = screenSize.height * pattern.gapHeightPercentage;
    const gapTop = (screenSize.height - gapHeight) * pattern.gapYPosition;

    const newObstacle: ObstacleData = {
      id: Date.now(),
      x: screenSize.width,
      gapTop,
      gapHeight
    };

    obstaclesRef.current = [...obstaclesRef.current, newObstacle];
  }, [screenSize]);

  const update = useCallback((time: number) => {
    if (gameState !== 'PLAYING') return;

    // Physics
    velocityRef.current += GRAVITY;
    playerYRef.current += velocityRef.current;

    // Boundary checks
    if (playerYRef.current <= 0 || playerYRef.current >= screenSize.height - PLAYER_SIZE) {
      gameOver();
      return;
    }

    // Obstacle movement & Collision
    const currentSpeed = gameSpeedRef.current;
    const nextObstacles: ObstacleData[] = [];
    
    for (const obs of obstaclesRef.current) {
      const nextX = obs.x - currentSpeed;
      
      // Collision check
      const playerRect = { left: 50, right: 50 + PLAYER_SIZE, top: playerYRef.current, bottom: playerYRef.current + PLAYER_SIZE };
      const obsRect = { left: nextX, right: nextX + OBSTACLE_WIDTH };
      
      const inXRange = playerRect.right > obsRect.left && playerRect.left < obsRect.right;
      const hitTop = playerRect.top < obs.gapTop;
      const hitBottom = playerRect.bottom > obs.gapTop + obs.gapHeight;

      if (inXRange && (hitTop || hitBottom)) {
        gameOver();
        return;
      }

      // Scoring
      if (obs.x >= 50 && nextX < 50) {
        scoreRef.current += 1;
        obstaclesAvoidedRef.current += 1;
        setScore(scoreRef.current);
        // Slowly increase difficulty
        gameSpeedRef.current = Math.min(MAX_GAME_SPEED, gameSpeedRef.current + SPEED_INCREMENT);
      }

      if (nextX > -OBSTACLE_WIDTH) {
        nextObstacles.push({ ...obs, x: nextX });
      }
    }
    
    obstaclesRef.current = nextObstacles;

    // Spawn logic
    if (time - lastSpawnRef.current > SPAWN_RATE) {
      spawnObstacle();
      lastSpawnRef.current = time;
    }

    setPlayerPosition(playerYRef.current);
    setObstacles([...obstaclesRef.current]);
    gameLoopRef.current = requestAnimationFrame(update);
  }, [gameState, screenSize, spawnObstacle, gameOver]);

  useEffect(() => {
    if (gameState === 'PLAYING') {
      gameLoopRef.current = requestAnimationFrame(update);
    }
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameState, update]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [jump]);

  return (
    <div 
      ref={containerRef}
      className="game-container bg-background cursor-pointer"
      onMouseDown={jump}
    >
      <Clouds />
      
      {gameState === 'START' && <StartScreen highScore={highScore} onStart={resetGame} />}
      {gameState === 'GAMEOVER' && <GameOverOverlay score={score} highScore={highScore} onRestart={resetGame} />}
      
      {gameState !== 'START' && (
        <>
          <ScoreBoard score={score} />
          
          {/* Player Character (Yellow bird-like) */}
          <div 
            className="absolute z-20 transition-[transform] duration-75"
            style={{
              left: 50,
              top: playerPosition,
              width: PLAYER_SIZE,
              height: PLAYER_SIZE,
              transform: `rotate(${Math.min(30, Math.max(-30, velocityRef.current * 3))}deg)`
            }}
          >
            <div className="w-full h-full bg-primary rounded-full border-4 border-yellow-700 shadow-md relative overflow-hidden">
               {/* Eye */}
               <div className="absolute top-2 right-2 w-3 h-3 bg-white rounded-full border border-black">
                 <div className="absolute top-1 right-1 w-1 h-1 bg-black rounded-full" />
               </div>
               {/* Wing */}
               <div className="absolute bottom-2 left-2 w-5 h-3 bg-yellow-400 rounded-full border-b-2 border-yellow-600 animate-bounce" />
            </div>
          </div>

          {/* Obstacles */}
          {obstacles.map(obs => (
            <Obstacle 
              key={obs.id}
              x={obs.x}
              gapTop={obs.gapTop}
              gapHeight={obs.gapHeight}
              screenHeight={screenSize.height}
            />
          ))}
        </>
      )}

      {/* Ground (Visual only) */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-green-800 z-30" />
      <div className="absolute bottom-4 left-0 right-0 h-4 bg-green-600 z-30" />
    </div>
  );
}