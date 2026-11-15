import { journey } from "@/data/journey";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="journey" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <SectionHeading title="Journey" text="How I got here, newest first." />

      <ol className="max-w-2xl border-l-2 border-line">
        {journey.map((item) => (
          <li key={item.title} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[9px] top-1.5 size-4 rounded-full border-2 border-accent bg-paper" />
            <p className="text-sm text-muted">{item.when}</p>
            <h3 className="mt-1 font-display text-xl font-semibold">{item.title}</h3>
            <p className="text-muted">{item.place}</p>
            <p className="mt-2 leading-relaxed">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
