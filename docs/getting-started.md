# Getting started with DocStudio

DocStudio is a TypeScript library for dynamic PDF generation and React PDF template design. This guide explains how its pieces fit together and how to use each one, in enough detail to get a real document rendering in your own application.

## 1. What is DocStudio?

DocStudio turns a JSON document template and your application's own data into HTML, browser print output or a PDF. The template describes layout, text, tables, images and other content as a JSON tree; your data fills in the parts that change per document (a customer name, a line-item array, a total).

It ships as one npm package, `docstudio`, split into independently importable parts: a framework-independent core, an HTML renderer, an optional React PDF template designer, a browser-safe PDF client, and a Node PDF generation service. You can use as much or as little as you need: a plain TypeScript PDF library with no UI, a React PDF generator with a visual designer, or both.

## 2. Installation and prerequisites

```bash
npm install docstudio
```

- Node 20.19 or later, ESM only.
- `docstudio/designer` needs `react` and `react-dom` 18 or later, and `@dnd-kit/core` 6.3.1 or later.
- `docstudio/server` needs `playwright` 1.50 or later and a Chromium installed with `npx playwright install chromium`.
- These are peer dependencies; install only the ones you use. The package itself has one runtime dependency, `@cfworker/json-schema`, and runs no install scripts.

## 3. Understanding document templates

A template is a JSON object with a `schemaVersion` and a `body`, an array of nodes:

```json
{
  "schemaVersion": "1.0.0",
  "body": [{ "id": "greeting", "type": "text", "content": ["Hello ", { "path": "name" }] }]
}
```

`{ "path": "name" }` is a binding: at render time it is replaced with the value at `name` in the data you supply. A template is portable JSON, so it can be stored in a database, a file, or edited visually in `docstudio/designer` and saved back out.

The full flow is:

```
Template + Data  →  Compile  →  Render  →  HTML or PDF
```

**Compile** (`compile` from `docstudio/core`) validates the template, resolves every binding against your data, expands any reusable components, and produces a Resolved Document Tree: a plain JSON tree with no bindings left, ready to render. **Render** (`render` from `docstudio/render`) turns that tree into HTML and CSS for the screen, for browser printing, or for a PDF. The same renderer backs the designer's live preview and the final PDF, so what you see while editing is what you get in the output.

## 4. Supplying dynamic data

Data is a plain JSON value; nothing needs to be registered ahead of time beyond what your template's bindings reference.

```ts
import { compile } from 'docstudio/core';

const template = {
  schemaVersion: '1.0.0',
  body: [{ id: 'total', type: 'text', content: ['Total: ', { path: 'total' }] }],
};

const compiled = compile({ template, data: { total: 42 } });
```

**Missing values** do not throw: a binding to a path that is not in the data resolves to a placeholder character (a dash, by default) rather than breaking the page, and `compile`'s diagnostics report a `MISSING_DATA` entry so you can catch the problem in a review step rather than in the rendered document. A binding can also declare its own `fallback` expression, for example falling back to a customer's name when a nickname is not on file.

**Arrays and repeated content** are handled by the `repeater` node: it renders one copy of its children per item in a data array, and an `empty` block when the array has no items.

```json
{
  "id": "items",
  "type": "repeater",
  "source": { "path": "lineItems" },
  "as": "item",
  "children": [{ "id": "name", "type": "text", "content": [{ "path": "name" }] }],
  "empty": [{ "id": "none", "type": "text", "content": ["No items"] }]
}
```

Tables use the same repeated-row model for data-driven rows, with their own per-cell and per-row formatting.

## 5. Complete PDF generation example

```ts
import { compile } from 'docstudio/core';
import { createPdfService, launchPlaywright } from 'docstudio/server';

const template = {
  schemaVersion: '1.0.0',
  body: [{ id: 'greeting', type: 'text', content: ['Hello ', { path: 'name' }] }],
};

const compiled = compile({ template, data: { name: 'Ada' } });
if (compiled.tree === undefined) {
  throw new Error(compiled.diagnostics.map((d) => d.message).join('; '));
}

const service = createPdfService({ launchBrowser: () => launchPlaywright() });
try {
  const result = await service.render({ rdt: compiled.tree, options: { title: 'Greeting' } });
  if (result.ok) {
    // result.pdf: Uint8Array, result.pages: number
  }
} finally {
  await service.close();
}
```

`createPdfService` is Node-only: it drives a real Chromium through Playwright, so it belongs in a server process, never in a browser bundle. Register any fonts your template uses with the service's `fonts` option; DocStudio does not bundle fonts of its own.

If HTML output is all you need, with no PDF step, `renderDocument` from the root `docstudio` entry does the compile and render in one call:

```ts
import { renderDocument } from 'docstudio';

const result = renderDocument(template, { name: 'Ada' }, { target: 'print' });
```

## 6. React and Next.js integration

`docstudio/designer` exports `Designer`, a React component that runs entirely client-side:

```tsx
'use client';
import { Designer } from 'docstudio/designer';

export function TemplateEditor() {
  return (
    <Designer
      onSubmit={async ({ template, data }) => {
        await fetch('/api/templates', { method: 'POST', body: JSON.stringify({ template, data }) });
      }}
    />
  );
}
```

In Next.js, mount it in a client component. The designer's built-in View and Print actions work in the browser with no server. Generating an actual PDF is always a server responsibility, because `docstudio/server` needs Node and Playwright:

- **Server**: a Next.js route handler or server action calls `createPdfService` (section 5) and returns the resulting PDF bytes.
- **Browser**: request it with `createPdfClient` from `docstudio/pdf`, which calls your own endpoint, or render to HTML and call `printHtml` from the same module to open the browser's print dialog without a server round trip.

For a complete template, component and asset management UI instead of building your own pages around `Designer`, see `docstudio/app` in section 9 and the CLI guide below.

## 7. CLI guide

The package installs one binary, `docstudio`, with one command:

| Command          | Purpose                                                                                                                                                                       | Example              |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| `docstudio init` | Writes a `docstudio.config.ts` file in the current directory for `docstudio/app`, with every default value filled in and documented. Does nothing if the file already exists. | `npx docstudio init` |

`docstudio.config.ts` is a plain TypeScript module exporting `defineConfig({...})`, covering routes, the built-in header, button labels, sidebar and inspector defaults, the default length unit, and typography. Edit only the values you want to change; everything else keeps the library's own default.

## 8. Feature reference

| Feature                           | What it does                                                                                                            |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| JSON templates                    | A reusable document layout expressed as JSON, validated against a published schema                                      |
| Dynamic data binding              | Fill template fields from application data through a safe, declarative expression language                              |
| Text and styled runs              | Bold, italic and underlined runs within a single text node, plus field lists for label/value pairs                      |
| Tables                            | Structured tables with per-cell, per-row and header formatting                                                          |
| Repeating content                 | Repeat a block of content once per array item, with a configurable empty state                                          |
| Layout                            | Flow layouts (stacks, rows, grids) by default; fixed-position regions where pixel placement is needed                   |
| Images                            | Bind an image's source to data; your own resolver supplies the bytes or URL                                             |
| Headers, footers and page regions | Running header and footer content, and additional page regions shown by rule                                            |
| Page elements                     | Page numbers (with a choice of counter style), QR codes, barcodes, checkboxes, icons, dividers and a repeated watermark |
| Right-to-left                     | Arabic and Urdu layout and text direction alongside English                                                             |
| Reusable components               | Version-pinned composite components with a registry so hosts can add their own                                          |
| Validation                        | Structural and semantic checks against the schema before anything renders                                               |
| Preview                           | A live preview in the designer, and browser printing, without a server                                                  |
| PDF rendering                     | Server-side PDF generation through a pinned Chromium (`docstudio/server`)                                               |
| React PDF template designer       | Canvas, toolbox, inspector, layers and undo/redo (`docstudio/designer`)                                                 |
| Ready-made app and CLI            | Template, component and asset library pages wired to your own backend, plus the `docstudio` CLI (`docstudio/app`)       |

## 9. Public API entry points

| Entry point          | Responsibility                                                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `docstudio`          | Root entry: re-exports `docstudio/core` and `docstudio/render`, plus the one-call `renderDocument` helper                       |
| `docstudio/core`     | Template schema, validation, migrations, configuration, data binding, expressions and compilation to the Resolved Document Tree |
| `docstudio/render`   | Resolved Document Tree to HTML and CSS, for the `screen`, `print` and `pdf` targets                                             |
| `docstudio/designer` | The React visual template designer (`Designer`) and its supporting editor APIs                                                  |
| `docstudio/app`      | `DocStudioApp`, `defineConfig` and the `DocStudioAdapter` host port: a ready-made template, component and asset library UI      |
| `docstudio/pdf`      | Browser-safe PDF client (`createPdfClient`) and browser printing (`printHtml`); never imports Node or Playwright                |
| `docstudio/server`   | Node-only PDF generation service (`createPdfService`) built on Playwright and Chromium, plus storage and HTTP host helpers      |

`docstudio/server` resolves only in Node; bundling it for a browser is refused by the package's own `exports` map.

## 10. Important limitations

- **Arabic and Urdu text in a generated PDF has a lossy text layer.** The page looks correct, but copying, searching and screen-reader access to that text in the PDF are degraded compared with the original data.
- **Fonts are not bundled.** Register the fonts your template needs with `docstudio/server`'s `fonts` option; without a registered font, text falls back to whatever Chromium resolves on the rendering machine.
- **Arabic and Urdu number and date formatting follows the runtime's own ICU data**, so digits can render as Latin numerals depending on where the PDF is generated.
- **QR codes** are byte mode, support all four standard error correction levels, and hold up to about 2,331 bytes of data. They are not yet verified against a real physical scanner, only a reference decoder.
- **The visual designer is actively tested in Chromium.** Firefox and WebKit run the same test suite with a small number of known differences (mostly browser-specific accessibility tooling and sub-pixel drag precision); see the support policy linked below for current numbers.
- **On-canvas text editing is out of scope.** Text content is edited through the inspector, not by clicking directly into the canvas.
- **A single published component version is immutable.** Updating a component publishes a new version; the designer offers rollback by re-pinning a dependent to an older version, not by deleting a published one.

## 11. Where to go next

- [CHANGELOG.md](https://github.com/inaumanmajeed/docstudio-release/blob/main/CHANGELOG.md) for what changed in each release.
- [docs/releases/](https://github.com/inaumanmajeed/docstudio-release/tree/main/docs/releases) for release-by-release detail.
- The generated UI architecture, user guide and API reference at [docstudio.nauman.live](https://docstudio.nauman.live/).
- [github.com/inaumanmajeed/docstudio-release/issues](https://github.com/inaumanmajeed/docstudio-release/issues) to report a problem or ask a question.
