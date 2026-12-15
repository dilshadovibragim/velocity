import { useLayoutEffect, useRef, useState } from 'react';
import { Title } from '../components/ui.jsx';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, ChevronDown } from 'lucide-react';
import CarArt from '../lib/CarArt.jsx';
import { Btn, Reveal, Counter, Logo, reduced } from '../components/ui.jsx';
import VehicleCard from '../components/VehicleCard.jsx';
import TechTabs from '../components/TechTabs.jsx';
import { vehicles, articles, fmtDate, readTime } from '../lib/data.js';

function Intro({ onDone }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    document.body.style.overflow = 'hidden';
    const ctx = gsap.context(() => {
      const o = { v: 0 }; const num = root.current.querySelector('.intro-n');
      gsap.timeline({ onComplete: () => { document.body.style.overflow = ''; gsap.set(root.current, { display: 'none' }); } })
        .from('.intro-logo', { opacity: 0, y: 14, duration: 0.8, ease: 'power3.out' })
        .to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { num.textContent = String(Math.round(o.v)).padStart(3, '0'); } }, 0.2)
        .to('.intro-bar i', { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0.2)
        .to('.intro-c', { opacity: 0, y: -12, duration: 0.35 }, '+=0.1')
        .to('.intro-p.t', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' })
        .to('.intro-p.b', { yPercent: 100, duration: 0.9, ease: 'power4.inOut' }, '<')
        .add(onDone, '-=0.5');
    }, root);
    return () => { ctx.revert(); document.body.style.overflow = ''; };
  }, []);
  return (
    <div className="intro" ref={root} aria-hidden="true">
      <div className="intro-p t" /><div className="intro-p b" />
      <div className="intro-c"><div className="intro-logo"><Logo /></div><div className="intro-bar"><i /></div><span className="intro-n">000</span></div>
    </div>
  );
}

function Hero({ ready }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (!ready || reduced()) return undefined;
    let mm;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.h-logo', { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0)
        .fromTo('.h-logo .logo-word', { letterSpacing: '0.9em' }, { letterSpacing: '0.32em', duration: 1.4 }, 0)
        .fromTo('.h-beam', { xPercent: -130, opacity: 1 }, { xPercent: 330, duration: 1.4, ease: 'power2.inOut' }, 0.1)
        .fromTo('.h-car', { clipPath: 'inset(0 100% 0 0)', opacity: 0, scale: 1.12 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, scale: 1, duration: 1.7, ease: 'power3.inOut' }, 0.2)
        .fromTo('.h-line', { yPercent: 115 }, { yPercent: 0, duration: 1, stagger: 0.13 }, 0.7)
        .fromTo('.h-fade', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.09 }, 1.2);
      gsap.to('.h-scroll i', { y: 10, repeat: -1, yoyo: true, duration: 0.9, ease: 'sine.inOut' });
      gsap.to('.h-car > *', { yPercent: 10, scale: 1.07, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      const qx = gsap.quickTo('.h-car > *', 'x', { duration: 1.2, ease: 'power3' }), qy = gsap.quickTo('.h-car > *', 'y', { duration: 1.2, ease: 'power3' });
      mm = (e) => { qx((e.clientX / window.innerWidth - 0.5) * -26); qy((e.clientY / window.innerHeight - 0.5) * -14); };
      window.addEventListener('mousemove', mm);
    }, root);
    return () => { if (mm) window.removeEventListener('mousemove', mm); ctx.revert(); };
  }, [ready]);
  return (
    <section className={'hero' + (ready ? '' : ' pre')} ref={root}>
      <div className="hero-glow" aria-hidden="true" /><div className="grain" aria-hidden="true" /><div className="h-beam" aria-hidden="true" />
      <div className="h-logo"><Logo /></div>
      <div className="h-car"><CarArt src="/cars/hero.jpg" eager variant={5} color="#4a4b50" label="Supercar in a dark studio with red lighting" /></div>
      <div className="hero-copy wrap">
        <p className="eyebrow h-fade">The next era of performance</p>
        <h1 className="hero-h">
          <span className="mask"><span className="h-line">THE FUTURE</span></span>
          <span className="mask"><span className="h-line">DOESN’T FOLLOW.</span></span>
          <span className="mask"><span className="h-line red">IT LEADS.</span></span>
        </h1>
        <p className="lead h-fade">Precision engineering. Radical design. Uncompromising performance.</p>
        <div className="btn-row h-fade"><Btn to="/collection">Explore the collection <ArrowRight size={16} /></Btn><Btn to="/technology" variant="secondary">Discover our vision</Btn></div>
        <div className="hero-stats h-fade"><div><b>6</b><span>Concept models</span></div><div><b>1,000</b><span>Peak hp</span></div><div><b>2.1 s</b><span>0–100 km/h</span></div><div><b>350</b><span>km/h top speed</span></div></div>
      </div>
      <div className="hero-tech h-fade" aria-hidden="true"><span>VELOCITY X · Concept</span><span>Hybrid AWD</span><span>47.3769° N 8.5417° E</span></div>
      <a href="#featured" className="h-scroll h-fade" aria-label="Scroll to featured model"><span>Scroll</span><i><ChevronDown size={18} /></i></a>
    </section>
  );
}

export default function Home() {
  const f = vehicles[0];
  const [skip] = useState(() => { try { return reduced() || sessionStorage.getItem('vel_intro') === '1'; } catch { return reduced(); } });
  const [ready, setReady] = useState(skip);
  const done = () => { try { sessionStorage.setItem('vel_intro', '1'); } catch { /* ignore */ } setReady(true); };
  return (
    <>
      {!skip && <Intro onDone={done} />}
      <Hero ready={ready} />
      <div className="marquee" aria-hidden="true"><div className="mq-track">{[0, 1].flatMap((k) => vehicles.map((v) => <span key={k + v.id}>{v.name}<i /></span>))}</div></div>
      <section className="sec wrap" id="featured">
        <Reveal><Title as="h2" className="h2">POWER HAS A NEW SHAPE.</Title></Reveal>
        <div className="feat">
          <motion.div className="feat-art" initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <CarArt src={f.photo} variant={f.variant} color={f.colors[0].hex} label={`${f.name} illustration`} />
          </motion.div>
          <div>
            <p className="muted">{f.category} · {f.powertrain}</p><h3 className="h3">{f.name}<em>{f.title}</em></h3><p className="lead">{f.desc}</p>
            <div className="specs">
              {[[f.hp, 'hp', 'Power'], [f.accel, 's', '0–100 km/h'], [f.top, 'km/h', 'Top speed']].map(([v, u, l], i) => (
                <motion.div key={l} className="spec" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.15 }}>
                  <b>{v}<small>{u}</small></b><span>{l}</span></motion.div>))}
            </div>
            <p className="muted small">{f.drive}. Concept data.</p>
            <Btn to={`/collection/${f.id}`}>Discover model <ArrowRight size={16} /></Btn>
          </div>
        </div>
      </section>

      <section className="sec wrap">
        <Reveal><Title as="h2" className="h2">CHOOSE YOUR MACHINE.</Title><p className="muted small">Fictional concept vehicles. *Prices are illustrative demo pricing.</p></Reveal>
        <div className="vgrid">{vehicles.map((v, i) => <VehicleCard key={v.id} v={v} index={i} />)}</div>
      </section>

      <section className="sec perf">
        <div className="wrap">
          <Reveal><Title as="h2" className="h2">BUILT BEYOND EXPECTATION.</Title></Reveal>
          <div className="perf-grid">
            <div><b><Counter to={1000} prefix="Up to " /> <small>hp</small></b><span>Peak output across the concept range</span></div>
            <div><b><Counter to={2.4} dec={1} /> <small>s</small></b><span>0–100 km/h</span></div>
            <div><b><Counter to={350} /> <small>km/h</small></b><span>Top speed</span></div>
            <div><b><Counter to={37} suffix="%" /></b><span>Less drag than the previous study</span></div>
          </div>
          <p className="muted small">Illustrative concept data for fictional vehicles.</p>
        </div>
      </section>

      <section className="sec wrap">
        <Reveal><Title as="h2" className="h2">INTELLIGENCE IN EVERY DETAIL.</Title></Reveal>
        <TechTabs />
      </section>

      <section className="drive">
        <div className="drive-art" aria-hidden="true"><CarArt variant={4} color="#2c2d31" /></div>
        <div className="wrap drive-copy"><Reveal><Title as="h2" className="h1">FEEL EVERY SECOND.</Title><p className="lead">Throttle, steering and brake tuned as one instrument. Request a demo drive to see how it would feel.</p><Btn to="/experience">Book a demo drive</Btn></Reveal></div>
      </section>

      <section className="sec wrap phil">
        <Reveal><Title as="h2" className="h1">NOT BUILT TO BLEND IN.</Title></Reveal>
        <Reveal delay={0.1}><div className="phil-text"><p className="lead">VELOCITY began with a simple rule: nothing on the car exists without a reason. Shapes come from airflow, materials from weight targets and interiors from what a driver actually needs.</p><p className="muted">Three principles guide every concept: performance you can feel, design you can’t ignore, and engineering that stays out of the way.</p></div></Reveal>
      </section>

      <section className="sec wrap">
        <Reveal><div className="split"><Title as="h2" className="h2">FROM THE JOURNAL.</Title><Link to="/journal" className="link">All stories <ArrowRight size={14} /></Link></div></Reveal>
        <div className="jgrid">{articles.slice(0, 3).map((a) => (
          <Link key={a.slug} to={`/journal/${a.slug}`} className="jcard"><div className="jart"><CarArt variant={a.variant} glow={false} label="" /></div>
            <span className="muted">{a.category} · {fmtDate(a.date)} · {readTime(a)} min</span><h3>{a.title}</h3><span className="link">Read article <ArrowRight size={14} /></span></Link>))}</div>
      </section>

      <section className="final">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap"><Reveal><Title as="h2" className="h1">YOUR NEXT OBSESSION STARTS HERE.</Title>
          <div className="btn-row center"><Btn to="/collection">Explore the collection</Btn><Btn to="/experience" variant="secondary">Book a private experience</Btn></div></Reveal></div>
      </section>
    </>
  );
}
