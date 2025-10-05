import { useState, useEffect } from 'react';
import { AsteroidData } from '../types/asteroid';

const NASA_API_KEY = 'nQs7tvfhmXiD9qJnHtyeeHl25GhY6cWbCqVv52ho';
const API_BASE = 'https://api.nasa.gov/neo/rest/v1/feed';

interface NASAStats {
  totalCount: number;
  hazardCount: number;
  closestDistance: number;
  dateRange: string;
}

export const useNASAData = () => {
  const [asteroidData, setAsteroidData] = useState<AsteroidData[]>([]);
  const [stats, setStats] = useState<NASAStats>({
    totalCount: 0,
    hazardCount: 0,
    closestDistance: 0,
    dateRange: 'Loading...',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const today = new Date();
      const endDate = new Date(today);
      endDate.setDate(today.getDate() + 7);

      const startStr = today.toISOString().split('T')[0];
      const endStr = endDate.toISOString().split('T')[0];

      const url = `${API_BASE}?start_date=${startStr}&end_date=${endStr}&api_key=${NASA_API_KEY}`;

      try {
        const response = await fetch(url);
        const data = await response.json();

        const allAsteroids: AsteroidData[] = [];
        let hazardCount = 0;
        let closestDistance = Infinity;

        for (const date in data.near_earth_objects) {
          data.near_earth_objects[date].forEach((neo: AsteroidData) => {
            allAsteroids.push(neo);
            if (neo.is_potentially_hazardous_asteroid) hazardCount++;

            const distance = parseFloat(neo.close_approach_data[0].miss_distance.kilometers);
            if (distance < closestDistance) {
              closestDistance = distance;
            }
          });
        }

        setAsteroidData(allAsteroids);
        setStats({
          totalCount: allAsteroids.length,
          hazardCount,
          closestDistance,
          dateRange: `${startStr} to ${endStr}`,
        });
        setLoading(false);
      } catch (err) {
        setError('Error loading NASA data. Please try again.');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { asteroidData, stats, loading, error };
};
