import { skills } from "@/data/skills";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <SectionHeading title="Skills" text="What I use to build, and what I'm picking up next." />

      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <div key={group.group} className="rounded-lg border border-line bg-surface p-6">
            <h3 className="font-display text-xl font-semibold">{group.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-md border border-line px-3 py-1.5 text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
