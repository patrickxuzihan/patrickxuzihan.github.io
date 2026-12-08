import React from 'react';
import { profile } from '../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-black/[0.06] bg-white/50 py-8 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#6E6E73] sm:flex-row sm:px-6">
        <div>
          &copy; {new Date().getFullYear()} {profile.name} · Melbourne, Australia
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#1D1D1F]"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#1D1D1F]"
          >
            LinkedIn
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#1D1D1F]"
          >
            CV (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
};
