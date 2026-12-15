import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, Menu, X } from 'lucide-react';
import { Logo } from './ui.jsx';
import { useList } from '../lib/store.js';
import { CATEGORIES } from '../lib/data.js';

const LINKS = [['Discover', '/'], ['Collection', '/collection'], ['Technology', '/technology'], ['Experience', '/experience'], ['Journal', '/journal']];

export default function Navbar({ onSearch }) {
  const [sc, setSc] = useState(false), [open, setOpen] = useState(false), [dd, setDd] = useState(false);
  const fav = useList('vel_fav').length; const { pathname } = useLocation();
  useEffect(() => { const f = () => setSc(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { setOpen(false); setDd(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  return (
    <header className={'nav' + (sc || pathname !== '/' ? ' solid' : '')}>
      <div className="nav-in">
        <Link to="/" aria-label="VELOCITY home"><Logo /></Link>
        <nav className="nav-links" aria-label="Primary">
          {LINKS.map(([l, to]) => (
            <div key={l} className="nav-item" onMouseEnter={() => l === 'Collection' && setDd(true)} onMouseLeave={() => setDd(false)}>
              <NavLink to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>{({ isActive }) => (<>{l}{isActive && <motion.i layoutId="navpill" className="pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}</>)}</NavLink>
              {l === 'Collection' && (
                <AnimatePresence>{dd && (
                  <motion.div className="dd" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.18 }}>
                    {CATEGORIES.map((c) => <Link key={c} to={`/collection?cat=${encodeURIComponent(c)}`}>{c}</Link>)}
                  </motion.div>)}</AnimatePresence>
              )}
            </div>
          ))}
        </nav>
        <div className="nav-tools">
          <button type="button" className="icon" onClick={onSearch} aria-label="Search (Ctrl+K)"><Search size={19} /></button>
          <Link to="/favorites" className="icon fav" aria-label={`Favorites (${fav})`}><Heart size={19} />{fav > 0 && <span className="badge">{fav}</span>}</Link>
          <Link to="/experience" className="btn primary sm cta-nav">Book a drive</Link>
          <button type="button" className="icon burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="drawer" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.3 }}>
            {[...LINKS, ['Favorites', '/favorites'], ['Compare', '/compare']].map(([l, to]) => <NavLink key={l} to={to} end={to === '/'}>{({ isActive }) => (<>{l}{isActive && <motion.i layoutId="navpill" className="pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}</>)}</NavLink>)}
            <Link to="/experience" className="btn primary">Book a drive</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
