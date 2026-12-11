import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Twitter,
  X,
} from 'lucide-react';
import type {
  ContactInfo,
  ExperienceItem,
  PersonalInfo,
  PortfolioTheme,
  Skill,
} from '../types/api';

interface RenderProject {
  _id?: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  repoUrl: string;
  imageUrl?: string;
}

interface PortfolioRendererProps {
  theme: PortfolioTheme;
  personalInfo: PersonalInfo;
  aboutMe?: string;
  experience?: ExperienceItem[];
  projects: RenderProject[];
  skills: Skill[];
  contact: ContactInfo;
  forceMobileGrid?: boolean;
}

const themeGradients: Record<PortfolioTheme, string> = {
  minimal: 'linear-gradient(135deg, #FFF5EE 0%, #FDE8E0 50%, #F5E6FF 100%)',
  modern: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 50%, #F3E8FF 100%)',
  creative: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 45%, #EDE9FE 100%)',
  developer: 'linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 50%, #EEF2FF 100%)',
};

const TYPOGRAPHY = {
  heading: '#0F172A',
  primary: '#1E293B',
  secondary: '#475569',
  accent: '#6366F1',
};

const RevealSection: React.FC<{
  id?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ id, className = '', children }) => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
};

export const PortfolioRenderer: React.FC<PortfolioRendererProps> = ({
  theme,
  personalInfo,
  aboutMe,
  experience = [],
  projects,
  skills,
  contact,
  forceMobileGrid = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const bgGradient = themeGradients[theme] || themeGradients.minimal;

  const firstName = (personalInfo.fullName || '').trim().split(/\s+/)[0] || 'Portfolio';

  const groupedSkills = useMemo(() => {
    const groups = new Map<string, Skill[]>();
    for (const sk of skills) {
      const cat = (sk.category || 'General').trim() || 'General';
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat)!.push(sk);
    }
    return Array.from(groups.entries());
  }, [skills]);

  const allContactItems = [
    contact.email && { label: contact.email, href: `mailto:${contact.email}`, icon: Mail },
    contact.phone && { label: contact.phone, href: `tel:${contact.phone}`, icon: Phone },
    contact.location && { label: contact.location, href: '', icon: MapPin },
    contact.github && { label: 'GitHub', href: contact.github, icon: Github },
    contact.linkedin && { label: 'LinkedIn', href: contact.linkedin, icon: Linkedin },
    contact.twitter && { label: 'Twitter', href: contact.twitter, icon: Twitter },
    contact.website && { label: 'Website', href: contact.website, icon: Globe },
  ].filter(Boolean) as { label: string; href: string; icon: React.ElementType }[];

  const navLinks = [
    { href: '#home', label: 'Home', show: true },
    { href: '#about', label: 'About Me', show: Boolean(aboutMe && aboutMe.trim()) },
    { href: '#experience', label: 'Experience', show: experience.length > 0 },
    { href: '#projects', label: 'Projects', show: projects.length > 0 },
    { href: '#skills', label: 'Skills', show: skills.length > 0 },
    { href: '#contact', label: 'Contact', show: allContactItems.length > 0 },
  ].filter((item) => item.show);

  const aboutParagraphs = (aboutMe || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      className="font-portfolio min-h-screen w-full"
      style={{ background: bgGradient, color: TYPOGRAPHY.primary }}
    >
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-30 border-b border-slate-900/10 bg-white/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
          <a
            href="#home"
            className="text-lg font-bold tracking-tight"
            style={{ color: TYPOGRAPHY.heading }}
          >
            {firstName}
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-6 text-sm font-medium md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-opacity hover:opacity-70"
                style={{ color: TYPOGRAPHY.secondary }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200/80 bg-white/95 px-6 py-3 md:hidden">
            <div className="flex flex-col space-y-2 text-sm font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-2 py-1.5 transition-colors hover:bg-slate-100"
                  style={{ color: TYPOGRAPHY.primary }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section: left text (centered inside its own box) / right image on md+, vertical on mobile */}
      <header
        id="home"
        className="mx-auto flex min-h-[82vh] max-w-5xl items-center px-6 py-16 sm:py-24"
      >
        <div className="flex w-full flex-col items-center justify-between gap-10 md:flex-row md:gap-14">
          <div className="flex-1 space-y-4 text-center">
            <h1
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              style={{ color: TYPOGRAPHY.heading }}
            >
              {personalInfo.fullName || 'Your Name'}
            </h1>
            {personalInfo.headline && (
              <p
                className="text-xl font-semibold sm:text-2xl"
                style={{ color: TYPOGRAPHY.accent }}
              >
                {personalInfo.headline}
              </p>
            )}
            {personalInfo.bio && (
              <p
                className="mx-auto max-w-xl text-base leading-relaxed sm:text-lg"
                style={{ color: TYPOGRAPHY.secondary }}
              >
                {personalInfo.bio}
              </p>
            )}
          </div>

          {personalInfo.avatarUrl && (
            <div className="order-first shrink-0 md:order-last">
              <img
                src={personalInfo.avatarUrl}
                alt={personalInfo.fullName}
                className="h-36 w-36 rounded-full border-4 border-white object-cover shadow-xl sm:h-44 sm:w-44 lg:h-52 lg:w-52"
              />
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-20">
        {/* About Me — Editorial Presentation */}
        {aboutParagraphs.length > 0 && (
          <RevealSection id="about" className="scroll-mt-20 py-16 sm:py-20">
            <h2
              className="mb-8 text-center text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: TYPOGRAPHY.heading }}
            >
              About Me
            </h2>
            <div className="mx-auto max-w-3xl rounded-r-3xl border border-slate-200/80 border-l-4 border-l-violet-400 bg-white/80 p-8 shadow-sm sm:p-10">
              <div className="space-y-4 text-base leading-8 sm:text-lg" style={{ color: TYPOGRAPHY.primary }}>
                {aboutParagraphs.map((para, idx) => (
                  <p key={idx} className="whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </RevealSection>
        )}

        {/* Experience — Timeline Structure */}
        {experience.length > 0 && (
          <RevealSection id="experience" className="scroll-mt-20 py-16 sm:py-20">
            <h2
              className="mb-10 text-center text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: TYPOGRAPHY.heading }}
            >
              Experience
            </h2>
            <div className="mx-auto max-w-3xl border-l-2 border-indigo-200 pl-6 space-y-6">
              {experience.map((exp, idx) => (
                <div
                  key={exp._id || idx}
                  className="relative rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm sm:p-7"
                >
                  <span className="absolute -left-[33px] top-7 h-3.5 w-3.5 rounded-full border-2 border-white bg-indigo-500 shadow-xs" />
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h3 className="text-xl font-semibold" style={{ color: TYPOGRAPHY.heading }}>
                      {exp.role}{' '}
                      <span className="font-medium" style={{ color: TYPOGRAPHY.secondary }}>
                        @ {exp.company}
                      </span>
                    </h3>
                    {exp.period && (
                      <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                        {exp.period}
                      </span>
                    )}
                  </div>
                  {exp.description && (
                    <p
                      className="mt-3 text-base leading-relaxed"
                      style={{ color: TYPOGRAPHY.secondary }}
                    >
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </RevealSection>
        )}

        {/* Projects */}
        <RevealSection id="projects" className="scroll-mt-20 py-16 sm:py-20">
          <h2
            className="mb-10 text-center text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: TYPOGRAPHY.heading }}
          >
            Projects
          </h2>
          <div
            className={`grid gap-8 ${forceMobileGrid ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}
          >
            {projects.map((proj, idx) => (
              <article
                key={proj._id || idx}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {proj.imageUrl && (
                  <img
                    src={proj.imageUrl}
                    alt={proj.title}
                    className="h-52 w-full border-b border-slate-200/60 object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-bold" style={{ color: TYPOGRAPHY.heading }}>
                    {proj.title}
                  </h3>
                  <p
                    className="mt-2.5 flex-1 text-base leading-relaxed"
                    style={{ color: TYPOGRAPHY.secondary }}
                  >
                    {proj.description}
                  </p>
                  {proj.technologies.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {proj.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  {(proj.liveUrl || proj.repoUrl) && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-600"
                        >
                          <ExternalLink className="h-4 w-4" /> Live Demo
                        </a>
                      )}
                      {proj.repoUrl && (
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                        >
                          <Github className="h-4 w-4" /> View Repo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </RevealSection>

        {/* Skills — Full-Width Horizontal Category Rows */}
        {groupedSkills.length > 0 && (
          <RevealSection id="skills" className="scroll-mt-20 py-16 sm:py-20">
            <h2
              className="mb-10 text-center text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: TYPOGRAPHY.heading }}
            >
              Skills
            </h2>
            <div className="space-y-5">
              {groupedSkills.map(([category, items]) => (
                <div
                  key={category}
                  className="w-full rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm sm:p-7"
                >
                  <h3
                    className="mb-4 border-b border-slate-200/80 pb-3 text-lg font-bold"
                    style={{ color: TYPOGRAPHY.heading }}
                  >
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {items.map((sk, idx) => (
                      <div
                        key={`${sk.name}-${idx}`}
                        className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/90 px-4 py-2"
                      >
                        <span className="text-sm font-semibold" style={{ color: TYPOGRAPHY.primary }}>
                          {sk.name}
                        </span>
                        <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-medium capitalize text-violet-700">
                          {sk.level || 'intermediate'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>
        )}

        {/* Contact & Social Links — Single Clean Container, 2-Column Left-Aligned Layout */}
        {allContactItems.length > 0 && (
          <RevealSection id="contact" className="scroll-mt-20 pt-12">
            <h2
              className="mb-8 text-center text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: TYPOGRAPHY.heading }}
            >
              Contact
            </h2>
            <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200/80 bg-white/85 p-8 shadow-sm sm:p-10">
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 text-left sm:grid-cols-2">
                {allContactItems.map((item, idx) => {
                  const Icon = item.icon;
                  return item.href ? (
                    <a
                      key={idx}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-3 text-base font-medium text-slate-800 transition-colors hover:text-violet-600"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-violet-500" />
                      <span className="truncate">{item.label}</span>
                    </a>
                  ) : (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-3 text-base font-medium text-slate-800"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-violet-500" />
                      <span className="truncate">{item.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </RevealSection>
        )}
      </main>
    </div>
  );
};
