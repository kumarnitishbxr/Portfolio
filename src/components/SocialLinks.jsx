import { FiGithub, FiInstagram, FiLinkedin, FiTwitter } from "react-icons/fi";
import { profile } from "../data/portfolioData";

const iconMap = {
  github: FiGithub,
  linkedin: FiLinkedin,
  x: FiTwitter,
  instagram: FiInstagram
};

export default function SocialLinks({ compact = false }) {
  return (
    <div className="flex items-center gap-2">
      {profile.socialLinks.map((item) => {
        const Icon = iconMap[item.icon];
        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            className={`inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 transition hover:border-white/20 hover:text-white ${
              compact ? "h-9 w-9" : "h-11 w-11"
            }`}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
