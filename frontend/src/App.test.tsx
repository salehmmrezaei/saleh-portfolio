import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  Object.defineProperty(HTMLElement.prototype, 'scrollTo', { value: vi.fn(), configurable: true });
});

afterEach(() => {
  cleanup();
  window.history.replaceState({}, '', '/');
  vi.restoreAllMocks();
});

describe('project navigation', () => {
  it.each(['/projects/finagent-ai', '/projects/finagent-ai/'])('opens FinAgent directly at %s', (path) => {
    window.history.replaceState({}, '', path);
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'FinAgent AI' })).toBeInTheDocument();
    expect(document.title).toBe('FinAgent AI | Saleh Rezaei');
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://salehmmrezaei.com/projects/finagent-ai');

    fireEvent.click(screen.getByRole('button', { name: 'Next project: MediFlow AI' }));
    expect(window.location.pathname).toBe('/projects/mediflow-ai');
    expect(screen.getByRole('heading', { level: 1, name: 'MediFlow AI' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Visit Live Demo' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Previous project: FinAgent AI' }));
    expect(screen.getByRole('heading', { level: 1, name: 'FinAgent AI' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Visit Live Demo' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Back to projects/ }));
    expect(window.location.hash).toBe('#projects');
    const projectRail = screen.getByLabelText('Projects');
    const firstProject = within(projectRail).getAllByRole('link')[0];
    expect(firstProject).toHaveAttribute('href', '/projects/finagent-ai');
    expect(within(firstProject).getByText('In Development')).toBeInTheDocument();
  });

  it('updates project content and metadata on a browser history event', () => {
    window.history.replaceState({}, '', '/projects/mediflow-ai');
    render(<App />);
    window.history.replaceState({}, '', '/projects/finagent-ai/');
    fireEvent.popState(window);
    expect(screen.getByRole('heading', { level: 1, name: 'FinAgent AI' })).toBeInTheDocument();
    expect(document.title).toBe('FinAgent AI | Saleh Rezaei');
  });
});
