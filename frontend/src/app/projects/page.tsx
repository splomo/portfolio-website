import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/projects/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built.",
};

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Projects
        </h1>
        <p className="mt-1 text-neutral-500 dark:text-neutral-400">
          Things I&apos;ve built, shipped, or tinkered with.
        </p>
      </div>

      {featured.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">
            Featured
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {featured.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-medium uppercase tracking-widest text-neutral-400">
            Other
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
