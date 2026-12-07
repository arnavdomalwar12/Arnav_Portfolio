"use client";

import { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { ExternalLink, ArrowRight, Cpu } from "lucide-react";

/* GitHub brand icon (lucide-react removed brand icons) */
function GithubIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

/* ═══════════════════════════════════════════
   PROJECT CARD WITH 3D TILT + IMAGE
   ═══════════════════════════════════════════ */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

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

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1200,
      }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className="group"
    >
      <div
        className={`relative grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-gray-800/60 bg-gray-950/60 backdrop-blur-sm hover:border-matrix-green/40 transition-all duration-500`}
        style={{
          boxShadow: "0 4px 40px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.03)",
        }}
      >
        {/* ── Image Section ── */}
        <div className={`relative aspect-[16/10] lg:aspect-auto overflow-hidden ${!isEven ? "lg:order-2" : ""}`}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-gray-950/80" />
          
          {/* Status badge on image */}
          <div className="absolute top-4 left-4">
            <span
              className="font-mono text-[10px] tracking-widest px-3 py-1.5 rounded-full border backdrop-blur-md bg-black/40"
              style={{
                borderColor: project.statusColor,
                color: project.statusColor,
                boxShadow: `0 0 12px ${project.statusColor}33`,
              }}
            >
              ● {project.status}
            </span>
          </div>

          {/* Project number watermark */}
          <div className="absolute bottom-4 left-4 font-mono text-6xl font-black text-white/[0.04] select-none">
            {String(index + 1).padStart(2, "0")}
          </div>
        </div>

        {/* ── Info Section ── */}
        <div className={`relative flex flex-col justify-between p-6 md:p-8 ${!isEven ? "lg:order-1" : ""}`}>
          {/* Top: Tag + Title + Description */}
          <div>
            {/* Tag line */}
            <div className="flex items-center gap-2 mb-3">
              <Cpu size={12} className="text-matrix-green" />
              <span className="font-mono text-[10px] text-matrix-green tracking-[0.2em] uppercase">
                {project.tag}
              </span>
            </div>

            {/* Title */}
            <h3
              className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight group-hover:text-matrix-green transition-colors duration-300"
              style={{
                fontFamily: "var(--font-geist-sans)",
                transform: "translateZ(20px)",
              }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
              {project.desc}
            </p>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10px] tracking-wider px-3 py-1.5 rounded-md bg-gray-800/60 border border-gray-700/50 text-gray-300 hover:border-matrix-green/30 hover:text-matrix-green transition-colors duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom: Links */}
          <div className="flex items-center gap-4 pt-4 border-t border-gray-800/60">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-gray-400 hover:text-white transition-colors duration-200 group/link"
              >
                <GithubIcon size={16} className="group-hover/link:text-matrix-green transition-colors" />
                <span>SOURCE CODE</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-gray-400 hover:text-white transition-colors duration-200 group/link"
              >
                <ExternalLink size={16} className="group-hover/link:text-matrix-green transition-colors" />
                <span>LIVE DEMO</span>
              </a>
            )}

            <Link
              href={`/work/${project.id}`}
              className="ml-auto inline-flex items-center gap-2 font-mono text-xs tracking-wider px-4 py-2 rounded-lg border border-matrix-green/30 text-matrix-green hover:bg-matrix-green/10 hover:border-matrix-green/60 transition-all duration-300 group/cta"
            >
              <span>CASE STUDY</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover/cta:translate-x-1"
              />
            </Link>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
            <div className="absolute top-0 right-0 w-[1px] h-8 bg-gradient-to-b from-matrix-green/20 to-transparent" />
            <div className="absolute top-0 right-0 h-[1px] w-8 bg-gradient-to-l from-matrix-green/20 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 w-16 h-16 pointer-events-none">
            <div className="absolute bottom-0 left-0 w-[1px] h-8 bg-gradient-to-t from-matrix-green/20 to-transparent" />
            <div className="absolute bottom-0 left-0 h-[1px] w-8 bg-gradient-to-r from-matrix-green/20 to-transparent" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   PROJECTS PAGE
   ═══════════════════════════════════════════ */
export default function ProjectsOverlay() {
  return (
    <section
      id="projects"
      className="relative z-20 w-full min-h-screen pt-32 pb-24 px-6 pointer-events-auto"
    >
      <div className="max-w-6xl mx-auto">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-matrix-green animate-pulse-glow" />
            <span className="font-mono text-[11px] text-matrix-green tracking-[0.25em] uppercase">
              FLIGHT DECK — PROJECTS
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            Featured{" "}
            <span className="text-matrix-green glow-green">Work</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-sm md:text-base max-w-2xl mb-16 leading-relaxed"
        >
          A collection of projects spanning IoT, robotics, AI/ML, and embedded
          systems — each pushing the boundaries of what&apos;s possible.
        </motion.p>

        {/* ── Decorative line ── */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="h-px w-full bg-gradient-to-r from-matrix-green/40 via-matrix-green/10 to-transparent mb-16 origin-left"
        />

        {/* ── Project Cards ── */}
        <div className="space-y-12 md:space-y-16">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>

        {/* ── Bottom CTA / Stats ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 pt-8 border-t border-gray-800/60"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              {[
                { label: "Projects", value: String(PROJECTS.length).padStart(2, "0") },
                { label: "GitHub Repos", value: String(PROJECTS.filter((p) => Boolean(p.github)).length).padStart(2, "0") },
                { label: "Registered IP", value: "02" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-mono text-2xl md:text-3xl font-bold text-matrix-green glow-green">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] text-gray-500 tracking-widest uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="https://github.com/arnavdomalwar12"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 font-mono text-xs tracking-wider px-6 py-3 rounded-lg border border-gray-700 text-gray-300 hover:border-matrix-green/50 hover:text-matrix-green transition-all duration-300 group"
            >
              <GithubIcon size={16} />
              <span>VIEW ALL ON GITHUB</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
