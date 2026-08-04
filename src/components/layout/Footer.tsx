import Link from 'next/link';
import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { personalBio } from '@/data/bio';

export function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-[#050816] py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex flex-col gap-2">
          <Link href="/" className="font-semibold text-white tracking-tight text-lg">
            Shubham<span className="text-indigo-400">Madaye</span>
          </Link>
          <p className="text-slate-400 text-xs max-w-sm">
            {personalBio.tagline}
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm text-slate-400">
          <Link href="/projects" className="hover:text-white transition-colors">
            Projects
          </Link>
          <Link href="/skills" className="hover:text-white transition-colors">
            Skills
          </Link>
          <Link href="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
          <Link href="/resume" className="hover:text-white transition-colors">
            Resume
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={personalBio.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-white/5"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personalBio.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-white/5"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalBio.socials.email}`}
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-white/5"
            aria-label="Email Contact"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-center text-xs text-slate-500 gap-4">
        <p>
          Designed & Developed by{" "}
          <span className="text-slate-300 font-medium">
            Shubham Madaye
          </span>{" "}
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
