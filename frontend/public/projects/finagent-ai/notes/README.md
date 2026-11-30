# FinAgent AI engineering notebook

This directory contains eight original notebook photographs supplied by Saleh, copied without changing the images. Their captions describe design work and exploration, not implemented features. The undated pages are shown in numeric notebook order; no dates have been inferred.

| File | Notebook content |
| --- | --- |
| `finagent-1.jpeg` | Business problem, objectives and initial requirements |
| `finagent-2.jpeg` | Requirements, inputs and outputs |
| `finagent-3.jpeg` | Architectural principles and proposed layers |
| `finagent-4.jpeg` | Engineering principles and problem decomposition |
| `finagent-5.jpeg` | Deterministic software, agents and candidate responsibilities |
| `finagent-6.jpeg` | End-to-end workflow and model evaluation |
| `finagent-7.jpeg` | Agent memory, context management and controlled tool calls |
| `finagent-8.jpeg` | AWS services and a candidate reference architecture |

To add another genuine note:

1. Add the photograph here with a descriptive filename, for example `requirements-analysis.jpg`. Keep the original aspect ratio and enough resolution for the handwriting to be readable. Remove private customer, financial or personal information before making an asset public.
2. Add an item to `projectDetails['finagent-ai'].notebook.items` in `frontend/src/data/projects.ts`:

```ts
{
  id: 'requirements-analysis',
  src: '/projects/finagent-ai/notes/requirements-analysis.jpg',
  title: 'Requirements analysis',
  description: 'A short description of what this genuine note explores.',
  category: 'Requirements Engineering',
  alt: 'Describe the actual photograph and the key handwritten content.',
  // Optional: date: '2026-11-30', width: 2400, height: 3200,
}
```

The array determines the gallery and viewer order. Remove or reorder entries to curate the notebook; `category` values create filters automatically when there is more than one category. `date` is optional and should describe the actual note, never an invented milestone. Supply the photograph's real pixel `width` and `height` when known to reserve space while it loads. The viewer loads the same original image, supports keyboard navigation, and enlarges it up to three times the fitted view; use a high-resolution source.

Viewer controls: use left/right arrows to browse, `+`/`−` to zoom, `0` or **Fit** to reset, and **Esc** to close. While zoomed, Tab to the photograph and use the arrow keys or native scrolling to pan; **Previous** and **Next** remain available for browsing. Browser shortcuts using Ctrl, Command or Alt retain their normal behavior.

Selected PDFs can be placed here and linked through the optional `notebook.documents` array:

```ts
{
  id: 'design-notes',
  title: 'Selected design notes',
  description: 'A short description of the supplied document.',
  url: '/projects/finagent-ai/notes/design-notes.pdf',
}
```

Use only real, supplied assets. Until the arrays contain genuine material, the page shows an intentional empty notebook and no document links.
