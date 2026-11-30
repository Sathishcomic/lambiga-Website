import {Link} from 'react-router-dom';

export default function NotFound() {
  return <section className="not-found"><span className="story-kicker">404 · Page not found</span><h1>This page isn’t here.</h1><p>The page may have moved. Use the link below to return to Lambiga Technologies.</p><Link className="btn" to="/">GO TO HOMEPAGE</Link></section>;
}
