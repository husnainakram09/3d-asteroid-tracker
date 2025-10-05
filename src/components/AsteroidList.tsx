import { AlertTriangle } from 'lucide-react';
import { AsteroidData } from '../types/asteroid';

interface AsteroidListProps {
  asteroids: AsteroidData[];
  onAsteroidSelect: (asteroid: AsteroidData) => void;
}

export const AsteroidList = ({ asteroids, onAsteroidSelect }: AsteroidListProps) => {
  const sortedAsteroids = [...asteroids]
    .sort((a, b) => {
      return (
        parseFloat(a.close_approach_data[0].miss_distance.kilometers) -
        parseFloat(b.close_approach_data[0].miss_distance.kilometers)
      );
    })
    .slice(0, 20);

  return (
    <div className="absolute top-5 right-5 bg-black/80 border-2 border-orange-500 rounded-xl p-5 text-white max-w-[400px] max-h-[80vh] overflow-y-auto backdrop-blur-md shadow-[0_0_20px_rgba(255,107,53,0.3)]">
      <h2 className="text-orange-500 text-xl font-bold mb-4 [text-shadow:0_0_10px_#ff6b35] flex items-center gap-2">
        <span className="text-2xl">📡</span>
        Near Earth Objects
      </h2>

      <div className="space-y-2">
        {sortedAsteroids.map((neo) => {
          const distance = parseFloat(neo.close_approach_data[0].miss_distance.kilometers);
          const velocity = parseFloat(neo.close_approach_data[0].relative_velocity.kilometers_per_hour);
          const diameter = neo.estimated_diameter.kilometers.estimated_diameter_max;
          const isHazardous = neo.is_potentially_hazardous_asteroid;

          return (
            <div
              key={neo.id}
              onClick={() => onAsteroidSelect(neo)}
              className={`p-3 rounded cursor-pointer transition-all ${
                isHazardous
                  ? 'bg-red-900/10 border border-red-500 hover:bg-red-900/30'
                  : 'bg-orange-900/10 border border-orange-500 hover:bg-orange-900/30'
              } hover:-translate-x-1 hover:shadow-[0_0_15px_rgba(255,107,53,0.5)]`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="font-bold text-orange-500 flex-1">{neo.name}</div>
                {isHazardous && (
                  <span className="flex items-center gap-1 bg-red-600 text-white px-2 py-0.5 rounded text-xs whitespace-nowrap">
                    <AlertTriangle className="w-3 h-3" />
                    HAZARDOUS
                  </span>
                )}
              </div>
              <div className="text-xs text-gray-300 space-y-1">
                <div>📏 Diameter: {diameter.toFixed(3)} km</div>
                <div>📍 Distance: {Math.round(distance).toLocaleString()} km</div>
                <div>⚡ Velocity: {Math.round(velocity).toLocaleString()} km/h</div>
                <div>📅 {neo.close_approach_data[0].close_approach_date}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
