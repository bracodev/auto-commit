# auto-commit

[![VS Code](https://img.shields.io/badge/VS%20Code-Extension-007ACC?logo=visual-studio-code&logoColor=white)](https://code.visualstudio.com/)
[![Zero AI](https://img.shields.io/badge/AI-None%20(Deterministic)-2ea44f)](#how-it-works)
[![Formats](https://img.shields.io/badge/Formats-conventional%20%7C%20gitmoji%20%7C%20simple-informational)](#configuration)
[![Locales](https://img.shields.io/badge/Locales-en%20%7C%20es%20%7C%20custom%20JSON-blue)](#custom-locales)

Deterministic, zero-AI commit message generator for Visual Studio Code. It inspects Git changes (added, modified, deleted, renamed) and formats messages using external JSON locale files.

> **Fork Notice:** This repository is a fork of [bracodev/auto-commit](https://github.com/bracodev/auto-commit).

[Leer en Español](./README.es.md)

## Why `auto-commit`?

- **Zero AI, zero latency**: Heuristic rules based on file paths, extensions, and Git status—no API keys, tokens, or network calls.
- **External JSON locales**: Ships with `en` and `es`, and loads additional `*.json` files dynamically from a configurable workspace folder.
- **Multiple commit styles**: Supports `conventional`, `gitmoji`, and `simple` output formats.
- **Path-aware classification**: Map paths or extensions to custom commit `type` and `scope` values via `autoCommit.pathRules`.
- **Predictable staging control**: Choose between `stagedOnly`, `allChanges`, or `askIfBoth`.

## Quick Start

1. Open your project in **Visual Studio Code**.
2. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).
3. Run **`auto-commit: Generate Commit Message`**.
4. Review or adjust the generated subject and body before committing.

## Commands

| Command | Description |
| :--- | :--- |
| `auto-commit: Generate Commit Message` | Inspects Git changes and builds a commit message using current rules and locale. |
| `auto-commit: Select Language` | Switches the active locale (`en`, `es`, or a custom JSON locale). |
| `auto-commit: Reload Locales` | Reloads external JSON locale files without restarting VS Code. |

## Configuration

All settings live under the **`autoCommit`** namespace:

| Setting | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `autoCommit.language` | `string` | `"en"` | Locale code (`en`, `es`, or custom JSON filename without `.json`). |
| `autoCommit.localesPath` | `string` | `".vscode/commit-locales"` | Folder for additional JSON locale files. |
| `autoCommit.commitFormat` | `string` | `"conventional"` | Output style: `conventional`, `gitmoji`, or `simple`. |
| `autoCommit.stageMode` | `string` | `"askIfBoth"` | Git diff source: `stagedOnly`, `allChanges`, or `askIfBoth`. |
| `autoCommit.maxSubjectLength` | `number` | `72` | Maximum length for the commit subject line. |
| `autoCommit.includeFileList` | `boolean` | `true` | Appends changed file paths to the commit body. |
| `autoCommit.ignorePatterns` | `string[]` | `[]` | Substrings or filenames to exclude from commit analysis. |
| `autoCommit.pathRules` | `object` | `{}` | Maps file paths or extensions to `{ "type": "...", "scope": "..." }`. |

### Example `settings.json`

```json
{
  "autoCommit.language": "en",
  "autoCommit.localesPath": ".vscode/commit-locales",
  "autoCommit.commitFormat": "conventional",
  "autoCommit.stageMode": "stagedOnly",
  "autoCommit.maxSubjectLength": 72,
  "autoCommit.includeFileList": true,
  "autoCommit.ignorePatterns": ["package-lock.json", "pnpm-lock.yaml"],
  "autoCommit.pathRules": {
    "src/": { "type": "feat", "scope": "core" },
    "*.md": { "type": "docs", "scope": "readme" }
  }
}
```

## Custom Locales

1. Create a JSON file inside `autoCommit.localesPath` (for example, `.vscode/commit-locales/fr.json`).
2. Set `"autoCommit.language": "fr"` or switch via **`auto-commit: Select Language`**.
3. Run **`auto-commit: Reload Locales`** if you edit the file while VS Code is open.

## How It Works

1. Reads Git status and diff metadata according to `autoCommit.stageMode`.
2. Filters out entries matching `autoCommit.ignorePatterns`.
3. Resolves commit `type` and `scope` using `autoCommit.pathRules` and built-in heuristics.
4. Formats the subject (enforcing `autoCommit.maxSubjectLength`) and optional file list using the selected locale and `autoCommit.commitFormat`.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on reporting issues, proposing locale/rule additions, and submitting pull requests. Keep commits scoped and verify builds/tests before opening a PR.

## License

See [LICENSE](./LICENSE) for the full license terms (and check [bracodev/auto-commit](https://github.com/bracodev/auto-commit) for upstream terms on inherited code).

## Author & Links

- **Author**: Brayan Rincón (`BRACODEV` / `BDEV`) — [braco.dev](https://braco.dev) · [hi@braco.dev](mailto:hi@braco.dev)
- **Fork Repository**: [github.com/heybracodev/auto-commit](https://github.com/heybracodev/auto-commit)
- **Upstream Repository**: [github.com/bracodev/auto-commit](https://github.com/bracodev/auto-commit)
