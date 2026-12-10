import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CERTIFICATIONS } from '../constants/data';

const roles = [
  { company: 'Fortinet', role: 'Sales Engineer, Majors', period: 'Nov 2025 — present', place: 'Fort Lauderdale, Florida', detail: 'Working with major accounts on cybersecurity solutions and technical evaluations.' },
  { company: 'Vectra AI', role: 'Senior Sales Engineer', period: 'Aug 2022 — 2025', place: 'South Florida', detail: 'Led presales engagements across Florida, North Carolina, and the Caribbean, focused on security outcomes and technical validation.' },
  { company: 'Fortinet', role: 'Systems Engineer', period: '2020 — 2022', place: 'Frankfurt, Germany', detail: 'Customer-facing work across next-generation firewall and SD-WAN solutions.' },
  { company: 'Cisco Systems', role: 'Systems Engineer', period: '2018 — 2020', place: 'Frankfurt, Germany', detail: 'Enterprise networking, zero-trust access, and SASE architecture.' }
];

const About = () => (
  <main className="subpage">
    <section className="page-intro section-wrap">
      <p className="eyebrow">About</p>
      <h1>Cybersecurity, customer work, and a move from Germany to Florida.</h1>
      <p>I’m Tobias, a Sales Engineer at Fortinet. My career has moved between cybersecurity and enterprise networking, with roles in Germany and South Florida. I like making technical details clear enough that people can use them to make good decisions.</p>
    </section>
    <section className="page-section section-wrap" aria-labelledby="career-title">
      <div className="section-heading"><div><p className="eyebrow">Career</p><h2 id="career-title">Experience</h2></div><p className="section-intro">Customer-facing roles across security and networking.</p></div>
      <div className="experience-list">{roles.map((item) => <article className="experience-row" key={`${item.company}-${item.period}`}><time>{item.period}</time><div><h3>{item.role}</h3><p className="experience-company">{item.company} · {item.place}</p><p>{item.detail}</p></div></article>)}</div>
    </section>
    <section className="page-section page-section-muted">
      <div className="section-wrap education-layout"><div><p className="eyebrow">Education & certifications</p><h2>Study and<br />ongoing practice.</h2></div><div className="credential-list">{CERTIFICATIONS.map(({ title, org, year }) => <div className="credential" key={title}><div><strong>{title}</strong><span>{org}</span></div><time>{year}</time></div>)}</div></div>
    </section>
    <section className="section-wrap page-end"><p>Thanks for taking a look.</p><a className="text-link" href="mailto:harms.tobias89@gmail.com">Get in touch <ArrowUpRight size={16} /></a></section>
  </main>
);

export default About;
