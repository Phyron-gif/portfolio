import { background, jobs, otherExperience, skills } from '../data/site.js';
import { Sweep } from './Hero.jsx';

export default function Experience() {
  return (
    <section className="experience" id="experience" aria-labelledby="exp-title">
      <Sweep flip />
      <div className="wrap">
        <h2 id="exp-title">Experience</h2>
        {jobs.map((job) => (
          <article className="job" key={job.org}>
            <p className="job-dates">{job.dates[0]} <span>to {job.dates[1]}</span></p>
            <div>
              <h3>{job.title}</h3>
              <p className="job-org">{job.org}</p>
              <p>{job.text}</p>
            </div>
          </article>
        ))}
        <h3 className="other-title">Through projects and study</h3>
        <ul className="roles">
          {otherExperience.map((r) => (
            <li key={r.where}><h4>{r.role}</h4><p className="job-org">{r.where}</p><p>{r.text}</p></li>
          ))}
        </ul>
        <h3 className="other-title">Education and activities</h3>
        <div className="background">
          {background.map(([group, items]) => (
            <section key={group} aria-label={group}>
              <p className="group">{group}</p>
              <ul>
                {items.map(([name, detail, dates]) => (
                  <li key={name}><h4>{name}</h4>{detail && <p>{detail}</p>}<p className="dates">{dates}</p></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <h2 className="skills-title">Technical skills</h2>
        <dl className="skills">
          {skills.map(([group, list]) => (
            <div key={group}><dt>{group}</dt>{list.map((s) => <dd key={s}>{s}</dd>)}</div>
          ))}
        </dl>
      </div>
    </section>
  );
}
