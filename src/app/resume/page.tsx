"use client";

import { motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Cpu,
  Code2,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Trophy,
  ShieldCheck,
  Languages,
} from "lucide-react";

const TECHNICAL_SKILLS = [
  {
    category: "Programming",
    items: ["Python", "C", "C++", "Java", "Embedded C", "JavaScript", "SQL"],
  },
  {
    category: "Core CS",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS (SQL/NoSQL)",
      "Computer Networks",
      "OS Fundamentals",
    ],
  },
  {
    category: "AI / ML / Computer Vision",
    items: [
      "Machine Learning",
      "NLP",
      "OpenCV",
      "TensorFlow",
      "PyTorch",
      "Transfer Learning",
      "Model Evaluation",
    ],
  },
  {
    category: "Embedded / IoT / Robotics",
    items: [
      "ESP32",
      "Arduino",
      "Raspberry Pi",
      "I2C",
      "UART",
      "Sensor Interfacing & Calibration",
      "Motor Control",
    ],
  },
  {
    category: "Web Development",
    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Node.js",
      "Express.js",
      "Django",
      "REST APIs",
      "Bootstrap",
      "Tailwind CSS",
      "Vite",
      "MongoDB",
    ],
  },
  {
    category: "Data & Analytics",
    items: [
      "NumPy",
      "Pandas",
      "Matplotlib",
      "MATLAB",
      "Power BI (DAX fundamentals)",
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "Jupyter Notebook",
      "Linux/Shell Basics",
      "VS Code",
      "Arduino IDE",
      "npm",
      "Firebase (fundamentals)",
    ],
  },
  {
    category: "Design & Engineering",
    items: ["SolidWorks", "CAD", "Blender", "Figma", "Framer", "Canva"],
  },
];

const SELECTED_PROJECTS = [
  {
    title: "IoT Health Monitoring System",
    stack: "ESP32, Arduino, MAX30100, AD8232, DS18B20, ADXL345, HX711, I2C",
    bullets: [
      "Developed an IoT-based health monitoring system integrating pulse, ECG, temperature, motion, and load-cell sensors.",
      "Implemented embedded firmware for multi-sensor data acquisition over I2C, local display output, and IoT data communication.",
      "Covered pulse/SpO2 (MAX30100), ECG (AD8232), temperature (DS18B20), motion (ADXL345), and weight (HX711) sensing.",
    ],
  },
  {
    title: "Line Follower Bot",
    stack: "ESP32, TB6612FNG, 8-Channel IR Sensor Array, Robotics",
    bullets: [
      "Built an autonomous line-following robot using an ESP32, TB6612FNG motor driver, and 8-channel IR sensor array.",
      "Implemented IR sensor calibration, motor control, and direction-handling logic for real-time line tracking and navigation.",
      "Applied hardware–software integration to coordinate sensing, decision logic, and motor actuation on a microcontroller.",
    ],
  },
  {
    title: "Plant Species Classification",
    stack: "Python, PyTorch/TensorFlow, OpenCV",
    bullets: [
      "Developed an image-classification pipeline for plant species using a leaf-image dataset, OpenCV preprocessing, and augmentation.",
      "Applied transfer learning and evaluated model performance using accuracy, F1-score, and confusion matrix analysis.",
      "Worked through the full ML workflow: dataset preparation, augmentation, model training, and evaluation.",
    ],
  },
  {
    title: "Smart Clip-On Emission Neutralizer",
    stack: "SolidWorks, CAD, Product Design",
    bullets: [
      "Designed a compact, detachable exhaust-end clip-on device concept in SolidWorks aimed at reducing vehicular air and noise pollution.",
    ],
  },
];

const ACHIEVEMENTS = [
  "Finalist — HACKSAGON 2025, ABV-IIITM Gwalior; developed an IoT-enabled healthcare project among 600+ participants and teams.",
  "Participant — Fastest Line Follower Challenge, TECHNOXIAN WORLD CUP 2025, with Team AutopilotX, Delhi/Noida.",
  "Participant — TECHSPRINT HACKATHON, organized by Google Developer Groups – on Campus RBU.",
];

const REGISTERED_DESIGNS = [
  "NEUTRALIZER DEVICE FOR REDUCTION IN VEHICULAR AIR AND NOISE POLLUTION — Registered Design.",
  "CLIP-ON HYBRID CONVERSION MODULE — Registered Design.",
];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45 },
};

export default function ResumePage() {
  return (
    <div className="relative z-20 w-full min-h-screen pt-32 pb-24 px-6 pointer-events-auto">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-800/80 bg-slate-950/75 backdrop-blur-md rounded-xl p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-cyber-cyan animate-pulse-glow" />
                <span className="font-mono text-xs text-cyber-cyan tracking-widest uppercase">
                  RESUME
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-2">
                ARNAV DOMALWAR
              </h1>
              <p className="text-cyber-cyan font-mono text-sm tracking-wide mb-4">
                B.Tech Electronics &amp; Computer Science Student
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs md:text-sm text-gray-300 font-mono">
                <a
                  href="tel:9579509131"
                  className="flex items-center gap-1.5 hover:text-cyber-cyan transition-colors"
                >
                  <Phone size={13} className="text-cyber-cyan" />
                  9579509131
                </a>
                <a
                  href="mailto:arnavdomalwar971@gmail.com"
                  className="flex items-center gap-1.5 hover:text-cyber-cyan transition-colors"
                >
                  <Mail size={13} className="text-cyber-cyan" />
                  arnavdomalwar971@gmail.com
                </a>
                <span className="flex items-center gap-1.5 text-gray-400">
                  <MapPin size={13} className="text-cyber-cyan" />
                  Nagpur, Maharashtra
                </span>
                <a
                  href="https://www.linkedin.com/in/arnav-domalwar-12-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyber-cyan transition-colors underline underline-offset-4"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/arnavdomalwar12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyber-cyan transition-colors underline underline-offset-4"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="flex flex-wrap md:flex-col gap-3 shrink-0">
              <a
                href="/resume.pdf"
                download="Arnav_Domalwar_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-cyber-cyan/15 border border-cyber-cyan text-cyber-cyan font-mono text-xs tracking-widest uppercase hover:bg-cyber-cyan/25 transition-colors rounded-sm"
              >
                <Download size={14} />
                Download PDF
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-700 text-gray-300 font-mono text-xs tracking-widest uppercase hover:border-cyber-cyan hover:text-white transition-colors rounded-sm"
              >
                <ExternalLink size={14} />
                View Raw PDF
              </a>
            </div>
          </div>
        </motion.div>

        {/* Professional Summary */}
        <motion.section
          {...fadeUp}
          className="border border-gray-800/80 bg-slate-950/65 backdrop-blur-md rounded-xl p-6 md:p-8"
        >
          <h2 className="flex items-center gap-2 font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-4">
            <Cpu size={14} />
            Professional Summary
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            B.Tech Electronics &amp; Computer Science student with hands-on
            experience in software development, AI/ML and computer vision, IoT,
            embedded systems, and robotics. Built ESP32-based IoT and robotics
            prototypes with multi-sensor integration (I2C, UART), developed an
            image-classification model using PyTorch/TensorFlow and OpenCV, and
            work with web technologies including React.js, Node.js, and Django.
            Solid foundation in data structures &amp; algorithms, OOP, and DBMS.
            HACKSAGON 2025 finalist and holder of two registered designs. Seeking
            software development, AI/ML, IoT, embedded systems, robotics, and
            automation roles.
          </p>
        </motion.section>

        {/* Technical Skills */}
        <motion.section
          {...fadeUp}
          className="border border-gray-800/80 bg-slate-950/65 backdrop-blur-md rounded-xl p-6 md:p-8"
        >
          <h2 className="flex items-center gap-2 font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-6">
            <Code2 size={14} />
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TECHNICAL_SKILLS.map((group) => (
              <div
                key={group.category}
                className="border border-gray-800/70 bg-black/30 rounded-lg p-4"
              >
                <h3 className="font-mono text-xs text-white tracking-wider uppercase mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-[11px] font-mono bg-gray-900/90 border border-gray-800 text-gray-300 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Education & Experience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.section
            {...fadeUp}
            className="border border-gray-800/80 bg-slate-950/65 backdrop-blur-md rounded-xl p-6"
          >
            <h2 className="flex items-center gap-2 font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-4">
              <GraduationCap size={14} />
              Education
            </h2>
            <h3 className="text-lg font-bold text-white mb-1">
              B.Tech in Electronics &amp; Computer Science
            </h3>
            <p className="font-mono text-xs text-gray-400 mb-3">
              Ramdeobaba University, Nagpur
            </p>
            <p className="text-sm text-gray-300 leading-relaxed">
              <span className="text-gray-400 font-mono text-xs uppercase block mb-1">
                Relevant Coursework
              </span>
              Introduction to AI &amp; ML, Robotics Fundamentals, Programming in
              Python, Data Structures and Algorithms.
            </p>
          </motion.section>

          <motion.section
            {...fadeUp}
            className="border border-gray-800/80 bg-slate-950/65 backdrop-blur-md rounded-xl p-6"
          >
            <h2 className="flex items-center gap-2 font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-4">
              <Briefcase size={14} />
              Experience
            </h2>
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <h3 className="text-lg font-bold text-white">
                Remote Intern – Emertxe
              </h3>
              <span className="font-mono text-xs text-cyber-cyan shrink-0">
                2025–2026
              </span>
            </div>
            <ul className="space-y-2 text-sm text-gray-300 list-disc list-inside">
              <li>
                Completed hands-on training in IoT, embedded systems, AI, and
                robotics through guided workshop sessions.
              </li>
              <li>
                Integrated sensors with microcontrollers and programmed sensor
                interfaces in Embedded C during practical workshop activities.
              </li>
              <li>
                Built small-scale IoT prototypes, applying microcontroller
                programming and sensor integration.
              </li>
              <li>
                Gained practical exposure to end-to-end hardware–software
                prototyping across embedded, IoT, and AI-robotics workflows.
              </li>
            </ul>
          </motion.section>
        </div>

        {/* Selected Projects */}
        <motion.section
          {...fadeUp}
          className="border border-gray-800/80 bg-slate-950/65 backdrop-blur-md rounded-xl p-6 md:p-8"
        >
          <h2 className="flex items-center gap-2 font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-6">
            <FolderGit2 size={14} />
            Selected Projects
          </h2>
          <div className="space-y-6">
            {SELECTED_PROJECTS.map((project) => (
              <div
                key={project.title}
                className="border-l-2 border-cyber-cyan/60 pl-4 md:pl-5"
              >
                <h3 className="text-lg font-bold text-white">{project.title}</h3>
                <p className="font-mono text-xs text-cyber-cyan/90 mb-2">
                  {project.stack}
                </p>
                <ul className="space-y-1.5 text-sm text-gray-300 list-disc list-inside">
                  {project.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Achievements & IP */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.section
            {...fadeUp}
            className="border border-gray-800/80 bg-slate-950/65 backdrop-blur-md rounded-xl p-6"
          >
            <h2 className="flex items-center gap-2 font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-4">
              <Trophy size={14} />
              Achievements
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-300 list-disc list-inside">
              {ACHIEVEMENTS.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </motion.section>

          <div className="space-y-6">
            <motion.section
              {...fadeUp}
              className="border border-gray-800/80 bg-slate-950/65 backdrop-blur-md rounded-xl p-6"
            >
              <h2 className="flex items-center gap-2 font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-4">
                <ShieldCheck size={14} />
                Intellectual Property / Registered Designs
              </h2>
              <ul className="space-y-2 text-sm text-gray-300 list-disc list-inside">
                {REGISTERED_DESIGNS.map((design, i) => (
                  <li key={i}>{design}</li>
                ))}
              </ul>
            </motion.section>

            <motion.section
              {...fadeUp}
              className="border border-gray-800/80 bg-slate-950/65 backdrop-blur-md rounded-xl p-6"
            >
              <h2 className="flex items-center gap-2 font-mono text-xs text-cyber-cyan tracking-widest uppercase mb-3">
                <Languages size={14} />
                Languages
              </h2>
              <p className="font-mono text-sm text-gray-300">
                English | Hindi | Marathi
              </p>
            </motion.section>
          </div>
        </div>
      </div>
    </div>
  );
}
