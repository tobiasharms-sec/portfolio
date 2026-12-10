import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants/data';

const Projects = () => (
  <main className="subpage">
    <section className="page-intro section-wrap">
      <p className="eyebrow">Projects</p>
      <h1>Small tools for practical security work.</h1>
      <p>A few tools for working with security platforms: a read-only FortiGate MCP server, plus utilities for Vectra platform checks and host exports.</p>
    </section>
    <section className="page-section section-wrap" aria-label="Selected projects">
      <div className="project-detail-list">{PROJECTS.map(({ title, description, tech, github, icon: Icon }, index) => <article className="project-detail" key={title}>
        <div className="project-detail-index">0{index + 1}</div>
        <div className="project-detail-icon"><Icon size={22} aria-hidden="true" /></div>
        <div className="project-detail-copy"><h2>{title}</h2><p>{description}</p><ul className="tag-list">{tech.map((tag) => <li key={tag}>{tag}</li>)}</ul></div>
        <a className="project-link" href={github} target="_blank" rel="noreferrer" aria-label={`View ${title} on GitHub`}><ArrowUpRight size={18} /></a>
      </article>)}</div>
    </section>
  </main>
);

export default Projects;
