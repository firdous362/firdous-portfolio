import { site } from "@/data/site";
import { ArrowUpIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-8 text-muted">
        <p>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-ink">
          Back to top <ArrowUpIcon />
        </a>
      </div>
    </footer>
  );
}
