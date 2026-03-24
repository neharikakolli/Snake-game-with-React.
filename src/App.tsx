/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-[#00FFFF] font-sans flex flex-col relative overflow-hidden tear">
      <div className="noise-overlay" />
      <div className="scanlines" />

      {/* Header */}
      <header className="relative z-10 w-full p-6 border-b-4 border-[#FF00FF] bg-black flex flex-col items-center justify-center">
        <h1 className="text-2xl md:text-4xl font-sans text-[#00FFFF] glitch-text" data-text="SYS.SNAKE_EXEC">
          SYS.SNAKE_EXEC
        </h1>
        <p className="text-[#FF00FF] font-mono text-xl mt-4 tracking-widest">
          [ STATUS: ONLINE // PROTOCOL: GLITCH ]
        </p>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-start justify-center gap-8 p-8 w-full max-w-7xl mx-auto">
        
        {/* Left/Top: Game */}
        <div className="flex-1 w-full flex items-center justify-center border-2 border-[#00FFFF] p-2 bg-black relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-[#FF00FF] animate-pulse" />
          <SnakeGame onScoreChange={setScore} />
        </div>

        {/* Right/Bottom: Music & Stats */}
        <div className="w-full lg:w-96 flex flex-col gap-8 shrink-0">
          <div className="bg-black border-4 border-[#FF00FF] p-6 relative">
            <div className="absolute -top-3 -left-3 w-6 h-6 bg-[#00FFFF]" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-[#00FFFF]" />
            
            <h2 className="text-lg font-sans text-[#FF00FF] mb-6 glitch-text" data-text="DATA_STREAM">
              DATA_STREAM
            </h2>
            <div className="space-y-4 font-mono text-2xl">
              <div className="flex justify-between border-b-2 border-[#00FFFF] pb-2">
                <span className="text-[#00FFFF]">MEM_ALLOC</span>
                <span className="text-[#FF00FF]">{score} BYTES</span>
              </div>
              <div className="flex justify-between border-b-2 border-[#00FFFF] pb-2">
                <span className="text-[#00FFFF]">ENTROPY</span>
                <span className="text-[#FF00FF] animate-pulse">MAXIMUM</span>
              </div>
              <div className="flex justify-between border-b-2 border-[#00FFFF] pb-2">
                <span className="text-[#00FFFF]">UPLINK</span>
                <span className="text-[#00FFFF]">ESTABLISHED</span>
              </div>
            </div>
          </div>

          <MusicPlayer />
        </div>
      </main>
    </div>
  );
}
