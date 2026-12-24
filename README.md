# DocStudio

**A TypeScript library for dynamic PDF generation and React PDF template design.**

DocStudio is a JSON-based PDF template engine: applications define reusable document templates as structured JSON, supply their own data, and DocStudio compiles and renders the result to HTML, browser print output or a PDF. It works as a React PDF generator with an optional visual PDF template designer, or as a plain TypeScript PDF library with no UI at all.

It is not limited to one kind of document. Invoices, receipts, certificates, forms, labels, statements, clinical reports and any other structured document are expressed as templates, so the same dynamic PDF generation pipeline produces all of them.

## Installation

```bash
npm install docstudio
```

Requirements:

- Node 20.19 or later. ESM only.
- `docstudio/designer` (the React PDF template designer) needs `react` and `react-dom` 18 or later, and `@dnd-kit/core` 6.3.1 or later (peer dependencies).
- `docstudio/server` (server-side PDF generation) needs `playwright` 1.50 or later, with Chromium installed (`npx playwright install chromium`).
- One runtime dependency, `@cfworker/json-schema`. No install scripts run.

## Basic usage

A template, application data, and a PDF service are all programmatic PDF generation needs: no file formats to learn, no template language beyond JSON.

```ts
import { compile } from 'docstudio/core';
import { createPdfService, launchPlaywright } from 'docstudio/server';

const template = {
  schemaVersion: '1.0.0',
  body: [{ id: 'greeting', type: 'text', content: ['Hello ', { path: 'name' }] }],
};

const data = { name: 'Ada' };

const compiled = compile({ template, data });
if (compiled.tree === undefined) throw new Error('the template did not compile');

const service = createPdfService({ launchBrowser: () => launchPlaywright() });
const result = await service.render({ rdt: compiled.tree });
if (result.ok) {
  // result.pdf is a Uint8Array containing the generated PDF
}
await service.close();
```

Only HTML output, with no PDF step, is one call:

```ts
import { renderDocument } from 'docstudio';

const result = renderDocument(template, data, { target: 'print' });
if (result.ok) {
  // result.html is ready to print or embed
}
```

## React and Next.js usage

`docstudio/designer` exports a React PDF template designer, `Designer`, that runs entirely in the browser:

```tsx
import { Designer } from 'docstudio/designer';

<Designer onSubmit={({ template, data }) => save(template, data)} />;
```

In a Next.js app, mount `Designer` in a client component (it uses browser APIs and local state). Producing an actual PDF is a server-side responsibility: `docstudio/server` requires Node and Playwright, so it never runs in the browser bundle. The usual shape is a Next.js API route or server action that calls `createPdfService` (shown above) and a client that requests it with `createPdfClient` from `docstudio/pdf`, or prints the rendered HTML directly with `printHtml` from the same module.

For a full template list, editor, component library and asset library wired to your own backend, `docstudio/app` provides `DocStudioApp` and a `defineConfig`/CLI pair; see [the CLI usage](#cli-usage) below.

## CLI usage

The package installs one binary, `docstudio`.

| Command          | Purpose                                                                                                                                                    | Example              |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `docstudio init` | Writes `docstudio.config.ts` in the current directory, with every `docstudio/app` default documented and ready to edit. Leaves an existing file untouched. | `npx docstudio init` |

`docstudio.config.ts` configures `docstudio/app`'s routes, header, buttons, sidebars and typography; see the comments it generates for the current default for each.

## Feature overview

| Feature                           | What it does                                                                                                          |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| JSON templates                    | Define a reusable PDF report template as plain JSON (`docstudio/core`)                                                |
| Dynamic data binding              | Populate template fields from application data at render time, with a safe declarative expression language, no `eval` |
| Text and styled runs              | Format text, including bold, italic and underlined runs within one text node                                          |
| Tables                            | Structured tables with per-cell, per-row and header formatting                                                        |
| Repeating content                 | Render repeated rows or sections from a data array, with a configurable empty state                                   |
| Layout                            | Flow layouts (stacks, rows, grids) and fixed-position regions in the same template                                    |
| Images                            | Bind image sources to data, with host-controlled asset resolution                                                     |
| Headers, footers and page regions | Configure running header and footer regions, shown or hidden per page                                                 |
| Page elements                     | Page numbers, QR codes, barcodes, checkboxes, icons, dividers and watermarks                                          |
| Right-to-left support             | Arabic and Urdu layout and text direction alongside English                                                           |
| Reusable components               | Version-pinned composite components with a registry for host extensions                                               |
| Validation                        | Validate template structure and data against the schema before rendering                                              |
| Preview                           | Preview a document in the browser or print it, with no server required                                                |
| PDF rendering                     | Generate PDF output with a Node PDF service built on Chromium (`docstudio/server`)                                    |
| React PDF template designer       | Visual canvas, toolbox, inspector, layers and undo/redo (`docstudio/designer`)                                        |
| Ready-made app and CLI            | A template, component and asset library UI wired to your own backend, plus a config CLI (`docstudio/app`)             |

## Latest release and changelog

The current published version is `0.5.0`. See [CHANGELOG.md](https://github.com/inaumanmajeed/docstudio-release/blob/main/CHANGELOG.md) for what changed in each release.

## Detailed documentation

The full getting started guide, covering templates, data binding, React and Next.js integration, the CLI, public API entry points and current limitations, is at [docs/getting-started.md](https://github.com/inaumanmajeed/docstudio-release/blob/main/docs/getting-started.md).

A generated UI architecture, user guide and API reference is published at [docstudio.nauman.live](https://docstudio.nauman.live/).

## Support and contribution

Report issues or ask questions at [github.com/inaumanmajeed/docstudio-release/issues](https://github.com/inaumanmajeed/docstudio-release/issues).

## License

MIT. Copyright (c) 2026 Nauman Majeed.
