import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, BarChart2 } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'Cyber Pulse', artist: 'NEON_AI_01', color: 'var(--color-neon-cyan)', genre: 'Industrial' },
  { id: 2, title: 'Neon Dreams', artist: 'SYNTH_CORE', color: 'var(--color-neon-pink)', genre: 'Chillwave' },
  { id: 3, title: 'Data Stream', artist: 'TECH_NO_SYS', color: 'var(--color-neon-green)', genre: 'Techno' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressInterval = useRef<number | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = window.setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            handleNext();
            return 0;
          }
          return p + 0.5;
        });
      }, 500);
    } else {
      if (progressInterval.current) clearInterval(progressInterval.current);
    }
    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [isPlaying, currentTrackIndex]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div id="player-container" className="bg-dark-card rounded-2xl p-6 neon-border-cyan flex flex-col gap-6 w-full max-w-sm self-start">
      <div className="flex items-center gap-2 mb-2">
        <BarChart2 className="w-4 h-4 text-white/40" />
        <span className="text-[10px] tracking-widest text-white/40 font-mono uppercase">System Audio Stream</span>
      </div>

      {/* Album Art Placeholder */}
      <div className="relative aspect-square w-full bg-black/40 rounded-lg flex items-center justify-center overflow-hidden border border-white/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTrack.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.1, opacity: 0 }}
            className="flex flex-col items-center"
          >
            <Music className="w-16 h-16 mb-4" style={{ color: currentTrack.color }} />
            <div className="text-center">
              <span className="block text-[10px] font-mono opacity-40 mb-1">{currentTrack.genre.toUpperCase()}</span>
              <h3 className="text-xl font-bold tracking-tight">{currentTrack.title}</h3>
              <p className="text-sm opacity-60 font-mono">ID: {currentTrack.artist}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Visualizer Bars */}
        <div className="absolute bottom-0 left-0 right-0 h-16 flex items-end justify-center gap-1 px-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              animate={isPlaying ? {
                height: [10, Math.random() * 40 + 20, 10],
              } : { height: 10 }}
              transition={{
                repeat: Infinity,
                duration: 0.5 + Math.random(),
                ease: "easeInOut"
              }}
              className="w-full bg-white/10 rounded-t-sm"
              style={{ backgroundColor: isPlaying ? `${currentTrack.color}44` : 'rgba(255,255,255,0.1)' }}
            />
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            className="h-full"
            style={{ backgroundColor: currentTrack.color, width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/30">
          <span>{Math.floor(progress / 33)}:{(Math.floor(progress % 33) * 2).toString().padStart(2, '0')}</span>
          <span>03:00</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-8">
        <button 
          onClick={handlePrev}
          className="text-white/40 hover:text-white transition-colors cursor-pointer"
        >
          <SkipBack className="w-6 h-6" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
          style={{ backgroundColor: currentTrack.color, boxShadow: `0 0 15px ${currentTrack.color}` }}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-black fill-black" />
          ) : (
            <Play className="w-6 h-6 text-black fill-black ml-1" />
          )}
        </button>

        <button 
          onClick={handleNext}
          className="text-white/40 hover:text-white transition-colors cursor-pointer"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
