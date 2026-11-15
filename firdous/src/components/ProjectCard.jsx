import { ExternalIcon, GithubIcon } from "./Icons";

const tones = {
  accent: "bg-accent text-accent-ink",
  mark: "bg-mark text-[#0f1b2d]",
  ink: "bg-ink text-paper",
};

export default function ProjectCard({ project }) {
  const { title, description, tags, live, repo, tone } = project;

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-accent">
      {/* Preview panel: baad mein yahan real screenshot (next/image) laga sakte ho */}
      <div className={`flex h-44 flex-col justify-between p-5 ${tones[tone] ?? tones.accent}`}>
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-current opacity-60" />
          <span className="size-2.5 rounded-full bg-current opacity-60" />
          <span className="size-2.5 rounded-full bg-current opacity-60" />
        </div>
        <p className="font-display text-3xl font-bold tracking-tight">{title}</p>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="leading-relaxed text-muted">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-md border border-line px-2.5 py-1 text-xs font-medium">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex gap-5 pt-6 font-semibold">
          <a href={live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
            Live demo <ExternalIcon />
          </a>
          <a href={repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
            <GithubIcon width={16} height={16} /> Code
          </a>
        </div>
      </div>
    </article>
  );
}
