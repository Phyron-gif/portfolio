import { useState } from 'react';
import { contact, person } from '../data/site.js';
import { Arrow } from './ui.jsx';
import { MonogramSmall } from './Monogram.jsx';

const bare = (url) => url.replace(/^https:\/\/(www\.)?/, '');

export default function Contact() {
  const [note, setNote] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setNote('Copied');
    } catch {
      setNote('Select the address to copy it');
    }
    setTimeout(() => setNote(''), 2500);
  };

  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title">{contact.title[0]} <span className="fade">{contact.title[1]}</span></h2>
        <div className="contact-main">
          <p>{contact.text}</p>
          <div className="actions">
            <a className="button" href={`mailto:${person.email}`}>Email me <Arrow /></a>
            <button className="button quiet" type="button" onClick={copy}>Copy address</button>
            <span className="copied" role="status">{note}</span>
          </div>
        </div>
        <dl className="contact-list">
          <div><dt>Email</dt><dd><a href={`mailto:${person.email}`}>{person.email}</a></dd></div>
          <div><dt>Academic email</dt><dd><a href={`mailto:${person.academicEmail}`}>{person.academicEmail}</a></dd></div>
          <div><dt>LinkedIn</dt><dd><a href={person.linkedin} target="_blank" rel="noopener noreferrer">{bare(person.linkedin)}</a></dd></div>
          <div><dt>GitHub</dt><dd><a href={person.github} target="_blank" rel="noopener noreferrer">{bare(person.github)}</a></dd></div>
        </dl>
        <div className="colophon">
          <a href="#top" aria-label="Back to top"><MonogramSmall /></a>
          <p>{person.name}, Ashesi University, Ghana</p>
        </div>
      </div>
    </footer>
  );
}
