import { useEffect, useState } from 'react';
import { hero, interests, person } from '../data/site.js';
import { Monogram } from './Monogram.jsx';
import { Arrow, GitHubIcon, LinkedInIcon } from './ui.jsx';

export default function Hero() {
  const [view, setView] = useState('solid');

  // On arrival the mark takes form once: points, then curves, then solid.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setView('points');
    const timers = [
      setTimeout(() => setView((v) => (v === 'points' ? 'curves' : v)), 1300),
      setTimeout(() => setView((v) => (v === 'curves' ? 'solid' : v)), 2500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="name">
      <div className="wrap hero-grid">
        <h1 id="name">Tracy-Phyron <span className="fade">Jinor</span></h1>

        <div className="hero-mark">
          <Monogram view={view} />
          <div className="lenses" role="group" aria-label="Redraw the monogram by interest">
            {interests.map((i) => (
              <button key={i.id} type="button" aria-pressed={view === i.id}
                onClick={() => setView(view === i.id ? 'solid' : i.id)}>
                {i.short}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-copy">
          <p className="hero-line">{hero.line[0]} <em>{hero.line[1]}</em></p>
          <p>{hero.intro}</p>
          <div className="actions">
            <a className="button" href="#work">Explore my work <Arrow down /></a>
            <a className="button quiet" href="#contact">Get in touch</a>
            <span className="socials">
              <a href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><GitHubIcon /></a>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><LinkedInIcon /></a>
            </span>
          </div>
        </div>
      </div>
      <Sweep />
    </section>
  );
}

/* The long line that carries one section into the next. */
export function Sweep({ flip }) {
  return (
    <svg className={flip ? 'sweep flip' : 'sweep'} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path className="sweep-fill" d="M0 96C420 132 900 104 1440 6V120H0Z" />
      <path className="sweep-line" d="M0 96C420 132 900 104 1440 6" />
    </svg>
  );
}
