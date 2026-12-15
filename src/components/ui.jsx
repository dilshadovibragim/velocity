import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onToast } from '../lib/store.js';
gsap.registerPlugin(ScrollTrigger);

export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Logo({ className = '' }) {
  return (
    <span className={'logo ' + className} aria-label="VELOCITY">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="M3 6h6l7 17 7-17h6L19 28h-6z" fill="#f5f5f5" /><path d="M21 4h4l-10 24h-4z" fill="#e10620" /></svg>
      <span className="logo-word">VELOCITY</span>
    </span>
  );
}
export function Btn({ to, onClick, variant = 'primary', children, ...rest }) {
  const ref = useRef(null);
  const mv = (e) => { const el = ref.current; if (!el || reduced()) return; const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px, ${(e.clientY - r.top - r.height / 2) * 0.26}px)`; el.style.setProperty('--sx', e.clientX - r.left + 'px'); };
  const lv = () => { if (ref.current) ref.current.style.transform = ''; };
  const cls = 'btn ' + variant;
  return to ? <Link ref={ref} to={to} className={cls} onMouseMove={mv} onMouseLeave={lv} {...rest}>{children}</Link>
    : <button ref={ref} type="button" className={cls} onClick={onClick} onMouseMove={mv} onMouseLeave={lv} {...rest}>{children}</button>;
}
export function Title({ as: T = 'h2', className, children }) {
  const text = String(children);
  return (
    <T className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="w" aria-hidden="true">
          <motion.span initial={{ y: '112%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.85, delay: i * 0.07, ease: [0.2, 0.7, 0.1, 1] }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </T>
  );
}
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.1, 1] }}>
      {children}
    </motion.div>
  );
}
export function Counter({ to, dec = 0, prefix = '', suffix = '' }) {
  const r = useRef(null);
  useEffect(() => {
    const el = r.current; if (!el) return undefined;
    const fmt = (v) => prefix + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suffix;
    if (reduced()) { el.textContent = fmt(to); return undefined; }
    el.textContent = fmt(0);
    const o = { v: 0 };
    const st = ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true,
      onEnter: () => gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(o.v); } }) });
    return () => st.kill();
  }, [to, dec, prefix, suffix]);
  return <span ref={r} />;
}
export function Empty({ title, text, to, action }) {
  return (
    <div className="empty"><h3>{title}</h3><p>{text}</p>{to && <Btn to={to} variant="secondary">{action}</Btn>}</div>
  );
}
export function Spec({ label, value, unit }) {
  return <div className="spec"><b>{value}<small>{unit}</small></b><span>{label}</span></div>;
}
export function ToastHost() {
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    let t; const off = onToast((m) => { setMsg(m); clearTimeout(t); t = setTimeout(() => setMsg(null), 2600); });
    return () => { off(); clearTimeout(t); };
  }, []);
  return (
    <div className="toast-wrap" aria-live="polite">
      <AnimatePresence>{msg && <motion.div key={msg} className="toast" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>{msg}</motion.div>}</AnimatePresence>
    </div>
  );
}
