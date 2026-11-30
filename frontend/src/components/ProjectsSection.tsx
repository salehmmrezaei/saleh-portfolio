import { ContentMessage } from './ContentMessage';
import { ArrowIcon, HomeButton } from './Icons';
import { useRef } from 'react';
import type { ContentStatus } from '../hooks/usePortfolioData';
import type { Project } from '../types';
import { slugify } from '../data/projects';

export function ProjectsSection({ projects, status, onBackHome }: { projects: Project[]; status: ContentStatus; onBackHome: () => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const move = (direction: number) => rail.current?.scrollBy({ left: direction * (rail.current.clientWidth * .78), behavior: 'smooth' });

  return (
    <section className="content-section projects-section snap-section" id="projects">
      <div className="section-heading"><p className="eyebrow">SELECTED WORK</p><h2>Projects</h2></div>
      <ContentMessage status={status} label="projects" count={projects.length} />
      <div className="project-carousel">
        <div className="project-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous project"><ArrowIcon direction="left" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next project"><ArrowIcon /></button>
        </div>
        <div className="project-rail" ref={rail} tabIndex={0} aria-label="Projects">
          {projects.map((project, index) => 
          <a className="project-card" key={project.id} href={`/projects/${slugify(project.name)}`} aria-label={`View ${project.name} project`}>
            <div>
              <div className="project-card-topline">
                <p className="project-number">{String(index + 1).padStart(2, '0')}</p>
                {project.status && <span className="project-status">{project.status}</span>}
              </div>
              <h3>{project.name}</h3>
              {project.status && <p className="project-card-category">{project.category} · {project.year}</p>}
              <p>{project.description[0]}</p>
            </div>
            <div className="project-footer">
              <div className="tags">{project.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              <span className="project-cta">View project</span>
            </div>
          </a>)}
        </div>
      </div>
      <HomeButton onClick={onBackHome} />
    </section>
  );
}
