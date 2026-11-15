import { site } from "@/data/site";

const facts = [
  { label: "Focus", value: "Frontend with React and Next.js" },
  { label: "Learning", value: "Node.js, APIs and databases" },
  { label: "Looking for", value: "Internships and junior roles" },
];

export default function About() {
  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <div className="grid gap-12 md:grid-cols-[320px_1fr] md:items-start">
        {/* Photo: apni photo public/me.jpg mein daal ke yahan <img src="/me.jpg" ... /> laga de */}
        <div className="grid aspect-square place-items-center rounded-lg border border-line bg-surface font-display text-7xl font-bold text-accent">
          {initials}
        </div>

        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">About me</h2>
          <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m a frontend developer who enjoys turning a rough idea into a page that feels
              quick and clear. I started with HTML, CSS and JavaScript, and now I build with React
              and Next.js.
            </p>
            <p>
              I learn by building real projects, not by collecting certificates. Right now I&apos;m
              working on a SaaS dashboard and getting comfortable with APIs and databases so I can
              ship full-stack apps.
            </p>
          </div>

          <dl className="mt-8 max-w-2xl">
            {facts.map((f) => (
              <div key={f.label} className="flex gap-6 border-t border-line py-3">
                <dt className="w-28 shrink-0 text-muted">{f.label}</dt>
                <dd className="font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
