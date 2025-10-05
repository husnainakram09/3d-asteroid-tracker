export interface AsteroidData {
  id: string;
  neo_reference_id: string;
  name: string;
  nasa_jpl_url: string;
  is_potentially_hazardous_asteroid: boolean;
  estimated_diameter: {
    kilometers: {
      estimated_diameter_min: number;
      estimated_diameter_max: number;
    };
    meters: {
      estimated_diameter_min: number;
      estimated_diameter_max: number;
    };
  };
  close_approach_data: Array<{
    close_approach_date: string;
    close_approach_date_full: string;
    miss_distance: {
      astronomical: string;
      lunar: string;
      kilometers: string;
    };
    relative_velocity: {
      kilometers_per_second: string;
      kilometers_per_hour: string;
      miles_per_hour: string;
    };
    orbiting_body: string;
  }>;
}

export interface AsteroidMesh extends THREE.Mesh {
  userData: {
    angle: number;
    distance: number;
    speed: number;
    rotationSpeed: number;
    data: AsteroidData;
  };
}
