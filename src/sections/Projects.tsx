import { useState } from "react";
import { Section } from "@/components/ui/section";
import { portfolioConfig } from "@/config/portfolioConfig";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export function Projects() {
  const { projects } = portfolioConfig;
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
  const visibleProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <Section id="projects" className="bg-background">
      <div className="mb-10 flex flex-col gap-7 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow mb-4"><span className="eyebrow-dot" />Selected work</p>
          <h2 className="section-title">Products built to <span className="text-gradient-primary">solve real problems.</span></h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {filters.map((item) => (
            <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`filter-chip ${filter === item ? "filter-chip-active" : ""}`}>
              {item}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className={`grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7 xl:grid-cols-6 ${visibleProjects.length === 5 ? "projects-five" : ""}`}>
        {visibleProjects.map((project, index) => (
          <motion.article layout key={project.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.04 }} className="project-card group xl:col-span-2">
            <div className="project-preview">
              <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" className={project.imageFit === "contain" ? "object-contain" : "object-cover"} onError={(event) => {
                event.currentTarget.hidden = true;
                const fallback = event.currentTarget.nextElementSibling;
                if (fallback instanceof HTMLElement) fallback.hidden = false;
              }} />
              <div className="project-preview-fallback" hidden aria-hidden="true"><span>{project.title.slice(0, 2).toUpperCase()}</span><span>{project.title}</span></div>
              <span className="project-index">{String(projects.findIndex((item) => item.id === project.id) + 1).padStart(2, "0")}</span>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div className="mb-3 flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">{project.title}</h3>
                <span className="project-kind">{project.category}</span>
              </div>
              <p className="mb-5 max-w-2xl text-[15px] leading-7 text-muted-foreground">{project.description}</p>
              {project.highlights?.length ? <ul className="mb-6 grid gap-x-5 gap-y-2 text-sm text-foreground/85 sm:grid-cols-2">
                {project.highlights.map((highlight) => <li key={highlight} className="flex items-start gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /><span>{highlight}</span></li>)}
              </ul> : null}
              <div className="mb-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => <span key={tech} className="tech-chip">{tech}</span>)}
              </div>
              {project.demoNote && <p className="mb-5 text-sm text-muted-foreground">{project.demoNote}</p>}
              <div className="mt-auto flex flex-wrap gap-3">
                {project.liveDemo && <a className="action-link action-link-primary" href={project.liveDemo} target="_blank" rel="noopener noreferrer">{project.id === "clinic-booking" ? "Live demo" : "Live project"} <ExternalLink size={15} aria-hidden="true" /></a>}
                <a className="action-link action-link-secondary" href={project.githubLink} target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden="true" /> Source code</a>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
