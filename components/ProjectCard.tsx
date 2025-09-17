type Project = {
  title: string;
  description: string;
  href: string;
  stack?: string[];
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a href={project.href} className="card block group">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold group-hover:text-brand">{project.title}</h3>
          <p className="text-sm text-neutral-400 mt-1">{project.description}</p>
          {project.stack?.length ? (
            <div className="flex flex-wrap gap-2 mt-3">
              {project.stack.map((s) => (
                <span key={s} className="text-xs border border-neutral-800 rounded-full px-2 py-1 text-neutral-300">
                  {s}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <span aria-hidden className="text-neutral-500 group-hover:text-brand">↗</span>
      </div>
    </a>
  );
}
