"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles, Float, Line } from "@react-three/drei";
import * as THREE from "three";

// Generate random circuit lines once globally
const initialLines = (() => {
  const paths = [];
  for (let i = 0; i < 60; i++) {
    const points = [];
    let x = (Math.random() - 0.5) * 25;
    let z = (Math.random() - 0.5) * 25;
    
    // Avoid center CPU area
    if (Math.abs(x) < 3 && Math.abs(z) < 3) {
      x += (x > 0 ? 3 : -3);
      z += (z > 0 ? 3 : -3);
    }
    
    points.push(new THREE.Vector3(x, 0.03, z));
    
    const segments = Math.floor(Math.random() * 5) + 2;
    for (let j = 0; j < segments; j++) {
      if (Math.random() > 0.5) {
        x += (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 3 + 1);
      } else {
        z += (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 3 + 1);
      }
      points.push(new THREE.Vector3(x, 0.03, z));
    }
    paths.push({ points, color: Math.random() > 0.7 ? "#ffffff" : "#ffcc00" });
  }
  return paths;
})();

function GlowingTraces() {
  return (
    <group>
      {initialLines.map((line, i) => (
        <Line 
          key={i} 
          points={line.points} 
          color={line.color} 
          lineWidth={2} 
          transparent 
          opacity={0.7}
        />
      ))}
    </group>
  );
}

function CPUDie() {
  const meshRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.5 + Math.sin(t * 3) * 0.5;
    }
    if (coreRef.current) {
      // Subtle pulse for cores
      coreRef.current.children.forEach((child, i) => {
        const c = child as THREE.Mesh;
        const m = c.material as THREE.MeshStandardMaterial;
        m.emissiveIntensity = 0.5 + Math.sin(t * 2 + i) * 0.5;
      });
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.5;
    }
  });

  return (
    <group>
      {/* CPU Substrate - Dark Ceramic */}
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.5, 0.2, 4.5]} />
        <meshStandardMaterial color="#050a0a" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* CPU Substrate Stepped Layer */}
      <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.8, 0.1, 3.8]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Internal core complexes */}
      <group position={[0, 0.35, 0]} ref={coreRef}>
        {[...Array(16)].map((_, i) => {
          const x = (i % 4) * 0.8 - 1.2;
          const z = Math.floor(i / 4) * 0.8 - 1.2;
          return (
            <mesh key={i} position={[x, 0, z]}>
              <boxGeometry args={[0.6, 0.05, 0.6]} />
              <meshStandardMaterial 
                color="#000" 
                metalness={0.9} 
                roughness={0.1} 
                emissive="#ffcc00" 
                emissiveIntensity={0.5} 
              />
            </mesh>
          );
        })}
      </group>

      {/* Floating Holographic Core Element */}
      <Float speed={2.5} floatIntensity={0.6} floatingRange={[-0.05, 0.05]}>
        {/* Glowing Center */}
        <mesh ref={meshRef} position={[0, 0.6, 0]} castShadow>
          <boxGeometry args={[1.5, 0.1, 1.5]} />
          <meshStandardMaterial
            color="#332200"
            metalness={0.9}
            roughness={0.1}
            emissive="#ffffff"
            emissiveIntensity={2}
            transparent
            opacity={0.9}
          />
        </mesh>
        
        {/* Holographic Ring */}
        <mesh ref={ringRef} position={[0, 0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.2, 1.3, 32]} />
          <meshBasicMaterial color="#ffcc00" transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
        
        <mesh position={[0, 0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.5, 1.55, 32]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      </Float>

      {/* Tech Data Particles */}
      <Sparkles count={200} color="#ffcc00" scale={6} size={1.5} speed={0.6} position={[0, 1.5, 0]} />
      <Sparkles count={50} color="#ffffff" scale={3} size={3} speed={1.2} position={[0, 1, 0]} />
    </group>
  );
}

// Generate surface mount components once globally
const initialComponents = (() => {
  const items = [];
  for (let i = 0; i < 200; i++) {
    const x = (Math.random() - 0.5) * 30;
    const z = (Math.random() - 0.5) * 30;
    
    // Avoid CPU area
    if (Math.abs(x) < 4 && Math.abs(z) < 4) continue;
    
    const type = Math.random();
    let geomArgs: [number, number, number] = [0.2, 0.05, 0.1];
    let col = "#111";
    let em = "#000";
    let isMicrochip = false;

    if (type > 0.8) {
      geomArgs = [0.15, 0.2, 0.15];
      col = "#aaa";
    } else if (type > 0.95) {
      geomArgs = [0.6, 0.1, 0.6];
      col = "#050505";
      isMicrochip = true;
    } else {
      if (Math.random() > 0.9) em = "#ffcc00";
    }

    items.push({
      x, z, geomArgs, col, em, isMicrochip, 
      rotY: Math.random() > 0.5 ? 0 : Math.PI / 2
    });
  }
  return items;
})();

function MotherboardGrid() {
  const size = 40;
  const divisions = 50;

  return (
    <group position={[0, -0.1, 0]}>
      {/* Base PCB layered material */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial color="#010305" metalness={0.5} roughness={0.7} />
      </mesh>
      
      {/* Grid helper for precision technical look */}
      <gridHelper args={[size, divisions, "#332200", "#110a00"]} position={[0, 0.01, 0]} />

      {/* Complex Circuit Traces */}
      <GlowingTraces />

      {/* Surface Mount Components (Resistors/Capacitors/Microchips) */}
      <group position={[0, 0.025, 0]}>
        {initialComponents.map((comp, i) => (
          <mesh key={i} position={[comp.x, comp.geomArgs[1] / 2, comp.z]} rotation={[0, comp.rotY, 0]} castShadow>
            <boxGeometry args={comp.geomArgs} />
            <meshStandardMaterial 
              color={comp.col} 
              metalness={0.8} 
              roughness={0.2} 
              emissive={comp.em} 
              emissiveIntensity={1.5}
            />
            {comp.isMicrochip && (
              <mesh position={[0, comp.geomArgs[1] / 2 + 0.01, 0]}>
                <planeGeometry args={[0.4, 0.4]} />
                <meshBasicMaterial color="#332200" />
              </mesh>
            )}
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function HeroScene() {
  return (
    <group position={[0, -0.5, 0]}>
      <CPUDie />
      <MotherboardGrid />
    </group>
  );
}