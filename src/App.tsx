import {useCallback, useEffect, useRef, useState} from 'react';
import {aboutDescription, aboutMe, experience, heroTagline, nav, person, photos, projects, socials, techStack} from './content';
import {useScrollReveal, useTheme} from './hooks';

/* ================================================================ */
/*  SVG Icons                                                        */
/* ================================================================ */

const GithubIcon = ({className = 'size-4'}: {className?: string}) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);
const LinkedInIcon = ({className = 'size-4'}: {className?: string}) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const EmailIcon = ({className = 'size-4'}: {className?: string}) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 4L12 13 2 4" />
  </svg>
);
const ExternalIcon = ({className = 'size-3.5'}: {className?: string}) => (
  <svg className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5zm7.25-.182a.75.75 0 01.75-.75h3.5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V6.56l-5.22 5.22a.75.75 0 11-1.06-1.06l5.22-5.22h-2.19a.75.75 0 01-.75-.75z" clipRule="evenodd" />
  </svg>
);
const ArrowDown = () => (
  <svg className="size-5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
  </svg>
);
const SocialIcon = ({icon, className}: {icon: string; className?: string}) => {
  if (icon === 'github') return <GithubIcon className={className} />;
  if (icon === 'linkedin') return <LinkedInIcon className={className} />;
  return <EmailIcon className={className} />;
};

/* ================================================================ */
/*  Cursor Glow                                                      */
/* ================================================================ */

function useCursorGlow() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return;

    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);

    const onMove = (e: MouseEvent) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    };
    window.addEventListener('mousemove', onMove, {passive: true});
    return () => {
      window.removeEventListener('mousemove', onMove);
      glow.remove();
    };
  }, []);
}

/* ================================================================ */
/*  Intro Loader                                                     */
/* ================================================================ */

function IntroLoader({done}: {done: boolean}) {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  return (
    <div className={`intro-loader ${done ? 'done' : ''}`} aria-hidden="true">
      <span className="intro-text text-gradient">H.</span>
    </div>
  );
}

/* ================================================================ */
/*  Navbar                                                           */
/* ================================================================ */

function Navbar({dark, onToggle}: {dark: boolean; onToggle: () => void}) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = nav.map((n) => document.querySelector(n.href));
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive('#' + e.target.id); }); },
      {threshold: 0.15, rootMargin: '-80px 0px -40% 0px'},
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`nav-float ${scrolled ? 'scrolled' : ''}`}>
      <div className="flex items-center gap-1">
        <a href="#" className="nav-link font-bold text-[var(--ink)]" style={{letterSpacing: '-0.02em'}}>
          H<span className="text-[var(--accent)]">.</span>
        </a>
        <div className="hidden sm:flex items-center gap-0.5">
          {nav.map((n) => (
            <a key={n.href} href={n.href}
              className={`nav-link ${active === n.href ? 'active' : ''}`}>
              {'short' in n ? (
                <><span className="md:hidden">{n.short}</span><span className="hidden md:inline">{n.label}</span></>
              ) : n.label}
            </a>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <a href={person.resumeUrl} target="_blank" rel="noopener noreferrer"
            className="hidden md:inline-flex nav-link !bg-[var(--accent)] !text-white !font-semibold text-[12px]">
            Resume
          </a>
          <button type="button" onClick={onToggle} aria-pressed={dark} aria-label="Toggle theme"
            className="nav-link flex items-center justify-center !p-2">
            {dark ? (
              <svg className="size-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" /></svg>
            ) : (
              <svg className="size-4" viewBox="0 0 20 20" fill="currentColor"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

/* ================================================================ */
/*  Hero Section                                                     */
/* ================================================================ */

function HeroSection() {
  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center pt-20">
      <div className="reveal mb-6 flex items-center gap-3">
        <span className="size-12 overflow-hidden rounded-full ring-2 ring-[var(--accent)]/30">
          <img src={photos.headshot} alt="" className="h-full w-full object-cover" />
        </span>
        <div className="text-left">
          <p className="text-sm font-medium">{person.fullName}</p>
          <p className="text-xs text-[var(--mute)]">{person.handle}</p>
        </div>
      </div>

      <h1 className="reveal font-display text-[clamp(36px,8vw,80px)] font-bold leading-[1.05] tracking-tight mb-4"
        style={{transitionDelay: '0.1s'}}>
        <span className="block">Hey, I'm </span>
        <span className="text-gradient">{person.name}</span>
      </h1>

      <p className="reveal text-lg md:text-xl text-[var(--mute)] max-w-xl mb-8"
        style={{transitionDelay: '0.2s'}}>
        {heroTagline}
      </p>

      <div className="reveal flex flex-wrap items-center justify-center gap-3 mb-12"
        style={{transitionDelay: '0.3s'}}>
        {socials.map((s) => (
          <a key={s.label} href={s.href} target={s.icon === 'email' ? undefined : '_blank'} rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-card)] border border-[var(--line)] px-4 py-2.5 text-sm font-medium text-[var(--mute)] hover:text-[var(--ink)] hover:border-[var(--accent)]/30 transition-all">
            <SocialIcon icon={s.icon} className="size-4" />
            {s.label}
          </a>
        ))}
        <a href={person.resumeUrl} target="_blank" rel="noopener noreferrer"
          className="md:hidden inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white">
          Resume
        </a>
      </div>

      <a href="#about" className="reveal animate-bounce text-[var(--mute)]" style={{transitionDelay: '0.4s'}}>
        <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </a>
    </section>
  );
}

/* ================================================================ */
/*  Bento Grid — About Section                                       */
/* ================================================================ */

function BentoAbout() {
  const [openTab, setOpenTab] = useState<string | null>(null);

  return (
    <section id="about" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
      <h2 className="reveal font-display text-[clamp(28px,4vw,48px)] font-bold mb-3">
        About <span className="text-gradient">Me</span>
      </h2>
      <p className="reveal text-[var(--mute)] text-sm mb-10 max-w-xl" style={{transitionDelay: '0.05s'}}>
        A snapshot of who I am and what I've been up to
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Bio card — wide */}
        <div className="reveal bento-card md:col-span-2" style={{'--i': 0} as React.CSSProperties}>
          <div className="card-glow" />
          <div className="space-y-3">
            {aboutDescription.map((p, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-[var(--mute)]">{p}</p>
            ))}
          </div>
        </div>

        {/* Photo card */}
        <div className="reveal bento-card flex items-center justify-center !p-0 overflow-hidden min-h-[250px]"
          style={{'--i': 1} as React.CSSProperties}>
          <div className="card-glow" />
          <img src={photos.headshot} alt={person.fullName}
            className="h-full w-full object-cover" />
        </div>

        {/* Education */}
        <div className="reveal bento-card" style={{'--i': 2} as React.CSSProperties}>
          <div className="card-glow" />
          <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-4">Education</h3>
          <div className="space-y-3">
            {aboutMe.education.map((edu) => (
              <div key={edu.degree}>
                <p className="font-medium text-[15px]">{edu.degree}</p>
                <p className="text-[13px] text-[var(--mute)]">{edu.school}</p>
                <p className="text-[12px] text-[var(--accent)] font-mono">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="reveal bento-card" style={{'--i': 3} as React.CSSProperties}>
          <div className="card-glow" />
          <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-4">Numbers</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              {num: '12', label: 'Projects'},
              {num: '10', label: 'Certifications'},
              {num: '25+', label: 'Repositories'},
              {num: '98', label: 'GCP Badges'},
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-bold font-display text-gradient">{s.num}</p>
                <p className="text-xs text-[var(--mute)] mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements — wide */}
        <div className="reveal bento-card md:col-span-1 cursor-pointer"
          style={{'--i': 4} as React.CSSProperties}
          onClick={() => setOpenTab(openTab === 'achievements' ? null : 'achievements')}>
          <div className="card-glow" />
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Achievements
            </h3>
            <span className={`text-[var(--mute)] transition-transform duration-300 ${openTab === 'achievements' ? 'rotate-180' : ''}`}>
              <ArrowDown />
            </span>
          </div>
          <p className="text-[15px] font-medium mb-1">{aboutMe.achievements[0]}</p>
          <p className="text-[13px] text-[var(--mute)]">+{aboutMe.achievements.length - 1} more</p>
          <div className={`expand-panel ${openTab === 'achievements' ? 'open' : ''}`}>
            <div className="expand-inner">
              <div className="mt-3 space-y-2 border-t border-[var(--line)] pt-3">
                {aboutMe.achievements.slice(1).map((a) => (
                  <div key={a} className="flex items-start gap-2">
                    <span className="mt-1 size-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                    <p className="text-[13px] text-[var(--mute)]">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ */
/*  Experience Section                                               */
/* ================================================================ */

function ExperienceSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-24">
      <h2 className="reveal font-display text-[clamp(28px,4vw,48px)] font-bold mb-3">
        Work <span className="text-gradient">Experience</span>
      </h2>
      <p className="reveal text-[var(--mute)] text-sm mb-10 max-w-xl" style={{transitionDelay: '0.05s'}}>
        Where I've built things and learned from the best
      </p>

      <div className="relative pl-8 md:pl-10">
        <div className="timeline-line" />
        <div className="space-y-6">
          {experience.map((exp, i) => (
            <div key={exp.role} className="reveal relative cursor-pointer"
              style={{'--i': i} as React.CSSProperties}
              onClick={() => setOpenIdx(openIdx === i ? null : i)}>
              <div className="absolute left-[-25px] md:left-[-27px] top-1">
                <div className="timeline-dot" />
              </div>
              <div className="bento-card">
                <div className="card-glow" />
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-[16px] font-bold">{exp.role}</h3>
                    <p className="text-[13px] text-[var(--mute)] mt-0.5">{exp.org}</p>
                    <p className="text-[12px] text-[var(--accent)] font-mono mt-1">{exp.period}</p>
                  </div>
                  <span className={`text-[var(--mute)] transition-transform duration-300 shrink-0 ${openIdx === i ? 'rotate-180' : ''}`}>
                    <ArrowDown />
                  </span>
                </div>
                <div className={`expand-panel ${openIdx === i ? 'open' : ''}`}>
                  <div className="expand-inner">
                    <p className="mt-3 text-[13px] leading-relaxed text-[var(--mute)] border-t border-[var(--line)] pt-3">
                      {exp.detail}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================ */
/*  Projects Section                                                 */
/* ================================================================ */

function ProjectCard({project, isOpen, onToggle, index}: {
  project: (typeof projects)[0];
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div className={`reveal project-card ${isOpen ? 'expanded' : ''}`}
      style={{'--i': index} as React.CSSProperties}
      onClick={onToggle}>
      <div className="color-bar" style={{background: project.color}} />
      <div className="p-5">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="size-2.5 rounded-full" style={{background: project.color, boxShadow: `0 0 10px ${project.color}`}} />
          <h3 className="font-display text-[15px] font-bold">{project.name}</h3>
        </div>
        <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--mute)] mb-2">{project.tagline}</p>
        <p className="text-[13px] leading-relaxed text-[var(--mute)] mb-3">{project.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-[rgba(255,255,255,0.05)] border border-[var(--line)] px-2 py-0.5 text-[10px] font-medium text-[var(--mute)]">{t}</span>
          ))}
          {project.stack.length > 3 && (
            <span className="rounded-full bg-[rgba(255,255,255,0.05)] border border-[var(--line)] px-2 py-0.5 text-[10px] font-medium text-[var(--mute)]">+{project.stack.length - 3}</span>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectDetail({project}: {project: (typeof projects)[0]}) {
  return (
    <div className="bento-card">
      <div className="card-glow" />
      <div className="flex items-center gap-3 mb-4">
        <span className="size-4 rounded-full" style={{background: project.color, boxShadow: `0 0 16px ${project.color}`}} />
        <h3 className="font-display text-xl font-bold">{project.name}</h3>
        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--mute)]">{project.tagline}</span>
      </div>
      <p className="text-[14px] leading-relaxed text-[var(--mute)] mb-5">{project.detail}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-card)] border border-[var(--line)] px-4 py-2 text-[12px] font-medium hover:border-[var(--accent)]/30 transition-all"
            onClick={(e) => e.stopPropagation()}>
            <GithubIcon className="size-3.5" /> Source Code
          </a>
        )}
        {'live' in project && project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-[12px] font-semibold text-white transition-all hover:opacity-90"
            onClick={(e) => e.stopPropagation()}>
            <ExternalIcon className="size-3" /> Live Demo
          </a>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <span key={t} className="tech-pill !py-1 !px-3 !text-[11px]">{t}</span>
        ))}
      </div>
    </div>
  );
}

function ProjectsSection() {
  const [openProject, setOpenProject] = useState<number | null>(null);

  return (
    <section id="projects" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
      <h2 className="reveal font-display text-[clamp(28px,4vw,48px)] font-bold mb-3">
        Featured <span className="text-gradient">Projects</span>
      </h2>
      <p className="reveal text-[var(--mute)] text-sm mb-10 max-w-xl" style={{transitionDelay: '0.05s'}}>
        Click a card to explore the full story and links
      </p>

      <div className="stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} isOpen={openProject === i} index={i}
            onToggle={() => setOpenProject(openProject === i ? null : i)} />
        ))}
      </div>

      {/* Project detail popup */}
      {openProject !== null && (
        <div className="tech-modal-overlay" onClick={() => setOpenProject(null)}>
          <div className="tech-modal" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="size-4 rounded-full" style={{background: projects[openProject].color, boxShadow: `0 0 16px ${projects[openProject].color}`}} />
                <h3 className="font-display text-lg font-bold">{projects[openProject].name}</h3>
              </div>
              <button type="button" onClick={() => setOpenProject(null)}
                className="flex size-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--mute)] hover:text-[var(--ink)] transition-colors">
                &times;
              </button>
            </div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--mute)] mb-3">{projects[openProject].tagline}</p>
            <p className="text-[14px] leading-relaxed text-[var(--mute)] mb-5">{projects[openProject].detail}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {projects[openProject].github && (
                <a href={projects[openProject].github} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-card)] border border-[var(--line)] px-4 py-2 text-[12px] font-medium hover:border-[var(--accent)]/30 transition-all">
                  <GithubIcon className="size-3.5" /> Source Code
                </a>
              )}
              {'live' in projects[openProject] && projects[openProject].live && (
                <a href={projects[openProject].live} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-[12px] font-semibold text-white transition-all hover:opacity-90">
                  <ExternalIcon className="size-3" /> Live Demo
                </a>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {projects[openProject].stack.map((t) => (
                <span key={t} className="tech-pill !py-1 !px-3 !text-[11px]">{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ================================================================ */
/*  Tech Stack Section                                               */
/* ================================================================ */

function TechStackSection() {
  const [drawerCat, setDrawerCat] = useState<string | null>(null);
  const categories = Object.entries(techStack);
  const catIcons: Record<string, string> = {
    'Languages': '{ }',
    'Frontend': '</>',
    'Backend': '>_',
    'AI / ML': 'AI',
    'Databases': 'DB',
    'Cloud & DevOps': 'CI',
    'Tools': '#',
  };

  return (
    <section id="tech" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
      <h2 className="reveal font-display text-[clamp(28px,4vw,48px)] font-bold mb-3">
        Tech <span className="text-gradient">Stack</span>
      </h2>
      <p className="reveal text-[var(--mute)] text-sm mb-10 max-w-xl" style={{transitionDelay: '0.05s'}}>
        Click a category to explore the tools and technologies
      </p>

      <div className="stagger grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {categories.map(([cat, techs], i) => (
          <div key={cat} className="reveal bento-card cursor-pointer text-center"
            style={{'--i': i} as React.CSSProperties}
            onClick={() => setDrawerCat(cat)}>
            <div className="card-glow" />
            <div className="font-mono text-2xl text-[var(--accent)] mb-2">{catIcons[cat] || '#'}</div>
            <h3 className="font-display text-[14px] font-bold mb-1">{cat}</h3>
            <p className="text-[12px] text-[var(--mute)]">{techs.length} tools</p>
          </div>
        ))}
      </div>

      {/* Marquee of all techs */}
      <div className="reveal mt-8 overflow-hidden py-4 opacity-40" style={{transitionDelay: '0.3s'}}>
        <div className="marquee-track">
          {[...Object.values(techStack).flat(), ...Object.values(techStack).flat()].map((t, i) => (
            <span key={`${t}-${i}`} className="font-mono text-xs text-[var(--mute)] whitespace-nowrap">{t}</span>
          ))}
        </div>
      </div>

      {/* Popup modal */}
      {drawerCat && (
        <div className="tech-modal-overlay" onClick={() => setDrawerCat(null)}>
          <div className="tech-modal" data-lenis-prevent onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xl text-[var(--accent)]">{catIcons[drawerCat] || '#'}</span>
                <h3 className="font-display text-lg font-bold">{drawerCat}</h3>
              </div>
              <button type="button" onClick={() => setDrawerCat(null)}
                className="flex size-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--mute)] hover:text-[var(--ink)] transition-colors">
                &times;
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {techStack[drawerCat]?.map((t) => (
                <div key={t} className="tech-pill">
                  <span className="size-2 rounded-full bg-[var(--accent)]" />
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ================================================================ */
/*  Certifications (collapsible)                                     */
/* ================================================================ */

function CertificationsSection() {
  const [open, setOpen] = useState(false);
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 pb-16">
      <div className="reveal bento-card cursor-pointer" onClick={() => setOpen(!open)}>
        <div className="card-glow" />
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Certifications
          </h3>
          <span className={`text-[var(--mute)] transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
            <ArrowDown />
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {aboutMe.certifications.slice(0, 3).map((c) => (
            <span key={c} className="tech-pill !text-[11px]">{c}</span>
          ))}
          {!open && aboutMe.certifications.length > 3 && (
            <span className="tech-pill !text-[11px]">+{aboutMe.certifications.length - 3} more</span>
          )}
        </div>
        <div className={`expand-panel ${open ? 'open' : ''}`}>
          <div className="expand-inner">
            <div className="mt-2 flex flex-wrap gap-2">
              {aboutMe.certifications.slice(3).map((c) => (
                <span key={c} className="tech-pill !text-[11px]">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ */
/*  Contact Section                                                  */
/* ================================================================ */

function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sent'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const copyEmail = useCallback(() => {
    navigator.clipboard.writeText(person.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const name = data.get('name') as string;
    const email = data.get('email') as string;
    const msg = data.get('message') as string;
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
    window.open(`mailto:${person.email}?subject=${subject}&body=${body}`, '_self');
    setFormStatus('sent');
    form.reset();
    setTimeout(() => setFormStatus('idle'), 3000);
  };

  return (
    <section id="contact" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
      <h2 className="reveal font-display text-[clamp(28px,4vw,48px)] font-bold mb-3">
        Let's <span className="text-gradient">Connect</span>
      </h2>
      <p className="reveal text-[var(--mute)] text-sm mb-10 max-w-xl" style={{transitionDelay: '0.05s'}}>
        Open to collaborations, internships, freelance projects, and interesting conversations
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="reveal bento-card" style={{'--i': 0} as React.CSSProperties}>
          <div className="card-glow" />
          <h3 className="font-display text-lg font-bold mb-5">Get in Touch</h3>
          <div className="space-y-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target={s.icon === 'email' ? undefined : '_blank'} rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[var(--line)] px-4 py-3 text-sm font-medium text-[var(--mute)] hover:text-[var(--ink)] hover:border-[var(--accent)]/30 transition-all">
                <SocialIcon icon={s.icon} className="size-5" />
                {s.label}
              </a>
            ))}
            <button type="button" onClick={copyEmail}
              className="flex w-full items-center gap-3 rounded-xl border border-[var(--line)] px-4 py-3 text-sm font-medium text-[var(--mute)] hover:text-[var(--ink)] hover:border-[var(--accent)]/30 transition-all">
              <svg className="size-5" viewBox="0 0 20 20" fill="currentColor"><path d="M8 2a1 1 0 000 2h2a1 1 0 100-2H8z" /><path d="M3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" /></svg>
              {copied ? 'Copied!' : 'Copy Email'}
            </button>
            <a href={person.resumeUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition-all hover:opacity-90">
              <svg className="size-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clipRule="evenodd" /></svg>
              Download Resume
            </a>
          </div>
        </div>

        <div className="reveal bento-card" style={{'--i': 1} as React.CSSProperties}>
          <div className="card-glow" />
          <h3 className="font-display text-lg font-bold mb-5">Send a Message</h3>
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[var(--mute)] mb-1.5">Name</label>
              <input name="name" required placeholder="Your name"
                className="w-full rounded-xl bg-[rgba(255,255,255,0.03)] border border-[var(--line)] px-4 py-3 text-sm outline-none placeholder:text-[var(--mute)]/50 focus:border-[var(--accent)]/50 transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[var(--mute)] mb-1.5">Email</label>
              <input name="email" type="email" required placeholder="your@email.com"
                className="w-full rounded-xl bg-[rgba(255,255,255,0.03)] border border-[var(--line)] px-4 py-3 text-sm outline-none placeholder:text-[var(--mute)]/50 focus:border-[var(--accent)]/50 transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-[var(--mute)] mb-1.5">Message</label>
              <textarea name="message" required rows={3} placeholder="Tell me about your project..."
                className="w-full resize-none rounded-xl bg-[rgba(255,255,255,0.03)] border border-[var(--line)] px-4 py-3 text-sm outline-none placeholder:text-[var(--mute)]/50 focus:border-[var(--accent)]/50 transition-colors" />
            </div>
            <button type="submit"
              className="w-full rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white transition-all hover:opacity-90">
              {formStatus === 'sent' ? 'Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ */
/*  Freelance CTA                                                    */
/* ================================================================ */

function FreelanceCTA() {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
      <div className="reveal bento-card text-center !py-12 !px-8">
        <div className="card-glow" />
        <h2 className="font-display text-[clamp(24px,3vw,36px)] font-bold mb-3">
          Open for <span className="text-gradient">Freelancing</span>
        </h2>
        <p className="text-[15px] text-[var(--mute)] max-w-lg mx-auto mb-6 leading-relaxed">
          Need a full-stack developer for your next project? I build web apps, AI integrations, dashboards, and more.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href="mailto:irshad04hira@gmail.com?subject=Freelance%20Inquiry"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90">
            Hire Me
          </a>
          <a href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-medium text-[var(--mute)] hover:text-[var(--ink)] hover:border-[var(--accent)]/30 transition-all">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ */
/*  App                                                              */
/* ================================================================ */

export default function App() {
  const [dark, toggle] = useTheme();
  useScrollReveal();
  useCursorGlow();

  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => {
      setLoaderDone(true);
      document.body.style.overflow = '';
    }, 1200);
    return () => { clearTimeout(t); document.body.style.overflow = ''; };
  }, []);

  return (
    <div className="relative min-h-screen">
      <IntroLoader done={loaderDone} />

      {/* Background effects */}
      <div className="mesh-bg">
        <div className="mesh-orb-3" />
      </div>
      <div className="noise-overlay" />

      <Navbar dark={dark} onToggle={toggle} />
      <HeroSection />
      <BentoAbout />
      <ExperienceSection />
      <ProjectsSection />
      <TechStackSection />
      <CertificationsSection />
      <ContactSection />
      <FreelanceCTA />

      <footer className="relative z-10 border-t border-[var(--line)] px-6 py-6 text-center">
        <p className="text-[13px] text-[var(--mute)]">
          Designed & built by <span className="font-bold text-[var(--ink)]">{person.fullName}</span>
        </p>
      </footer>
    </div>
  );
}
