# auto-commit

Deterministic, zero-AI commit message generator for Visual Studio Code. It inspects Git changes (added, modified, deleted, renamed) and formats messages using external JSON locale files.

[Leer en Español](./README.es.md)

## Features
- **Zero AI**: Heuristic rules based on file paths, extensions, and Git status.
- **External JSON locales**: Ships with `en` and `es`; load extra `*.json` files dynamically from a configurable folder.
- **Commit formats**: `conventional`, `gitmoji`, and `simple`.
- **Configuration**: Dedicated **auto-commit** settings section.

## Configuration
- `autoCommit.language`: Locale code (`en`, `es`, or custom JSON filename without extension). Default: `en`.
- `autoCommit.localesPath`: Folder for additional locale JSON files. Default: `.vscode/commit-locales`.
- `autoCommit.commitFormat`: `conventional` | `gitmoji` | `simple`. Default: `conventional`.
- `autoCommit.stageMode`: `stagedOnly` | `allChanges` | `askIfBoth`. Default: `askIfBoth`.
- `autoCommit.maxSubjectLength`: Max subject length. Default: `72`.
- `autoCommit.includeFileList`: Include changed files in the commit body. Default: `true`.
- `autoCommit.ignorePatterns`: Substrings or filenames to exclude from commit analysis.
- `autoCommit.pathRules`: Map paths/extensions to `{ "type": "...", "scope": "..." }`.

## Commands
- `auto-commit: Generate Commit Message`
- `auto-commit: Select Language`
- `auto-commit: Reload Locales`
