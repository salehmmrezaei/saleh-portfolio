import type { ProjectDetails } from '../data/projects';
import { NotebookGallery } from './NotebookGallery';
import '../styles/journal.css';

export function EngineeringJournal({ details }: { details: ProjectDetails }) {
  const { approach, notebook, exploration, roadmap } = details;

  return (
    <>
      {approach && (
        <section className="project-detail-section journal-approach" id="engineering-approach" aria-labelledby="approach-heading">
          <h2 id="approach-heading">My engineering approach</h2>
          <p className="journal-description">{approach.description}</p>
          <ol className="journal-process">
            {approach.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <blockquote className="journal-philosophy">{approach.philosophy}</blockquote>
        </section>
      )}

      {notebook && (
        <section className="project-detail-section journal-notebook" id="engineering-notebook" aria-labelledby="notebook-heading">
          <p className="journal-label">{notebook.subtitle}</p>
          <h2 id="notebook-heading">{notebook.title}</h2>
          <p className="journal-description">{notebook.description}</p>
          <NotebookGallery items={notebook.items} documents={notebook.documents} />
        </section>
      )}

      {exploration && (
        <section className="project-detail-section journal-exploration" aria-labelledby="exploration-heading">
          <h2 id="exploration-heading">Engineering exploration</h2>
          <p className="journal-description">The questions shaping my current design work.</p>
          <ul className="journal-questions">
            {exploration.questions.map((question) => <li key={question}>{question}</li>)}
          </ul>
          <blockquote className="journal-principle">{exploration.principle}</blockquote>
          <p className="journal-caption">The intended platform supports application preparation and human review. Lending decisions remain with authorized professionals.</p>
        </section>
      )}

      {roadmap && (
        <section className="project-detail-section journal-journey" id="development-journey" aria-labelledby="journey-heading">
          <h2 id="journey-heading">Development journey</h2>
          <div className="journal-roadmap">
            <div className="journal-roadmap-current">
              <h3>Current focus</h3>
              <ul>{roadmap.current.map((step) => <li key={step}>{step}</li>)}</ul>
            </div>
            <div className="journal-roadmap-upcoming">
              <h3>Upcoming phases</h3>
              <ol>{roadmap.upcoming.map((step) => <li key={step}>{step}</li>)}</ol>
            </div>
          </div>
          <p className="journal-description journal-evolving-note">{roadmap.note}</p>
        </section>
      )}
    </>
  );
}
