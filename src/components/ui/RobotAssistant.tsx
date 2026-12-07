"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Minimize2 } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { getResumeAssistantResponse } from "@/data/resumeKnowledge";

type Message = {
  role: "user" | "assistant";
  content: string;
};

// --- 3D ROBOT COMPONENT ---
function AnimatedRobotAvatar({ isWaving }: { isWaving: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Gentle head bobbing
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.5) * 0.2;
      headRef.current.rotation.z = Math.cos(t * 0.8) * 0.05;
      headRef.current.rotation.x = Math.sin(t * 1.2) * 0.05;
    }

    // Arm animations
    if (leftArmRef.current && rightArmRef.current) {
      if (isWaving) {
        // Friendly wave
        rightArmRef.current.rotation.z = Math.sin(t * 15) * 0.4 + 2.2;
        rightArmRef.current.rotation.x = Math.sin(t * 5) * 0.2;
        leftArmRef.current.rotation.z = 0.2;
      } else {
        // Idle breathing motion
        rightArmRef.current.rotation.z = Math.sin(t * 2) * 0.05 + 0.2;
        leftArmRef.current.rotation.z = Math.sin(t * 2) * 0.05 - 0.2;
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.08} floatIntensity={0.18}>
      <group ref={groupRef} position={[0, -0.75, 0]} scale={0.95}>
        
        {/* Head */}
        <group ref={headRef} position={[0, 1.4, 0]}>
          {/* Main White Helmet */}
          <RoundedBox args={[0.9, 0.8, 0.8]} radius={0.3} smoothness={8} castShadow>
            <meshPhysicalMaterial color="#ffffff" roughness={0.1} metalness={0.1} clearcoat={1.0} clearcoatRoughness={0.1} />
          </RoundedBox>
          
          {/* Black Visor Screen */}
          <RoundedBox args={[0.7, 0.4, 0.85]} radius={0.15} smoothness={4} position={[0, 0, 0.05]} castShadow>
            <meshPhysicalMaterial color="#050505" roughness={0.0} metalness={0.8} clearcoat={1.0} />
          </RoundedBox>

          {/* Glowing Eyes & Smile */}
          <group position={[0, 0.05, 0.48]}>
             <mesh position={[-0.15, 0, 0]}>
               <capsuleGeometry args={[0.04, 0.08, 4, 8]} />
               <meshStandardMaterial color="#00bbff" emissive="#00bbff" emissiveIntensity={2.5} />
             </mesh>
             <mesh position={[0.15, 0, 0]}>
               <capsuleGeometry args={[0.04, 0.08, 4, 8]} />
               <meshStandardMaterial color="#00bbff" emissive="#00bbff" emissiveIntensity={2.5} />
             </mesh>
             <mesh position={[0, -0.1, 0]} rotation={[Math.PI/2, 0, 0]}>
               <torusGeometry args={[0.1, 0.02, 8, 16, Math.PI]} />
               <meshStandardMaterial color="#00bbff" emissive="#00bbff" emissiveIntensity={2.5} />
             </mesh>
          </group>

          {/* Cute Antennas */}
          <group position={[-0.45, 0.2, 0]} rotation={[0, 0, 0.4]}>
            <cylinderGeometry args={[0.02, 0.02, 0.3]} />
            <meshStandardMaterial color="#888" metalness={0.8} />
            <mesh position={[0, 0.15, 0]}>
              <sphereGeometry args={[0.06]} />
              <meshStandardMaterial color="#00bbff" emissive="#00bbff" emissiveIntensity={1} />
            </mesh>
          </group>
          <group position={[0.45, 0.2, 0]} rotation={[0, 0, -0.4]}>
            <cylinderGeometry args={[0.02, 0.02, 0.3]} />
            <meshStandardMaterial color="#888" metalness={0.8} />
            <mesh position={[0, 0.15, 0]}>
              <sphereGeometry args={[0.06]} />
              <meshStandardMaterial color="#00bbff" emissive="#00bbff" emissiveIntensity={1} />
            </mesh>
          </group>
        </group>

        {/* Torso */}
        <group position={[0, 0.6, 0]}>
           {/* Neck Joint */}
           <mesh position={[0, 0.35, 0]}>
             <cylinderGeometry args={[0.15, 0.2, 0.2]} />
             <meshStandardMaterial color="#333" metalness={0.8} roughness={0.4} />
           </mesh>
           {/* Main Body Armor */}
           <RoundedBox args={[0.8, 0.7, 0.6]} radius={0.25} smoothness={6} castShadow>
             <meshPhysicalMaterial color="#ffffff" roughness={0.1} metalness={0.1} clearcoat={1.0} />
           </RoundedBox>
           {/* Center glowing core */}
           <mesh position={[0, 0, 0.31]}>
             <circleGeometry args={[0.15, 32]} />
             <meshStandardMaterial color="#00bbff" emissive="#00bbff" emissiveIntensity={2} />
           </mesh>
        </group>

        {/* Left Arm */}
        <group position={[-0.55, 0.7, 0]} ref={leftArmRef}>
          {/* Shoulder joint */}
          <mesh>
            <sphereGeometry args={[0.15]} />
            <meshStandardMaterial color="#333" metalness={0.8} />
          </mesh>
          {/* Upper Arm */}
          <RoundedBox args={[0.12, 0.4, 0.12]} radius={0.05} position={[-0.1, -0.2, 0]} castShadow>
             <meshPhysicalMaterial color="#ffffff" roughness={0.1} metalness={0.1} clearcoat={1.0} />
          </RoundedBox>
          {/* Hand/Claw */}
          <mesh position={[-0.1, -0.45, 0]}>
             <sphereGeometry args={[0.1]} />
             <meshStandardMaterial color="#333" metalness={0.8} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group position={[0.55, 0.7, 0]} ref={rightArmRef}>
          <mesh>
            <sphereGeometry args={[0.15]} />
            <meshStandardMaterial color="#333" metalness={0.8} />
          </mesh>
          <RoundedBox args={[0.12, 0.4, 0.12]} radius={0.05} position={[0.1, -0.2, 0]} castShadow>
             <meshPhysicalMaterial color="#ffffff" roughness={0.1} metalness={0.1} clearcoat={1.0} />
          </RoundedBox>
          <mesh position={[0.1, -0.45, 0]}>
             <sphereGeometry args={[0.1]} />
             <meshStandardMaterial color="#333" metalness={0.8} />
          </mesh>
        </group>

        {/* Hover thruster base */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.3, 0.2, 0.15, 32]} />
          <meshStandardMaterial color="#333" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Thruster exhaust */}
        <mesh position={[0, 0.12, 0]}>
           <cylinderGeometry args={[0.15, 0.25, 0.1, 32]} />
           <meshStandardMaterial color="#00bbff" emissive="#00bbff" emissiveIntensity={3} transparent opacity={0.8} />
        </mesh>

        <Sparkles count={30} scale={1.5} size={3} speed={0.8} color="#00bbff" position={[0, -0.2, 0]} />
      </group>
    </Float>
  );
}
// ----------------------------

export default function RobotAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "System online. I am Arnav's virtual assistant. How can I help you navigate his portfolio today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Initial wave when mounted
  useEffect(() => {
    const waveT = setTimeout(() => setIsWaving(true), 0);
    const t = setTimeout(() => setIsWaving(false), 3000);
    return () => { clearTimeout(waveT); clearTimeout(t); };
  }, []);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setInputValue("");
    
    // Robot waves while thinking
    setIsWaving(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "assistant", content: getResumeAssistantResponse(userMessage) }]);
      setIsWaving(false);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <>
      {/* 3D Floating Avatar Button */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[60] w-28 h-32 cursor-pointer pointer-events-auto"
          onClick={() => setIsOpen(true)}
          onMouseEnter={() => setIsWaving(true)}
          onMouseLeave={() => setIsWaving(false)}
        >
          <Canvas
            resize={{ offsetSize: true }}
            style={{ width: "100%", height: "100%" }}
            camera={{ position: [0, 0.55, 4.6], fov: 40 }}
          >
            <ambientLight intensity={1.5} />
            <directionalLight position={[5, 5, 5]} intensity={2} />
            <Environment preset="city" />
            <AnimatedRobotAvatar isWaving={isWaving} />
          </Canvas>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 inline-flex items-center justify-center px-3 py-1 bg-cyber-cyan/20 border border-cyber-cyan rounded-full backdrop-blur-md whitespace-nowrap">
            <span className="font-mono text-[10px] leading-none text-cyber-cyan font-bold tracking-widest">ONLINE</span>
          </div>
        </motion.div>
      )}

      {/* Chat Window Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[60] w-[calc(100vw-3rem)] md:w-[400px] h-[550px] max-h-[80vh] flex flex-col bg-gray-950/90 backdrop-blur-xl border border-cyber-cyan/30 rounded-2xl overflow-hidden shadow-2xl shadow-cyber-cyan/10 pointer-events-auto"
          >
            {/* Header with 3D Canvas embedded */}
            <div className="relative h-32 border-b border-gray-800 bg-gradient-to-b from-gray-900 to-gray-950 overflow-hidden flex items-end justify-end">
              <div className="absolute inset-y-0 right-2 w-28 h-32 opacity-90 pointer-events-none">
                <Canvas
                  resize={{ offsetSize: true }}
                  style={{ width: "100%", height: "100%" }}
                  camera={{ position: [0, 0.55, 4.6], fov: 40 }}
                >
                  <ambientLight intensity={1.5} />
                  <directionalLight position={[5, 5, 5]} intensity={2} />
                  <Environment preset="city" />
                  <AnimatedRobotAvatar isWaving={isWaving} />
                </Canvas>
              </div>
              <div className="absolute top-0 left-0 right-0 p-4 flex items-start justify-between z-10">
                <div>
                  <h3 className="font-mono text-sm font-bold text-white tracking-widest drop-shadow-md">ASSISTANT</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
                    <span className="font-mono text-[9px] text-gray-300 drop-shadow-md">ONLINE</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-white bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full p-1.5 transition-colors"
                >
                  <Minimize2 size={16} />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx} 
                  className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div className={`p-1.5 rounded-full shrink-0 ${msg.role === "user" ? "bg-blue-500/10 text-blue-400 border border-blue-500/30" : "bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/30"}`}>
                    {msg.role === "user" ? <User size={14} /> : <div className="w-3.5 h-3.5 bg-cyber-cyan rounded-sm" />}
                  </div>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed max-w-[80%] whitespace-pre-line ${
                    msg.role === "user" 
                      ? "bg-blue-600 text-white rounded-tr-sm" 
                      : "bg-gray-800/80 text-gray-200 border border-gray-700 rounded-tl-sm font-mono text-[13px]"
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-gray-900/80 border-t border-gray-800 backdrop-blur-md">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..."
                  className="w-full bg-gray-950 border border-gray-700 focus:border-cyber-cyan text-white text-sm rounded-full pl-4 pr-12 py-3 outline-none transition-colors placeholder:text-gray-600 shadow-inner"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="absolute right-2 p-1.5 bg-cyber-cyan text-gray-900 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-colors shadow-[0_0_10px_rgba(0,255,204,0.3)]"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
