import { PROJECTS } from "@/data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export function generateStaticParams() {
  return PROJECTS.map((proj) => ({
    slug: proj.id,
  }));
}

export default async function ProjectCaseStudy(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const project = PROJECTS.find((p) => p.id === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative z-20 w-full min-h-screen bg-[#0a0a0f] pointer-events-auto">
      <div className="max-w-4xl mx-auto px-6 py-24">
        
        <Link href="/work" className="inline-flex items-center gap-2 text-cyber-cyan font-mono text-sm hover:text-white transition-colors mb-12">
          <ArrowLeft size={16} />
          RETURN TO FLIGHT DECK
        </Link>

        <div className="flex items-center gap-4 mb-4">
          <span 
            className="font-mono text-xs tracking-widest px-3 py-1 rounded-full border opacity-80"
            style={{ borderColor: project.statusColor, color: project.statusColor }}
          >
            {project.status}
          </span>
          <span className="font-mono text-sm text-gray-500 tracking-wide">{project.tag}</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8" style={{ fontFamily: "var(--font-geist-sans)" }}>
          {project.title}
        </h1>

        <p className="text-xl text-gray-400 leading-relaxed mb-8">
          {project.desc}
        </p>

        {/* Tech Stack + Links */}
        <div className="flex flex-wrap items-center gap-3 mb-16">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] tracking-wider px-3 py-1.5 rounded-md bg-gray-800/60 border border-gray-700/50 text-gray-300"
            >
              {tech}
            </span>
          ))}
          <div className="flex-1" />
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wider px-4 py-2 rounded-lg border border-gray-700 text-gray-300 hover:border-matrix-green/50 hover:text-matrix-green transition-all duration-300"
            >
              <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" /></svg>
              SOURCE
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wider px-4 py-2 rounded-lg border border-gray-700 text-gray-300 hover:border-cyber-cyan/50 hover:text-cyber-cyan transition-all duration-300"
            >
              <ExternalLink size={14} />
              LIVE
            </a>
          )}
        </div>

        <div className="relative w-full aspect-video mb-16 rounded-xl overflow-hidden border border-gray-800">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="space-y-16">
          <section>
            <h2 className="text-2xl font-bold text-white mb-6 font-mono border-b border-gray-800 pb-4">01. OVERVIEW</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {project.caseStudy.overview}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-6 font-mono border-b border-gray-800 pb-4">02. ARCHITECTURE & CODE</h2>
            <div className="mb-8 rounded-xl overflow-hidden border border-gray-800 bg-gray-900/50">
               <SyntaxHighlighter language="typescript" style={vscDarkPlus} showLineNumbers customStyle={{ margin: 0, padding: "1.5rem", fontSize: "0.875rem" }}>
                {project.caseStudy.codeSnippet}
              </SyntaxHighlighter>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-6 font-mono border-b border-gray-800 pb-4">03. OUTCOMES</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {project.caseStudy.outcomes}
            </p>
          </section>
        </div>

      </div>
    </div>
  );
}
