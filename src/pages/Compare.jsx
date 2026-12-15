import { X } from 'lucide-react';
import { Title } from '../components/ui.jsx';
import CarArt from '../lib/CarArt.jsx';
import { Empty, Btn } from '../components/ui.jsx';
import { getVehicle, money } from '../lib/data.js';
import { useList, toggleCmp } from '../lib/store.js';

export default function Compare() {
  const ids = useList('vel_cmp'); const vs = ids.map(getVehicle).filter(Boolean);
  if (!vs.length) return <div className="wrap page"><Title as="h1" className="h1">COMPARE</Title><Empty title="Nothing to compare yet" text="Add up to three vehicles from the collection." to="/collection" action="Browse the collection" /></div>;
  const best = (k, dir) => { const vals = vs.map((v) => v[k]); return dir > 0 ? Math.max(...vals) : Math.min(...vals); };
  const rows = [['Power', (v) => `${v.hp} hp`, 'hp', 1], ['0–100 km/h', (v) => `${v.accel} s`, 'accel', -1], ['Top speed', (v) => `${v.top} km/h`, 'top', 1],
    ['Powertrain', (v) => v.powertrain], ['Category', (v) => v.category], ['Illustrative price', (v) => money(v.price), 'price', -1]];
  return (
    <div className="wrap page">
      <Title as="h1" className="h1">COMPARE</Title><p className="muted">Concept data. Highlighted values are best in this selection.</p>
      <div className="tablewrap"><table className="cmp">
        <thead><tr><th scope="col"><span className="sr">Specification</span></th>{vs.map((v) => (
          <th scope="col" key={v.id}><button type="button" className="rm" aria-label={`Remove ${v.name}`} onClick={() => toggleCmp(v.id)}><X size={16} /></button>
            <CarArt src={v.photo} variant={v.variant} color={v.colors[0].hex} glow={false} label={v.name} /><b>{v.name}</b></th>))}</tr></thead>
        <tbody>{rows.map(([l, f, k, d]) => (
          <tr key={l}><th scope="row">{l}</th>{vs.map((v) => <td key={v.id} className={k && vs.length > 1 && v[k] === best(k, d) ? 'best' : ''}>{f(v)}</td>)}</tr>))}</tbody>
      </table></div>
      <div className="btn-row"><Btn to="/collection" variant="secondary">Back to the collection</Btn></div>
    </div>
  );
}
