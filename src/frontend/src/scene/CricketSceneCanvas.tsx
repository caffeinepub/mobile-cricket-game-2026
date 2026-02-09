import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect } from 'react';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import BatsmanContactMoment from './objects/BatsmanContactMoment';
import CricketBall from './objects/CricketBall';
import StadiumEveningEnvironment from './environment/StadiumEveningEnvironment';
import EveningFloodlights from './lighting/EveningFloodlights';
import StadiumHaze from './atmosphere/StadiumHaze';
import ContactParticles from './effects/ContactParticles';
import PostProcessingStack from './postfx/PostProcessingStack';
import { useCinematicCamera } from './camera/useCinematicCamera';
import { useRenderSettings } from './perf/useRenderSettings';

interface CricketSceneCanvasProps {
  onReady?: () => void;
}

function SceneContent({ onReady }: { onReady?: () => void }) {
  const { cameraRef } = useCinematicCamera();

  useEffect(() => {
    // Signal that scene is ready after a short delay
    const timer = setTimeout(() => {
      onReady?.();
    }, 500);
    return () => clearTimeout(timer);
  }, [onReady]);

  return (
    <>
      {/* Cinematic Camera */}
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[3, 1.8, 5]}
        fov={45}
        near={0.1}
        far={1000}
      />

      {/* Camera Controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={3}
        maxDistance={15}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.2}
        target={[0, 1.2, 0]}
      />

      {/* Lighting */}
      <EveningFloodlights />

      {/* Environment */}
      <StadiumEveningEnvironment />

      {/* Main Scene Objects */}
      <Suspense fallback={null}>
        <BatsmanContactMoment />
        <CricketBall />
      </Suspense>

      {/* Atmosphere Effects */}
      <StadiumHaze />
      <ContactParticles />

      {/* Post Processing */}
      <PostProcessingStack />
    </>
  );
}

export default function CricketSceneCanvas({ onReady }: CricketSceneCanvasProps) {
  const { pixelRatio, antialias } = useRenderSettings();

  return (
    <Canvas
      dpr={pixelRatio}
      gl={{
        antialias,
        alpha: false,
        powerPreference: 'high-performance',
      }}
      shadows
      className="w-full h-full"
    >
      <Suspense fallback={null}>
        <SceneContent onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
