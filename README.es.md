# Commit Generator (Extensión de VS Code)

Generador de mensajes de commit determinista y **sin IA** para Visual Studio Code. Analiza cambios de Git (creados, modificados, eliminados, renombrados) y formatea el mensaje usando archivos JSON externos.

[Read in English](./README.md)

## Características
- **Sin IA**: Reglas heurísticas según rutas, extensiones y estado de Git.
- **Idiomas en JSON externos**: Incluye `en` y `es`; carga archivos `*.json` adicionales en caliente desde una carpeta configurable.
- **Formatos**: `conventional`, `gitmoji` y `simple`.

## Configuración
- `commitGenerator.language`: Código de idioma (`en`, `es` o nombre de un JSON sin extensión). Por defecto: `en`.
- `commitGenerator.localesPath`: Carpeta de traducciones adicionales. Por defecto: `.vscode/commit-locales`.
- `commitGenerator.commitFormat`: `conventional` | `gitmoji` | `simple`. Por defecto: `conventional`.
