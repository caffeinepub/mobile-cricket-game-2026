export default function StadiumEveningEnvironment() {
  return (
    <group>
      {/* Cricket Pitch */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[20, 0.1, 30]} />
        <meshStandardMaterial
          color="#2d5016"
          roughness={0.9}
          metalness={0.0}
        />
      </mesh>

      {/* Crease lines */}
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[2.5, 0.01, 0.05]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.06, 3]} receiveShadow>
        <boxGeometry args={[2.5, 0.01, 0.05]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Boundary rope suggestion */}
      <mesh position={[0, 0.1, -12]} receiveShadow>
        <cylinderGeometry args={[0.05, 0.05, 40, 16]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Stadium structure - simplified stands */}
      <group position={[0, 3, -15]}>
        <mesh receiveShadow>
          <boxGeometry args={[40, 6, 2]} />
          <meshStandardMaterial
            color="#1a1a2e"
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* Crowd suggestion - blurred boxes */}
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (i % 10 - 5) * 3.5,
            2 + Math.random() * 2,
            -13 - Math.random() * 2
          ]}
        >
          <boxGeometry args={[0.3, 0.5, 0.3]} />
          <meshStandardMaterial
            color={`hsl(${Math.random() * 60 + 180}, 30%, ${40 + Math.random() * 20}%)`}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}

      {/* Floodlight towers */}
      <group position={[-8, 0, -8]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.3, 12, 8]} />
          <meshStandardMaterial color="#2a2a3e" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 12, 0]}>
          <boxGeometry args={[1, 0.5, 1]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
      </group>

      <group position={[8, 0, -8]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.3, 12, 8]} />
          <meshStandardMaterial color="#2a2a3e" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 12, 0]}>
          <boxGeometry args={[1, 0.5, 1]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>
      </group>

      {/* Sky backdrop */}
      <mesh position={[0, 10, -25]}>
        <planeGeometry args={[100, 40]} />
        <meshBasicMaterial color="#1a1a3e" />
      </mesh>
    </group>
  );
}
