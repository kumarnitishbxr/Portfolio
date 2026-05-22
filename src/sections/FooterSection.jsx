import { FiArrowUp } from "react-icons/fi";
import { profile } from "../data/portfolioData";

export default function FooterSection() {
  return (
    <footer className="border-t border-white/10 bg-black/20 py-10">
      <div className="container-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl font-semibold text-white">{profile.name}</p>
          <p className="mt-2 text-sm text-white/50">“Build the future with technical depth and human clarity.”</p>
        </div>
        <div className="flex items-center gap-4">
          <a href="#about" className="text-sm text-white/55 transition hover:text-white">
            Story
          </a>
          <a href="#projects" className="text-sm text-white/55 transition hover:text-white">
            Projects
          </a>
          <a href="#contact" className="text-sm text-white/55 transition hover:text-white">
            Contact
          </a>
          <a
            href="#"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:text-white"
            aria-label="Back to top"
          >
            <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
