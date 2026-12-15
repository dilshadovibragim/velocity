import { Empty } from '../components/ui.jsx';
export const NotFound = () => <div className="wrap page"><Empty title="Page not found" text="The page you’re looking for doesn’t exist or has moved." to="/" action="Back to home" /></div>;
export const Legal = ({ kind }) => (
  <div className="wrap page narrow"><h1 className="h1">{kind}</h1>
    <p className="lead">VELOCITY is a fictional brand concept and this site is a frontend demonstration. It has no backend, collects no personal data and sets no tracking. Favorites, comparisons, demo requests and newsletter entries are stored only in your browser’s localStorage and can be cleared at any time.</p></div>
);
