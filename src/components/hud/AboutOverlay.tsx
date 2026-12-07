"use client";

import { useRef } from "react";
import { Cpu, Settings, CircuitBoard, Crosshair, type LucideIcon } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

function BentoCard({
  title,
  desc,
  tags,
  icon: Icon,
}: {
  title: string;
  desc: string;
  tags: string[];
  icon: LucideIcon;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="bg-gray-950/55 backdrop-blur-md p-5 rounded-lg border border-gray-800/80 hover:border-circuit-amber/50 transition-colors cursor-default"
    >
      <h3
        className="font-mono text-sm text-white mb-2 flex items-center gap-2"
        style={{ transform: "translateZ(30px)" }}
      >
        <Icon size={14} className="text-circuit-amber" />
        {title}
      </h3>
      <p
        className="text-gray-400 text-xs leading-relaxed mb-3"
        style={{ transform: "translateZ(15px)" }}
      >
        {desc}
      </p>
      <div className="flex flex-wrap gap-1.5" style={{ transform: "translateZ(10px)" }}>
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[10px] px-2 py-0.5 rounded bg-black/50 border border-gray-800 text-circuit-amber/90"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function AboutOverlay() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="about" className="section-panel hud-overlay justify-end items-center py-28">
      <motion.div
        className="max-w-2xl mx-6 md:mr-16 lg:mr-24 pointer-events-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants} className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-circuit-amber animate-pulse-glow" />
          <span className="font-mono text-[11px] text-circuit-amber tracking-widest uppercase">
            ASSEMBLY LAB — CAPABILITIES
          </span>
        </motion.div>

        <motion.h2
          variants={itemVariants}
          className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-5"
        >
          Core <span className="text-circuit-amber glow-amber">Competencies</span>
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 font-medium"
          style={{
            textShadow: "0 2px 8px rgba(0,0,0,1), 0 0 20px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.7)",
          }}
        >
          I&apos;m <span className="text-white font-semibold">Arnav Domalwar</span>, a B.Tech
          Electronics &amp; Computer Science student at Ramdeobaba University, Nagpur, with hands-on
          experience bridging software engineering, AI/ML &amp; computer vision, IoT, embedded
          systems, and robotics. From ESP32 multi-sensor firmware and autonomous competition bots to
          PyTorch vision pipelines and full-stack web apps, I build end-to-end systems. HACKSAGON
          2025 finalist and holder of two registered designs, seeking software development, AI/ML,
          IoT, embedded systems, robotics, and automation roles.
        </motion.p>

        <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <BentoCard
            title="IoT, Embedded & Robotics"
            icon={Cpu}
            desc="End-to-end hardware–software prototyping, multi-sensor I2C/UART acquisition, calibration, and closed-loop PID motor control."
            tags={["ESP32", "Arduino", "Raspberry Pi", "Embedded C", "I2C / UART"]}
          />
          <BentoCard
            title="AI / ML & Computer Vision"
            icon={Crosshair}
            desc="Deep-learning image classification, CNN transfer learning, OpenCV preprocessing, CCTV analytics, and quantitative evaluation."
            tags={["PyTorch", "TensorFlow", "OpenCV", "NLP", "NumPy / Pandas"]}
          />
          <BentoCard
            title="Full-Stack & Core CS"
            icon={CircuitBoard}
            desc="Scalable web applications and REST APIs backed by strong foundations in DSA, OOP, DBMS, Computer Networks, and OS."
            tags={["Python", "C / C++", "Java", "React.js", "Node.js", "Django", "MongoDB"]}
          />
          <BentoCard
            title="CAD & Registered Designs"
            icon={Settings}
            desc="3D mechanical & product engineering with two Registered Designs in vehicular emission neutralization and hybrid conversion."
            tags={["SolidWorks", "3D CAD", "Blender", "Figma", "Registered IP"]}
          />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-6 pt-5 border-t border-gray-800/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-gray-400 tracking-wider"
        >
          <span className="text-gray-300">Nagpur, Maharashtra</span>
          <span>•</span>
          <span>Languages: English, Hindi, Marathi</span>
          <span>•</span>
          <a
            href="https://rbunagpur.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-circuit-amber transition-colors"
          >
            RBU
          </a>
          <span>•</span>
          <a
            href="https://github.com/arnavdomalwar12"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-circuit-amber transition-colors"
          >
            GitHub
          </a>
          <span>•</span>
          <a
            href="https://www.linkedin.com/in/arnav-domalwar-12-/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-circuit-amber transition-colors"
          >
            LinkedIn
          </a>
          <span>•</span>
          <a
            href="mailto:arnavdomalwar971@gmail.com"
            className="hover:text-circuit-amber transition-colors"
          >
            arnavdomalwar971@gmail.com
          </a>
          <span>•</span>
          <span className="text-circuit-amber">9579509131</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
