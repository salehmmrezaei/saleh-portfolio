import { projectDetails, slugify, type ChallengeCaseStudy, type PipelineStage, type ProjectDetails } from '../data/projects';
import type { Project } from '../types';
import demoIcon from '../assets/demo.svg';
import { EngineeringJournal } from './EngineeringJournal';

interface ProjectDetailProps {
  project: Project;
  projectIndex: number;
  projects: Project[];
  onNavigate: (slug: string) => void;
  onBack: () => void;
}

export function ProjectDetail({ project, projectIndex, projects, onNavigate, onBack }: ProjectDetailProps) {
  const details = projectDetails[slugify(project.name)] ?? createFallback(project);
  const role = details.role ?? 'Project builder';
  const projectType = details.type ?? 'Personal Project';
  const coreStack = details.coreStack ?? project.skills;
  const previous = projects[(projectIndex - 1 + projects.length) % projects.length];
  const next = projects[(projectIndex + 1) % projects.length];
  const sourceCodeUrl = details.sourceCodeUrl ?? project.url;
  const isJournal = Boolean(details.notebook);

  return (
    <main className={`project-detail${isJournal ? ' project-detail--journal' : ''}`}>
      <div className="project-detail-nav">
        <button type="button" className="project-back" onClick={onBack}>← Back to projects</button>
        <div className="project-detail-nav-links">
          {sourceCodeUrl && <a
            className="project-nav-github"
            href={sourceCodeUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>Source Code</span>
            <span className="project-github-icon" aria-hidden="true" />
          </a>}
        </div>
      </div>
      <header className="project-detail-header">
        <div className="project-hero-topline">
          <p className="project-number">{String(projectIndex + 1).padStart(2, '0')}</p>
          <p className="eyebrow">{details.category} · {details.year}</p>
        </div>
        <h1>{project.name}</h1>
        {details.subtitle && <p className="project-subtitle">{details.subtitle}</p>}
        {details.status && (
          <p className="project-stage">
            <span className="project-status">{details.status}</span>
            {details.statusDetail && <span>{details.statusDetail}</span>}
          </p>
        )}
        <p className="project-lede">{details.overview}</p>
        {details.introduction && <div className="project-introduction">{details.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>}
        <div className="project-meta" aria-label="Project metadata">
          <div><span>Role</span><strong>{role}</strong></div>
          {!isJournal && <div><span>Core stack</span><strong>{coreStack.join(' · ')}</strong></div>}
          <div><span>Type</span><strong>{projectType}</strong></div>
          <div><span>Year</span><strong>{details.year}</strong></div>
        </div>
        {isJournal && (
          <div className="project-proposed-technologies">
            <p>{details.technologyNote ?? 'Technologies under consideration'}</p>
            <div className="tags" aria-label="Proposed technologies">{coreStack.map((technology) => <span key={technology}>{technology}</span>)}</div>
          </div>
        )}
        <div className="project-actions">
          {sourceCodeUrl && <a
            className="project-github"
            href={sourceCodeUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span className="project-github-label">{isJournal ? 'View project on GitHub' : 'View source on GitHub'}</span>
            <span className="project-github-icon" aria-hidden="true" />
          </a>}
          {details.liveDemoUrl && (
            <a
              className="project-github"
              href={details.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="project-github-label">Visit Live Demo</span>
              <img className="project-demo-icon" src={demoIcon} alt="" width="28" height="28" />
            </a>
          )}
        </div>
        {details.liveDemoUrl && details.liveDemoNote && (
          <p className="project-demo-note">{details.liveDemoNote}</p>
        )}
        {isJournal && (
          <nav className="journal-contents" aria-label="Case study sections">
            <a href="#engineering-approach">My approach</a>
            <a href="#engineering-notebook">The notebook</a>
            <a href="#development-journey">Development journey</a>
          </nav>
        )}
      </header>

      <div className="project-detail-layout">
        <div className="project-detail-body">
          <section className="project-detail-section project-text-section">
            <h2>{details.objectives ? 'The business problem' : 'The problem'}</h2>
            <p>{details.problem}</p>
            {details.objectives && (
              <div className="project-objectives">
                <p className="journal-label">Intended objectives</p>
                <ul>{details.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul>
                <p className="journal-caption">Project objectives; outcomes have not yet been measured.</p>
              </div>
            )}
          </section>
          <EngineeringJournal details={details} />
          {details.pipeline && <section className="project-detail-section" aria-labelledby="pipeline-heading">
            <h2 id="pipeline-heading">Architecture / pipeline</h2>
            <ol className="project-pipeline">
              {isPipelineStage(details.pipeline)
                ? details.pipeline.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step.title}</strong><p>{step.description}</p></li>)
                : details.pipeline.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong></li>)}
            </ol>
          </section>}
          {details.stack && <section className="project-detail-section" aria-labelledby="stack-heading">
            <h2 id="stack-heading">Tech stack</h2>
            <div className="stack-groups">
              {Object.entries(details.stack).map(([group, stackGroup]) => (
                <div className="stack-group" key={group}>
                  <h3>{group}</h3>
                  <p>{stackGroup.role}</p>
                  <div className="tags">{stackGroup.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                </div>
              ))}
            </div>
          </section>}
          {details.challenges && <section className="project-detail-section" aria-labelledby="challenge-heading">
            <h2 id="challenge-heading">Key challenges</h2>
            {isChallengeCaseStudy(details.challenges) ? (
              <div className="challenge-grid">
                {details.challenges.map((challenge, index) => (
                  <article className="challenge-card" key={challenge.title}>
                    <span className="challenge-number">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{challenge.title}</h3>
                    <div><strong>Problem</strong><p>{challenge.problem}</p></div>
                    <div><strong>Approach</strong><p>{challenge.approach}</p></div>
                  </article>
                ))}
              </div>
            ) : (
              <ul>{details.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}</ul>
            )}
          </section>}
          {details.outcomes && <section className="project-detail-section" aria-labelledby="outcome-heading">
            <h2 id="outcome-heading">Outcomes</h2>
            <ul>{details.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
          </section>}
        </div>
      </div>

    <nav className="project-pagination" aria-label="Project navigation">
      <button
        className="project-pagination-link project-pagination-previous"
        type="button"
        aria-label={`Previous project: ${previous.name}`}
        onClick={() => onNavigate(slugify(previous.name))}
      >
        <span
          className="project-pagination-icon project-pagination-icon-previous"
          aria-hidden="true"
        />

        <span>
          <small>Previous project</small>
          {previous.name}
        </span>
      </button>

      <button
        className="project-pagination-link project-pagination-next"
        type="button"
        aria-label={`Next project: ${next.name}`}
        onClick={() => onNavigate(slugify(next.name))}
      >
        <span>
          <small>Next project</small>
          {next.name}
        </span>

        <span
          className="project-pagination-icon project-pagination-icon-next"
          aria-hidden="true"
        />
      </button>
    </nav>
    </main>
  );
}

function isChallengeCaseStudy(challenges: NonNullable<ProjectDetails['challenges']>): challenges is ChallengeCaseStudy[] {
  return challenges.length > 0 && typeof challenges[0] !== 'string';
}

function isPipelineStage(pipeline: NonNullable<ProjectDetails['pipeline']>): pipeline is PipelineStage[] {
  return pipeline.length > 0 && typeof pipeline[0] !== 'string';
}

function createFallback(project: Project): ProjectDetails {
  return {
    slug: slugify(project.name),
    category: 'Engineering project',
    year: '2026',
    overview: project.description[0],
    problem: 'A practical engineering problem addressed through a focused implementation.',
    pipeline: project.description.slice(1),
    stack: { Technologies: { technologies: project.skills, role: 'Core project technologies' } },
    challenges: [],
    outcomes: project.description.slice(1),
  };
}
