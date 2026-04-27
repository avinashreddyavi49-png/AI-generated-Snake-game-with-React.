import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 7 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setIsGameOver(false);
    setScore(0);
    onScoreUpdate(0);
    setIsPaused(false);
    generateFood();
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        const nextScore = score + 10;
        setScore(nextScore);
        onScoreUpdate(nextScore);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, generateFood, onScoreUpdate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      switch (key) {
        case 'arrowup':
        case 'w':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'arrowdown':
        case 's':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'arrowleft':
        case 'a':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'arrowright':
        case 'd':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = window.setInterval(moveSnake, 80);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver]);

  return (
    <div id="snake-container" className="flex-1 flex flex-col items-center justify-center relative h-full w-full font-terminal p-8">
      {/* Grid Overlay Background */}
      <div className="absolute inset-0 glitch-grid opacity-20 pointer-events-none" />

      {/* Game Board */}
      <div 
        className="relative bg-vanta backdrop-blur-sm border-glitch z-10"
        style={{ 
          width: 'min(70vh, 500px)', 
          aspectRatio: '1/1',
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Snake segments */}
        {snake.map((segment, i) => (
          <div
            key={`${segment.x}-${segment.y}-${i}`}
            className="absolute h-[5%] w-[5%]"
            style={{
              left: `${segment.x * 5}%`,
              top: `${segment.y * 5}%`,
              backgroundColor: i === 0 ? 'var(--color-cyan)' : 'var(--color-cyan-dim)',
              zIndex: 10,
              boxShadow: i === 0 ? '0 0 10px var(--color-cyan)' : 'inset 0 0 5px var(--color-cyan)',
              border: '1px solid var(--color-vanta)'
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute h-[5%] w-[5%] bg-[var(--color-magenta)] animate-pulse"
          style={{
            left: `${food.x * 5}%`,
            top: `${food.y * 5}%`,
            boxShadow: '0 0 15px var(--color-magenta), inset 0 0 5px white',
            zIndex: 5
          }}
        />

        {/* State Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-12 text-center border-glitch-magenta overflow-hidden"
            >
              <div className="absolute inset-0 scanlines opacity-50 pointer-events-none" />
              {isGameOver ? (
                <div className="space-y-8 relative z-10">
                  <h2 
                    data-text="FATAL_ERROR"
                    className="text-5xl md:text-6xl font-pixel text-[var(--color-magenta)] leading-none animate-glitch-text"
                  >
                    FATAL_ERROR
                  </h2>
                  <p className="text-[var(--color-cyan)] font-terminal text-xl uppercase tracking-widest bg-black p-2 border border-[var(--color-cyan-dim)]">EXCEPTION_0x59: REGISTRY {score}</p>
                  <button
                    onClick={resetGame}
                    className="px-8 py-3 bg-[var(--color-magenta)] text-black font-pixel uppercase tracking-widest text-lg hover:bg-white transition-colors shadow-[0_0_15px_var(--color-magenta)] cursor-pointer mt-4"
                  >
                    REBOOT_SYSTEM
                  </button>
                </div>
              ) : (
                <div className="space-y-8 relative z-10">
                  <h2 
                    data-text="PROCESS_SUSPENDED"
                    className="text-4xl md:text-5xl font-pixel text-[var(--color-cyan)] leading-[1.2] animate-glitch-text"
                  >
                    PROCESS<br/>SUSPENDED
                  </h2>
                  <p className="text-[var(--color-magenta)] font-terminal text-lg tracking-widest">// AWAITING USER INPUT</p>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="px-8 py-3 border-glitch bg-black text-[var(--color-cyan)] font-pixel uppercase tracking-widest text-lg hover:bg-[var(--color-cyan)] hover:text-black transition-colors cursor-pointer mt-4 shadow-[0_0_15px_var(--color-cyan)]"
                  >
                    RESUME_SEQUENCE
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Side Controls Overlay - Fixed positioned relative to board corner */}
      <div className="absolute right-8 bottom-8 flex flex-col gap-2 pointer-events-none opacity-40 md:opacity-100 z-20 font-pixel">
        <div className="text-[var(--color-magenta)] text-[8px] mb-2 tracking-widest text-right drop-shadow-[0_0_5px_var(--color-magenta)]">MANUAL_OVERRIDE</div>
        <div className="w-12 h-12 border border-[var(--color-cyan-dim)] flex items-center justify-center text-[var(--color-cyan)] bg-black/50 mx-auto">W</div>
        <div className="flex gap-2">
           <div className="w-12 h-12 border border-[var(--color-cyan-dim)] flex items-center justify-center text-[var(--color-cyan)] bg-black/50">A</div>
           <div className="w-12 h-12 border-glitch text-black bg-[var(--color-cyan)] flex items-center justify-center shadow-[0_0_10px_var(--color-cyan)]">S</div>
           <div className="w-12 h-12 border border-[var(--color-cyan-dim)] flex items-center justify-center text-[var(--color-cyan)] bg-black/50">D</div>
        </div>
      </div>
    </div>
  );
}
