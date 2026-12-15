import { Link, useParams } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import CarArt from '../lib/CarArt.jsx';
import { Empty } from '../components/ui.jsx';
import { articles, fmtDate, readTime } from '../lib/data.js';

export default function Article() {
  const { slug } = useParams(); const a = articles.find((x) => x.slug === slug); const { scrollYProgress } = useScroll();
  if (!a) return <div className="wrap page"><Empty title="Story not found" text="That article doesn’t exist." to="/journal" action="Back to the journal" /></div>;
  const related = articles.filter((x) => x.slug !== slug).sort((x, y) => (y.category === a.category) - (x.category === a.category)).slice(0, 2);
  return (
    <article className="page">
      <div className="wrap narrow"><p className="muted">{a.category} · {fmtDate(a.date)} · {readTime(a)} min read</p><h1 className="h1 art-h">{a.title}</h1>
        <div className="jart wide"><CarArt variant={a.variant} label="" /></div>
        <div className="prose">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div></div>
      <div className="wrap sec"><h2 className="h3">Related stories</h2>
        <div className="jgrid two">{related.map((r) => <Link key={r.slug} to={`/journal/${r.slug}`} className="jcard"><span className="muted">{r.category}</span><h3>{r.title}</h3></Link>)}</div></div>
    </article>
  );
}
