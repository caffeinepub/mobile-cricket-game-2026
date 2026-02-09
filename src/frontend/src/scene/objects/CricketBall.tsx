import { useRef } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

export default function CricketBall() {
  const ballRef = useRef<Mesh>(null);

  // Subtle rotation to show seam
  useFrame((state) => {
    if (ballRef.current) {
      ballRef.current.rotation.x = state.clock.elapsedTime * 2;
      ballRef.current.rotation.y = state.clock.elapsedTime * 1.5;
    }
  });

  return (
    <group position={[0.7, 1.4, 0.4]}>
      {/* Cricket Ball */}
      <mesh ref={ballRef} castShadow>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshStandardMaterial
          color="#8b0000"
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>

      {/* Seam - simplified as a ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.08, 0.008, 8, 32]} />
        <meshStandardMaterial
          color="#4a0000"
          roughness={0.6}
        />
      </mesh>

      {/* Motion blur effect - trailing spheres */}
      <mesh position={[-0.05, 0, -0.05]} castShadow>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          color="#8b0000"
          transparent
          opacity={0.3}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[-0.1, 0, -0.1]} castShadow>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshStandardMaterial
          color="#8b0000"
          transparent
          opacity={0.15}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}
