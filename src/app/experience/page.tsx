"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ExperienceItem {
  year: string;
  badge: string;
  title: string;
  org: string;
  highlights: string[];
  tags: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    year: "2025 – 2026",
    badge: "INTERNSHIP",
    title: "Remote Intern",
    org: "Emertxe",
    highlights: [
      "Completed hands-on training in IoT, embedded systems, AI, and robotics through guided workshop sessions.",
      "Integrated sensors with microcontrollers and programmed sensor interfaces in Embedded C during practical activities.",
      "Built small-scale IoT prototypes and gained end-to-end hardware–software prototyping exposure across embedded and AI-robotics workflows.",
    ],
    tags: ["Embedded C", "IoT", "Microcontrollers", "Sensors", "AI & Robotics"],
  },
  {
    year: "2025",
    badge: "NATIONAL FINALIST",
    title: "Finalist — HACKSAGON 2025",
    org: "ABV-IIITM Gwalior",
    highlights: [
      "Selected as a finalist among 600+ participants and teams at the national-level hackathon.",
      "Engineered the ESP32-based Smart Health Monitoring System with multi-sensor I2C acquisition (ECG, pulse/SpO₂, temperature, motion, weight) and remote Telegram bot alerts.",
    ],
    tags: ["ESP32", "I2C", "MAX30100", "AD8232", "Healthcare IoT"],
  },
  {
    year: "2025",
    badge: "ROBOTICS",
    title: "Fastest Line Follower Challenge",
    org: "TECHNOXIAN WORLD CUP 2025 · Team AutopilotX (Delhi/Noida)",
    highlights: [
      "Competed at the world's largest robotics championship in the Fastest Line Follower Challenge.",
      "Built an autonomous robot with an ESP32, TB6612FNG motor driver, 8-channel IR sensor array, and closed-loop PID control.",
    ],
    tags: ["ESP32", "TB6612FNG", "8-Ch IR Array", "PID Control", "Robotics"],
  },
  {
    year: "2025",
    badge: "HACKATHON",
    title: "Participant — TECHSPRINT Hackathon",
    org: "Google Developer Groups – on Campus RBU",
    highlights: [
      "Collaborated in rapid full-stack and AI-enabled prototyping during the GDG on Campus RBU hackathon.",
    ],
    tags: ["Full-Stack", "AI / ML", "Rapid Prototyping"],
  },
  {
    year: "IP / DESIGNS",
    badge: "REGISTERED IP",
    title: "Holder of Two Registered Designs",
    org: "Intellectual Property · Product Engineering",
    highlights: [
      "NEUTRALIZER DEVICE FOR REDUCTION IN VEHICULAR AIR AND NOISE POLLUTION — Registered Design.",
      "CLIP-ON HYBRID CONVERSION MODULE — Registered Design.",
    ],
    tags: ["SolidWorks", "3D CAD", "Product Design", "Registered Design"],
  },
  {
    year: "Present",
    badge: "EDUCATION",
    title: "B.Tech in Electronics & Computer Science",
    org: "Ramdeobaba University, Nagpur",
    highlights: [
      "Relevant Coursework: Introduction to AI & ML, Robotics Fundamentals, Programming in Python, and Data Structures & Algorithms.",
      "Core CS Foundations: OOP, DBMS (SQL/NoSQL), Computer Networks, and Operating Systems Fundamentals.",
    ],
    tags: ["Python", "C / C++", "Java", "DSA", "OOP", "DBMS"],
  },
];

export default function ExperiencePage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 80%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="relative z-20 w-full min-h-screen pt-32 pb-24 px-6 pointer-events-auto">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 mb-4"
        >
          <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse-glow" />
          <span className="font-mono text-xs text-cyber-cyan tracking-widest uppercase">
            TIMELINE
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4"
        >
          Experience &amp; <span className="text-gray-500">Education</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-gray-400 text-sm md:text-base mb-14 max-w-2xl"
        >
          Hands-on industry training, national-level hackathons &amp; robotics competitions, registered product designs, and undergraduate engineering in Electronics &amp; Computer Science.
        </motion.p>

        <div ref={timelineRef} className="relative border-l border-gray-800 ml-4 md:ml-8 space-y-12">
          {/* Scroll-driven glowing timeline progress line */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyber-cyan via-matrix-green to-cyber-cyan origin-top shadow-[0_0_12px_#00ffcc] pointer-events-none"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute w-3 h-3 bg-cyber-cyan rounded-full -left-[6.5px] top-1.5 shadow-[0_0_10px_#00ffcc]" />

              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="font-mono text-xs text-cyber-cyan tracking-widest">
                  {exp.year}
                </span>
                <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-cyber-cyan/40 bg-cyber-cyan/10 text-cyber-cyan tracking-widest">
                  {exp.badge}
                </span>
              </div>

              <h2 className="text-xl md:text-2xl font-bold text-white mb-1">
                {exp.title}
              </h2>
              <p className="font-mono text-xs text-gray-400 mb-4">{exp.org}</p>

              <ul className="space-y-2 text-gray-300 text-sm leading-relaxed list-disc list-inside mb-4">
                {exp.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] px-2.5 py-1 rounded bg-gray-900/90 border border-gray-800 text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
