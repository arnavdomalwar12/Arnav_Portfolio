"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Pre-allocate vectors to avoid GC pressure in animation loop
const _camDir = new THREE.Vector3();
const _baseCenter = new THREE.Vector3();
const _targetPos = new THREE.Vector3();
const _oldPos = new THREE.Vector3();
const _velocity = new THREE.Vector3();
const _targetQuat = new THREE.Quaternion();
const _yAxis = new THREE.Vector3(0, 1, 0);
// Pre-allocate materials globally
const carbonMat = new THREE.MeshStandardMaterial({ color: "#2d3748", metalness: 0.5, roughness: 0.6 });
const shellMat = new THREE.MeshStandardMaterial({ color: "#718096", metalness: 0.6, roughness: 0.3 });
const metalMat = new THREE.MeshStandardMaterial({ color: "#cbd5e1", metalness: 0.9, roughness: 0.2 });
const accentMat = new THREE.MeshStandardMaterial({ color: "#00ffcc", emissive: "#00ffcc", emissiveIntensity: 2 });

export default function GlobalDrone() {
  const groupRef = useRef<THREE.Group>(null);
  const modelRef = useRef<THREE.Group>(null);
  const rotor1 = useRef<THREE.Mesh>(null);
  const rotor2 = useRef<THREE.Mesh>(null);
  const rotor3 = useRef<THREE.Mesh>(null);
  const rotor4 = useRef<THREE.Mesh>(null);
  const rotorRefs = [rotor1, rotor2, rotor3, rotor4];

  useFrame(({ clock, camera }, delta) => {
    const t = clock.getElapsedTime();
    
    if (groupRef.current && modelRef.current) {
      // 1. Calculate a target position relative to the camera so it's always "on page"
      camera.getWorldDirection(_camDir);
      
      const distance = 8;
      const orbitRadiusX = 6;
      const orbitRadiusY = 3;
      const orbitRadiusZ = 4;
      
      _baseCenter.copy(camera.position).addScaledVector(_camDir, distance);
      
      _targetPos.set(
        _baseCenter.x + Math.sin(t * 0.4) * orbitRadiusX,
        Math.max(camera.position.y - 1, _baseCenter.y + Math.sin(t * 0.6) * orbitRadiusY + 1), 
        _baseCenter.z + Math.cos(t * 0.5) * orbitRadiusZ
      );
      
      // Save old pos to compute velocity
      _oldPos.copy(groupRef.current.position);
      
      // Smoothly move drone to target (increased for smoother following)
      groupRef.current.position.lerp(_targetPos, 0.035);
      
      // Calculate velocity vector
      _velocity.copy(groupRef.current.position).sub(_oldPos);
      
      // 2. Rotate drone to face its movement direction
      if (_velocity.lengthSq() > 0.000001) {
        const targetYaw = Math.atan2(_velocity.x, _velocity.z);
        _targetQuat.setFromAxisAngle(_yAxis, targetYaw);
        groupRef.current.quaternion.slerp(_targetQuat, 0.04);
      }
      
      // 3. Add tilt (pitch/roll) based on movement to the inner model
      const speed = _velocity.length();
      // Tilt forward when moving forward, bank when turning
      const tiltPitch = speed * 15; // pitch forward
      const tiltRoll = Math.sin(t * 0.4) * 0.2; // subtle side-to-side sway
      
      modelRef.current.rotation.x = THREE.MathUtils.lerp(modelRef.current.rotation.x, tiltPitch, 0.1);
      modelRef.current.rotation.z = THREE.MathUtils.lerp(modelRef.current.rotation.z, tiltRoll, 0.1);
    }
    
    // Spin rotors rapidly
    rotorRefs.forEach((ref, i) => {
      if (ref.current) {
        ref.current.rotation.y += delta * 40 * (i % 2 === 0 ? 1 : -1);
      }
    });
  });

  const armLength = 1.3;
  const armPositions: [number, number, number][] = [
    [armLength, 0, armLength],
    [-armLength, 0, armLength],
    [armLength, 0, -armLength],
    [-armLength, 0, -armLength],
  ];

  return (
    <group ref={groupRef}>
      {/* We use an inner group for pitch/roll tilts, independent of the outer group's yaw */}
      <group ref={modelRef}>
        {/* Local lighting to make the drone pop */}
        <pointLight distance={15} intensity={3} color="#ffffff" position={[0, 3, 2]} />
        <pointLight distance={8} intensity={2} color="#00ffcc" position={[0, -1, 0]} />

        {/* Central Aerodynamic Body */}
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.4, 0.8, 16, 32]} />
          <primitive object={carbonMat} attach="material" />
        </mesh>
        
        {/* Glowing accents on body */}
        <mesh position={[0, 0, 0.45]}>
           <boxGeometry args={[0.2, 0.05, 0.05]} />
           <primitive object={accentMat} attach="material" />
        </mesh>
        
        {/* Canopy / Shell */}
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[0.5, 0.3, 1.2]} />
          <primitive object={shellMat} attach="material" />
        </mesh>
        
        {/* Camera Gimbal System */}
        <group position={[0, -0.4, 0.6]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.04, 0.04, 0.2]} />
            <primitive object={metalMat} attach="material" />
          </mesh>
          <mesh position={[0, -0.15, 0]} castShadow>
            <sphereGeometry args={[0.15, 32, 32]} />
            <meshStandardMaterial color="#1a202c" metalness={0.9} roughness={0.1} />
          </mesh>
          {/* Lens */}
          <mesh position={[0, -0.15, 0.12]} rotation={[Math.PI/2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.1]} />
            <meshStandardMaterial color="#000" metalness={1} roughness={0} />
          </mesh>
          <mesh position={[0, -0.15, 0.17]} rotation={[Math.PI/2, 0, 0]}>
            <circleGeometry args={[0.05, 16]} />
            <meshBasicMaterial color="#00ffff" transparent opacity={0.8} />
          </mesh>
        </group>

        {/* Arms & Rotors */}
        {armPositions.map((pos, i) => (
          <group key={i} position={pos}>
            <mesh castShadow position={[-pos[0]/2, 0, -pos[2]/2]} rotation={[0, Math.atan2(pos[0], pos[2]), Math.PI/2]}>
              <cylinderGeometry args={[0.06, 0.08, Math.sqrt(pos[0]**2 + pos[2]**2)]} />
              <primitive object={carbonMat} attach="material" />
            </mesh>
            
            <mesh position={[0, 0.1, 0]} castShadow>
              <cylinderGeometry args={[0.15, 0.15, 0.2]} />
              <primitive object={metalMat} attach="material" />
            </mesh>
            
            <mesh position={[0, 0.1, 0]} rotation={[Math.PI/2, 0, 0]} castShadow>
              <torusGeometry args={[0.65, 0.03, 8, 32]} />
              <meshStandardMaterial color="#4a5568" metalness={0.7} roughness={0.4} />
            </mesh>
            
            <mesh position={[0, 0.18, 0]} rotation={[Math.PI/2, 0, 0]}>
              <ringGeometry args={[0.12, 0.16, 16]} />
              <primitive object={accentMat} attach="material" />
            </mesh>

            <mesh position={[0, 0.2, 0]} ref={rotorRefs[i]} castShadow>
              <boxGeometry args={[1.2, 0.02, 0.08]} />
              <meshStandardMaterial color="#000" metalness={0.4} roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.2, 0]} rotation={[Math.PI/2, 0, 0]}>
              <circleGeometry args={[0.6, 32]} />
              <meshBasicMaterial color="#00ffcc" transparent opacity={0.15} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}

        {/* Status Lights */}
        <mesh position={[0, -0.2, -0.7]}>
          <sphereGeometry args={[0.05]} />
          <meshBasicMaterial color="#ff0055" />
        </mesh>
      </group>
    </group>
  );
}
