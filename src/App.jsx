import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import SearchOverlay from './components/SearchOverlay.jsx';
import { ToastHost } from './components/ui.jsx';
import Home from './pages/Home.jsx';
import Collection from './pages/Collection.jsx';
import VehicleDetail from './pages/VehicleDetail.jsx';
import Compare from './pages/Compare.jsx';
import Favorites from './pages/Favorites.jsx';
import Technology from './pages/Technology.jsx';
import Experience from './pages/Experience.jsx';
import Journal from './pages/Journal.jsx';
import Article from './pages/Article.jsx';
import { NotFound, Legal } from './pages/Misc.jsx';

export default function App() {
  const { scrollYProgress } = useScroll(); const glow = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(hover:hover)').matches) return undefined; let raf;
    const m = (e) => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (glow.current) glow.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`; }); };
    window.addEventListener('mousemove', m); return () => window.removeEventListener('mousemove', m);
  }, []);
  const loc = useLocation(); const [search, setSearch] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  useEffect(() => {
    const f = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch((s) => !s); } };
    window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f);
  }, []);
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <motion.div className="topbar" style={{ scaleX: scrollYProgress }} aria-hidden="true" /><div className="cursor-glow" ref={glow} aria-hidden="true" />
      <Navbar onSearch={() => setSearch(true)} />
      <AnimatePresence mode="wait">
        <motion.main id="main" key={loc.pathname} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}>
          <Routes location={loc}>
            <Route path="/" element={<Home />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/collection/:id" element={<VehicleDetail />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:slug" element={<Article />} />
            <Route path="/privacy" element={<Legal kind="Privacy" />} />
            <Route path="/terms" element={<Legal kind="Terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <SearchOverlay open={search} onClose={() => setSearch(false)} />
      <ToastHost />
    </>
  );
}
