#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="${1:-commit-generator-vscode}"

mkdir -p "$ROOT_DIR"/{locales,schemas,src/{generator,git,i18n,ui},.vscode}

touch \
  "$ROOT_DIR/.editorconfig" \
  "$ROOT_DIR/.gitignore" \
  "$ROOT_DIR/CONTRIBUTING.md" \
  "$ROOT_DIR/LICENSE" \
  "$ROOT_DIR/NOTICE" \
  "$ROOT_DIR/package.json" \
  "$ROOT_DIR/README.md" \
  "$ROOT_DIR/README.es.md" \
  "$ROOT_DIR/tsconfig.json" \
  "$ROOT_DIR/.vscode/launch.json" \
  "$ROOT_DIR/.vscode/tasks.json" \
  "$ROOT_DIR/locales/en.json" \
  "$ROOT_DIR/locales/es.json" \
  "$ROOT_DIR/schemas/commit-locale.schema.json" \
  "$ROOT_DIR/src/extension.ts" \
  "$ROOT_DIR/src/types.ts" \
  "$ROOT_DIR/src/generator/commitGenerator.ts" \
  "$ROOT_DIR/src/git/gitService.ts" \
  "$ROOT_DIR/src/i18n/localeLoader.ts" \
  "$ROOT_DIR/src/ui/commitInput.ts"

echo "Estructura creada en: $ROOT_DIR"