# auto-commit

[![VS Code](https://img.shields.io/badge/VS%20Code-Extension-007ACC?logo=visual-studio-code&logoColor=white)](https://code.visualstudio.com/)
[![Zero AI](https://img.shields.io/badge/AI-Sin%20IA%20(Determinista)-2ea44f)](#cómo-funciona)
[![Formats](https://img.shields.io/badge/Formatos-conventional%20%7C%20gitmoji%20%7C%20simple-informational)](#configuración)
[![Locales](https://img.shields.io/badge/Idiomas-en%20%7C%20es%20%7C%20JSON%20custom-blue)](#idiomas-personalizados)

Generador determinista de mensajes de commit sin IA para Visual Studio Code. Inspecciona los cambios de Git (añadidos, modificados, eliminados y renombrados) y da formato a los mensajes usando archivos JSON externos de idioma.

> **Aviso de fork:** Este repositorio es un fork de [bracodev/auto-commit](https://github.com/bracodev/auto-commit).

[Read in English](./README.md)

## ¿Por qué `auto-commit`?

- **Sin IA y sin latencia**: Reglas heurísticas basadas en rutas, extensiones y estado de Git, sin claves API, tokens ni llamadas de red.
- **Idiomas en JSON externo**: Incluye `en` y `es`, y carga archivos `*.json` adicionales de forma dinámica desde una carpeta configurable.
- **Múltiples formatos**: Compatible con `conventional`, `gitmoji` y `simple`.
- **Clasificación por rutas**: Asocia rutas o extensiones a `type` y `scope` personalizados mediante `autoCommit.pathRules`.
- **Control predecible del staging**: Elige entre `stagedOnly`, `allChanges` o `askIfBoth`.

## Inicio rápido

1. Abre tu proyecto en **Visual Studio Code**.
2. Abre la paleta de comandos (`Ctrl+Shift+P` / `Cmd+Shift+P`).
3. Ejecuta **`auto-commit: Generate Commit Message`**.
4. Revisa o ajusta el asunto y el cuerpo generados antes de confirmar el commit.

## Comandos

| Comando | Descripción |
| :--- | :--- |
| `auto-commit: Generate Commit Message` | Inspecciona los cambios de Git y construye el mensaje con las reglas y el idioma activos. |
| `auto-commit: Select Language` | Cambia el idioma activo (`en`, `es` o un JSON personalizado). |
| `auto-commit: Reload Locales` | Recarga los archivos JSON externos de idioma sin reiniciar VS Code. |

## Configuración

Todos los ajustes se encuentran bajo el espacio de nombres **`autoCommit`**:

| Ajuste | Tipo | Por defecto | Descripción |
| :--- | :--- | :--- | :--- |
| `autoCommit.language` | `string` | `"en"` | Código de idioma (`en`, `es` o nombre del JSON sin extensión). |
| `autoCommit.localesPath` | `string` | `".vscode/commit-locales"` | Carpeta para archivos JSON adicionales de idioma. |
| `autoCommit.commitFormat` | `string` | `"conventional"` | Formato de salida: `conventional`, `gitmoji` o `simple`. |
| `autoCommit.stageMode` | `string` | `"askIfBoth"` | Origen de cambios: `stagedOnly`, `allChanges` o `askIfBoth`. |
| `autoCommit.maxSubjectLength` | `number` | `72` | Longitud máxima del asunto del commit. |
| `autoCommit.includeFileList` | `boolean` | `true` | Añade las rutas de archivos modificados al cuerpo del commit. |
| `autoCommit.ignorePatterns` | `string[]` | `[]` | Subcadenas o nombres de archivo a excluir del análisis. |
| `autoCommit.pathRules` | `object` | `{}` | Asocia rutas o extensiones a `{ "type": "...", "scope": "..." }`. |

### Ejemplo de `settings.json`

```json
{
  "autoCommit.language": "es",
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

## Idiomas personalizados

1. Crea un archivo JSON dentro de `autoCommit.localesPath` (por ejemplo, `.vscode/commit-locales/pt.json`).
2. Configura `"autoCommit.language": "pt"` o cambia desde **`auto-commit: Select Language`**.
3. Ejecuta **`auto-commit: Reload Locales`** si editas el archivo con VS Code abierto.

## Cómo funciona

1. Lee el estado y metadatos de Git según `autoCommit.stageMode`.
2. Filtra las entradas que coincidan con `autoCommit.ignorePatterns`.
3. Resuelve `type` y `scope` usando `autoCommit.pathRules` y las reglas heurísticas integradas.
4. Formatea el asunto (respetando `autoCommit.maxSubjectLength`) y la lista opcional de archivos según el idioma y `autoCommit.commitFormat`.

## Contribuir

Consulta [CONTRIBUTING.md](./CONTRIBUTING.md) para conocer las pautas de reporte de fallos, propuestas de idiomas o reglas y envío de pull requests. Mantén commits acotados y verifica la compilación o pruebas antes de abrir un PR.

## Licencia

Consulta [LICENSE](./LICENSE) para ver los términos completos de la licencia (y revisa [bracodev/auto-commit](https://github.com/bracodev/auto-commit) para el código heredado del repo original).

## Autor y enlaces

- **Autor**: Brayan Rincón (`BRACODEV` / `BDEV`) — [braco.dev](https://braco.dev) · [hi@braco.dev](mailto:hi@braco.dev)
- **Repositorio fork**: [github.com/heybracodev/auto-commit](https://github.com/heybracodev/auto-commit)
- **Repositorio original**: [github.com/bracodev/auto-commit](https://github.com/bracodev/auto-commit)
