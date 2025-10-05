import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { AsteroidData, AsteroidMesh } from '../types/asteroid';
import { createStarfield, createRealisticEarth, createAsteroid } from '../utils/threeScene';

interface AsteroidSceneProps {
  asteroidData: AsteroidData[];
  isPlaying: boolean;
  animationSpeed: number;
  onAsteroidClick: (asteroid: AsteroidData) => void;
}

export const AsteroidScene = ({ asteroidData, isPlaying, animationSpeed, onAsteroidClick }: AsteroidSceneProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const earthRef = useRef<THREE.Mesh | null>(null);
  const cloudsRef = useRef<THREE.Mesh | null>(null);
  const asteroidsRef = useRef<AsteroidMesh[]>([]);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());
  const selectedAsteroidRef = useRef<AsteroidMesh | null>(null);

  const [controls] = useState({
    isDragging: false,
    hasMoved: false,
    previousMousePosition: { x: 0, y: 0 },
    rotation: { x: 0, y: 0 },
    zoom: 300,
    autoRotate: true,
  });

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.00015);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 10000);
    camera.position.set(0, 150, 300);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0x333333, 1);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
    sunLight.position.set(200, 100, 200);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x8888ff, 0.5);
    fillLight.position.set(-200, -100, -200);
    scene.add(fillLight);

    createStarfield(scene);
    const { earth, clouds } = createRealisticEarth(scene);
    earthRef.current = earth;
    cloudsRef.current = clouds;

    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current) return;
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => {
    if (!sceneRef.current || asteroidData.length === 0) return;

    asteroidsRef.current.forEach((asteroid) => {
      sceneRef.current?.remove(asteroid);
    });
    asteroidsRef.current = [];

    asteroidData.forEach((data, index) => {
      const asteroid = createAsteroid(data, index, asteroidData.length, sceneRef.current!);
      asteroidsRef.current.push(asteroid);
    });
  }, [asteroidData]);

  useEffect(() => {
    if (!containerRef.current || !rendererRef.current) return;

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 0) {
        controls.isDragging = true;
        controls.hasMoved = false;
        controls.autoRotate = false;
        controls.previousMousePosition = { x: e.clientX, y: e.clientY };
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;

      if (controls.isDragging) {
        const deltaX = e.clientX - controls.previousMousePosition.x;
        const deltaY = e.clientY - controls.previousMousePosition.y;

        if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
          controls.hasMoved = true;
        }

        controls.rotation.y += deltaX * 0.005;
        controls.rotation.x += deltaY * 0.005;
        controls.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, controls.rotation.x));

        controls.previousMousePosition = { x: e.clientX, y: e.clientY };
      } else {
        highlightAsteroid();
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (controls.isDragging && !controls.hasMoved) {
        handleClick(e);
      }
      controls.isDragging = false;
      controls.hasMoved = false;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      controls.zoom += e.deltaY * 0.1;
      controls.zoom = Math.max(100, Math.min(800, controls.zoom));
    };

    const highlightAsteroid = () => {
      if (!cameraRef.current) return;
      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
      const intersects = raycasterRef.current.intersectObjects(asteroidsRef.current);

      asteroidsRef.current.forEach((asteroid) => {
        if (asteroid.userData.data.is_potentially_hazardous_asteroid) {
          asteroid.material.emissive.setHex(0x330000);
        } else {
          asteroid.material.emissive.setHex(0x111111);
        }
      });

      if (intersects.length > 0) {
        const hoveredAsteroid = intersects[0].object as AsteroidMesh;
        hoveredAsteroid.material.emissive.setHex(0x666600);
        if (containerRef.current) {
          containerRef.current.style.cursor = 'pointer';
        }
      } else if (containerRef.current) {
        containerRef.current.style.cursor = 'grab';
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (!cameraRef.current) return;
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
      const intersects = raycasterRef.current.intersectObjects(asteroidsRef.current);

      if (intersects.length > 0) {
        const clickedAsteroid = intersects[0].object as AsteroidMesh;

        asteroidsRef.current.forEach((ast) => {
          if (ast.userData.data.is_potentially_hazardous_asteroid) {
            ast.material.emissive.setHex(0x330000);
          } else {
            ast.material.emissive.setHex(0x111111);
          }
        });

        clickedAsteroid.material.emissive.setHex(0xffff00);
        selectedAsteroidRef.current = clickedAsteroid;
        onAsteroidClick(clickedAsteroid.userData.data);
      }
    };

    const container = containerRef.current;
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      container.removeEventListener('mousedown', handleMouseDown);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseup', handleMouseUp);
      container.removeEventListener('wheel', handleWheel);
    };
  }, [onAsteroidClick, controls]);

  useEffect(() => {
    const animate = () => {
      requestAnimationFrame(animate);

      if (isPlaying) {
        if (earthRef.current) {
          earthRef.current.rotation.y += 0.001 * animationSpeed;
        }
        if (cloudsRef.current) {
          cloudsRef.current.rotation.y += 0.0012 * animationSpeed;
        }

        asteroidsRef.current.forEach((asteroid) => {
          asteroid.userData.angle += asteroid.userData.speed * animationSpeed;
          asteroid.position.x = Math.cos(asteroid.userData.angle) * asteroid.userData.distance;
          asteroid.position.z = Math.sin(asteroid.userData.angle) * asteroid.userData.distance;
          asteroid.rotation.x += asteroid.userData.rotationSpeed;
          asteroid.rotation.y += asteroid.userData.rotationSpeed * 0.7;
        });
      }

      if (controls.autoRotate && !controls.isDragging) {
        controls.rotation.y += 0.001;
      }

      if (cameraRef.current) {
        const radius = controls.zoom;
        cameraRef.current.position.x = radius * Math.sin(controls.rotation.y) * Math.cos(controls.rotation.x);
        cameraRef.current.position.y = radius * Math.sin(controls.rotation.x);
        cameraRef.current.position.z = radius * Math.cos(controls.rotation.y) * Math.cos(controls.rotation.x);
        cameraRef.current.lookAt(0, 0, 0);
      }

      if (sceneRef.current && cameraRef.current && rendererRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    animate();
  }, [isPlaying, animationSpeed, controls]);

  return <div ref={containerRef} className="w-screen h-screen cursor-grab active:cursor-grabbing" />;
};
