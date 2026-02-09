import { useRef } from 'react';
import { Points, PointMaterial } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Points as ThreePoints } from 'three';

export default function StadiumHaze() {
  const pointsRef = useRef<ThreePoints>(null);

  // Generate haze particles
  const particleCount = 500;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = Math.random() * 8 + 2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 25 - 5;
  }

  // Gentle drift animation
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#ffd699"
        size={0.15}
        sizeAttenuation
        opacity={0.15}
        depthWrite={false}
      />
    </Points>
  );
}
