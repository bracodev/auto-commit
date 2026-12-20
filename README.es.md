# Git Auto Commit

<p align="center">
  <img src="images/icon.png" alt="Git Auto Commit" width="128" />
</p>

<p align="center">
  <strong>Generador determinista de mensajes de commit sin IA para Visual Studio Code.</strong><br/>
  Inspecciona los cambios de Git (añadidos, modificados, eliminados y renombrados) y da formato a los mensajes usando archivos JSON externos de idioma.
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=bracodev.bdev-git-auto-commit">
    <img src="https://badgen.net/vs-marketplace/v/bracodev.bdev-git-auto-commit?color=22d3ee" alt="Versión en Marketplace" />
  </a>
  <a href="https://github.com/bracodev/vscode-auto-commit-ext/blob/main/LICENSE">
    <img src="https://badgen.net/badge/license/Apache-2.0/a855f7" alt="Licencia" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/bracodev/vscode-auto-commit-ext/blob/main/README.md">Read in English</a>
</p>

---

## ¿Por qué Git Auto Commit?

- **Sin IA y sin latencia** — Reglas heurísticas basadas en rutas, extensiones y estado de Git. Sin claves API, tokens ni llamadas de red.
- **Idiomas en JSON externo** — Incluye `en` y `es`, y carga archivos `*.json` adicionales de forma dinámica desde una carpeta configurable.
- **Múltiples formatos** — Compatible con `conventional`, `gitmoji` y `simple`.
- **Clasificación por rutas** — Asocia carpetas o patrones glob a valores `type` y `scope` personalizados mediante `autoCommit.pathRules`.
- **Control predecible del staging** — Elige entre `stagedOnly`, `allChanges` o `askIfBoth`.

## Inicio rápido

1. Abre tu proyecto en **Visual Studio Code**.
2. Pulsa el ícono **`$(sparkle)`** en la barra superior de **Control de código fuente**, o abre la paleta de comandos (`Ctrl+Shift+P` / `Cmd+Shift+P`) y ejecuta **`Auto Commit: Generate Commit Message`**.
3. Revisa o ajusta el asunto y el cuerpo generados antes de confirmar el commit.

## Comandos

| Comando                                | Descripción                                                                               |
| :------------------------------------- | :---------------------------------------------------------------------------------------- |
| `Auto Commit: Generate Commit Message` | Inspecciona los cambios de Git y construye el mensaje con las reglas y el idioma activos. |
| `Auto Commit: Select Language`         | Cambia el idioma activo (`en`, `es` o un JSON personalizado).                             |
| `Auto Commit: Reload Locales`          | Recarga los archivos JSON externos de idioma sin reiniciar VS Code.                       |

## Configuración

Todos los ajustes se encuentran bajo el espacio de nombres **`autoCommit`**:

| Ajuste                           | Tipo       | Por defecto      | Descripción                                                       |
| :------------------------------- | :--------- | :--------------- | :---------------------------------------------------------------- |
| `autoCommit.language`            | `string`   | `"en"`           | Código de idioma (`en`, `es` o nombre del JSON sin extensión).    |
| `autoCommit.commitFormat`        | `string`   | `"conventional"` | Formato de salida: `conventional`, `gitmoji` o `simple`.          |
| `autoCommit.stageMode`           | `string`   | `"stagedOnly"`   | Origen de cambios: `stagedOnly`, `allChanges` o `askIfBoth`.      |
| `autoCommit.maxSubjectLength`    | `integer`  | `72`             | Longitud máxima del asunto del commit (`30`–`120`).               |
| `autoCommit.includeFileList`     | `boolean`  | `true`           | Añade las rutas de archivos modificados al cuerpo del commit.     |
| `autoCommit.includeExtendedBody` | `boolean`  | `true`           | Incluye un párrafo descriptivo extendido en el cuerpo del commit. |
| `autoCommit.ignorePatterns`      | `string[]` | `[]`             | Patrones glob o nombres de archivo a excluir del análisis.        |
| `autoCommit.pathRules`           | `object`   | `{}`             | Asocia rutas o globs a `{ "type": "...", "scope": "..." }`.       |
| `autoCommit.localesPath`         | `string`   | `""`             | Carpeta opcional para archivos JSON adicionales de idioma.        |

### Ejemplo de `settings.json`

```json
{
  "autoCommit.language": "es",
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

## Idiomas personalizados

1. Crea un archivo JSON dentro de tu `autoCommit.localesPath` (por ejemplo, `.vscode/commit-locales/pt.json`).
2. Configura `"autoCommit.language": "pt"` o cambia desde **`Auto Commit: Select Language`**.
3. Ejecuta **`Auto Commit: Reload Locales`** si editas el archivo con VS Code abierto.

## Cómo funciona

1. Lee el estado y metadatos de Git según `autoCommit.stageMode`.
2. Filtra las entradas que coincidan con `autoCommit.ignorePatterns`.
3. Resuelve `type` y `scope` usando `autoCommit.pathRules` y las reglas heurísticas integradas.
4. Formatea el asunto (respetando `autoCommit.maxSubjectLength`) y el cuerpo/lista opcionales según el idioma y `autoCommit.commitFormat`.

## Contribuir

Consulta [CONTRIBUTING.md](https://github.com/bracodev/vscode-auto-commit-ext/blob/main/CONTRIBUTING.md) para conocer las pautas de reporte de fallos, propuestas de idiomas o reglas y envío de pull requests. Mantén commits acotados y verifica la compilación antes de abrir un PR.

## Licencia

Licenciado bajo [Apache License 2.0](https://github.com/bracodev/vscode-auto-commit-ext/blob/main/LICENSE).

## Autor y enlaces

- **Autor:** Brayan Rincón (`BRACODEV` / `BDEV`) — [braco.dev](https://braco.dev) · [hi@braco.dev](mailto:hi@braco.dev)
- **Repositorio:** [github.com/bracodev/vscode-auto-commit-ext](https://github.com/bracodev/vscode-auto-commit-ext)
