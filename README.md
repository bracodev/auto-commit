# Git Auto Commit

<p align="center">
  <img src="images/icon.png" alt="Git Auto Commit" width="128" />
</p>

<p align="center">
  <strong>Deterministic, zero-AI commit message generator for Visual Studio Code.</strong><br/>
  Inspects Git changes (added, modified, deleted, renamed) and formats messages using external JSON locale files.
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=bracodev.git-auto-commit">
    <img src="https://badgen.net/vs-marketplace/v/bracodev.git-auto-commit?color=22d3ee" alt="Marketplace Version" />
  </a>
  <a href="https://github.com/bracodev/vscode-auto-commit-ext/blob/main/LICENSE">
    <img src="https://badgen.net/badge/license/Apache-2.0/a855f7" alt="License" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/bracodev/vscode-auto-commit-ext/blob/main/README.es.md">Leer en Español</a>
</p>

---

## Why Git Auto Commit?

- **Zero AI, zero latency** — Heuristic rules based on file paths, extensions, and Git status. No API keys, tokens, or external network calls.
- **External JSON locales** — Ships with `en` and `es`, and dynamically loads additional `*.json` files from a configurable folder.
- **Multiple commit formats** — Choose between `conventional`, `gitmoji`, and `simple`.
- **Path-aware classification** — Map directories or glob patterns to custom commit `type` and `scope` values via `autoCommit.pathRules`.
- **Predictable staging control** — Choose between `stagedOnly`, `allChanges`, or `askIfBoth`.

## Quick Start

1. Open your project in **Visual Studio Code**.
2. Click the **`$(sparkle)`** icon in the **Source Control** title bar, or open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and run **`Auto Commit: Generate Commit Message`**.
3. Review or adjust the generated subject and body before committing.

## Commands

| Command                                | Description                                                                         |
| :------------------------------------- | :---------------------------------------------------------------------------------- |
| `Auto Commit: Generate Commit Message` | Inspects Git changes and builds a commit message using the active rules and locale. |
| `Auto Commit: Select Language`         | Switches the active locale (`en`, `es`, or a custom JSON locale).                   |
| `Auto Commit: Reload Locales`          | Reloads external JSON locale files from disk without restarting VS Code.            |

## Configuration

All settings live under the **`autoCommit`** namespace:

| Setting                          | Type       | Default          | Description                                                        |
| :------------------------------- | :--------- | :--------------- | :----------------------------------------------------------------- |
| `autoCommit.language`            | `string`   | `"en"`           | Locale code (`en`, `es`, or custom JSON filename without `.json`). |
| `autoCommit.commitFormat`        | `string`   | `"conventional"` | Output style: `conventional`, `gitmoji`, or `simple`.              |
| `autoCommit.stageMode`           | `string`   | `"stagedOnly"`   | Git diff source: `stagedOnly`, `allChanges`, or `askIfBoth`.       |
| `autoCommit.maxSubjectLength`    | `integer`  | `72`             | Maximum length for the commit subject line (`30`–`120`).           |
| `autoCommit.includeFileList`     | `boolean`  | `true`           | Appends changed file paths to the commit body.                     |
| `autoCommit.includeExtendedBody` | `boolean`  | `true`           | Includes an extended description paragraph in the commit body.     |
| `autoCommit.ignorePatterns`      | `string[]` | `[]`             | Glob patterns or filenames to exclude from commit analysis.        |
| `autoCommit.pathRules`           | `object`   | `{}`             | Maps file paths or globs to `{ "type": "...", "scope": "..." }`.   |
| `autoCommit.localesPath`         | `string`   | `""`             | Optional folder path for additional JSON locale files.             |

### Example `settings.json`

```json
{
  "autoCommit.language": "en",
  "autoCommit.commitFormat": "conventional",
  "autoCommit.stageMode": "stagedOnly",
  "autoCommit.maxSubjectLength": 72,
  "autoCommit.includeFileList": true,
  "autoCommit.includeExtendedBody": true,
  "autoCommit.ignorePatterns": [
    "**/package-lock.json",
    "**/*.min.js",
    "dist/**"
  ],
  "autoCommit.pathRules": {
    "src/components/**": { "type": "feat", "scope": "ui" },
    "docs/**": { "type": "docs", "scope": "readme" }
  },
  "autoCommit.localesPath": ""
}
```

## Custom Locales

1. Create a JSON file inside your configured `autoCommit.localesPath` (for example, `.vscode/commit-locales/fr.json`).
2. Set `"autoCommit.language": "fr"` or switch via **`Auto Commit: Select Language`**.
3. Run **`Auto Commit: Reload Locales`** if you edit the file while VS Code is open.

## How It Works

1. Reads Git status and diff metadata according to `autoCommit.stageMode`.
2. Filters out entries matching `autoCommit.ignorePatterns`.
3. Resolves commit `type` and `scope` using `autoCommit.pathRules` and built-in heuristics.
4. Formats the subject (enforcing `autoCommit.maxSubjectLength`) and optional body/file list using the selected locale and `autoCommit.commitFormat`.

## Contributing

See [CONTRIBUTING.md](https://github.com/bracodev/vscode-auto-commit-ext/blob/main/CONTRIBUTING.md) for guidelines on reporting issues, proposing locale/rule additions, and submitting pull requests. Keep commits scoped and verify builds before opening a PR.

## License

Licensed under the [Apache License 2.0](https://github.com/bracodev/vscode-auto-commit-ext/blob/main/LICENSE).

## Author & Links

- **Author:** Brayan Rincón (`BRACODEV` / `BDEV`) — [braco.dev](https://braco.dev) · [hi@braco.dev](mailto:hi@braco.dev)
- **Repository:** [github.com/bracodev/vscode-auto-commit-ext](https://github.com/bracodev/vscode-auto-commit-ext)
