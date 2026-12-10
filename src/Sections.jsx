import React from 'react'
import { academics, achievements, goals, interests, photography, person } from './data'
import { Heading, Photo, Tags } from './ui'

export function Education() {
  return <section className="section wrap" id="education">
    <Heading label="04 / EDUCATION" title="Learning. Building. Evolving." />
    <article className="timeline education" data-reveal>
      <div><p className="year">{person.graduation}</p><p className="eyebrow">Expected graduation</p></div>
      <div><h3>{person.university}</h3><p className="role">{person.degree}</p><p>{person.specialization} specialization</p><p>My engineering journey focuses on computer science fundamentals, software development, cloud computing, practical experimentation and understanding how modern technology systems work.</p><Tags items={academics} /></div>
    </article>
  </section>
}
export function Achievements() {
  if (!achievements.length) return null
  return <section className="section wrap" id="achievements"><Heading label="ACHIEVEMENTS" title="Milestones." /><ul className="details-list">{achievements.map(item => <li key={item.title}><strong>{item.title}</strong>{item.description && <p>{item.description}</p>}</li>)}</ul></section>
}
export function Interests() {
  return <section className="section wrap" id="interests">
    <Heading label="08 / BEYOND CODE" title="There is more to me than code.">Technology is an important part of my life, but creativity, curiosity and personal experiences are equally important to who I am.</Heading>
    {photography.length > 0 && <div className="gallery filmstrip" tabIndex={0} aria-label="Personal photography">{photography.map(image => <figure key={image.src}><Photo image={image} />{image.caption && <figcaption>{image.caption}</figcaption>}</figure>)}</div>}
    <dl className="interest-list">{interests.map(([name, text]) => <div key={name} data-reveal><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
  </section>
}
export function Goals() {
  return <section className="section goals" id="goals"><div className="wrap">
    <Heading label="09 / WHAT’S NEXT" title="The journey is just beginning." />
    <div className="body-copy">{goals.map(text => <p key={text} data-reveal>{text}</p>)}</div>
  </div></section>
}
