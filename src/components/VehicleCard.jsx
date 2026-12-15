import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Heart, GitCompare } from 'lucide-react';
import CarArt from '../lib/CarArt.jsx';
import { money } from '../lib/data.js';
import { useList, toggleFav, toggleCmp } from '../lib/store.js';

export default function VehicleCard({ v, index = 0 }) {
  const fav = useList('vel_fav').includes(v.id), cmp = useList('vel_cmp').includes(v.id);
  const tilt = (e) => { if (!window.matchMedia('(hover:hover)').matches) return; const el = e.currentTarget, r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', x * 7 + 'deg'); el.style.setProperty('--rx', -y * 7 + 'deg'); el.style.setProperty('--gx', (x + 0.5) * 100 + '%'); el.style.setProperty('--gy', (y + 0.5) * 100 + '%'); };
  const untilt = (e) => { e.currentTarget.style.setProperty('--ry', '0deg'); e.currentTarget.style.setProperty('--rx', '0deg'); };
  return (
    <motion.article className="vcard" onMouseMove={tilt} onMouseLeave={untilt} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.7, delay: (index % 3) * 0.08 }}>
      <Link to={`/collection/${v.id}`} className="vcard-link" aria-label={`Explore ${v.name}`}>
        <div className="vcard-art"><CarArt src={v.photo} variant={v.variant} color={v.colors[0].hex} label={`${v.name} illustration`} /></div>
        <div className="vcard-meta"><span>{v.category} · {v.powertrain}</span><span>{money(v.price)}*</span></div>
        <h3>{v.name}<em>{v.title}</em></h3>
        <p>{v.desc}</p>
        <div className="vcard-stats"><span><b>{v.hp}</b> hp</span><span><b>{v.accel}</b> s 0–100</span><span><b>{v.top}</b> km/h</span></div>
        <span className="vcard-more">Explore model <ArrowUpRight size={16} /></span>
        <i className="vcard-line" />
      </Link>
      <div className="vcard-actions">
        <button type="button" className={fav ? 'on' : ''} aria-pressed={fav} aria-label={fav ? `Remove ${v.name} from favorites` : `Add ${v.name} to favorites`} onClick={() => toggleFav(v.id)}><Heart size={18} fill={fav ? 'currentColor' : 'none'} /></button>
        <button type="button" className={cmp ? 'on' : ''} aria-pressed={cmp} aria-label={cmp ? `Remove ${v.name} from comparison` : `Add ${v.name} to comparison`} onClick={() => toggleCmp(v.id)}><GitCompare size={18} /></button>
      </div>
    </motion.article>
  );
}
