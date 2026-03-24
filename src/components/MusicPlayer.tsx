import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  { id: 1, title: "0x01_GRID_RUN", artist: "AI_SYNTH", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "0x02_CYBER_HORIZON", artist: "AI_DARK", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "0x03_DIGI_DREAMS", artist: "AI_RETRO", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

export const MusicPlayer = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => {
        console.error("Audio playback failed:", e);
        setIsPlaying(false);
      });
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    playNext();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-black border-4 border-[#00FFFF] p-4 font-mono relative">
      <div className="absolute top-0 right-0 bg-[#00FFFF] text-black px-2 py-1 text-sm font-sans">
        AUDIO.SYS
      </div>
      
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="mb-6 mt-4">
        <h3 className="text-[#FF00FF] font-sans text-sm truncate mb-1">
          &gt; {currentTrack.title}
        </h3>
        <p className="text-[#00FFFF] text-lg truncate">
          SRC: {currentTrack.artist}
        </p>
      </div>

      {/* Progress Bar */}
      <div 
        className="w-full h-4 bg-black border-2 border-[#FF00FF] mb-6 cursor-pointer relative"
        onClick={handleProgressClick}
      >
        <div 
          className="h-full bg-[#00FFFF]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between border-t-2 border-b-2 border-[#00FFFF] py-2">
          <button 
            onClick={playPrev}
            className="text-[#FF00FF] hover:text-[#00FFFF] hover:bg-[#FF00FF]/20 px-2 py-1 transition-colors cursor-pointer"
          >
            [ &lt;&lt; ]
          </button>
          
          <button 
            onClick={togglePlay}
            className="text-[#00FFFF] hover:text-[#FF00FF] hover:bg-[#00FFFF]/20 px-4 py-1 transition-colors cursor-pointer font-sans text-sm"
          >
            {isPlaying ? 'PAUSE_EXEC' : 'PLAY_EXEC'}
          </button>
          
          <button 
            onClick={playNext}
            className="text-[#FF00FF] hover:text-[#00FFFF] hover:bg-[#FF00FF]/20 px-2 py-1 transition-colors cursor-pointer"
          >
            [ &gt;&gt; ]
          </button>
        </div>

        <div className="flex items-center gap-4 text-[#00FFFF]">
          <span className="text-sm">VOL:</span>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="flex-1 h-2 bg-black border border-[#FF00FF] appearance-none cursor-pointer accent-[#00FFFF]"
          />
          <span className="text-sm w-12 text-right">{Math.round(volume * 100)}%</span>
        </div>
      </div>
    </div>
  );
};
