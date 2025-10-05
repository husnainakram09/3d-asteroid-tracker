import { useState } from 'react';
import { AsteroidScene } from './components/AsteroidScene';
import { InfoPanel } from './components/InfoPanel';
import { AsteroidList } from './components/AsteroidList';
import { Controls } from './components/Controls';
import { AsteroidDetailPanel } from './components/AsteroidDetailPanel';
import { LoadingScreen } from './components/LoadingScreen';
import { Hint } from './components/Hint';
import { useNASAData } from './hooks/useNASAData';
import { AsteroidData } from './types/asteroid';

function App() {
  const { asteroidData, stats, loading, error } = useNASAData();
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [selectedAsteroid, setSelectedAsteroid] = useState<AsteroidData | null>(null);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSpeedUp = () => {
    setAnimationSpeed((speed) => Math.min(speed * 1.5, 10));
    console.log(animationSpeed)
  };

  const handleSlowDown = () => {
    setAnimationSpeed((speed) => Math.max(speed / 1.5, 0.1));
    console.log(animationSpeed)
  };

  const handleReset = () => {
    setAnimationSpeed(1);
  };

  const handleAsteroidClick = (asteroid: AsteroidData) => {
    setSelectedAsteroid(asteroid);
  };

  const handleCloseDetail = () => {
    setSelectedAsteroid(null);
  };

  if (error) {
    return (
      <div className="w-screen h-screen bg-black flex items-center justify-center">
        <div className="bg-black/90 border-2 border-red-500 rounded-xl px-12 py-8 text-red-500 text-center">
          <div className="text-xl">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {loading && <LoadingScreen />}

      {!loading && (
        <>
          <AsteroidScene
            asteroidData={asteroidData}
            isPlaying={isPlaying}
            animationSpeed={animationSpeed}
            onAsteroidClick={handleAsteroidClick}
          />

          <InfoPanel
            totalCount={stats.totalCount}
            hazardCount={stats.hazardCount}
            closestDistance={stats.closestDistance}
            dateRange={stats.dateRange}
          />

          <AsteroidList asteroids={asteroidData} onAsteroidSelect={handleAsteroidClick} />

          {/* <Controls
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onSpeedUp={handleSpeedUp}
            onSlowDown={handleSlowDown}
            onReset={handleReset}
          /> */}

          <Hint />

          <AsteroidDetailPanel asteroid={selectedAsteroid} onClose={handleCloseDetail} />
        </>
      )}
    </div>
  );
}

export default App;
