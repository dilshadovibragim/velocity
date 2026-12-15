import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { vehicles, tech, articles } from '../lib/data.js';

const INDEX = [
  ...vehicles.map((v) => ({ type: 'Vehicle', title: v.name, sub: `${v.title} · ${v.category}`, to: `/collection/${v.id}` })),
  ...tech.map((t) => ({ type: 'Technology', title: t.title, sub: t.metric, to: '/technology' })),
  ...articles.map((a) => ({ type: 'Journal', title: a.title, sub: a.category, to: `/journal/${a.slug}` })),
];

export default function SearchOverlay({ open, onClose }) {
  const [q, setQ] = useState(''); const [a, setA] = useState(0); const nav = useNavigate(); const ref = useRef(null);
  const res = useMemo(() => { const s = q.trim().toLowerCase(); return (s ? INDEX.filter((r) => (r.title + r.sub + r.type).toLowerCase().includes(s)) : INDEX).slice(0, 8); }, [q]);
  useEffect(() => { if (open) { setQ(''); setA(0); setTimeout(() => ref.current?.focus(), 30); } }, [open]);
  useEffect(() => setA(0), [q]);
  const go = (r) => { if (!r) return; onClose(); nav(r.to); };
  const key = (e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowDown') { e.preventDefault(); setA((x) => Math.min(x + 1, res.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setA((x) => Math.max(x - 1, 0)); }
    if (e.key === 'Enter') go(res[a]);
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div className="search" role="dialog" aria-modal="true" aria-label="Search" initial={{ y: -20 }} animate={{ y: 0 }} exit={{ y: -10 }} onKeyDown={key}>
            <div className="search-bar"><Search size={18} /><input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search vehicles, technology, stories" aria-label="Search" role="combobox" aria-expanded="true" aria-controls="sr" /><kbd>Esc</kbd></div>
            <ul id="sr" role="listbox">
              {res.map((r, n) => (
                <li key={r.type + r.title} role="option" aria-selected={n === a} className={n === a ? 'on' : ''} onMouseEnter={() => setA(n)} onClick={() => go(r)}>
                  <span>{r.title}<small>{r.sub}</small></span><em>{r.type}</em>
                </li>
              ))}
              {!res.length && <li className="none">Nothing matches “{q}”. Try a model name such as V12 or a topic like aerodynamics.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
