import { profile } from "@/lib/content";
import BrandMark from "./BrandMark";
import { GithubIcon, InstaIcon, LinkedinIcon } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="container-content flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <div className="flex items-center gap-3">
          <BrandMark size={32} className="text-accent" />
          <p className="text-sm text-muted">
            © {year} {profile.name}. Built as a product, not just a portfolio.
          </p>
        </div>
        <div className="flex items-center gap-5 text-sm text-muted">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accentSoft"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accentSoft"
          >
            <LinkedinIcon className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={profile.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accentSoft"
          >
            <InstaIcon className="h-4 w-4" />
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
