import type { ReactNode } from "react";
import { ArrowUpRight, Eye, GitFork, Award, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import usePageTitle from "@/hooks/usePageTitle";
import { projects } from "@/data/projects";

const StatItem = ({ icon, text }: { icon: ReactNode; text: string }) => (
  <div className="flex items-center gap-1.5 text-sm text-navy-400">
    {icon}
    <span>{text}</span>
  </div>
);

function Projects() {
  usePageTitle("Projects");

  return (
    <div className="px-6 pt-36 pb-24">
      <div className="mx-auto max-w-5xl">
        <PageHeader
          eyebrow="Portfolio"
          title="Projects"
          description="A selection of work in AI, machine learning, and full-stack development."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => {
            const link = { href: project.url, target: "_blank", rel: "noopener noreferrer" };
            // A player can't sit inside a link, so video cards link only the title
            const Card = project.kind === "video" ? "div" : "a";
            return (
            <Reveal key={project.url} delay={(i % 2) * 90} className={`h-full ${project.kind === "video" ? "md:col-span-2" : ""}`}>
              <Card
                {...(project.kind === "video" ? {} : link)}
                className="card group flex h-full flex-col hover:-translate-y-0.5 hover:border-gold-500/40"
              >
                {project.kind === "video" && (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}`}
                    title={project.name}
                    className="mb-5 aspect-video w-full rounded-lg"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                )}
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <project.icon className="h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                    <h2 className="text-xl font-medium text-navy-200 transition-colors group-hover:text-gold-300">
                      {project.kind === "video" ? <a {...link}>{project.name}</a> : project.name}
                    </h2>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-navy-500 transition-[color,transform] duration-300 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-400"
                    aria-hidden="true"
                  />
                </div>

                <p className="mb-6 grow leading-relaxed text-navy-400">
                  {project.description}
                </p>

                {project.kind === "video" && (
                  <ul className="mb-6 space-y-1 text-xs text-navy-500" aria-label="Credits">
                    {project.credits.map(credit => <li key={credit}>{credit}</li>)}
                  </ul>
                )}

                {project.stats && (
                  <div className="mb-5 flex flex-wrap gap-x-4 gap-y-2">
                    {project.stats.views && <StatItem icon={<Eye className="h-4 w-4" />} text={`${project.stats.views} views`} />}
                    {project.stats.forks && <StatItem icon={<GitFork className="h-4 w-4" />} text={`${project.stats.forks} forks`} />}
                    {project.stats.impact && <StatItem icon={<Award className="h-4 w-4" />} text={project.stats.impact} />}
                    {project.stats.team && <StatItem icon={<Users className="h-4 w-4" />} text={project.stats.team} />}
                  </div>
                )}

                {project.tags && (
                  <ul className="flex flex-wrap gap-2 border-t border-navy-800 pt-5" aria-label="Tech stack">
                    {project.tags.map(tag => (
                      <li key={tag} className="rounded-md bg-navy-800 px-2.5 py-1 font-mono text-xs text-navy-300">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Projects;
