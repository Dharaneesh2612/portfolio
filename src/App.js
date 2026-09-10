import React, { useState, useEffect } from 'react';
import './App.css';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeSection, StaggerSection, fadeUp, Counter } from './animations';
import { data } from './data';
import {
  FiAward, FiCode, FiBook, FiBriefcase, FiGithub, FiMail,
  FiPhone, FiExternalLink, FiDownload, FiMenu, FiX,
  FiLayers, FiTerminal, FiLinkedin, FiFileText
} from 'react-icons/fi';
import { SiLeetcode, SiCodechef, SiHackerrank } from 'react-icons/si';
import Contact from './Contact';
import AnimatedBackground from './AnimatedBackground';
import CustomCursor from './CustomCursor';
import profileImg from './assets/profile.jpeg';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = ['about', 'education', 'internship', 'skills', 'projects', 'certifications', 'contact'];
      const pos = window.scrollY + 200;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveNav(s); break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Experience', href: '#internship' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <a href="#about" className="nav-logo">DJ<span style={{ color: 'var(--accent-cyan)' }}>.</span></a>
        <ul className="nav-links">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a href={item.href} className={activeNav === item.href.substring(1) ? 'active' : ''}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)}>{item.label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="status-badge">
            <span className="status-dot" />
            <span>Available for Opportunities</span>
          </div>

          <p className="hero-greeting">{'// Hello, I\'m'}</p>
          <h1 className="hero-name">{data.name}</h1>

          <p className="hero-role">
            <span>{'AI & Full Stack Developer'}</span>{' · B.Tech AI & DS'}
          </p>

          <p className="hero-bio">{data.bio}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary"><FiLayers /> View Projects</a>
            <a href={data.resume} target="_blank" rel="noreferrer" className="btn-secondary">
              <FiDownload /> Resume
            </a>
            <a href="#contact" className="btn-outline"><FiMail /> Contact Me</a>
          </div>

          <div className="hero-socials">
            <a href={data.github} target="_blank" rel="noreferrer" className="social-icon-btn" title="GitHub"><FiGithub /></a>
            <a href={data.linkedin} target="_blank" rel="noreferrer" className="social-icon-btn" title="LinkedIn"><FiLinkedin /></a>
            <a href={`mailto:${data.email}`} className="social-icon-btn" title="Email"><FiMail /></a>
            <a href={`tel:${data.phone}`} className="social-icon-btn" title="Phone"><FiPhone /></a>
          </div>
        </motion.div>

        <motion.div
          className="hero-avatar-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-avatar">
            <div className="avatar-ring" />
            <img src={profileImg} alt={data.name} className="avatar-img" />
          </div>
          <div className="hero-badge-tag">
            <FiTerminal style={{ color: 'var(--accent-cyan)' }} />
            <span>B.Tech AI & DS</span>
          </div>
          <div className="hero-badge-tag-2">
            <FiCode />
            <span>Full Stack Dev</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  const statsList = [
    { number: `${data.projects.length}`, suffix: '+', label: 'Projects Built' },
    { number: '747', suffix: '', label: 'SkillRack Score' },
    { number: '7.12', suffix: '', label: 'Current CGPA' },
    { number: `${data.internship.length}`, suffix: '', label: 'Internships' },
  ];
  return (
    <div className="stats-section">
      <StaggerSection className="stats-grid">
        {statsList.map((s, i) => (
          <motion.div key={i} className="stat-card" variants={fadeUp}>
            <div className="stat-number"><Counter target={s.number} suffix={s.suffix} /></div>
            <div className="stat-label">{s.label}</div>
          </motion.div>
        ))}
      </StaggerSection>
    </div>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <FadeSection>
        <div className="section-header">
          <div className="section-eyebrow"><FiBook /> Academic Background</div>
          <h2 className="section-title">Education</h2>
          <div className="section-line" />
        </div>
      </FadeSection>
      <StaggerSection className="timeline">
        {data.education.map((e, i) => (
          <motion.div key={i} className="timeline-item" variants={fadeUp}>
            <div className="timeline-dot" />
            <div className="timeline-card">
              <div className="timeline-header">
                <div>
                  <div className="timeline-title">{e.degree}</div>
                  <div className="timeline-company">{e.institution}</div>
                </div>
                <span className="timeline-badge">{e.year}</span>
              </div>
              <div className="timeline-meta">
                Score: <strong className="timeline-score">{e.score}</strong>
              </div>
            </div>
          </motion.div>
        ))}
      </StaggerSection>
    </section>
  );
}

function Internship() {
  return (
    <section className="section" id="internship">
      <FadeSection>
        <div className="section-header">
          <div className="section-eyebrow"><FiBriefcase /> Work Experience</div>
          <h2 className="section-title">Internships & Roles</h2>
          <div className="section-line" />
        </div>
      </FadeSection>
      <StaggerSection className="timeline">
        {data.internship.map((item, i) => (
          <motion.div key={i} className="timeline-item" variants={fadeUp}>
            <div className="timeline-dot" />
            <div className="timeline-card">
              <div className="timeline-header">
                <div>
                  <div className="timeline-title">{item.role}</div>
                  <div className="timeline-company">{item.company}</div>
                </div>
                <span className="timeline-badge">{item.duration}</span>
              </div>
              <p className="timeline-desc">{item.desc}</p>
              {item.tech && (
                <div className="project-techs">
                  {item.tech.map((t) => <span key={t} className="project-tech">{t}</span>)}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </StaggerSection>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <FadeSection>
        <div className="section-header">
          <div className="section-eyebrow"><FiCode /> Technical Expertise</div>
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="section-line" />
        </div>
      </FadeSection>
      <StaggerSection className="skills-grid">
        {Object.entries(data.skills).map(([cat, items]) => (
          <motion.div key={cat} className="skill-category" variants={fadeUp}>
            <div className="skill-cat-title"><FiTerminal /> {cat}</div>
            <div className="skill-tags">
              {items.map((s) => <span key={s} className="skill-tag">{s}</span>)}
            </div>
          </motion.div>
        ))}
      </StaggerSection>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState('ALL');
  const categories = ['ALL', 'FLUTTER / MOBILE', 'AI & MERN', 'WEB & JAVA', 'PYTHON & DATA'];

  const filteredProjects = data.projects.filter((p) => {
    if (filter === 'ALL') return true;
    if (filter === 'FLUTTER / MOBILE') return p.tech.includes('Flutter') || p.tech.includes('Dart');
    if (filter === 'AI & MERN') return p.tech.includes('React.js') || p.tech.includes('Next.js') || p.tech.includes('Google Gemini AI');
    if (filter === 'WEB & JAVA') return p.tech.includes('Java') || p.tech.includes('HTML');
    if (filter === 'PYTHON & DATA') return p.tech.includes('Python') || p.tech.includes('Dash');
    return true;
  });

  return (
    <section className="section" id="projects">
      <FadeSection>
        <div className="section-header">
          <div className="section-eyebrow"><FiLayers /> Featured Work</div>
          <h2 className="section-title">Projects</h2>
          <div className="section-line" />
        </div>
        <div className="projects-filter-bar">
          {categories.map((cat) => (
            <button key={cat} className={`filter-btn ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)}>
              {cat}
            </button>
          ))}
        </div>
      </FadeSection>

      <motion.div layout className="projects-grid">
        <AnimatePresence>
          {filteredProjects.map((p, i) => (
            <motion.div
              layout key={p.title}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35 }}
              className="project-card"
            >
              <div className="project-num">0{i + 1}</div>
              <div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
              </div>
              <div className="project-techs">
                {p.tech.map((t) => <span key={t} className="project-tech">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

const profileIcons = { SkillRack: FiCode, LeetCode: SiLeetcode, CodeChef: SiCodechef, HackerRank: SiHackerrank };

function Certifications() {
  return (
    <section className="section" id="certifications">
      <FadeSection>
        <div className="section-header">
          <div className="section-eyebrow"><FiAward /> Recognitions</div>
          <h2 className="section-title">Certifications</h2>
          <div className="section-line" />
        </div>
      </FadeSection>

      <StaggerSection className="cert-grid">
        {data.certifications.map((c, i) => (
          <motion.div key={i} className="cert-card" variants={fadeUp}>
            <div className="cert-icon"><FiAward /></div>
            <div>
              <div className="cert-title">{c.title}</div>
              <div className="cert-issuer">{c.issuer}</div>
            </div>
          </motion.div>
        ))}
      </StaggerSection>

      <FadeSection style={{ marginTop: '4rem' }}>
        <div className="section-header">
          <div className="section-eyebrow"><FiCode /> Competitive Platforms</div>
          <h2 className="section-title">Coding Profiles</h2>
          <div className="section-line" />
        </div>
      </FadeSection>

      <StaggerSection className="profiles-grid">
        {data.codingProfiles.map((p, i) => {
          const Icon = profileIcons[p.name] || FiCode;
          return (
            <motion.a key={i} href={p.url} target="_blank" rel="noreferrer" className="profile-card" variants={fadeUp}>
              <div className="profile-name">
                <Icon style={{ color: 'var(--accent-cyan)', fontSize: '1.1rem' }} />
                {p.name}
                <FiExternalLink style={{ fontSize: '0.8rem', color: 'var(--accent-purple)' }} />
              </div>
              <div className="profile-handle">{p.handle}</div>
            </motion.a>
          );
        })}
      </StaggerSection>
    </section>
  );
}

function Resume() {
  return (
    <div className="resume-section">
      <FadeSection>
        <div className="resume-card">
          <div className="resume-card-text">
            <h2>My Resume</h2>
            <p>A detailed overview of my education, skills, projects, and experience. Available to view online or download as PDF.</p>
          </div>
          <div className="resume-actions">
            <a href={data.resume} target="_blank" rel="noreferrer" className="btn-primary">
              <FiFileText /> View Resume
            </a>
            <a href={data.resume} download className="btn-secondary">
              <FiDownload /> Download
            </a>
          </div>
        </div>
      </FadeSection>
    </div>
  );
}

export default function App() {
  return (
    <>
      <CustomCursor />
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Stats />
      <Education />
      <Internship />
      <Skills />
      <Projects />
      <Certifications />
      <Resume />
      <Contact />
      <footer className="footer">
        <div className="footer-links">
          <a href={data.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
          <a href={data.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
          <a href={`mailto:${data.email}`}><FiMail /> Email</a>
        </div>
        <p>Designed & Built by <span>{data.name}</span> © {new Date().getFullYear()}</p>
      </footer>
    </>
  );
}
