import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Twitter } from 'lucide-react';
import { Logo } from './ui.jsx';
import { addItem, notify } from '../lib/store.js';

export default function Footer() {
  const [email, setEmail] = useState(''), [msg, setMsg] = useState(null);
  const sub = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMsg({ err: true, t: 'Enter a valid email address.' }); return; }
    addItem('vel_news', { email, at: new Date().toISOString() }); setEmail('');
    setMsg({ t: 'Subscribed (demo). Nothing was sent; the address stays in this browser.' });
  };
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div><Logo /><p className="muted">Engineered to defy limits. A fictional brand concept.</p>
          <form onSubmit={sub} noValidate className="news"><label htmlFor="nl" className="sr">Email</label>
            <input id="nl" type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn primary sm" type="submit">Subscribe</button></form>
          {msg && <p className={msg.err ? 'err' : 'ok'} role="status">{msg.t}</p>}
        </div>
        <nav aria-label="Discover"><h4>Discover</h4><Link to="/">Home</Link><Link to="/technology">Technology</Link><Link to="/journal">Journal</Link></nav>
        <nav aria-label="Collection"><h4>Collection</h4><Link to="/collection">All models</Link><Link to="/compare">Compare</Link><Link to="/favorites">Favorites</Link></nav>
        <nav aria-label="Experience"><h4>Experience</h4><Link to="/experience">Book a drive</Link><Link to="/collection?cat=Concept">Concepts</Link>
          <div className="social"><a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={18} /></a><a href="https://youtube.com" aria-label="YouTube" target="_blank" rel="noreferrer"><Youtube size={18} /></a><a href="https://x.com" aria-label="X" target="_blank" rel="noreferrer"><Twitter size={18} /></a></div></nav>
      </div>
      <div className="wrap legal"><span>© 2026 VELOCITY concept. Fictional brand; all specs and prices are illustrative.</span>
        <span><Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link></span></div>
      <div className="mega" aria-hidden="true">VELOCITY</div>
    </footer>
  );
}
