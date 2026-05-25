import { useEffect, useState } from 'react';
import './Navbar.css';

const links = [
  { href: '#story', label: 'Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#visit', label: 'Visit' },
  { href: '#press', label: 'Press' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a
            href="#"
            className="brand"
            onClick={(e) => { e.preventDefault(); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <span className="brand-mark">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <ellipse cx="12" cy="13" rx="5" ry="8" fill="currentColor"/>
                <path d="M12 4 Q15 7 12 13 Q9 7 12 4" fill="var(--bg)"/>
              </svg>
            </span>
            <span className="brand-name">Olea</span>
          </a>

          <nav className="nav-links-desktop">
            {links.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href="#reserve" className="nav-cta btn btn-primary">
              Reserve
            </a>
            <button
              className={`burger ${open ? 'open' : ''}`}
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              aria-expanded={open}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — sibling of header to avoid backdrop-filter trap */}
      <div
        className={`mobile-menu ${open ? 'open' : ''}`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <div className="mobile-menu-inner" onClick={(e) => e.stopPropagation()}>
          <nav className="mobile-menu-links">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#reserve"
            className="btn btn-primary"
            onClick={() => setOpen(false)}
          >
            Reserve a table
          </a>

          <div className="mobile-meta">
            <div>Lisbon · since 2019</div>
            <div>+351 21 000 0000</div>
          </div>
        </div>
      </div>
    </>
  );
}
