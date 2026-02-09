import { useRef, useMemo } from 'react';
import { Points, PointMaterial } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Points as ThreePoints } from 'three';

export default function ContactParticles() {
  const pointsRef = useRef<ThreePoints>(null);

  // Generate contact particles at bat/ball position
  const particleCount = 30;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 0.1 + Math.random() * 0.2;
      pos[i * 3] = 0.7 + Math.cos(angle) * radius;
      pos[i * 3 + 1] = 1.4 + Math.sin(angle) * radius * 0.5;
      pos[i * 3 + 2] = 0.4 + Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  // Subtle pulsing animation
  useFrame((state) => {
    if (pointsRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
      pointsRef.current.scale.setScalar(scale);
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#ffcc66"
        size={0.08}
        sizeAttenuation
        opacity={0.6}
        depthWrite={false}
      />
    </Points>
  );
}
