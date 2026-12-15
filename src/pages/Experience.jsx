import CarArt from '../lib/CarArt.jsx';
import { Title } from '../components/ui.jsx';
import BookingForm from '../components/BookingForm.jsx';
import { Reveal } from '../components/ui.jsx';
import { vehicles } from '../lib/data.js';
import { Link } from 'react-router-dom';

export default function Experience() {
  return (
    <div>
      <section className="vhero"><div className="hero-glow" aria-hidden="true" />
        <div className="wrap"><Title as="h1" className="h1">FEEL EVERY SECOND.</Title><p className="lead narrow">Request a demo drive of any concept. This is a design demonstration: no real booking is made.</p></div>
        <div className="vhero-car"><CarArt variant={4} color="#2c2d31" label="VELOCITY S9 illustration" /></div></section>
      <div className="wrap">
        <section className="sec two"><div><Title as="h2" className="h2">CHOOSE A CONCEPT</Title><p className="muted">Every model is available to request.</p></div>
          <div className="minis">{vehicles.map((v) => <Link key={v.id} to={`/collection/${v.id}`} className="mini"><CarArt src={v.photo} variant={v.variant} glow={false} label="" /><span>{v.name}</span></Link>)}</div></section>
        <Reveal><section className="sec two"><div><Title as="h2" className="h2">REQUEST A DRIVE</Title></div><BookingForm /></section></Reveal>
      </div>
    </div>
  );
}
