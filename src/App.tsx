import { useState, useEffect } from 'react';
import SnakeGame from './components/SnakeGame';

const TRACKS = [
  { id: 'SYS.TRK.01', title: 'NULL_POINTER_EXCEPTION', artist: 'NEURAL_NET_0x1' },
  { id: 'SYS.TRK.02', title: 'KERNEL_PANIC', artist: 'GHOST_IN_THE_MACHINE' },
  { id: 'SYS.TRK.03', title: 'BUFFER_OVERFLOW', artist: 'MAIN_FRAME_SND' },
];

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // random glitch effect trigger for UI elements
  const [glitchTrigger, setGlitchTrigger] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if(Math.random() > 0.8) {
        setGlitchTrigger(true);
        setTimeout(() => setGlitchTrigger(false), 200);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`w-full h-screen bg-vanta text-white flex flex-col font-terminal overflow-hidden selection:bg-[var(--color-cyan)] selection:text-black ${glitchTrigger ? 'animate-screen-tear' : ''}`}>
      {/* Scanlines and Noise */}
      <div className="fixed inset-0 scanlines z-50 pointer-events-none mix-blend-overlay opacity-50" />
      
      <header className="flex justify-between items-end p-8 border-b border-[var(--color-cyan-dim)] bg-black/40 relative">
        <div className="relative">
          <h1 
            data-text="NEUROMANCER_SNAKE"
            className="text-6xl md:text-8xl font-pixel tracking-tighter leading-[0.85] uppercase text-[var(--color-cyan)] animate-glitch-text"
          >
            Neuromancer<br/>Snake
          </h1>
          <p className="text-xs md:text-sm tracking-[0.4em] uppercase mt-6 text-[var(--color-magenta)] font-bold">System Protocol / Mainframe Access</p>
        </div>
        <div className="hidden md:flex flex-col items-end">
          <div className="text-8xl font-pixel text-[var(--color-cyan)] leading-none font-bold tracking-tighter drop-shadow-[0_0_10px_rgba(0,255,255,0.4)]">
            {currentScore.toString().padStart(4, '0')}
          </div>
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--color-cyan-dim)] mt-4 font-black bg-[var(--color-cyan)]/10 px-2 py-1">Registry Matrix Score</div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Data Streams */}
        <aside className="w-80 border-r border-[var(--color-cyan-dim)] p-8 flex flex-col bg-black/60 relative">
          <h2 className="text-xs font-pixel uppercase tracking-[0.2em] text-[var(--color-magenta)] mb-8 flex items-center gap-2">
            <span className="w-2 h-2 bg-[var(--color-magenta)] rounded-none animate-pulse shadow-[0_0_8px_var(--color-magenta)]" />
            AUDIO_DATA_STREAMS
          </h2>
          
          <div className="space-y-6">
            {TRACKS.map((track, index) => {
              const active = index === currentTrackIndex;
              return (
                <div 
                  key={track.id}
                  onClick={() => setCurrentTrackIndex(index)}
                  className={`p-4 transition-all cursor-pointer group relative ${
                    active 
                    ? 'border-glitch bg-[var(--color-cyan)]/10' 
                    : 'border border-[var(--color-cyan-dim)] border-dashed hover:border-[var(--color-cyan)]'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-pixel ${active ? 'text-[var(--color-cyan)] drop-shadow-[0_0_5px_var(--color-cyan)]' : 'text-[var(--color-cyan-dim)]'}`}>
                      {track.id}
                    </span>
                    {active && isPlaying && (
                      <span className="text-[8px] font-pixel bg-[var(--color-cyan)] text-black px-2 py-0.5 tracking-tighter animate-pulse">EXECUTING</span>
                    )}
                  </div>
                  <div className={`text-xl font-bold mt-3 ${active ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`}>
                    {track.title}
                  </div>
                  <div className="text-[12px] text-[var(--color-magenta-dim)] uppercase mt-1 tracking-wider">
                    // {track.artist}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-auto space-y-4 font-pixel">
            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-[var(--color-cyan-dim)]">
              <span>Bitrate</span>
              <span className="text-[var(--color-magenta)] animate-pulse">4096 kbps</span>
            </div>
            <div className="h-[1px] w-full bg-[var(--color-cyan-dim)] opacity-50" />
            <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-[var(--color-cyan-dim)]">
              <span>Buffer_State</span>
              <span className="text-[var(--color-cyan)] shadow-[0_0_5px_var(--color-cyan)]">OVERFLOW</span>
            </div>
          </div>
        </aside>

        {/* Center: Snake Game Window */}
        <section className="flex-1 bg-black flex items-center justify-center relative overflow-hidden group">
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,255,0.05)_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
           <SnakeGame onScoreUpdate={setCurrentScore} />
        </section>

        {/* Right: Visualizer Detail */}
        <aside className="w-24 border-l border-[var(--color-cyan-dim)] hidden md:flex flex-col items-center py-12 gap-2 bg-black/80">
          {[80, 40, 100, 30, 60, 90, 50, 40, 110, 20].map((h, i) => (
            <div 
              key={i} 
              className="w-full bg-[var(--color-cyan)] transition-all duration-75 shadow-[0_0_5px_var(--color-cyan)]"
              style={{ 
                height: isPlaying ? `${h + Math.random() * 40}px` : '4px',
                opacity: 0.2 + (indexToOpacity(i) * 0.8),
                transform: `scaleX(${isPlaying ? 1.5 : 1})`
              }}
            />
          ))}
          <div className="mt-auto writing-vertical uppercase text-[12px] tracking-[0.4em] text-[var(--color-magenta)] font-bold pb-8 whitespace-nowrap drop-shadow-[0_0_8px_var(--color-magenta)]">
            // CORTEX_LINK_ACTIVE
          </div>
        </aside>
      </main>

      <footer className="h-28 bg-black border-t border-[var(--color-cyan-dim)] flex items-center px-12 justify-between z-40 relative">
        <div className="flex items-center gap-6 w-1/3">
          <div className="w-14 h-14 bg-black flex items-center justify-center border-glitch overflow-hidden relative group">
             <div className={`w-full h-full absolute inset-0 bg-[var(--color-cyan)]/20 transition-opacity duration-75 ${isPlaying ? 'opacity-100 animate-pulse' : 'opacity-0'}`} />
             <span className="text-[10px] font-pixel text-[var(--color-cyan)] relative z-10 text-center leading-none mt-1">{TRACKS[currentTrackIndex].id}</span>
          </div>
          <div>
            <div className="text-[10px] font-pixel uppercase tracking-[0.2em] text-[var(--color-magenta)] mb-1">Source Audio Stream</div>
            <div className="text-sm font-bold uppercase text-white tracking-widest mt-2">
              {TRACKS[currentTrackIndex].title} <span className="text-[var(--color-cyan)] mx-2">::</span> {TRACKS[currentTrackIndex].artist}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-12 font-pixel">
          <button 
            onClick={() => setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length)}
            className="text-[var(--color-cyan-dim)] hover:text-[var(--color-cyan)] transition-colors cursor-pointer hover:drop-shadow-[0_0_5px_var(--color-cyan)]"
          > 
            [PREV]
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-8 py-3 transition-all cursor-pointer hover:scale-105 active:scale-95 border-glitch tracking-widest flex items-center justify-center ${
              isPlaying ? 'bg-[var(--color-cyan)] text-black shadow-[0_0_15px_var(--color-cyan)]' : 'bg-black text-[var(--color-cyan)]'
            }`}
          >
            <span className="mt-1">{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>

          <button 
            onClick={() => setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length)}
            className="text-[var(--color-cyan-dim)] hover:text-[var(--color-cyan)] transition-colors cursor-pointer hover:drop-shadow-[0_0_5px_var(--color-cyan)]"
          >
            [NEXT]
          </button>
        </div>

        <div className="flex items-center gap-8 w-1/3 justify-end group font-pixel">
          <div className="text-[10px] text-[var(--color-magenta)] uppercase tracking-widest drop-shadow-[0_0_5px_var(--color-magenta)]">VOL</div>
          <div className="w-36 h-[4px] bg-zinc-900 overflow-hidden relative border border-[var(--color-cyan-dim)]">
            <div className="absolute left-0 h-full w-3/4 bg-[var(--color-cyan-dim)] group-hover:bg-[var(--color-cyan)] transition-colors shadow-[0_0_5px_var(--color-cyan)]" />
          </div>
          <div className="text-[10px] text-[var(--color-cyan)]">0.75</div>
        </div>
      </footer>
    </div>
  );
}

function indexToOpacity(i: number) {
  const opacities = [1, 0.8, 0.6, 0.4, 0.2];
  return opacities[i % opacities.length];
}


