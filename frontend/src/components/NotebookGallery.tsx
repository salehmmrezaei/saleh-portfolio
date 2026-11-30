import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import type { NotebookDocument, NotebookItem } from '../data/notebook';
import '../styles/notebook.css';

export type { NotebookDocument, NotebookItem } from '../data/notebook';

interface NotebookGalleryProps {
  items: NotebookItem[];
  documents?: NotebookDocument[];
}

export function NotebookGallery({ items, documents = [] }: NotebookGalleryProps) {
  const [category, setCategory] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [unavailable, setUnavailable] = useState<Set<string>>(() => new Set());
  const categories = [...new Set(items.map((item) => item.category))];
  const visibleItems = category === null ? items : items.filter((item) => item.category === category);

  return (
    <div className="notebook-gallery">
      {items.length === 0 ? (
        <div className="notebook-empty">
          <span className="notebook-kicker">The work behind the work</span>
          <p className="notebook-empty-title">A place for the working notes.</p>
          <p>Original handwritten notes, architectural sketches and selected design documents will be shared here as the project develops.</p>
          <span className="notebook-empty-label">Notebook photographs to follow</span>
        </div>
      ) : (
        <>
          {categories.length > 1 && (
            <div className="notebook-filters" role="group" aria-label="Filter notebook by category">
              <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)}>All notes</button>
              {categories.map((name) => (
                <button type="button" key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>{name}</button>
              ))}
            </div>
          )}
          <div className="notebook-grid">
            {visibleItems.map((item, index) => (
              <figure className="notebook-card" key={item.id}>
                <button
                  type="button"
                  className="notebook-open"
                  aria-label={`Open ${item.title}`}
                  disabled={unavailable.has(item.id)}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="notebook-image-wrap">
                    {unavailable.has(item.id) ? (
                      <span className="notebook-image-unavailable">Photograph unavailable</span>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        decoding="async"
                        onError={() => setUnavailable((previous) => new Set(previous).add(item.id))}
                      />
                    )}
                    {!unavailable.has(item.id) && <span className="notebook-enlarge">Enlarge photograph</span>}
                  </span>
                  <span className="notebook-card-copy">
                    <span className="notebook-card-category">{item.category}</span>
                    <strong>{item.title}</strong>
                    <span className="notebook-card-description">{item.description}</span>
                    {item.date && <time dateTime={item.date}>{formatDate(item.date)}</time>}
                  </span>
                </button>
              </figure>
            ))}
          </div>
          <p className="notebook-gallery-hint">Open a photograph to explore the details.</p>
        </>
      )}
      {documents.length > 0 && (
        <div className="notebook-documents" aria-label="Selected design documents">
          {documents.map((document) => (
            <a key={document.id} href={document.url} target="_blank" rel="noreferrer" className="notebook-document">
              <span className="notebook-document-type" aria-hidden="true">PDF</span>
              <span><strong>{document.title}</strong>{document.description && <span>{document.description}</span>}</span>
              <span className="notebook-document-action">Open document<span className="notebook-sr-only"> in a new tab</span></span>
            </a>
          ))}
        </div>
      )}
      {activeIndex !== null && createPortal(
        <NotebookViewer items={visibleItems} initialIndex={activeIndex} onClose={() => setActiveIndex(null)} />,
        document.body,
      )}
    </div>
  );
}

function NotebookViewer({ items, initialIndex, onClose }: { items: NotebookItem[]; initialIndex: number; onClose: () => void }) {
  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [imageFailed, setImageFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const item = items[index];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (typeof element.showModal === 'function') element.showModal();
    else element.setAttribute('open', '');
    closeButton.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (typeof element.close === 'function' && element.open) element.close();
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, []);

  const navigate = (direction: number) => {
    setIndex((previous) => (previous + direction + items.length) % items.length);
    setZoom(1);
    setImageFailed(false);
    if (stage.current) {
      stage.current.scrollLeft = 0;
      stage.current.scrollTop = 0;
    }
  };

  const changeZoom = (delta: number) => setZoom((previous) => Math.max(1, Math.min(3, previous + delta)));

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (zoom > 1 && event.target === stage.current && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowLeft' && items.length > 1) {
      event.preventDefault();
      navigate(-1);
    } else if (event.key === 'ArrowRight' && items.length > 1) {
      event.preventDefault();
      navigate(1);
    } else if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      changeZoom(0.5);
    } else if (event.key === '-') {
      event.preventDefault();
      changeZoom(-0.5);
    } else if (event.key === '0') {
      event.preventDefault();
      setZoom(1);
    } else if (event.key === 'Tab') {
      const focusable = dialog.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex="0"]');
      const first = focusable?.[0];
      const last = focusable?.[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  };

  return (
    <dialog
      ref={dialog}
      className="notebook-viewer"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onKeyDown={onKeyDown}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
    >
      <div className="notebook-viewer-toolbar">
        <span className="notebook-viewer-count" aria-live="polite">{index + 1} / {items.length}</span>
        <div className="notebook-viewer-zoom" role="group" aria-label="Image zoom">
          <button type="button" onClick={() => changeZoom(-0.5)} disabled={zoom === 1} aria-label="Zoom out">−</button>
          <button type="button" onClick={() => setZoom(1)} aria-label="Fit photograph to screen">{zoom === 1 ? 'Fit' : `${Math.round(zoom * 100)}%`}</button>
          <button type="button" onClick={() => changeZoom(0.5)} disabled={zoom === 3} aria-label="Zoom in">+</button>
        </div>
        <button type="button" ref={closeButton} className="notebook-viewer-close" onClick={onClose} aria-label="Close notebook viewer">Close<span aria-hidden="true">×</span></button>
      </div>
      <div ref={stage} className="notebook-viewer-stage" tabIndex={0} aria-label="Photograph; scroll to inspect when zoomed">
        {imageFailed ? (
          <p className="notebook-viewer-error" role="status">This photograph could not be loaded. You can continue browsing the notebook.</p>
        ) : (
          <div className="notebook-viewer-plane" style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}>
            <img key={item.id} src={item.src} alt={item.alt} onError={() => setImageFailed(true)} />
          </div>
        )}
      </div>
      <div className="notebook-viewer-caption" aria-live="polite">
        <div>
          <span className="notebook-card-category">{item.category}{item.date && <> · <time dateTime={item.date}>{formatDate(item.date)}</time></>}</span>
          <h3 id={titleId}>{item.title}</h3>
          <p id={descriptionId}>{item.description}</p>
        </div>
        {!imageFailed && <a href={item.src} target="_blank" rel="noreferrer">Open original<span className="notebook-sr-only"> photograph in a new tab</span></a>}
      </div>
      <div className="notebook-viewer-footer">
        {items.length > 1 && <button type="button" onClick={() => navigate(-1)} aria-label="Previous photograph">Previous</button>}
        <p>{zoom > 1 ? 'Tab to the photograph; use arrow keys or scroll to pan · Esc to close' : 'Left / right to browse · + / − to zoom · Esc to close'}</p>
        {items.length > 1 && <button type="button" onClick={() => navigate(1)} aria-label="Next photograph">Next</button>}
      </div>
    </dialog>
  );
}

function formatDate(date: string) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? date : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(parsed);
}
