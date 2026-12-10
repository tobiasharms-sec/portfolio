import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => (
  <footer className="site-footer">
    <div className="section-wrap footer-wrap">
      <div className="footer-signoff"><span className="brand-mark" aria-hidden="true">TH</span><div><strong>Tobias Harms</strong><span>Fort Lauderdale, Florida</span></div></div>
      <span className="footer-copy">Cybersecurity · Projects · Personal notes</span>
      <div className="footer-links" aria-label="Social links">
        <a href="https://github.com/tobiasharms-sec" aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={17} /></a>
        <a href="https://www.linkedin.com/in/tobiasharms" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={17} /></a>
        <a href="mailto:harms.tobias89@gmail.com" aria-label="Email Tobias"><Mail size={17} /></a>
        <a href="/#top" aria-label="Back to top"><ArrowUp size={17} /></a>
      </div>
      <span className="footer-year">© {new Date().getFullYear()} Tobias Harms</span>
    </div>
  </footer>
);

export default Footer;
