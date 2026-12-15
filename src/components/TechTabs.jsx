import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CarArt from '../lib/CarArt.jsx';
import { tech } from '../lib/data.js';

export default function TechTabs() {
  const [i, setI] = useState(0); const t = tech[i];
  return (
    <div className="tabs">
      <div className="tablist" role="tablist" aria-label="Engineering topics">
        {tech.map((x, n) => (
          <button key={x.id} role="tab" id={`tab-${x.id}`} aria-selected={n === i} aria-controls="tabpanel" tabIndex={n === i ? 0 : -1}
            className={n === i ? 'on' : ''} onClick={() => setI(n)}
            onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') setI((n + 1) % tech.length); if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') setI((n - 1 + tech.length) % tech.length); }}>
            {n === i && <motion.i layoutId="tabbar" className="tabbar" />}<span>{x.title}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={t.id} id="tabpanel" role="tabpanel" aria-labelledby={`tab-${t.id}`} className="tabpanel"
          initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
          <div className="tab-art">
            <CarArt variant={t.variant} label={`${t.title} illustration`} />
            <svg className="airflow" viewBox="0 0 820 300" aria-hidden="true">
              {[60, 90, 120].map((y, k) => <path key={y} d={`M0 ${y} C250 ${y - 40 - k * 6} 520 ${y - 50} 820 ${y + 30 + k * 10}`} />)}
            </svg>
          </div>
          <div>
            <p className="muted">{t.metric}</p>
            <h3>{t.title}</h3>
            <p className="lead">{t.desc}</p>
            <ul className="detail-list">{t.details.map((d, k) => <motion.li key={d} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + k * 0.1 }}>{d}</motion.li>)}</ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
