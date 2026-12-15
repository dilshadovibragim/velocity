import { Link } from 'react-router-dom';
import { Title } from '../components/ui.jsx';
import CarArt from '../lib/CarArt.jsx';
import { Empty, Btn } from '../components/ui.jsx';
import { getVehicle } from '../lib/data.js';
import { useList, toggleFav } from '../lib/store.js';

export default function Favorites() {
  const vs = useList('vel_fav').map(getVehicle).filter(Boolean);
  return (
    <div className="wrap page"><Title as="h1" className="h1">FAVORITES</Title>
      {!vs.length ? <Empty title="No saved vehicles" text="Tap the heart on any model to keep it here." to="/collection" action="Explore the collection" /> : (
        <div className="favlist">{vs.map((v) => (
          <article key={v.id} className="favrow"><div className="favart"><CarArt src={v.photo} variant={v.variant} color={v.colors[0].hex} glow={false} label={v.name} /></div>
            <div><h3>{v.name} <em>{v.title}</em></h3><p className="muted">{v.category} · {v.powertrain}</p><p>{v.hp} hp · {v.accel} s 0–100 · {v.top} km/h</p>
              <div className="btn-row"><Btn to={`/collection/${v.id}`} variant="secondary">View details</Btn><button type="button" className="link" onClick={() => toggleFav(v.id)}>Remove</button></div></div></article>))}
          <Link to="/compare" className="link">Go to comparison</Link></div>)}
    </div>
  );
}
