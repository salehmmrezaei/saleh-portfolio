import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { NotebookGallery, type NotebookItem } from './NotebookGallery';

const notes: NotebookItem[] = [
  {
    id: 'requirements',
    src: '/test-fixtures/requirements.jpg',
    title: 'Requirements analysis',
    description: 'Exploring document requirements and missing information.',
    category: 'Requirements Engineering',
    alt: 'Test photograph of a handwritten requirements page.',
    width: 2000,
    height: 3000,
  },
  {
    id: 'system-design',
    src: '/test-fixtures/system-design.jpg',
    title: 'System design questions',
    description: 'Exploring boundaries between AI and workflow control.',
    category: 'System Design',
    alt: 'Test photograph of a system design sketch.',
  },
];

afterEach(() => cleanup());

describe('NotebookGallery', () => {
  it('shows an honest empty notebook without images or invented documents', () => {
    render(<NotebookGallery items={[]} />);

    expect(screen.getByText('Notebook photographs to follow')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Filter notebook by category' })).not.toBeInTheDocument();
  });

  it('filters real entries by category while preserving supplied image proportions', async () => {
    const user = userEvent.setup();
    render(<NotebookGallery items={notes} />);

    const photo = screen.getByRole('img', { name: notes[0].alt });
    expect(photo).toHaveAttribute('width', '2000');
    expect(photo).toHaveAttribute('height', '3000');
    expect(photo).toHaveAttribute('loading', 'lazy');

    await user.click(screen.getByRole('button', { name: 'System Design' }));
    expect(screen.queryByRole('button', { name: 'Open Requirements analysis' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open System design questions' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'System Design' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: 'All notes' }));
    expect(screen.getByRole('button', { name: 'Open Requirements analysis' })).toBeInTheDocument();
  });

  it('opens an accessible viewer, navigates with keys, zooms, and restores focus on Escape', async () => {
    const user = userEvent.setup();
    render(<NotebookGallery items={notes} />);
    const opener = screen.getByRole('button', { name: 'Open Requirements analysis' });
    await user.click(opener);

    const viewer = screen.getByRole('dialog', { name: 'Requirements analysis' });
    expect(viewer).toHaveAttribute('aria-modal', 'true');
    expect(viewer).toHaveAccessibleDescription(notes[0].description);
    expect(within(viewer).getByRole('button', { name: 'Close notebook viewer' })).toHaveFocus();
    expect(document.body).toHaveStyle({ overflow: 'hidden' });
    expect(within(viewer).getByRole('link', { name: /Open original/ })).toHaveAttribute('href', notes[0].src);

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('dialog', { name: 'System design questions' })).toBeInTheDocument();
    expect(within(viewer).getByText('2 / 2')).toBeInTheDocument();
    await user.click(within(viewer).getByRole('button', { name: 'Zoom in' }));
    expect(within(viewer).getByRole('button', { name: 'Fit photograph to screen' })).toHaveTextContent('150%');
    expect(viewer.querySelector('.notebook-viewer-plane')).toHaveStyle({ width: '150%', height: '150%' });
    await user.click(within(viewer).getByRole('button', { name: 'Fit photograph to screen' }));
    expect(viewer.querySelector('.notebook-viewer-plane')).toHaveStyle({ width: '100%', height: '100%' });

    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('dialog', { name: 'Requirements analysis' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
    expect(document.body.style.overflow).toBe('');
  });

  it('contains keyboard focus and supports previous/next buttons and bounded zoom', async () => {
    const user = userEvent.setup();
    render(<NotebookGallery items={notes} />);
    await user.click(screen.getByRole('button', { name: 'Open Requirements analysis' }));
    const viewer = screen.getByRole('dialog');
    const last = within(viewer).getByRole('button', { name: 'Next photograph' });
    last.focus();
    await user.tab();
    expect(within(viewer).getByRole('button', { name: 'Fit photograph to screen' })).toHaveFocus();
    await user.tab({ shift: true });
    expect(last).toHaveFocus();

    await user.click(within(viewer).getByRole('button', { name: 'Previous photograph' }));
    expect(viewer).toHaveAccessibleName('System design questions');
    await user.click(within(viewer).getByRole('button', { name: 'Next photograph' }));
    expect(viewer).toHaveAccessibleName('Requirements analysis');

    await user.keyboard('++++++');
    expect(within(viewer).getByRole('button', { name: 'Zoom in' })).toBeDisabled();
    expect(within(viewer).getByRole('button', { name: 'Fit photograph to screen' })).toHaveTextContent('300%');
    await user.keyboard('------');
    expect(within(viewer).getByRole('button', { name: 'Zoom out' })).toBeDisabled();
    await user.click(within(viewer).getByRole('button', { name: 'Close notebook viewer' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('handles unavailable photographs without broken image elements', async () => {
    const user = userEvent.setup();
    render(<NotebookGallery items={notes} />);
    fireEvent.error(screen.getByRole('img', { name: notes[0].alt }));
    expect(screen.getByText('Photograph unavailable')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Open Requirements analysis' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Open System design questions' }));
    const viewer = screen.getByRole('dialog');
    fireEvent.error(within(viewer).getByRole('img'));
    expect(within(viewer).getByRole('status')).toHaveTextContent('This photograph could not be loaded.');
    expect(within(viewer).queryByRole('img')).not.toBeInTheDocument();
    expect(within(viewer).queryByRole('link', { name: /Open original/ })).not.toBeInTheDocument();
  });

  it('preserves browser shortcuts using modifier keys', async () => {
    const user = userEvent.setup();
    render(<NotebookGallery items={notes} />);
    await user.click(screen.getByRole('button', { name: 'Open Requirements analysis' }));
    const viewer = screen.getByRole('dialog');
    await user.click(within(viewer).getByRole('button', { name: 'Zoom in' }));

    for (const modifier of ['ctrlKey', 'metaKey', 'altKey']) {
      for (const key of ['+', '=', '-', '0']) {
        const shortcut = new KeyboardEvent('keydown', { key, [modifier]: true, bubbles: true, cancelable: true });
        fireEvent(viewer, shortcut);
        expect(shortcut.defaultPrevented).toBe(false);
        expect(within(viewer).getByRole('button', { name: 'Fit photograph to screen' })).toHaveTextContent('150%');
      }
    }
  });

  it('allows native arrow-key panning when the zoomed photograph has focus', async () => {
    const user = userEvent.setup();
    render(<NotebookGallery items={notes} />);
    await user.click(screen.getByRole('button', { name: 'Open Requirements analysis' }));
    const viewer = screen.getByRole('dialog');
    await user.click(within(viewer).getByRole('button', { name: 'Zoom in' }));
    const photograph = within(viewer).getByLabelText('Photograph; scroll to inspect when zoomed');
    photograph.focus();

    for (const key of ['ArrowLeft', 'ArrowRight']) {
      const pan = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      fireEvent(photograph, pan);
      expect(pan.defaultPrevented).toBe(false);
      expect(viewer).toHaveAccessibleName('Requirements analysis');
    }
    expect(within(viewer).getByText(/use arrow keys or scroll to pan/)).toBeInTheDocument();

    await user.click(within(viewer).getByRole('button', { name: 'Next photograph' }));
    expect(viewer).toHaveAccessibleName('System design questions');
    photograph.focus();
    await user.keyboard('{ArrowLeft}');
    expect(viewer).toHaveAccessibleName('Requirements analysis');
  });

  it('renders selected documents only when supplied', () => {
    render(<NotebookGallery items={[]} documents={[{ id: 'design', title: 'Selected design notes', url: '/notes/design.pdf', description: 'A supplied document.' }]} />);
    expect(screen.getByRole('link', { name: /Selected design notes/ })).toHaveAttribute('href', '/notes/design.pdf');
    expect(screen.getByRole('link', { name: /Selected design notes/ })).toHaveAttribute('target', '_blank');
  });
});
