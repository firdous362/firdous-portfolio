import { site } from "@/data/site";
import TypingText from "./TypingText";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Hi, I&apos;m {site.name}.
        </h1>

        <p className="mt-6 font-display text-2xl font-semibold sm:text-3xl">
          I build <span className="text-accent"><TypingText words={site.typedWords} /></span>
        </p>

        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{site.tagline}</p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="rounded-md bg-accent px-6 py-3 font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            View projects
          </a>
          <a
            href={site.resume}
            download
            className="rounded-md border border-line px-6 py-3 font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            Download resume
          </a>
        </div>

        <div className="mt-8 flex items-center gap-4 text-muted">
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-ink">
            <GithubIcon width={24} height={24} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-ink">
            <LinkedinIcon width={24} height={24} />
          </a>
        </div>
      </div>

      {/* Code card: is page ka ek hi bold element */}
      <div className="rounded-lg border-2 border-ink bg-surface font-mono text-sm shadow-[10px_10px_0_0_var(--accent)]">
        <div className="flex items-center gap-2 border-b-2 border-ink px-4 py-3">
          <span className="size-3 rounded-full bg-ink" />
          <span className="size-3 rounded-full border-2 border-ink" />
          <span className="size-3 rounded-full border-2 border-ink" />
          <span className="ml-3 text-muted">developer.js</span>
        </div>
        <pre className="overflow-x-auto p-5 leading-7">
          <code>
            <span className="text-accent">const</span> developer = {"{"}
            {"\n"}  name: <span className="text-muted">&quot;{site.name}&quot;</span>,
            {"\n"}  role: <span className="text-muted">&quot;{site.role}&quot;</span>,
            {"\n"}  stack: [<span className="text-muted">&quot;React&quot;, &quot;Next.js&quot;, &quot;Tailwind&quot;</span>],
            {"\n"}  building: <span className="text-muted">&quot;CollectPro&quot;</span>,
            {"\n"}  openTo: <span className="text-muted">&quot;internships, junior roles&quot;</span>,
            {"\n"}{"}"};
          </code>
        </pre>
      </div>
    </section>
  );
}
