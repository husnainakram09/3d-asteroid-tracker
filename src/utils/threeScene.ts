import * as THREE from 'three';
import { AsteroidData, AsteroidMesh } from '../types/asteroid';

export const createStarfield = (scene: THREE.Scene) => {
  const starGeometry = new THREE.BufferGeometry();
  const starVertices = [];
  const starColors = [];

  for (let i = 0; i < 20000; i++) {
    const x = (Math.random() - 0.5) * 5000;
    const y = (Math.random() - 0.5) * 5000;
    const z = (Math.random() - 0.5) * 5000;
    starVertices.push(x, y, z);

    const color = new THREE.Color();
    const temp = Math.random();
    if (temp > 0.7) color.setHex(0xaaaaff);
    else if (temp > 0.4) color.setHex(0xffffff);
    else color.setHex(0xffddaa);

    starColors.push(color.r, color.g, color.b);
  }

  starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
  starGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starColors, 3));

  const starMaterial = new THREE.PointsMaterial({
    size: 2,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
  });

  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  for (let i = 0; i < 5; i++) {
    const nebulaGeometry = new THREE.SphereGeometry(100, 32, 32);
    const nebulaMaterial = new THREE.MeshBasicMaterial({
      color: [0x4488ff, 0xff44aa, 0x44ff88, 0xffaa44, 0xaa44ff][i],
      transparent: true,
      opacity: 0.05,
      side: THREE.BackSide,
    });
    const nebula = new THREE.Mesh(nebulaGeometry, nebulaMaterial);
    nebula.position.set(
      (Math.random() - 0.5) * 2000,
      (Math.random() - 0.5) * 2000,
      (Math.random() - 0.5) * 2000
    );
    scene.add(nebula);
  }
};

export const createEarthTexture = () => {
  const textureLoader = new THREE.TextureLoader();
  return textureLoader.load('https://unpkg.com/three-globe@2.31.1/example/img/earth-blue-marble.jpg');
};

export const createEarthBumpMap = () => {
  const textureLoader = new THREE.TextureLoader();
  return textureLoader.load('https://unpkg.com/three-globe@2.31.1/example/img/earth-topology.png');
};

export const createEarthSpecularMap = () => {
  const textureLoader = new THREE.TextureLoader();
  return textureLoader.load('https://unpkg.com/three-globe@2.31.1/example/img/earth-water.png');
};

export const createCloudTexture = () => {
  const textureLoader = new THREE.TextureLoader();
  return textureLoader.load('https://unpkg.com/three-globe@2.31.1/example/img/earth-clouds.png');
};

export const createNightLightsTexture = () => {
  const textureLoader = new THREE.TextureLoader();
  return textureLoader.load('https://unpkg.com/three-globe@2.31.1/example/img/earth-night.jpg');
};

export const createRealisticEarth = (scene: THREE.Scene) => {
  const earthGroup = new THREE.Group();

  const earthGeometry = new THREE.SphereGeometry(30, 256, 256);
  const earthTexture = createEarthTexture();
  const earthBumpMap = createEarthBumpMap();
  const earthSpecularMap = createEarthSpecularMap();
  const nightLightsTexture = createNightLightsTexture();

  const earthMaterial = new THREE.MeshPhongMaterial({
    map: earthTexture,
    bumpMap: earthBumpMap,
    bumpScale: 0.8,
    specularMap: earthSpecularMap,
    specular: new THREE.Color(0x333333),
    shininess: 25,
  });

  const earth = new THREE.Mesh(earthGeometry, earthMaterial);
  earthGroup.add(earth);

  const nightLightsMaterial = new THREE.MeshBasicMaterial({
    map: nightLightsTexture,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
  });
  const nightLights = new THREE.Mesh(earthGeometry.clone(), nightLightsMaterial);
  nightLights.scale.set(1.001, 1.001, 1.001);
  earthGroup.add(nightLights);

  const cloudGeometry = new THREE.SphereGeometry(30.5, 128, 128);
  const cloudTexture = createCloudTexture();

  const cloudMaterial = new THREE.MeshPhongMaterial({
    map: cloudTexture,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
  earthGroup.add(clouds);

  const glowGeometry = new THREE.SphereGeometry(33, 64, 64);
  const glowMaterial = new THREE.ShaderMaterial({
    uniforms: {
      c: { value: 0.4 },
      p: { value: 5.5 },
      glowColor: { value: new THREE.Color(0x88ccff) },
    },
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float c;
      uniform float p;
      uniform vec3 glowColor;
      varying vec3 vNormal;
      void main() {
        float intensity = pow(c - dot(vNormal, vec3(0.0, 0.0, 1.0)), p);
        gl_FragColor = vec4(glowColor, 1.0) * intensity;
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
  });

  const glow = new THREE.Mesh(glowGeometry, glowMaterial);
  earthGroup.add(glow);

  const atmosphereGeometry = new THREE.SphereGeometry(31, 64, 64);
  const atmosphereMaterial = new THREE.MeshPhongMaterial({
    color: 0x4488ff,
    transparent: true,
    opacity: 0.1,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
  earthGroup.add(atmosphere);

  const orbitGeometry = new THREE.RingGeometry(150, 151, 128);
  const orbitMaterial = new THREE.MeshBasicMaterial({
    color: 0x00ffff,
    transparent: true,
    opacity: 0.15,
    side: THREE.DoubleSide,
  });
  const orbit = new THREE.Mesh(orbitGeometry, orbitMaterial);
  orbit.rotation.x = Math.PI / 2;
  earthGroup.add(orbit);

  scene.add(earthGroup);
  return { earthGroup, earth, clouds };
};

export const createAsteroid = (data: AsteroidData, index: number, totalCount: number, scene: THREE.Scene) => {
  const size = Math.min(data.estimated_diameter.kilometers.estimated_diameter_max * 50, 8);
  const isHazardous = data.is_potentially_hazardous_asteroid;

  const geometry = new THREE.IcosahedronGeometry(size, 1);

  const positions = geometry.attributes.position.array;
  for (let i = 0; i < positions.length; i += 3) {
    const scale = 0.9 + Math.random() * 0.2;
    positions[i] *= scale;
    positions[i + 1] *= scale;
    positions[i + 2] *= scale;
  }
  geometry.attributes.position.needsUpdate = true;
  geometry.computeVertexNormals();

  const material = new THREE.MeshPhongMaterial({
    color: isHazardous ? 0xcc3333 : 0x888888,
    emissive: isHazardous ? 0x330000 : 0x111111,
    shininess: 5,
    flatShading: true,
  });

  const asteroid = new THREE.Mesh(geometry, material) as AsteroidMesh;

  const angle = (index / totalCount) * Math.PI * 2;
  const distance = 150 + Math.random() * 100;
  asteroid.position.x = Math.cos(angle) * distance;
  asteroid.position.z = Math.sin(angle) * distance;
  asteroid.position.y = (Math.random() - 0.5) * 50;

  asteroid.userData = {
    angle: angle,
    distance: distance,
    speed: 0.001 + Math.random() * 0.002,
    rotationSpeed: (Math.random() - 0.5) * 0.05,
    data: data,
  };

  scene.add(asteroid);

  if (isHazardous) {
    const glowGeometry = new THREE.SphereGeometry(size * 1.5, 16, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xff0000,
      transparent: true,
      opacity: 0.3,
    });
    const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
    asteroid.add(glowMesh);
  }

  return asteroid;
};
