import React from 'react';
import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';
import { Header } from '@/components/Header';
import { CopyEmailButton } from '@/components/CopyEmailButton';

export default function Home() {
  const {
    intro,
    experience,
    projects,
    capabilities,
    tools,
    education,
    contact,
    footer,
    links,
    meta,
  } = portfolioData;

  const currentYear = new Date().getFullYear();

  return (
    <div id="overview" className="min-h-screen max-w-[560px] mx-auto px-4 sm:px-5 pb-14">
      <Header />

      <main id="main-content">
        {/* 1. Introduction */}
        <section
          aria-labelledby="intro-heading"
          className="py-9 scroll-mt-6"
        >
          <h1
            id="intro-heading"
            className="text-[26px] font-semibold leading-[1.25] tracking-[-0.022em] text-ink"
          >
            {intro.heading}
          </h1>

          <div className="mt-4 space-y-3.5 text-[15px] font-normal leading-[1.6] text-ink">
            {intro.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* 2. Experience */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="py-9 border-t border-divider scroll-mt-6"
        >
          <h2
            id="experience-heading"
            className="text-[20px] font-medium leading-[1.3] tracking-[-0.015em] text-ink mb-6"
          >
            {experience.title}
          </h2>

          <div>
            {experience.entries.map((entry, index) => (
              <div
                key={entry.company}
                className={index > 0 ? 'pt-5 mt-5 border-t border-divider' : undefined}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <div className="flex items-center gap-2 min-w-0">
                    {entry.logoSrc && (
                      <Image
                        src={entry.logoSrc}
                        alt={`${entry.company} logo`}
                        width={20}
                        height={20}
                        className="w-5 h-5 rounded-[4px] object-cover shrink-0 border border-divider/60 bg-white"
                      />
                    )}
                    <h3 className="text-[15px] font-medium leading-[1.4] tracking-[-0.008em] text-ink truncate">
                      {entry.company}
                    </h3>
                  </div>
                  <span className="text-[13px] leading-[1.5] text-muted tabular-nums shrink-0">
                    {entry.period}
                  </span>
                </div>

                <p className="mt-0.5 text-[13px] leading-[1.5] text-muted">
                  {entry.role}
                </p>

                <p className="mt-2.5 text-[15px] font-normal leading-[1.6] text-ink">
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Selected Product Experience */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="py-9 border-t border-divider scroll-mt-6"
        >
          <h2
            id="projects-heading"
            className="text-[20px] font-medium leading-[1.3] tracking-[-0.015em] text-ink"
          >
            {projects.title}
          </h2>

          <p className="mt-2 text-[15px] font-normal leading-[1.6] text-muted mb-6">
            {projects.intro}
          </p>

          <div>
            {projects.entries.map((project, index) => (
              <article
                key={project.number}
                className={index > 0 ? 'pt-6 mt-6 border-t border-divider' : undefined}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h3 className="text-[15px] font-medium leading-[1.4] tracking-[-0.008em] text-ink">
                    {project.number} — {project.title}
                  </h3>
                  <span className="text-[13px] leading-[1.5] text-muted tabular-nums shrink-0">
                    {project.period}
                  </span>
                </div>

                <p className="mt-0.5 text-[13px] leading-[1.5] text-muted">
                  {project.company} · {project.category}
                </p>

                <p className="mt-2.5 text-[15px] font-normal leading-[1.6] text-ink">
                  {project.description}
                </p>

                <p className="mt-2 text-[15px] font-normal leading-[1.6] text-ink">
                  <span className="font-medium text-muted">Contribution:</span>{' '}
                  {project.contribution}
                </p>

                {project.status && (
                  <p className="mt-2 text-[13px] leading-[1.5] text-muted">
                    Status: {project.status}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 4. Capabilities */}
        <section
          id="skills"
          aria-labelledby="capabilities-heading"
          className="py-9 border-t border-divider scroll-mt-6"
        >
          <h2
            id="capabilities-heading"
            className="text-[20px] font-medium leading-[1.3] tracking-[-0.015em] text-ink mb-4"
          >
            {capabilities.title}
          </h2>

          <ul className="space-y-1.5 text-[15px] font-normal leading-[1.6] text-ink">
            {capabilities.items.map((item) => (
              <li key={item} className="flex items-baseline gap-2.5">
                <span className="text-muted select-none" aria-hidden="true">
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Tools */}
        <section
          id="tools"
          aria-labelledby="tools-heading"
          className="py-9 border-t border-divider scroll-mt-6"
        >
          <h2
            id="tools-heading"
            className="text-[20px] font-medium leading-[1.3] tracking-[-0.015em] text-ink mb-5"
          >
            {tools.title}
          </h2>

          <div>
            {tools.categories.map((group, index) => (
              <div
                key={group.category}
                className={index > 0 ? 'pt-4 mt-4 border-t border-divider' : undefined}
              >
                <h3 className="text-[13px] font-medium leading-[1.45] text-muted mb-2.5">
                  {group.category}
                </h3>

                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                  {group.items.map((tool) => (
                    <li
                      key={tool.name}
                      className="inline-flex items-center gap-2 text-[14px] leading-[1.5] text-ink"
                    >
                      <span
                        className={
                          tool.darkBacking
                            ? 'w-[18px] h-[18px] rounded-[4px] tool-dark-badge inline-flex items-center justify-center p-[3px] shrink-0'
                            : 'h-[18px] inline-flex items-center justify-center shrink-0'
                        }
                        aria-hidden="true"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={tool.iconSrc}
                          alt=""
                          width={tool.iconWidth}
                          height={tool.iconHeight}
                          decoding="async"
                          className={
                            tool.darkBacking
                              ? 'w-full h-full object-contain'
                              : 'h-[18px] w-auto max-w-[20px] object-contain'
                          }
                        />
                      </span>
                      <span>{tool.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Education */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="py-9 border-t border-divider scroll-mt-6"
        >
          <h2
            id="education-heading"
            className="text-[20px] font-medium leading-[1.3] tracking-[-0.015em] text-ink mb-3"
          >
            {education.title}
          </h2>

          <p className="text-[15px] font-medium leading-[1.5] text-ink">
            {education.degree}
          </p>
          <p className="mt-0.5 text-[14px] leading-[1.5] text-muted">
            {education.institution}
          </p>
        </section>

        {/* 7. Contact */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="py-9 border-t border-divider scroll-mt-6"
        >
          <h2
            id="contact-heading"
            className="text-[20px] font-medium leading-[1.3] tracking-[-0.015em] text-ink mb-3"
          >
            {contact.title}
          </h2>

          <p className="text-[15px] font-normal leading-[1.6] text-ink">
            {contact.supportingText}
          </p>

          <div className="mt-3.5">
            <CopyEmailButton email={links.email} />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px]">
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline underline-offset-4 transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline underline-offset-4 transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={links.resume}
              download={links.resumeFileName}
              className="text-accent hover:underline underline-offset-4 transition-colors"
            >
              Download Resume
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="pt-9 border-t border-divider text-[13px] leading-[1.6]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
          <div className="space-y-1 min-w-0">
            <p className="text-[15px] font-medium text-ink">{meta.author}</p>
            <p className="text-[13px] text-muted">{meta.role}</p>
            <p className="text-[13px] text-muted">{footer.location}</p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-col gap-1.5 sm:items-end"
          >
            {footer.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                download={link.download}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                className="text-accent hover:underline underline-offset-4 w-fit transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-8 text-[12px] text-muted">
          © {currentYear} {meta.author}.
        </p>
      </footer>
    </div>
  );
}
