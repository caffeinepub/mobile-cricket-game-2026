import { useRef } from 'react';
import { Group, Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

export default function BatsmanContactMoment() {
  const groupRef = useRef<Group>(null);
  const batsmanRef = useRef<Mesh>(null);
  const batRef = useRef<Mesh>(null);

  // Subtle breathing animation
  useFrame((state) => {
    if (batsmanRef.current) {
      batsmanRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.01;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Batsman Body - simplified humanoid */}
      <mesh ref={batsmanRef} position={[0, 1.2, 0]} castShadow receiveShadow>
        <capsuleGeometry args={[0.25, 1.2, 8, 16]} />
        <meshStandardMaterial
          color="#2a4a3a"
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Head */}
      <mesh position={[0, 2.1, 0]} castShadow>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.6}
          metalness={0.05}
        />
      </mesh>

      {/* Helmet */}
      <mesh position={[0, 2.2, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#1a3a2a"
          roughness={0.3}
          metalness={0.6}
        />
      </mesh>

      {/* Arms - simplified */}
      <mesh position={[-0.35, 1.5, 0]} rotation={[0, 0, -0.5]} castShadow>
        <capsuleGeometry args={[0.08, 0.6, 6, 12]} />
        <meshStandardMaterial color="#2a4a3a" roughness={0.7} />
      </mesh>
      <mesh position={[0.35, 1.5, 0]} rotation={[0, 0, 0.5]} castShadow>
        <capsuleGeometry args={[0.08, 0.6, 6, 12]} />
        <meshStandardMaterial color="#2a4a3a" roughness={0.7} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.15, 0.4, 0]} rotation={[0.2, 0, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.7, 6, 12]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.8} />
      </mesh>
      <mesh position={[0.15, 0.4, 0.1]} rotation={[-0.3, 0, 0]} castShadow>
        <capsuleGeometry args={[0.1, 0.7, 6, 12]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.8} />
      </mesh>

      {/* Cricket Bat */}
      <mesh
        ref={batRef}
        position={[0.5, 1.3, 0.2]}
        rotation={[-0.3, 0.4, 0.6]}
        castShadow
      >
        <boxGeometry args={[0.12, 0.9, 0.05]} />
        <meshStandardMaterial
          color="#d4a574"
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>

      {/* Bat Handle */}
      <mesh position={[0.45, 1.8, 0.15]} rotation={[-0.3, 0.4, 0.6]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.3, 8]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>

      {/* Pads */}
      <mesh position={[-0.15, 0.5, 0.1]} castShadow>
        <boxGeometry args={[0.15, 0.6, 0.1]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.7} />
      </mesh>
      <mesh position={[0.15, 0.5, 0.15]} castShadow>
        <boxGeometry args={[0.15, 0.6, 0.1]} />
        <meshStandardMaterial color="#f0f0f0" roughness={0.7} />
      </mesh>
    </group>
  );
}
