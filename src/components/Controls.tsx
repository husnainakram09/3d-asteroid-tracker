import { Play, Pause, Zap, Snail, RotateCcw } from 'lucide-react';

interface ControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onSpeedUp: () => void;
  onSlowDown: () => void;
  onReset: () => void;
}

export const Controls = ({ isPlaying, onPlayPause, onSpeedUp, onSlowDown, onReset }: ControlsProps) => {
  return (
    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black/80 border-2 border-green-500 rounded-xl px-6 py-3 backdrop-blur-md">
      <div className="flex gap-2">
        <button
          onClick={onPlayPause}
          className="flex items-center gap-2 bg-gradient-to-br from-cyan-400 to-blue-600 text-black px-4 py-2 rounded-lg font-bold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,255,0.6)]"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button
          onClick={onSpeedUp}
          className="flex items-center gap-2 bg-gradient-to-br from-cyan-400 to-blue-600 text-black px-4 py-2 rounded-lg font-bold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,255,0.6)]"
        >
          <Zap className="w-4 h-4" />
          Speed Up
        </button>
        <button
          onClick={onSlowDown}
          className="flex items-center gap-2 bg-gradient-to-br from-cyan-400 to-blue-600 text-black px-4 py-2 rounded-lg font-bold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,255,0.6)]"
        >
          <Snail className="w-4 h-4" />
          Slow Down
        </button>
        <button
          onClick={onReset}
          className="flex items-center gap-2 bg-gradient-to-br from-cyan-400 to-blue-600 text-black px-4 py-2 rounded-lg font-bold transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,255,255,0.6)]"
        >
          <RotateCcw className="w-4 h-4" />
          Reset View
        </button>
      </div>
    </div>
  );
};
