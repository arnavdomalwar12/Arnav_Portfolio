"use client";



export default function ProjectsScene() {
  return (
    <group position={[12, -18, 0]}>
      {/* Added ambient light for better global visibility of the drone */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#050a10" roughness={0.9} />
      </mesh>
      <gridHelper args={[50, 50, "#004455", "#001122"]} position={[0, 0.01, 0]} />
      
      {/* Drone is now global and removed from here */}
    </group>
  );
}