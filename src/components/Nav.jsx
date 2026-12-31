import { useEffect, useState } from 'react';
import { nav, person } from '../data/site.js';
import { MonogramSmall } from './Monogram.jsx';

export default function Nav() {
  const [current, setCurrent] = useState('');

  useEffect(() => {
    // A section is current while it crosses the line 40% down the window.
    const watcher = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          setCurrent((c) => (e.isIntersecting ? e.target.id : c === e.target.id ? '' : c))),
      { rootMargin: '-40% 0px -60% 0px' },
    );
    nav.forEach(({ id }) => watcher.observe(document.getElementById(id)));
    return () => watcher.disconnect();
  }, []);

  return (
    <header className="nav">
      <nav className="wrap" aria-label="Main">
        <a className="nav-mark" href="#top" aria-label={`${person.name}, back to top`}><MonogramSmall /></a>
        <ul>
          {nav.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={current === id ? 'true' : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
