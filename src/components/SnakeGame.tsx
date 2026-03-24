import React, { useState, useEffect, useCallback } from 'react';
import { useInterval } from '../hooks/useInterval';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

export const SnakeGame = ({ onScoreChange }: { onScoreChange: (score: number) => void }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && gameOver) {
        resetGame();
        return;
      }

      if (e.key === ' ' && !gameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (isPaused || gameOver) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isPaused, gameOver]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    onScoreChange(0);
    setGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
    setFood(generateFood(INITIAL_SNAKE));
  };

  const gameLoop = useCallback(() => {
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { x: head.x + direction.x, y: head.y + direction.y };

      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        setIsPaused(true);
        return prevSnake;
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        setIsPaused(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 8;
          onScoreChange(newScore);
          if (newScore % 64 === 0) {
            setSpeed(prev => Math.max(40, prev - 15));
          }
          return newScore;
        });
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, onScoreChange]);

  useInterval(gameLoop, isPaused || gameOver ? null : speed);

  useEffect(() => {
    setFood(generateFood(INITIAL_SNAKE));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto font-mono">
      <div className="flex justify-between items-center w-full mb-2 px-2 border-b-2 border-[#FF00FF] pb-2">
        <div className="text-[#00FFFF] text-xl">
          [ PTR: {score.toString(16).padStart(4, '0').toUpperCase()} ]
        </div>
        <div className="text-[#FF00FF] text-xl animate-pulse">
          {isPaused && !gameOver ? 'ERR: HALTED' : gameOver ? 'ERR: FATAL' : 'SYS: RUNNING'}
        </div>
      </div>

      <div 
        className="relative bg-black border-4 border-[#00FFFF] p-1"
        style={{ 
          width: 'min(85vw, 500px)', 
          height: 'min(85vw, 500px)' 
        }}
      >
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #FF00FF 1px, transparent 1px), linear-gradient(to bottom, #FF00FF 1px, transparent 1px)',
            backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
          }}
        />

        {/* Game Canvas */}
        <div className="relative w-full h-full">
          {/* Food */}
          <div 
            className="absolute bg-[#FF00FF] animate-ping"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
            }}
          />
          <div 
            className="absolute bg-[#FF00FF]"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
            }}
          />

          {/* Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute ${isHead ? 'bg-[#FFFFFF] z-10' : 'bg-[#00FFFF]'}`}
                style={{
                  width: `${100 / GRID_SIZE}%`,
                  height: `${100 / GRID_SIZE}%`,
                  left: `${(segment.x / GRID_SIZE) * 100}%`,
                  top: `${(segment.y / GRID_SIZE) * 100}%`,
                  border: '1px solid #000'
                }}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(isPaused || gameOver) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 border-4 border-[#FF00FF] m-4">
            {gameOver ? (
              <>
                <h2 className="text-2xl md:text-3xl font-sans text-[#FF00FF] mb-4 text-center glitch-text" data-text="FATAL_EXCEPTION">FATAL_EXCEPTION</h2>
                <p className="text-[#00FFFF] mb-8 font-mono text-xl">DUMP: {score} BYTES</p>
                <button 
                  onClick={resetGame}
                  className="px-6 py-3 bg-[#00FFFF] text-black font-sans text-sm hover:bg-[#FF00FF] hover:text-white transition-colors cursor-pointer uppercase"
                >
                  REBOOT_SYS
                </button>
              </>
            ) : (
              <>
                <h2 className="text-2xl md:text-3xl font-sans text-[#00FFFF] mb-8 text-center glitch-text" data-text="AWAITING_INPUT">AWAITING_INPUT</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-8 py-4 bg-[#FF00FF] text-black font-sans text-sm hover:bg-[#00FFFF] hover:text-black transition-colors cursor-pointer uppercase"
                >
                  EXECUTE
                </button>
                <div className="mt-8 text-[#00FFFF] font-mono text-lg text-center space-y-2">
                  <p>&gt; INPUT: W,A,S,D / ARROWS</p>
                  <p>&gt; INTERRUPT: SPACE</p>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
