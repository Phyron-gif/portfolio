import { otherWork, projects } from '../data/site.js';
import { art } from '../art/index.js';
import { ProjectLink, Value } from './ui.jsx';

/*
  Layouts (styled in styles/work.css):
    lead    wide artwork with the text beside it
    number  one large number leads
    panel   filled lilac panel
    half    sits side by side with the next `half`
*/
function Project({ project: p }) {
  const Art = art[p.art];
  return (
    <article className={`project ${p.layout}`} aria-labelledby={`${p.id}-name`}>
      <div className="project-art"><Art /></div>
      <div className="project-text">
        <p className="status" data-status={p.status}>
          {p.status}{p.statusNote && <span>{p.statusNote}</span>}
        </p>
        <h3 id={`${p.id}-name`}>{p.name}</h3>
        <p className="summary">{p.summary}</p>
        {p.figure && (
          <p className="figure"><span>{p.figure.prefix}</span> <strong>{p.figure.value}</strong> <span>{p.figure.label}</span></p>
        )}
        <dl>
          <div><dt>Role</dt><dd><Value>{p.role}</Value>{p.contribution && <span className="contribution">{p.contribution}</span>}</dd></div>
          <div><dt>Built with</dt><dd><Value>{p.tech}</Value></dd></div>
        </dl>
        <ProjectLink link={p.link} name={p.name} />
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="work-head">
          <h2 id="work-title">Selected projects</h2>
          <p>Projects drawn with dashed lines are still being made.</p>
        </header>
        <div className="gallery">
          {projects.map((p) => <Project key={p.id} project={p} />)}
        </div>
        <h3 className="other-title">Other work</h3>
        <ul className="other">
          {otherWork.map((o) => (
            <li key={o.name}>
              <h4>{o.name}</h4>
              <p>{o.text}</p>
              <span>{o.tag}</span>
              {o.link && <ProjectLink link={o.link} name={o.name} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
