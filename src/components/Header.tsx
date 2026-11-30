import React from 'react';
import { portfolioData } from '@/data/portfolio';

export const Header: React.FC = () => {
  const { navigation, links } = portfolioData;

  return (
    <header className="pt-8 pb-6 border-b border-divider">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <a
          href="#overview"
          className="text-[13px] font-semibold tracking-tight text-ink hover:text-accent transition-colors"
        >
          {navigation.brand}
        </a>

        <div className="flex items-center gap-4 text-[13px] shrink-0">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline underline-offset-4 transition-colors"
          >
            GitHub
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline underline-offset-4 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <nav aria-label="Primary" className="mt-3">
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px]">
          {navigation.items.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                download={item.download}
                className="text-accent hover:underline underline-offset-4 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
