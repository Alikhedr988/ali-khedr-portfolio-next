"use client";

import Image from "@/components/ui/Img";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { useState } from "react";
import LoopVideo, { PlayToggle } from "@/components/ui/LoopVideo";
import { withBasePath } from "@/lib/basePath";

type Project = (typeof projects)[number];

// Nothing darkens the photo. On hover a soft light follows the pointer (see .fx-card in globals.css); the text is below it
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const inner = (
    <>
      <div data-fx className="fx-card relative aspect-[3/2] w-full overflow-hidden md:aspect-auto md:h-[70vh]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Caption */}
      <div className="flex flex-1 flex-col pt-6">
        <div className="mb-3 flex items-start justify-between">
          <span className="font-mono text-xs text-muted transition-colors duration-300 group-hover:text-ochre">
            {project.id}
          </span>
          <span className="font-mono text-xs text-muted">{project.year}</span>
        </div>

        <h3 className="mb-3 font-display font-semibold text-xl text-cream transition-colors duration-300 group-hover:text-ochre md:text-2xl">
          {project.title}
        </h3>

        <p className="mb-5 flex-1 font-display font-light leading-relaxed text-cream-2">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="bg-teal/10 px-2 py-1 font-mono text-[10px] tracking-wider text-teal"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (index % 2) * 0.09, duration: 0.75, ease: [0.16, 1, 0.3, 1] as const }}
      className="h-full"
    >
      {project.url ? (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col">
          {inner}
        </a>
      ) : (
        <div className="group flex h-full flex-col">{inner}</div>
      )}
    </motion.div>
  );
}

export default function Work() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      id="work"
      className="relative border-t border-cream/5 bg-ink-2 px-6 py-24 md:px-12 md:py-40"
    >
      {/* Rehearsal reel as a silent background that stays in view while the cards scroll over it */}
      <div className="absolute inset-0" aria-hidden>
        <div className="sticky top-0 h-screen w-full">
          <LoopVideo src={withBasePath("/videos/work-loop.mp4")} poster={withBasePath("/videos/work-poster.webp")} start="near" paused={paused} />
        </div>
      </div>
      {/* Dark overlay so the cards stay readable, fading into the neighbouring sections */}
      <div className="absolute inset-0 bg-ink/80" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" aria-hidden />

      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="sticky top-0 flex h-screen items-end justify-end p-4">
          <PlayToggle paused={paused} onToggle={() => setPaused(!paused)} className="pointer-events-auto" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.p
          className="mb-4 font-mono text-[11px] tracking-[0.28em] text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          [ 02 ] WORK
        </motion.p>
        <motion.h2
          className="mb-16 font-display font-light italic leading-none text-cream md:mb-24"
          style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
        >
          The Work
        </motion.h2>

        <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
