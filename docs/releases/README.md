# Release documentation

This directory holds one document per DocStudio release that had enough meaningful change to warrant its own page. Not every release needs one; a release with only a small fix can be fully described by its entry in [CHANGELOG.md](https://github.com/inaumanmajeed/docstudio-release/blob/main/CHANGELOG.md) alone.

## How these documents relate to each other

- **`CHANGELOG.md`** is the chronological overview of every release, in a consistent Added/Improved/Fixed/Changed/Breaking Changes/Migration Notes format.
- **`docs/releases/<version>.md`** gives additional detail for one release when that release is substantial enough to need it.
- **`docs/getting-started.md`** explains how to use the library; it does not change on every release.
- **`README.md`** introduces the library and links to the above.

A release document never repeats the entire changelog; it expands on one release's entry with more context. A historical release document is never overwritten when a newer version ships.

## Workflow for a new release

1. Inspect what changed since the previous published version, using the real source history, not assumptions.
2. Identify what is user-visible: new functionality, improvements, fixes and breaking changes. Internal refactors, test changes and tooling fixes are not user-visible unless they change what a user of the published package can do.
3. Verify every entry against what the release actually contains. A commit message is implementation evidence, not a changelog entry; do not generate changelog entries from commit messages without checking them against the real, released behavior.
4. Update `CHANGELOG.md` with a new version section at the top, in plain language a developer with no knowledge of DocStudio's internals can follow. Only include sections that have real content; never write "no changes" placeholders.
5. If the release has enough to say, create `docs/releases/<version>.md` following the existing documents' structure: version and date, summary, new functionality, improvements, fixes, breaking changes if any, migration notes if needed, and links back to the changelog and getting started guide.
6. Update `README.md`'s "Latest release and changelog" section to name the new version, if it changed.
7. Check that every link in the files you touched still resolves.
8. Make sure the documentation is included wherever the release is actually published; a link that only resolves in the private development repository is not useful to a published package's users.

Do not add a changelog or release entry for work that has not been released yet. Do not publish a release or push these documents to a public location as part of writing them; that is a separate, explicitly authorized step.
