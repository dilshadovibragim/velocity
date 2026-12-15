// All data is fictional concept/demo data.
export const CATEGORIES = ['Supercar', 'Hypercar', 'Grand Tourer', 'Electric', 'Concept'];
export const POWERTRAINS = ['Petrol', 'Hybrid', 'Electric'];
const C = (n, h) => ({ name: n, hex: h });
export const vehicles = [
  { id: 'v12', photo: '/cars/v12.jpg', name: 'VELOCITY V12', title: 'The Apex', category: 'Supercar', powertrain: 'Petrol', hp: 780, torque: 720, accel: 2.9, top: 340, price: 389000, variant: 0,
    drive: 'Rear-wheel drive · 8-speed dual-clutch', tagline: 'A naturally aspirated V12 tuned for one purpose.',
    desc: 'The Apex is the brand’s flagship concept: a low, wide monocoque wrapped around a high-revving twelve-cylinder engine and shaped by airflow rather than ornament.',
    colors: [C('Carbon Grey', '#4a4b50'), C('Signal Red', '#b3081c'), C('Arctic White', '#c9cbd0')] },
  { id: 'r8', photo: '/cars/r8.jpg', name: 'VELOCITY R8', title: 'The Predator', category: 'Hypercar', powertrain: 'Hybrid', hp: 1000, torque: 900, accel: 2.4, top: 350, price: 720000, variant: 1,
    drive: 'All-wheel drive · hybrid V8 with dual e-motors', tagline: 'One thousand horsepower, delivered without drama.',
    desc: 'A twin-turbo V8 paired with front and rear electric motors. Torque-vectoring keeps the Predator planted when the throttle is pinned.',
    colors: [C('Obsidian', '#2c2d31'), C('Ember', '#a4260f'), C('Titanium', '#8e9199')] },
  { id: 'e1', photo: '/cars/e1.jpg', name: 'VELOCITY E1', title: 'The Electric Future', category: 'Electric', powertrain: 'Electric', hp: 960, torque: 1100, accel: 2.1, top: 330, price: 450000, variant: 2,
    drive: 'Quad-motor all-wheel drive · single-speed', tagline: 'Silent, instant, and relentlessly precise.',
    desc: 'Four independent motors and a structural battery pack lower the centre of gravity and sharpen response. The E1 argues that quiet can still be thrilling.',
    colors: [C('Lunar Silver', '#9a9da4'), C('Midnight', '#202226'), C('Signal Red', '#b3081c')] },
  { id: 'gt', photo: '/cars/gt.jpg', name: 'VELOCITY GT', title: 'The Grand Tourer', category: 'Grand Tourer', powertrain: 'Petrol', hp: 640, torque: 760, accel: 3.4, top: 315, price: 245000, variant: 3,
    drive: 'Rear-wheel drive · 8-speed automatic', tagline: 'Cross a continent before lunch.',
    desc: 'A long-wheelbase coupe that balances performance with composure. Adaptive dampers and a quiet cabin make the GT the brand’s most usable concept.',
    colors: [C('Graphite', '#3b3c40'), C('Bordeaux', '#5a0f1a'), C('Pearl', '#bfc1c6')] },
  { id: 's9', photo: '/cars/s9.jpg', name: 'VELOCITY S9', title: 'The Track Weapon', category: 'Supercar', powertrain: 'Petrol', hp: 880, torque: 810, accel: 2.7, top: 345, price: 560000, variant: 4,
    drive: 'Mid-engine · rear-wheel drive · sequential gearbox', tagline: 'Built around lap time, not convenience.',
    desc: 'Active aerodynamics, carbon-ceramic brakes and a stripped cockpit. Every gram on the S9 had to justify its place.',
    colors: [C('Matte Black', '#18191b'), C('Signal Red', '#b3081c'), C('Steel', '#7c7f87')] },
  { id: 'x', photo: '/cars/x.jpg', name: 'VELOCITY X', title: 'The Concept', category: 'Concept', powertrain: 'Hybrid', hp: 1000, torque: 950, accel: 2.3, top: 350, price: 980000, variant: 5,
    drive: 'Hybrid · torque-vectoring all-wheel drive', tagline: 'A glimpse of what comes after.',
    desc: 'The X is a design study with no production promise: a single-surface body, camera mirrors and a cockpit that reads like an instrument.',
    colors: [C('Ghost', '#b8bac0'), C('Carbon Grey', '#4a4b50'), C('Ember', '#a4260f')] },
];
export const getVehicle = (id) => vehicles.find((v) => v.id === id);
export const money = (n) => '$' + n.toLocaleString('en-US');

export const tech = [
  { id: 'aero', title: 'Aerodynamics', metric: 'Active rear wing · flat underbody', variant: 0,
    desc: 'Surfaces are shaped by airflow first. A flat underbody, a rear diffuser and an active wing move downforce where the car needs it.',
    details: ['Active wing adjusts in milliseconds', 'Sealed underbody channels air', 'Cooling ducts integrated into the body lines'] },
  { id: 'power', title: 'Powertrain', metric: 'Petrol · hybrid · electric', variant: 1,
    desc: 'Three concept powertrains share one philosophy: immediate response and a power curve that never runs out of breath.',
    details: ['Naturally aspirated V12 concept', 'Hybrid V8 with dual e-motors', 'Quad-motor electric architecture'] },
  { id: 'materials', title: 'Lightweight materials', metric: 'Carbon monocoque · forged alloys', variant: 2,
    desc: 'A carbon-fibre tub forms the core of every VELOCITY. Weight saved is performance gained in every corner.',
    details: ['Carbon-fibre passenger cell', 'Forged aluminium subframes', 'Titanium exhaust and fasteners'] },
  { id: 'cockpit', title: 'Intelligent cockpit', metric: 'Driver-first display', variant: 3,
    desc: 'The cockpit shows what the driver needs and hides the rest. Physical controls stay where fingers expect them.',
    details: ['Configurable instrument display', 'Physical drive-mode controls', 'Head-up display with track overlay'] },
  { id: 'chassis', title: 'Driver-focused engineering', metric: 'Adaptive dampers · torque vectoring', variant: 4,
    desc: 'Steering, suspension and brakes are tuned as one system, so feedback arrives through the hands and seat, not a screen.',
    details: ['Adaptive damping per wheel', 'Torque vectoring on every axle', 'Carbon-ceramic brakes'] },
  { id: 'assist', title: 'Driver assistance', metric: 'Sensors · track-safe aids', variant: 5,
    desc: 'Assistance in a VELOCITY stays out of the way until it is needed, then acts with precision.',
    details: ['Adaptive cruise for long journeys', 'Lane and blind-spot awareness', 'Switchable stability profiles'] },
];

export const articles = [
  { slug: 'shape-of-speed', title: 'The shape of speed: how airflow writes a design brief', category: 'Design', date: '2026-09-14', variant: 0,
    excerpt: 'Why the most beautiful performance cars start with a wind tunnel, not a sketch.',
    body: ['Every line on a fast car is a decision about air. A sloping bonnet isn’t only attractive; it guides air over the windscreen and keeps the nose light at speed.',
      'At VELOCITY, designers and aerodynamicists share one desk. A surface is only approved when it looks right and measures right, which is why the V12 has so few decorative details.',
      'The result is a design language built on restraint: long, uninterrupted surfaces, tight panel gaps and vents that exist because the engine needs to breathe.'] },
  { slug: 'quiet-power', title: 'Quiet power: what electric performance changes about driving', category: 'Future mobility', date: '2026-08-30', variant: 2,
    excerpt: 'Instant torque and silence rewrite what a driver feels first.',
    body: ['Without an engine note, the car speaks through the steering, the chassis and the seat. Tuners must find new ways to give a driver feedback.',
      'The E1’s four motors respond in milliseconds. That precision lets engineers shape power delivery corner by corner instead of simply adding more of it.',
      'Electric performance won’t replace the drama of a V12. It adds a different kind: calm, immediate and unnervingly fast.'] },
  { slug: 'carbon-and-restraint', title: 'Carbon and restraint: building lighter without cutting corners', category: 'Engineering', date: '2026-08-11', variant: 4,
    excerpt: 'Weight is the enemy of everything a supercar tries to do.',
    body: ['Lightness improves acceleration, braking, cornering and efficiency at once. That is why a carbon-fibre tub sits at the heart of each concept.',
      'But lightness is also a discipline. Each bracket, bolt and trim piece is questioned until its purpose is clear.',
      'The S9 shows the philosophy at its most extreme: a cabin with only what the driver needs, and a car that feels alive because of it.'] },
  { slug: 'long-road-grand-tourer', title: 'The long road: why the grand tourer still matters', category: 'Performance', date: '2026-07-22', variant: 3,
    excerpt: 'Speed is easy to admire. Comfort at speed is harder to engineer.',
    body: ['A great grand tourer feels fast without feeling frantic. Adaptive dampers, a stiff structure and careful sound insulation make a 600-kilometre drive feel effortless.',
      'The GT proves that performance isn’t only about lap times. It is about how a car makes you feel after hours at the wheel.',
      'This is the philosophy that links every VELOCITY: performance you can feel, and refinement you barely notice.'] },
];
export const readTime = (a) => Math.max(1, Math.round(a.body.join(' ').split(/\s+/).length / 200 + 2));
export const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
