import React from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const channels = [
  { icon: Mail, label: 'Email', value: 'harms.tobias89@gmail.com', href: 'mailto:harms.tobias89@gmail.com' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/tobiasharms', href: 'https://www.linkedin.com/in/tobiasharms' },
  { icon: Github, label: 'GitHub', value: 'github.com/tobiasharms-sec', href: 'https://github.com/tobiasharms-sec' }
];

const Contact = () => (
  <main className="subpage">
    <section className="page-intro section-wrap">
      <p className="eyebrow">Contact</p>
      <h1>Good conversations start with a note.</h1>
      <p>For security, projects, or just to say hello, you can reach me here.</p>
    </section>
    <section className="page-section section-wrap contact-page-content" aria-label="Contact details">
      <div className="contact-list">{channels.map(({ icon: Icon, label, value, href }) => <a className="contact-row" href={href} key={label} target={label === 'Email' ? undefined : '_blank'} rel={label === 'Email' ? undefined : 'noreferrer'}><span className="contact-icon"><Icon size={19} aria-hidden="true" /></span><span className="contact-row-text"><small>{label}</small><strong>{value}</strong></span><ArrowUpRight size={18} aria-hidden="true" /></a>)}</div>
      <aside className="contact-location"><p className="eyebrow">Based in</p><h2>Fort Lauderdale,<br />Florida</h2><p>Eastern Time · German, English, Spanish</p></aside>
    </section>
  </main>
);

export default Contact;
