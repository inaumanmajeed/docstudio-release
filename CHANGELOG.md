# Changelog

All notable changes to DocStudio are documented here, for developers using the published `docstudio` npm package. Versions are listed newest first.

## [0.5.0] - 2026-12-16

The first visible steps of a broader visual redesign of the designer. This release was published ahead of the full redesign being finished, to confirm the current automated release process end to end; more of the redesign follows in later releases.

### Added

- A dedicated editor for field list items: add, reorder, remove, edit the label text, and bind the value to data, with a matching toolbox entry to insert one.
- A toolbox entry for the icon element, and a ready-made signature block preset (a pre-sized image placeholder).
- Inter and JetBrains Mono are now bundled as the designer's default fonts, with a system font fallback when they cannot load.

### Improved

- New color, spacing, corner-radius and motion styling applied across the designer interface.
- The zoom and fit controls in the document preview are now a single rounded control.
- The hidden-layer appearance and the selected-layer indicator were corrected to match the intended design more precisely, including for assistive technology.
- The data-binding input now shows a link icon and a monospace, binding-tinted style, making bound fields easier to spot at a glance.

### Migration Notes

- No action is needed. Existing templates, data and integrations are unaffected.

## [0.4.0] - 2026-12-15

Focused on document fidelity: closing gaps between what the designer shows and what the generated PDF actually looks like.

### Added

- Borders on chosen sides of an element, and divider lines.
- Rules (borders) between table rows and columns.
- Extra running header, footer and subheader regions that can be shown or hidden by rule, alongside the main header and footer.
- A field list element for label and value pairs.
- Images can now bind their source to data, instead of only a fixed image.
- Styled text runs: bold, italic and underlined text within a single text element.
- A checkbox element.
- A repeated watermark shown across every page.
- An icon element, drawing from a set of icons you supply.
- A choice of page number formats.

### Fixed

- Ten specific document-fidelity issues found during an internal review were corrected; see [docs/releases/0.4.0.md](https://github.com/inaumanmajeed/docstudio-release/blob/main/docs/releases/0.4.0.md) for details.

### Changed

- The template schema moved to version `1.1.0`.

### Migration Notes

- Existing `1.0.0` templates open and render unchanged. DocStudio migrates them to `1.1.0` automatically; no manual template changes are required.

## [0.3.0] - 2026-12-10

This version was published to the npm registry, but no corresponding source commit, release tag or build record exists for it, so its exact contents cannot be reliably reconstructed. If you depend on `0.3.0`, treat `0.4.0` as the next fully documented release after `0.2.0` and review its changes above.

## [0.2.0] - 2026-11-30

### Added

- A built-in action bar for the designer, each action independently configurable: View (preview the rendered document in the browser), Print (open the browser's print dialog, no server needed), and Submit (send the template and data to your own save handler).
- A one-call `renderDocument` function that compiles and renders a document in a single step.
- A `printHtml` function that prints a rendered document through the browser and cleans up after itself.

### Improved

- Redesigned designer panels: consistent accordion styling, themed tooltips, a binding shortcut directly on the canvas label, a theme switcher, slider inputs for values between 0 and 1, thinner scrollbars, and full-height JSON, Problems and Data tabs.
- The component library panel was redesigned, and inserting a component now follows whichever target (header, body or footer) you have selected on the canvas.

### Fixed

- Component names containing a dot are now correctly rejected, matching the documented naming rule.

### Breaking Changes

- A number of internal designer exports that were never intended for application use were removed, along with an unused `onOpenVersion` prop.
- Several designer message strings used by the component library changed wording.

### Migration Notes

- If your integration used only the documented exports (`Designer`, `createEditor` and the rest of the published API), no change is needed. If you imported an undocumented internal export directly, switch to the equivalent documented API.

## [0.1.0] - 2026-11-29

The first published release of DocStudio.

### Added

- The core template engine: a JSON document schema, validation, schema migrations, data binding and a safe expression language, compiling a template and your data into a resolved document tree.
- HTML rendering of that tree, and PDF generation through a Node service built on Playwright and Chromium, with browser printing as a no-server alternative.
- A React visual template designer: canvas, toolbox, inspector, layers, undo and redo, built on the same renderer used for PDF output.
- Sample data, data schema assistance, repeaters and tables in the designer.
- A reusable component library: authoring, publishing, versioning, dependents, upgrade and rollback.
- Host storage adapters for templates, components and assets (in-memory and file-based), and an HTTP request handler for a host application to build on.
- Tables with fixed and data-driven rows, per-cell, per-row and header formatting, ready-made table templates, and a quick rows-and-columns setup. A table no longer requires a data source at all.
- A documentation center with UI architecture notes, a user guide, a developer guide and a generated API reference.
- A sample React application showing the packaged library used from a real consumer project.
- An MIT license.

### Improved

- The designer's inspector panel was redesigned with context-aware sections, styled dropdown lists, switches, and support for editing several selected elements together.

### Fixed

- Class name collisions between the document body, header and footer that could affect custom styling.
- Page numbers now render as block-level elements.
- Header and footer text now falls back to the same default font family as the body text.
- The PDF client's `fetch` option is now optional; it defaults to the browser's own `fetch`.
