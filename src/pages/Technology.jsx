import TechTabs from '../components/TechTabs.jsx';
import { Title } from '../components/ui.jsx';
import { Reveal } from '../components/ui.jsx';

export default function Technology() {
  return (
    <div className="wrap page">
      <Title as="h1" className="h1">INTELLIGENCE IN EVERY DETAIL.</Title>
      <p className="lead narrow">How the VELOCITY concept range is engineered, from airflow to cockpit. Technology described here belongs to a fictional brand.</p>
      <TechTabs />
      <Reveal><section className="sec two"><div><Title as="h2" className="h2">AIR, SHAPED.</Title></div>
        <svg viewBox="0 0 600 220" className="diagram" role="img" aria-label="Diagram of airflow over a car body">
          <path d="M40 150 C80 130 150 120 210 100 C270 75 340 72 400 90 L470 112 C520 120 560 135 570 150 L570 165 L40 165 Z" fill="#111214" stroke="#a9adb4" />
          {[40, 62, 84].map((y, i) => <path key={y} className="flow" d={`M0 ${y} C200 ${y - 20} 380 ${y - 30 + i * 4} 600 ${y + 40 + i * 12}`} />)}
          <path className="flow red" d="M60 190 L560 190" /><text x="300" y="212" textAnchor="middle" fill="#98999d" fontSize="11">Flat underbody accelerates air to add downforce</text>
        </svg></section></Reveal>
    </div>
  );
}
