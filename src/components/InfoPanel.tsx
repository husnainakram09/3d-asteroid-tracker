import { Satellite } from 'lucide-react';

interface InfoPanelProps {
  totalCount: number;
  hazardCount: number;
  closestDistance: number;
  dateRange: string;
}

export const InfoPanel = ({ totalCount, hazardCount, closestDistance, dateRange }: InfoPanelProps) => {
  return (
    <div className="absolute top-5 left-5 bg-black/80 border-2 border-cyan-400 rounded-xl p-5 text-white max-w-[350px] backdrop-blur-md shadow-[0_0_20px_rgba(0,255,255,0.3)]">
      <div className="flex items-center gap-3 mb-4">
        <Satellite className="w-6 h-6 text-cyan-400" />
        <h1 className="text-cyan-400 text-2xl font-bold [text-shadow:0_0_10px_#00ffff]">
          NASA Asteroid Tracker
        </h1>
      </div>

      <div className="space-y-3">
        <div className="p-2 bg-teal-900/30 rounded border-l-3 border-cyan-400">
          <div className="text-cyan-400 text-xs uppercase tracking-wide">Total Asteroids Tracked</div>
          <div className="text-lg font-bold">{totalCount}</div>
        </div>

        <div className="p-2 bg-teal-900/30 rounded border-l-3 border-cyan-400">
          <div className="text-cyan-400 text-xs uppercase tracking-wide">Potentially Hazardous</div>
          <div className="text-lg font-bold">{hazardCount}</div>
        </div>

        <div className="p-2 bg-teal-900/30 rounded border-l-3 border-cyan-400">
          <div className="text-cyan-400 text-xs uppercase tracking-wide">Closest Approach Today</div>
          <div className="text-lg font-bold">
            {closestDistance ? Math.round(closestDistance).toLocaleString() + ' km' : '-- km'}
          </div>
        </div>

        <div className="p-2 bg-teal-900/30 rounded border-l-3 border-cyan-400">
          <div className="text-cyan-400 text-xs uppercase tracking-wide">Date Range</div>
          <div className="text-lg font-bold">{dateRange}</div>
        </div>
      </div>
    </div>
  );
};
