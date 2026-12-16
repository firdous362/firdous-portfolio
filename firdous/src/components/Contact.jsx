import { site } from "@/data/site";
import ContactForm from "./ContactForm";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

export default function Contact() {
  const links = [
    { label: site.email, href:"mailto:asnarifirdous@gmail.com", Icon: MailIcon },
    { label: "GitHub", href: "https://github.com/firdous362" , Icon: GithubIcon },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/firdous-asnari-54806538b", Icon: LinkedinIcon },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <div className="grid gap-14 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mt-4 max-w-md text-lg text-muted">
            I&apos;m open to internships and junior frontend roles. Send a message and I&apos;ll get back to you.
          </p>

          <ul className="mt-8 space-y-4">
            {links.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-accent">
                  <Icon /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
