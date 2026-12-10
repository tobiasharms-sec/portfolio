import React from 'react';
import { ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CERTIFICATIONS, PROJECTS } from '../constants/data';

const focusAreas = [
  { number: '01', title: 'Security solutions', detail: 'Network security, detection and response, and security architecture.' },
  { number: '02', title: 'Technical evaluation', detail: 'Practical discovery, demonstrations, and proof-of-value work.' },
  { number: '03', title: 'Customer conversations', detail: 'Clear technical guidance for practitioners and security leaders.' }
];

const Home = () => (
  <main id="top" className="site-main">
    <section className="home-hero section-wrap" aria-labelledby="home-title">
      <div className="home-hero-copy">
        <p className="eyebrow">Cybersecurity · Sales Engineering</p>
        <h1 id="home-title">Tobias Harms</h1>
        <p className="hero-role">Sales Engineer, Majors <span>at</span> Fortinet</p>
        <p className="hero-summary">I work with major accounts on cybersecurity—bringing technical depth to customer conversations, evaluations, and solution design.</p>
        <div className="hero-location"><MapPin size={16} aria-hidden="true" /> Fort Lauderdale, Florida</div>
        <div className="hero-actions">
          <a className="button button-primary" href="mailto:harms.tobias89@gmail.com">Get in touch <Mail size={16} /></a>
          <a className="button button-secondary" href="https://www.linkedin.com/in/tobiasharms" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <figure className="portrait-feature">
        <div className="portrait-frame">
          <img src="/images/tobias-harms.jpg" alt="Tobias Harms in a dark blazer and light blue shirt" width="1200" height="1680" fetchPriority="high" />
        </div>
        <figcaption>
          <span className="portrait-caption-rule" aria-hidden="true" />
          <span><strong>Fort Lauderdale, Florida</strong><small>Originally from Germany · based in South Florida</small></span>
        </figcaption>
      </figure>
    </section>

    <section className="intro-section section-wrap" aria-labelledby="intro-title">
      <div className="section-kicker"><p>What I do</p></div>
      <div className="intro-content">
        <h2 id="intro-title">I like the point where security gets practical.</h2>
        <p>A good conversation starts with the environment a team actually has. I work through the technical details, help validate options, and turn what we learn into a clear next step.</p>
        <div className="focus-grid">{focusAreas.map(({ number, title, detail }) => <article className="focus-item" key={number}><span>{number}</span><h3>{title}</h3><p>{detail}</p></article>)}</div>
      </div>
    </section>

    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <div className="section-wrap experience-wrap">
        <div className="section-kicker"><p>Experience</p></div>
        <div className="experience-content">
          <div className="section-heading"><div><p className="eyebrow">A few chapters so far</p><h2 id="experience-title">Security work in<br />the US and Europe.</h2></div><Link className="text-link" to="/about">Full background <ArrowRight size={16} /></Link></div>
          <div className="experience-list">
            <article className="experience-row"><time>Nov 2025 — present</time><div><h3>Sales Engineer, Majors</h3><p className="experience-company">Fortinet · Fort Lauderdale, Florida</p><p>Working with major accounts on cybersecurity solutions and technical evaluations.</p></div></article>
            <article className="experience-row"><time>Aug 2022 — 2025</time><div><h3>Senior Sales Engineer</h3><p className="experience-company">Vectra AI · South Florida</p><p>Led presales engagements across Florida, North Carolina, and the Caribbean, focused on security outcomes and technical validation.</p></div></article>
            <article className="experience-row"><time>2020 — 2022</time><div><h3>Systems Engineer</h3><p className="experience-company">Fortinet · Frankfurt, Germany</p><p>Customer-facing work across next-generation firewall and SD-WAN solutions.</p></div></article>
            <article className="experience-row"><time>2018 — 2020</time><div><h3>Systems Engineer</h3><p className="experience-company">Cisco Systems · Frankfurt, Germany</p><p>Enterprise networking, zero-trust access, and SASE architecture.</p></div></article>
          </div>
        </div>
      </div>
    </section>

    <section className="projects-section section-wrap" id="projects" aria-labelledby="projects-title">
      <div className="section-kicker"><p>Projects</p></div>
      <div className="projects-content">
        <div className="section-heading"><div><p className="eyebrow">A few things I’ve built</p><h2 id="projects-title">Practical tools for<br />security work.</h2></div><Link className="text-link" to="/projects">All projects <ArrowRight size={16} /></Link></div>
        <div className="home-project-list">{PROJECTS.slice(0, 2).map((project, index) => { const Icon = project.icon; return <article className="home-project" key={project.title}><span className="home-project-num">0{index + 1}</span><span className="home-project-icon"><Icon size={20} aria-hidden="true" /></span><div><h3>{project.title}</h3><p>{project.description}</p><ul className="tag-list">{project.tech.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}</ul></div><a className="project-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><ArrowUpRight size={18} /></a></article>; })}</div>
      </div>
    </section>

    <section className="background-section" aria-labelledby="background-title">
      <div className="section-wrap background-wrap">
        <div className="section-kicker"><p>Outside the job title</p></div>
        <div className="background-content"><p className="eyebrow">A little personal context</p><h2 id="background-title">Germany was home first.<br /><span>Now it’s South Florida.</span></h2><p>I grew up in Germany and moved to South Florida in 2024. That change made working across cultures part of everyday life—and gave me a new place to call home.</p><p className="language-line">German <i /> English <i /> Spanish</p></div>
      </div>
    </section>

    <section className="credentials-section section-wrap" aria-labelledby="credentials-title">
      <div className="section-kicker"><p>Education & certifications</p></div>
      <div className="credentials-content"><div className="section-heading"><div><p className="eyebrow">Learning, ongoing</p><h2 id="credentials-title">Training and<br />formal study.</h2></div><Link className="text-link" to="/about">More about me <ArrowRight size={16} /></Link></div><div className="credential-list">{CERTIFICATIONS.map(({ title, org, year }) => <div className="credential" key={title}><div><strong>{title}</strong><span>{org}</span></div><time>{year}</time></div>)}</div></div>
    </section>

    <section className="contact-section" id="contact"><div className="section-wrap contact-wrap"><div><p className="eyebrow">Contact</p><h2>Thanks for stopping by.</h2><p>I’m always glad to hear from people working on interesting security problems.</p></div><div className="contact-actions"><a className="button button-primary" href="mailto:harms.tobias89@gmail.com">Email Tobias <ArrowUpRight size={16} /></a><Link className="button button-secondary" to="/contact">More ways to connect <ArrowRight size={16} /></Link></div></div></section>
  </main>
);

export default Home;
