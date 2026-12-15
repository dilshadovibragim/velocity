import { useEffect, useMemo, useState } from 'react';
import { Title } from '../components/ui.jsx';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import VehicleCard from '../components/VehicleCard.jsx';
import { Empty, Btn } from '../components/ui.jsx';
import { vehicles, CATEGORIES, POWERTRAINS, money } from '../lib/data.js';
import { useList } from '../lib/store.js';

const MAXP = Math.max(...vehicles.map((v) => v.price));
const SORTS = { featured: 'Featured', hp: 'Power: high to low', accel: 'Acceleration: fastest', pa: 'Price: low to high', pd: 'Price: high to low' };

export default function Collection() {
  const [sp] = useSearchParams(); const favs = useList('vel_fav');
  const [q, setQ] = useState(''), [cat, setCat] = useState(sp.get('cat') || 'All'), [pt, setPt] = useState('All');
  const [max, setMax] = useState(MAXP), [sort, setSort] = useState('featured'), [onlyFav, setOnlyFav] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => setCat(sp.get('cat') || 'All'), [sp]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const r = vehicles.filter((v) => (!s || `${v.name} ${v.title} ${v.category}`.toLowerCase().includes(s)) && (cat === 'All' || v.category === cat)
      && (pt === 'All' || v.powertrain === pt) && v.price <= max && (!onlyFav || favs.includes(v.id)));
    const by = { hp: (a, b) => b.hp - a.hp, accel: (a, b) => a.accel - b.accel, pa: (a, b) => a.price - b.price, pd: (a, b) => b.price - a.price };
    return by[sort] ? [...r].sort(by[sort]) : r;
  }, [q, cat, pt, max, sort, onlyFav, favs]);
  const clear = () => { setQ(''); setCat('All'); setPt('All'); setMax(MAXP); setSort('featured'); setOnlyFav(false); };
  const Chips = ({ items, val, set, label }) => (
    <div className="chips" role="group" aria-label={label}>{['All', ...items].map((i) => <button type="button" key={i} aria-pressed={val === i} className={val === i ? 'on' : ''} onClick={() => set(i)}>{i}</button>)}</div>
  );
  return (
    <div className="wrap page">
      <Title as="h1" className="h1">THE COLLECTION</Title>
      <p className="lead narrow">Six concept machines, one philosophy. Filter by category and powertrain, or compare up to three side by side.</p>
      <button type="button" className="btn secondary filter-toggle" aria-expanded={open} onClick={() => setOpen(!open)}><SlidersHorizontal size={16} /> Filters</button>
      <div className={'filters' + (open ? ' open' : '')}>
        <div className="field"><label htmlFor="q">Search</label><input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Model or category" /></div>
        <div className="field"><span className="lbl">Category</span><Chips items={CATEGORIES} val={cat} set={setCat} label="Category" /></div>
        <div className="field"><span className="lbl">Powertrain</span><Chips items={POWERTRAINS} val={pt} set={setPt} label="Powertrain" /></div>
        <div className="field"><label htmlFor="mx">Max price: {money(max)}</label><input id="mx" type="range" min="200000" max={MAXP} step="5000" value={max} onChange={(e) => setMax(+e.target.value)} /></div>
        <div className="field"><label htmlFor="so">Sort by</label><select id="so" value={sort} onChange={(e) => setSort(e.target.value)}>{Object.entries(SORTS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
        <label className="check"><input type="checkbox" checked={onlyFav} onChange={(e) => setOnlyFav(e.target.checked)} /> Favorites only</label>
        <button type="button" className="link" onClick={clear}>Clear filters</button>
      </div>
      <p className="muted small" aria-live="polite">{list.length} of {vehicles.length} models. Prices are illustrative demo pricing.</p>
      {list.length ? <div className="vgrid">{list.map((v, i) => <VehicleCard key={v.id} v={v} index={i} />)}</div>
        : <Empty title="No models match" text="Loosen a filter or search for a different name." to={null} action="" />}
      {!list.length && <div className="center"><Btn variant="secondary" onClick={clear}>Clear filters</Btn></div>}
    </div>
  );
}
