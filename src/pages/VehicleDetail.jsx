import { useEffect, useState } from 'react';
import { Title } from '../components/ui.jsx';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, GitCompare, X, ChevronLeft, ChevronRight } from 'lucide-react';
import CarArt from '../lib/CarArt.jsx';
import { Btn, Empty, Spec } from '../components/ui.jsx';
import BookingForm from '../components/BookingForm.jsx';
import { getVehicle, money } from '../lib/data.js';
import { useList, toggleFav, toggleCmp } from '../lib/store.js';

export default function VehicleDetail() {
  const { id } = useParams(); const v = getVehicle(id);
  const fav = useList('vel_fav').includes(id), cmp = useList('vel_cmp').includes(id);
  const [ci, setCi] = useState(0), [lb, setLb] = useState(null);
  useEffect(() => { setCi(0); setLb(null); }, [id]);
  const views = [{ n: 'Profile', s: '' }, { n: 'Mirrored profile', s: 'scaleX(-1)' }, { n: 'Close detail', s: 'scale(1.7) translate(-14%, 6%)' }];
  useEffect(() => {
    if (lb === null) return undefined;
    const f = (e) => { if (e.key === 'Escape') setLb(null); if (e.key === 'ArrowRight') setLb((x) => (x + 1) % 3); if (e.key === 'ArrowLeft') setLb((x) => (x + 2) % 3); };
    window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f);
  }, [lb]);
  if (!v) return <div className="wrap page"><Empty title="Model not found" text="That vehicle isn’t in the collection." to="/collection" action="Back to the collection" /></div>;
  const color = v.colors[ci];
  return (
    <div>
      <section className="vhero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap">
          <p className="muted">{v.category} · {v.powertrain}</p>
          <h1 className="h1">{v.name}</h1><p className="lead">{v.tagline}</p>
          <div className="btn-row"><Btn onClick={() => document.getElementById('specs')?.scrollIntoView({ behavior: 'smooth' })} variant="secondary">Explore specifications</Btn><Btn onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}>Book a drive</Btn></div>
        </div>
        <motion.div className="vhero-car" key={color.hex} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}><CarArt src={v.photo} variant={v.variant} color={color.hex} label={`${v.name} in ${color.name}`} /></motion.div>
      </section>
      <div className="wrap">
        <div className="bar">
          <div role="radiogroup" aria-label="Exterior color" className="swatches">
            {v.colors.map((c, i) => <button key={c.name} type="button" role="radio" aria-checked={i === ci} aria-label={c.name} className={i === ci ? 'on' : ''} style={{ background: c.hex }} onClick={() => setCi(i)} />)}
            <span>{color.name} {!v.photo && <small className="muted">(illustrative tint)</small>}</span>
          </div>
          <div className="btn-row">
            <button type="button" className={'btn secondary' + (fav ? ' on' : '')} aria-pressed={fav} onClick={() => toggleFav(id)}><Heart size={16} fill={fav ? 'currentColor' : 'none'} /> {fav ? 'Saved' : 'Save'}</button>
            <button type="button" className={'btn secondary' + (cmp ? ' on' : '')} aria-pressed={cmp} onClick={() => toggleCmp(id)}><GitCompare size={16} /> {cmp ? 'In comparison' : 'Compare'}</button>
          </div>
        </div>
        <section className="sec" id="specs">
          <Title as="h2" className="h2">PERFORMANCE</Title>
          <div className="specs big"><Spec label="Power" value={v.hp} unit=" hp" /><Spec label="Torque" value={v.torque} unit=" Nm" /><Spec label="0–100 km/h" value={v.accel} unit=" s" /><Spec label="Top speed" value={v.top} unit=" km/h" /></div>
          <p className="muted small">{v.drive}. Concept data for a fictional vehicle. From {money(v.price)} (illustrative).</p>
        </section>
        <section className="sec two"><div><Title as="h2" className="h2">DESIGN</Title></div><div><p className="lead">{v.desc}</p><p className="muted">Surfaces are shaped by airflow, with minimal ornament and a low, wide stance.</p></div></section>
        <section className="sec two"><div><Title as="h2" className="h2">TECHNOLOGY</Title></div>
          <ul className="detail-list"><li>Powertrain: {v.powertrain}, {v.hp} hp</li><li>Aerodynamics: active surfaces, flat underbody</li><li>Chassis: carbon monocoque with adaptive dampers</li><li>Cockpit: driver-first display with physical controls</li></ul></section>
        <section className="sec"><Title as="h2" className="h2">GALLERY</Title>
          <div className="gallery">{views.map((w, i) => (
            <button type="button" key={w.n} className="gitem" onClick={() => setLb(i)} aria-label={`Open ${w.n}`}><div style={{ transform: w.s }}><CarArt src={v.photo} variant={v.variant} color={color.hex} label={w.n} /></div></button>))}</div></section>
        <section className="sec two" id="book"><div><Title as="h2" className="h2">BOOK A DRIVE</Title><p className="muted">Demo form for {v.name}.</p></div><BookingForm vehicleId={v.id} /></section>
      </div>
      <AnimatePresence>
        {lb !== null && (
          <motion.div className="overlay lightbox" role="dialog" aria-modal="true" aria-label="Gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLb(null)}
            onTouchStart={(e) => { e.currentTarget.dataset.x = e.touches[0].clientX; }}
            onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - Number(e.currentTarget.dataset.x); if (Math.abs(d) > 50) setLb((x) => (d < 0 ? (x + 1) % 3 : (x + 2) % 3)); }}>
            <button type="button" className="lb-x" aria-label="Close" onClick={() => setLb(null)} autoFocus><X size={24} /></button>
            <button type="button" className="lb-n prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setLb((lb + 2) % 3); }}><ChevronLeft size={28} /></button>
            <div className="lb-img" onClick={(e) => e.stopPropagation()}><div style={{ transform: views[lb].s }}><CarArt src={v.photo} variant={v.variant} color={color.hex} label={views[lb].n} /></div></div>
            <button type="button" className="lb-n next" aria-label="Next" onClick={(e) => { e.stopPropagation(); setLb((lb + 1) % 3); }}><ChevronRight size={28} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
