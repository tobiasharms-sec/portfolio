import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' }
];

const Navigation = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  return (
    <header className="site-header">
      <nav className="nav-wrap section-wrap" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={() => setIsOpen(false)}>
          <span className="brand-mark" aria-hidden="true">TH</span>
          <span>Tobias Harms<small>Cybersecurity · Fort Lauderdale</small></span>
        </Link>
        <div className={`nav-links ${isOpen ? 'nav-links-open' : ''}`}>
          {links.map(({ path, label }) => <Link key={path} to={path} onClick={() => setIsOpen(false)} aria-current={location.pathname === path ? 'page' : undefined}>{label}</Link>)}
          <a className="nav-contact" href="mailto:harms.tobias89@gmail.com">Email <ArrowUpRight size={15} /></a>
        </div>
        <button className="nav-toggle" type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
    </header>
  );
};

export default Navigation;
