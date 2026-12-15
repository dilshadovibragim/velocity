import { useMemo, useState } from 'react';
import { Title } from '../components/ui.jsx';
import { Link } from 'react-router-dom';
import CarArt from '../lib/CarArt.jsx';
import { Empty } from '../components/ui.jsx';
import { articles, fmtDate, readTime } from '../lib/data.js';

const CATS = ['All', ...new Set(articles.map((a) => a.category))];
export default function Journal() {
  const [q, setQ] = useState(''), [c, setC] = useState('All');
  const list = useMemo(() => articles.filter((a) => (c === 'All' || a.category === c) && (a.title + a.excerpt).toLowerCase().includes(q.trim().toLowerCase())), [q, c]);
  const [f, ...rest] = list;
  return (
    <div className="wrap page"><Title as="h1" className="h1">JOURNAL</Title>
      <div className="filters open"><div className="field"><label htmlFor="jq">Search stories</label><input id="jq" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="chips" role="group" aria-label="Category">{CATS.map((x) => <button type="button" key={x} className={c === x ? 'on' : ''} aria-pressed={c === x} onClick={() => setC(x)}>{x}</button>)}</div></div>
      {!f ? <Empty title="No stories found" text="Try a different search or category." /> : (<>
        <Link to={`/journal/${f.slug}`} className="jfeat"><div className="jart"><CarArt variant={f.variant} label="" /></div><div><span className="muted">{f.category} · {fmtDate(f.date)} · {readTime(f)} min read</span><h2 className="h2">{f.title}</h2><p className="lead">{f.excerpt}</p></div></Link>
        <div className="jgrid">{rest.map((a) => (<Link key={a.slug} to={`/journal/${a.slug}`} className="jcard"><div className="jart"><CarArt variant={a.variant} glow={false} label="" /></div>
          <span className="muted">{a.category} · {fmtDate(a.date)} · {readTime(a)} min</span><h3>{a.title}</h3><p className="muted">{a.excerpt}</p></Link>))}</div></>)}
    </div>
  );
}
