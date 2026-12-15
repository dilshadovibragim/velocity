import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { vehicles, getVehicle } from '../lib/data.js';
import { addItem } from '../lib/store.js';

const TIMES = ['09:00', '11:00', '13:00', '15:00', '17:00'];
const PLACES = ['Zurich showroom (concept)', 'Dubai desert track (concept)', 'Private track day (concept)'];
const tomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); };

const Field = ({ k, label, err, children }) => (
  <div className="field"><label htmlFor={`f-${k}`}>{label}</label>{children}{err[k] && <p className="err" role="alert">{err[k]}</p>}</div>
);

export default function BookingForm({ vehicleId = '' }) {
  const [f, setF] = useState({ vehicle: vehicleId || vehicles[0].id, name: '', email: '', date: '', time: '', place: '' });
  const [err, setErr] = useState({}); const [done, setDone] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault(); const x = {};
    if (f.name.trim().length < 2) x.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) x.email = 'Enter a valid email address.';
    if (!f.date) x.date = 'Choose a date.'; else if (f.date < tomorrow()) x.date = 'Choose a date from tomorrow onward.';
    if (!f.time) x.time = 'Choose a time.';
    if (!f.place) x.place = 'Choose a location.';
    setErr(x); if (Object.keys(x).length) return;
    const rec = { ...f, id: Date.now(), demo: true, createdAt: new Date().toISOString() };
    addItem('vel_bookings', rec); setDone(rec);
  };
  if (done) {
    return (
      <motion.div className="confirm" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} role="status">
        <CheckCircle2 size={36} color="#e10620" />
        <h3>Request saved</h3>
        <p>{done.name}, your demo request for the {getVehicle(done.vehicle)?.name} on {done.date} at {done.time} ({done.place}) was saved in this browser.</p>
        <p className="muted">This is a frontend demo. No real booking was made and no dealership exists.</p>
        <button type="button" className="btn secondary" onClick={() => { setDone(null); setF({ ...f, name: '', email: '', date: '', time: '', place: '' }); }}>Make another request</button>
      </motion.div>
    );
  }
  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field err={err} k="vehicle" label="Vehicle"><select id="f-vehicle" value={f.vehicle} onChange={set('vehicle')}>{vehicles.map((v) => <option key={v.id} value={v.id}>{v.name} — {v.title}</option>)}</select></Field>
      <Field err={err} k="name" label="Full name"><input id="f-name" value={f.name} onChange={set('name')} autoComplete="name" /></Field>
      <Field err={err} k="email" label="Email"><input id="f-email" type="email" value={f.email} onChange={set('email')} autoComplete="email" /></Field>
      <div className="row2">
        <Field err={err} k="date" label="Preferred date"><input id="f-date" type="date" min={tomorrow()} value={f.date} onChange={set('date')} /></Field>
        <Field err={err} k="time" label="Preferred time"><select id="f-time" value={f.time} onChange={set('time')}><option value="">Select</option>{TIMES.map((t) => <option key={t}>{t}</option>)}</select></Field>
      </div>
      <Field err={err} k="place" label="Location"><select id="f-place" value={f.place} onChange={set('place')}><option value="">Select</option>{PLACES.map((p) => <option key={p}>{p}</option>)}</select></Field>
      <button className="btn primary" type="submit">Request a demo drive</button>
      <p className="muted small">Demo only: nothing is sent. Requests are stored in your browser.</p>
    </form>
  );
}
