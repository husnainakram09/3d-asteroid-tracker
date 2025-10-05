import { X, AlertTriangle, ExternalLink } from 'lucide-react';
import { AsteroidData } from '../types/asteroid';

interface AsteroidDetailPanelProps {
  asteroid: AsteroidData | null;
  onClose: () => void;
}

export const AsteroidDetailPanel = ({ asteroid, onClose }: AsteroidDetailPanelProps) => {
  if (!asteroid) return null;

  const closeApproach = asteroid.close_approach_data[0];
  const isHazardous = asteroid.is_potentially_hazardous_asteroid;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-black/95 border-3 border-orange-500 rounded-2xl p-8 text-white max-w-[600px] w-full max-h-[80vh] overflow-y-auto backdrop-blur-xl shadow-[0_0_40px_rgba(255,107,53,0.6)] animate-in slide-in-from-bottom-4 duration-300">
        <div className="flex justify-between items-start mb-5 pb-4 border-b-2 border-orange-500">
          <h2 className="text-2xl font-bold text-orange-500 [text-shadow:0_0_10px_#ff6b35] flex-1">
            {asteroid.name}
          </h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-9 h-9 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-all hover:rotate-90"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {isHazardous && (
            <div className="bg-red-900/20 border-2 border-red-500 rounded-lg p-4 text-center font-bold text-red-500 text-lg animate-pulse">
              <AlertTriangle className="w-6 h-6 inline-block mr-2" />
              POTENTIALLY HAZARDOUS ASTEROID
            </div>
          )}

          <div className="p-3 bg-orange-900/10 border-l-4 border-orange-500 rounded">
            <div className="text-orange-500 text-sm font-bold uppercase mb-2">📊 Physical Properties</div>
            <div className="text-white space-y-1">
              <div>
                <strong>Estimated Diameter:</strong>
              </div>
              <div className="ml-4 text-sm">
                Min: {asteroid.estimated_diameter.kilometers.estimated_diameter_min.toFixed(4)} km
              </div>
              <div className="ml-4 text-sm">
                Max: {asteroid.estimated_diameter.kilometers.estimated_diameter_max.toFixed(4)} km
              </div>
              <div className="ml-4 text-sm text-gray-400">
                ({asteroid.estimated_diameter.meters.estimated_diameter_min.toFixed(2)} -{' '}
                {asteroid.estimated_diameter.meters.estimated_diameter_max.toFixed(2)} meters)
              </div>
            </div>
          </div>

          <div className="p-3 bg-orange-900/10 border-l-4 border-orange-500 rounded">
            <div className="text-orange-500 text-sm font-bold uppercase mb-2">🚀 Close Approach Data</div>
            <div className="text-white space-y-1">
              <div>
                <strong>Date:</strong> {closeApproach.close_approach_date_full}
              </div>
              <div className="mt-2">
                <strong>Miss Distance:</strong>
              </div>
              <div className="ml-4 text-sm">
                • {parseFloat(closeApproach.miss_distance.kilometers).toLocaleString()} km
              </div>
              <div className="ml-4 text-sm">
                • {parseFloat(closeApproach.miss_distance.lunar).toFixed(2)} lunar distances
              </div>
              <div className="ml-4 text-sm">
                • {parseFloat(closeApproach.miss_distance.astronomical).toFixed(6)} AU
              </div>
            </div>
          </div>

          <div className="p-3 bg-orange-900/10 border-l-4 border-orange-500 rounded">
            <div className="text-orange-500 text-sm font-bold uppercase mb-2">⚡ Velocity</div>
            <div className="text-white space-y-1 text-sm">
              <div>
                • {parseFloat(closeApproach.relative_velocity.kilometers_per_hour).toLocaleString()} km/h
              </div>
              <div>
                • {parseFloat(closeApproach.relative_velocity.kilometers_per_second).toFixed(2)} km/s
              </div>
              <div>
                • {parseFloat(closeApproach.relative_velocity.miles_per_hour).toLocaleString()} mph
              </div>
            </div>
          </div>

          <div className="p-3 bg-orange-900/10 border-l-4 border-orange-500 rounded">
            <div className="text-orange-500 text-sm font-bold uppercase mb-2">🌍 Orbiting Body</div>
            <div className="text-white">{closeApproach.orbiting_body}</div>
          </div>

          <div className="p-3 bg-orange-900/10 border-l-4 border-orange-500 rounded">
            <div className="text-orange-500 text-sm font-bold uppercase mb-2">🔗 NASA JPL URL</div>
            <a
              href={asteroid.nasa_jpl_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 flex items-center gap-2 transition-colors"
            >
              View on NASA JPL Small-Body Database
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="p-3 bg-orange-900/10 border-l-4 border-orange-500 rounded">
            <div className="text-orange-500 text-sm font-bold uppercase mb-2">🆔 NEO Reference ID</div>
            <div className="text-white font-mono text-sm">{asteroid.neo_reference_id}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
