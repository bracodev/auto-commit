import fs from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const localesDir = path.join(projectRoot, "locales");
const schemaPath = path.join(
  projectRoot,
  "schemas",
  "commit-locale.schema.json",
);

const requiredTypes = [
  "feat",
  "fix",
  "docs",
  "style",
  "refactor",
  "test",
  "chore",
  "build",
  "ci",
];

const requiredActions = ["added", "modified", "deleted", "renamed"];
const requiredTemplates = ["conventional", "gitmoji", "simple"];
const requiredBodyKeys = ["summaryHeader", "countsLine", "fileLine"];
const placeholderRegex = /\{[a-zA-Z0-9_]+\}/g;

function readJsonFile(filePath) {
  const rawContent = fs.readFileSync(filePath, "utf8");
  return JSON.parse(rawContent);
}

function extractPlaceholders(value) {
  const found = new Set();
  if (typeof value !== "string") {
    return found;
  }
  const matches = value.match(placeholderRegex) ?? [];
  for (const token of matches) {
    found.add(token);
  }
  return found;
}

function validateSchemaFile(errors) {
  if (!fs.existsSync(schemaPath)) {
    errors.push(`Missing schema file: ${schemaPath}`);
    return;
  }
  try {
    const schemaData = readJsonFile(schemaPath);
    if (!schemaData || typeof schemaData !== "object") {
      errors.push("Invalid schema root object.");
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    errors.push(`Invalid JSON in schema: ${message}`);
  }
}

function validateLocaleObject(fileName, data, errors, warnings) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    errors.push(`${fileName}: root must be a JSON object.`);
    return;
  }

  const allowedRootKeys = new Set([
    "meta",
    "types",
    "actions",
    "templates",
    "body",
    "phrases",
    "extendedBody",
  ]);
  for (const key of Object.keys(data)) {
    if (!allowedRootKeys.has(key)) {
      warnings.push(`${fileName}: unexpected root key "${key}".`);
    }
  }

  const meta = data.meta;
  if (
    !meta ||
    typeof meta.locale !== "string" ||
    meta.locale.length < 2 ||
    meta.locale.length > 15 ||
    typeof meta.name !== "string" ||
    meta.name.length < 2 ||
    meta.name.length > 60 ||
    !Number.isInteger(meta.version) ||
    meta.version < 1
  ) {
    errors.push(`${fileName}: invalid "meta" section (locale, name, version).`);
  }

  const types = data.types;
  if (!types || typeof types !== "object") {
    errors.push(`${fileName}: missing "types" object.`);
  } else {
    for (const typeKey of requiredTypes) {
      const entry = types[typeKey];
      if (
        !entry ||
        typeof entry.label !== "string" ||
        typeof entry.emoji !== "string"
      ) {
        errors.push(`${fileName}: missing or invalid types.${typeKey}.`);
      } else if (
        entry.pluralLabel !== undefined &&
        typeof entry.pluralLabel !== "string"
      ) {
        errors.push(
          `${fileName}: types.${typeKey}.pluralLabel must be a string.`,
        );
      }
    }
  }

  const actions = data.actions;
  if (!actions || typeof actions !== "object") {
    errors.push(`${fileName}: missing "actions" object.`);
  } else {
    for (const actionKey of requiredActions) {
      if (
        typeof actions[actionKey] !== "string" ||
        actions[actionKey].length < 1
      ) {
        errors.push(`${fileName}: missing or invalid actions.${actionKey}.`);
      }
    }
  }

  const templates = data.templates;
  if (!templates || typeof templates !== "object") {
    errors.push(`${fileName}: missing "templates" object.`);
  } else {
    for (const templateKey of requiredTemplates) {
      if (
        typeof templates[templateKey] !== "string" ||
        templates[templateKey].length < 3
      ) {
        errors.push(
          `${fileName}: missing or invalid templates.${templateKey}.`,
        );
      }
    }
  }

  const body = data.body;
  if (!body || typeof body !== "object") {
    errors.push(`${fileName}: missing "body" object.`);
  } else {
    for (const bodyKey of requiredBodyKeys) {
      if (typeof body[bodyKey] !== "string" || body[bodyKey].length < 1) {
        errors.push(`${fileName}: missing or invalid body.${bodyKey}.`);
      }
    }
  }
}

function collectLocaleTokens(data) {
  const tokens = new Set();
  for (const key of requiredTemplates) {
    for (const token of extractPlaceholders(data.templates?.[key])) {
      tokens.add(token);
    }
  }
  for (const key of requiredBodyKeys) {
    for (const token of extractPlaceholders(data.body?.[key])) {
      tokens.add(token);
    }
  }
  return tokens;
}

function runLocaleValidation() {
  const errors = [];
  const warnings = [];

  validateSchemaFile(errors);

  if (!fs.existsSync(localesDir)) {
    console.error(`Missing locales directory: ${localesDir}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(localesDir)
    .filter((fileName) => fileName.endsWith(".json"))
    .sort();

  if (files.length === 0) {
    console.error("No locale JSON files found in locales/.");
    process.exit(1);
  }

  const parsedByFile = new Map();

  for (const fileName of files) {
    const fullPath = path.join(localesDir, fileName);
    try {
      const parsed = readJsonFile(fullPath);
      parsedByFile.set(fileName, parsed);
      validateLocaleObject(fileName, parsed, errors, warnings);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      errors.push(`${fileName}: JSON parse error (${message}).`);
    }
  }

  const referenceLocale = parsedByFile.get("en.json");
  if (referenceLocale) {
    const referenceTokens = collectLocaleTokens(referenceLocale);
    for (const [fileName, data] of parsedByFile.entries()) {
      if (fileName === "en.json") {
        continue;
      }
      const currentTokens = collectLocaleTokens(data);
      for (const token of referenceTokens) {
        if (!currentTokens.has(token)) {
          warnings.push(
            `${fileName}: missing placeholder ${token} compared to en.json.`,
          );
        }
      }
    }
  }

  for (const warning of warnings) {
    console.warn(`[warn] ${warning}`);
  }

  if (errors.length > 0) {
    for (const error of errors) {
      console.error(`[error] ${error}`);
    }
    process.exit(1);
  }

  console.log(`Validated ${files.length} locale file(s) successfully.`);
}

runLocaleValidation();
