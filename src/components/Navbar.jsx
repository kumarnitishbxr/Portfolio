import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import ThemeToggle from "./ThemeToggle";
import SocialLinks from "./SocialLinks";
import { cn } from "../utils/cn";

const navItems = [
  ["Story", "#about"],
  ["Journey", "#journey"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Archive", "#achievements"],
  ["Contact", "#contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="container-shell">
        <div className="glass-panel flex items-center justify-between rounded-full px-4 py-3 shadow-soft">
          <Link to="/" className="font-display text-sm font-semibold tracking-[0.25em] text-white/90">
            {profile.shortName.toUpperCase()}
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-white/70 transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <SocialLinks compact />
            <ThemeToggle />
          </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            className="inline-flex rounded-full border border-white/10 p-2 text-white lg:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "container-shell transition-all duration-300 lg:hidden",
          open ? "pointer-events-auto mt-3 opacity-100" : "pointer-events-none mt-1 opacity-0"
        )}
      >
        <div className="glass-panel rounded-3xl p-4">
          <div className="flex flex-col gap-3">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-white/80" onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between">
              <SocialLinks compact />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
