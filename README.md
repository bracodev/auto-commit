# Commit Generator (VS Code Extension)

Deterministic, zero-AI commit message generator for Visual Studio Code. It inspects Git changes (added, modified, deleted, renamed) and formats messages using external JSON locale files.

[Leer en Español](./README.es.md)

## Features
- **Zero AI**: Heuristic rules based on file paths, extensions, and Git status.
- **External JSON locales**: Ships with `en` and `es`; load extra `*.json` files dynamically from a configurable folder.
- **Commit formats**: `conventional`, `gitmoji`, and `simple`.
- **Configuration**: Dedicated **Commit Generator** settings section.

## Configuration
- `commitGenerator.language`: Locale code (`en`, `es`, or custom JSON filename without extension). Default: `en`.
- `commitGenerator.localesPath`: Folder for additional locale JSON files. Default: `.vscode/commit-locales`.
- `commitGenerator.commitFormat`: `conventional` | `gitmoji` | `simple`. Default: `conventional`.
- `commitGenerator.stageMode`: `stagedOnly` | `allChanges` | `askIfBoth`. Default: `askIfBoth`.
- `commitGenerator.maxSubjectLength`: Max subject length. Default: `72`.
- `commitGenerator.includeFileList`: Include changed files in the commit body. Default: `true`.
- `commitGenerator.ignorePatterns`: Glob-like/substring patterns to ignore.
- `commitGenerator.pathRules`: Map paths/extensions to `{ "type": "...", "scope": "..." }`.

## Commands
- `Commit Generator: Generate Commit Message`
- `Commit Generator: Select Language`
- `Commit Generator: Reload Locales`
