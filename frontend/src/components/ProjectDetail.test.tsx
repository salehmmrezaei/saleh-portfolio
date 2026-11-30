import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { projects } from '../data/portfolio';
import { projectDetails, slugify } from '../data/projects';
import { ProjectDetail } from './ProjectDetail';

afterEach(cleanup);

describe('ProjectDetail', () => {
  it('presents FinAgent as a design journal with proposed technologies and future phases', () => {
    render(<ProjectDetail project={projects[0]} projectIndex={0} projects={projects} onNavigate={vi.fn()} onBack={vi.fn()} />);

    expect(screen.getByRole('heading', { level: 1, name: 'FinAgent AI' })).toBeInTheDocument();
    expect(screen.getByText('In Development')).toBeInTheDocument();
    expect(screen.getByText('System Design & Architecture')).toBeInTheDocument();
    expect(screen.getByText('Proposed direction · under evaluation')).toBeInTheDocument();
    for (const section of ['The business problem', 'My engineering approach', 'Behind the Architecture', 'Engineering exploration', 'Development journey']) {
      expect(screen.getByRole('heading', { name: section })).toBeInTheDocument();
    }
    expect(screen.getByText('Current focus')).toBeInTheDocument();
    expect(screen.getByText('Upcoming phases')).toBeInTheDocument();
    expect(screen.getByText(/outcomes have not yet been measured/)).toBeInTheDocument();
    expect(screen.getByText(/Lending decisions remain with authorized professionals/)).toBeInTheDocument();
    expect(screen.queryByText('Notebook photographs to follow')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open Business problem & project requirements' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open Exploring an AWS architecture' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Filter notebook by category' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View project on GitHub' })).toHaveAttribute('href', 'https://github.com/salehmmrezaei/finagent-ai');
    expect(screen.queryByRole('link', { name: 'Visit Live Demo' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Outcomes' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Tech stack' })).not.toBeInTheDocument();
    expect(document.querySelectorAll('.notebook-gallery img')).toHaveLength(8);
  });

  it.each(projects.slice(1))('preserves the existing case study and source link for $name', (project) => {
    render(<ProjectDetail project={project} projectIndex={projects.indexOf(project)} projects={projects} onNavigate={vi.fn()} onBack={vi.fn()} />);

    const details = projectDetails[slugify(project.name)];
    expect(screen.getByRole('heading', { level: 1, name: project.name })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Architecture / pipeline' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Tech stack' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Outcomes' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View source on GitHub' })).toHaveAttribute('href', project.url);
    expect(screen.queryByText('In Development')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Behind the Architecture' })).not.toBeInTheDocument();
    if (details.liveDemoUrl) {
      expect(screen.getByRole('link', { name: 'Visit Live Demo' })).toHaveAttribute('href', details.liveDemoUrl);
    }
  });

  it('omits source and demo controls when a project has no supplied links', () => {
    const project = { id: 100, name: 'Unpublished project', skills: [], description: ['Work in progress.'] };
    render(<ProjectDetail project={project} projectIndex={0} projects={[project]} onNavigate={vi.fn()} onBack={vi.fn()} />);
    expect(screen.queryByRole('link', { name: /source|GitHub|demo/i })).not.toBeInTheDocument();
  });
});
