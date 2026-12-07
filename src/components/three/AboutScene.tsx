"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function RoboticArm({ positionOffset, phaseShift = 0 }: { positionOffset: [number, number, number], phaseShift?: number }) {
  const shoulderRef = useRef<THREE.Group>(null);
  const elbowRef = useRef<THREE.Group>(null);
  const wristRef = useRef<THREE.Group>(null);
  const baseRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + phaseShift;
    // Base rotates to "scan"
    if (baseRef.current) baseRef.current.rotation.y = Math.sin(t * 0.5) * 0.8;
    // Complex shoulder movement
    if (shoulderRef.current) shoulderRef.current.rotation.z = Math.sin(t * 0.8) * 0.6 + 0.2;
    // Elbow reaches out and pulls back
    if (elbowRef.current) elbowRef.current.rotation.z = Math.cos(t * 1.2) * 0.8 - 0.4;
    // Wrist adjusts continuously
    if (wristRef.current) {
      wristRef.current.rotation.z = Math.sin(t * 1.5) * 0.5;
      wristRef.current.rotation.x = Math.cos(t * 2.0) * 0.3;
    }
  });

  return (
    <group position={positionOffset} ref={baseRef}>
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.6, 0.4, 12]} />
        <meshStandardMaterial color="#2a2a3e" metalness={0.85} roughness={0.2} />
      </mesh>
      <group ref={shoulderRef} position={[0, 0.4, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.2, 12, 12]} />
          <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={0.4} metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0.8, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 1.4, 8]} />
          <meshStandardMaterial color="#3a3a50" metalness={0.9} roughness={0.15} />
        </mesh>
        <group ref={elbowRef} position={[0, 1.5, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.15, 12, 12]} />
            <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={0.4} metalness={0.9} roughness={0.15} />
          </mesh>
          <mesh position={[0, 0.6, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 1.0, 8]} />
            <meshStandardMaterial color="#3a3a50" metalness={0.9} roughness={0.15} />
          </mesh>
          <group ref={wristRef} position={[0, 1.1, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.1, 12, 12]} />
              <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={0.6} metalness={0.9} roughness={0.15} />
            </mesh>
            <mesh position={[-0.1, 0.2, 0]} rotation={[0, 0, 0.2]} castShadow>
              <boxGeometry args={[0.04, 0.3, 0.1]} />
              <meshStandardMaterial color="#222" metalness={0.8} />
            </mesh>
            <mesh position={[0.1, 0.2, 0]} rotation={[0, 0, -0.2]} castShadow>
              <boxGeometry args={[0.04, 0.3, 0.1]} />
              <meshStandardMaterial color="#222" metalness={0.8} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

function AutobotCore() {
  const coreRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.position.y = Math.sin(t * 1.5) * 0.2;
      coreRef.current.rotation.y = t * 0.5;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.sin(t) * 0.5;
      ringRef.current.rotation.z = Math.cos(t) * 0.5;
    }
  });

  return (
    <group position={[0, 1, -3]}>
      <group ref={coreRef}>
        <mesh position={[0, 2.5, 0]} castShadow>
          <boxGeometry args={[1.5, 2, 1.5]} />
          <meshStandardMaterial color="#11111a" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 2.5, 0.76]}>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={1.5} />
        </mesh>
        <mesh ref={ringRef} position={[0, 2.5, 0]}>
          <torusGeometry args={[1.6, 0.05, 16, 100]} />
          <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={1} />
        </mesh>
      </group>
    </group>
  );
}

export default function AboutScene() {
  return (
    <group position={[12, -4, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.8} />
      </mesh>
      <gridHelper args={[20, 20, "#ffaa00", "#221100"]} position={[0, 0.01, 0]} />
      <RoboticArm positionOffset={[-2, 0, 0]} phaseShift={0} />
      <RoboticArm positionOffset={[2, 0, 0]} phaseShift={1.5} />
      <AutobotCore />
    </group>
  );
}