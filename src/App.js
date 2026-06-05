import React from 'react';
import './App.css';
import { motion } from 'framer-motion';
import { FadeSection, StaggerSection, fadeUp } from './animations';
import { data } from './data';
import { FiAward, FiCode, FiBook, FiBriefcase } from 'react-icons/fi';
import Contact from './Contact';
import AnimatedBackground from './AnimatedBackground';

function Navbar() {
  return (
    <motion.nav className="navbar" initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}>
      <div className="nav-logo">DJ.</div>
      <ul className="nav-links">
        {['About', 'Education', 'Internship', 'Skills', 'Projects', 'Certifications', 'Contact'].map(s => (
          <li key={s}><a href={`#${s.toLowerCase()}`}>{s}</a></li>
        ))}
      </ul>
    </motion.nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-bg" />
      <div className="hero-content">
        <motion.div className="hero-text" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">{data.name}</h1>
          <p className="hero-title">{data.title}</p>
          <p className="hero-bio">{data.bio}</p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-secondary">Contact Me</a>
          </div>
        </motion.div>
        <motion.div className="hero-avatar" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <div className="avatar-ring" />
          <div className="avatar-initials">DJ</div>
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { number: '4+', label: 'Projects Built' },
    { number: '747', label: 'SkillRack Score' },
    { number: '7.12', label: 'Current CGPA' },
    { number: '1', label: 'Internship' },
  ];
  return (
    <StaggerSection className="stats-grid section" style={{ paddingTop: 0 }}>
      {stats.map((s, i) => (
        <motion.div key={i} className="stat-card" variants={fadeUp}>
          <div className="stat-number">{s.number}</div>
          <div className="stat-label">{s.label}</div>
        </motion.div>
      ))}
    </StaggerSection>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <FadeSection>
        <h2 className="section-title"><FiBook style={{ verticalAlign: 'middle', marginRight: 8 }} />Education</h2>
        <div className="section-line" />
      </FadeSection>
      <StaggerSection className="edu-timeline">
        {data.education.map((e, i) => (
          <motion.div key={i} className="edu-item" variants={fadeUp}>
            <div className="edu-degree">{e.degree}</div>
            <div className="edu-inst">{e.institution}</div>
            <div className="edu-meta">
              <span>{e.score}</span>
              <span>{e.year}</span>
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
        <h2 className="section-title"><FiBriefcase style={{ verticalAlign: 'middle', marginRight: 8 }} />Internship</h2>
        <div className="section-line" />
      </FadeSection>
      <StaggerSection className="edu-timeline">
        {data.internship.map((item, i) => (
          <motion.div key={i} className="edu-item internship-item" variants={fadeUp}>
            <div className="intern-header">
              <div>
                <div className="edu-degree">{item.role}</div>
                <div className="edu-inst">{item.company}</div>
              </div>
              <span className="intern-badge">{item.duration}</span>
            </div>
            <p className="intern-desc">{item.desc}</p>
            {item.tech && (
              <div className="project-techs" style={{ marginTop: '0.75rem' }}>
                {item.tech.map(t => <span key={t} className="project-tech">{t}</span>)}
              </div>
            )}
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
        <h2 className="section-title"><FiCode style={{ verticalAlign: 'middle', marginRight: 8 }} />Technical Skills</h2>
        <div className="section-line" />
      </FadeSection>
      <StaggerSection className="skills-grid">
        {Object.entries(data.skills).map(([cat, items]) => (
          <motion.div key={cat} className="skill-category" variants={fadeUp}>
            <div className="skill-cat-title">{cat}</div>
            <div className="skill-tags">
              {items.map(s => <span key={s} className="skill-tag">{s}</span>)}
            </div>
          </motion.div>
        ))}
      </StaggerSection>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <FadeSection>
        <h2 className="section-title"><FiBriefcase style={{ verticalAlign: 'middle', marginRight: 8 }} />Projects</h2>
        <div className="section-line" />
      </FadeSection>
      <StaggerSection className="projects-grid">
        {data.projects.map((p, i) => (
          <motion.div key={i} className="project-card" variants={fadeUp}>
            <div className="project-num">0{i + 1}</div>
            <div className="project-title">{p.title}</div>
            <div className="project-desc">{p.desc}</div>
            <div className="project-techs">
              {p.tech.map(t => <span key={t} className="project-tech">{t}</span>)}
            </div>
          </motion.div>
        ))}
      </StaggerSection>
    </section>
  );
}

function Certifications() {
  return (
    <section className="section" id="certifications">
      <FadeSection>
        <h2 className="section-title"><FiAward style={{ verticalAlign: 'middle', marginRight: 8 }} />Certifications</h2>
        <div className="section-line" />
      </FadeSection>
      <StaggerSection className="cert-grid">
        {data.certifications.map((c, i) => (
          <motion.div key={i} className="cert-card" variants={fadeUp}>
            <div className="cert-icon">🏆</div>
            <div>
              <div className="cert-title">{c.title}</div>
              <div className="cert-issuer">{c.issuer}</div>
            </div>
          </motion.div>
        ))}
      </StaggerSection>

      <FadeSection style={{ marginTop: '3rem' }}>
        <h2 className="section-title"><FiCode style={{ verticalAlign: 'middle', marginRight: 8 }} />Coding Profiles</h2>
        <div className="section-line" />
      </FadeSection>
      <StaggerSection className="profiles-grid">
        {data.codingProfiles.map((p, i) => (
          <motion.a key={i} href={p.url} target="_blank" rel="noreferrer" className="profile-card" variants={fadeUp}>
            <div className="profile-name">{p.name}</div>
            <div className="profile-handle">{p.handle}</div>
          </motion.a>
        ))}
      </StaggerSection>
    </section>
  );
}

export default function App() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Stats />
      <Education />
      <Internship />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
      <footer className="footer">
        <p>Designed & Built by <span>Dharaneesh. J</span> © {new Date().getFullYear()}</p>
      </footer>
    </>
  );
}
