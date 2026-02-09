export default function EveningFloodlights() {
  return (
    <>
      {/* Ambient base light */}
      <ambientLight intensity={0.3} color="#4a5a7a" />

      {/* Main floodlights - warm evening tone */}
      <directionalLight
        position={[-10, 15, -10]}
        intensity={1.5}
        color="#ffd699"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />

      <directionalLight
        position={[10, 15, -10]}
        intensity={1.2}
        color="#ffd699"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Fill light from front */}
      <spotLight
        position={[0, 8, 10]}
        intensity={0.8}
        angle={Math.PI / 4}
        penumbra={0.5}
        color="#ffebcc"
        castShadow
      />

      {/* Rim light for hero silhouette */}
      <spotLight
        position={[-5, 5, -5]}
        intensity={1.0}
        angle={Math.PI / 6}
        penumbra={0.8}
        color="#ffa64d"
        target-position={[0, 1.5, 0]}
      />

      {/* Subtle ground bounce */}
      <hemisphereLight
        intensity={0.4}
        color="#ffd699"
        groundColor="#2d5016"
      />
    </>
  );
}
