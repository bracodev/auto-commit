import * as path from "path";
import {
  ChangeKind,
  CommitType,
  ExtensionConfig,
  GitFileChange,
  LocaleDictionary,
} from "../types";

export function generateCommitMessage(
  changes: GitFileChange[],
  config: ExtensionConfig,
  locale: LocaleDictionary,
): string {
  const counts: Record<ChangeKind, number> = {
    added: 0,
    modified: 0,
    deleted: 0,
    renamed: 0,
  };
  for (const c of changes) {
    counts[c.kind] += 1;
  }

  const { type, scope } = inferTypeAndScope(changes, config);
  const subject = buildNaturalSubject(
    changes,
    counts,
    scope,
    locale,
    config.maxSubjectLength,
  );
  const emoji = locale.types[type].emoji;
  const scopePart = scope ? `(${scope})` : "";

  const header = renderTemplate(locale.templates[config.commitFormat], {
    type,
    scope: scopePart,
    emoji,
    subject,
  });

  const sections: string[] = [header];

  if (config.includeExtendedBody) {
    sections.push(buildExtendedBody(changes, counts, type, scope, locale));
  }

  if (config.includeFileList) {
    const countsLine = renderTemplate(locale.body.countsLine, {
      added: String(counts.added),
      modified: String(counts.modified),
      deleted: String(counts.deleted),
      renamed: String(counts.renamed),
    });

    const lines = changes.map((c) =>
      renderTemplate(locale.body.fileLine, {
        action: locale.actions[c.kind],
        path: c.path,
      }),
    );

    const intro = locale.phrases?.introBody ?? locale.body.summaryHeader;
    sections.push(`${intro} ${countsLine}.\n${lines.join("\n")}`);
  }

  return sections.join("\n\n");
}

function buildNaturalSubject(
  changes: GitFileChange[],
  counts: Record<ChangeKind, number>,
  scope: string | undefined,
  locale: LocaleDictionary,
  maxLength: number,
): string {
  const phrases = locale.phrases;

  if (changes.length === 1) {
    const only = changes[0];
    const verb = verbForKind(only.kind, phrases);
    const readableName = humanizeFileName(path.basename(only.path));
    const raw = scope
      ? (phrases?.singleFile ?? "{verb} {file} in {scope}")
          .replace("{verb}", verb)
          .replace("{file}", readableName)
          .replace("{scope}", scope)
      : (phrases?.singleFileNoScope ?? "{verb} {file}")
          .replace("{verb}", verb)
          .replace("{file}", readableName);
    return truncate(capitalizeFirst(raw), maxLength);
  }

  const clauses: string[] = [];
  const joiner = phrases?.and ?? "and";

  if (counts.added > 0) {
    clauses.push(
      `${phrases?.verbAdded ?? "add"} ${counts.added} ${pluralFiles(counts.added, locale)}`,
    );
  }
  if (counts.modified > 0) {
    clauses.push(
      `${phrases?.verbModified ?? "update"} ${counts.modified} ${pluralFiles(counts.modified, locale)}`,
    );
  }
  if (counts.deleted > 0) {
    clauses.push(
      `${phrases?.verbDeleted ?? "remove"} ${counts.deleted} ${pluralFiles(counts.deleted, locale)}`,
    );
  }
  if (counts.renamed > 0) {
    clauses.push(
      `${phrases?.verbRenamed ?? "rename"} ${counts.renamed} ${pluralFiles(counts.renamed, locale)}`,
    );
  }

  const joined = joinWithAnd(clauses, joiner);
  const raw = scope
    ? `${joined} in ${scope}`
    : (phrases?.multiGroup ?? "{summary}").replace("{summary}", joined);

  return truncate(capitalizeFirst(raw), maxLength);
}

function verbForKind(
  kind: ChangeKind,
  phrases: LocaleDictionary["phrases"],
): string {
  switch (kind) {
    case "added":
      return phrases?.verbAdded ?? "add";
    case "modified":
      return phrases?.verbModified ?? "update";
    case "deleted":
      return phrases?.verbDeleted ?? "remove";
    case "renamed":
      return phrases?.verbRenamed ?? "rename";
  }
}

function pluralFiles(count: number, locale: LocaleDictionary): string {
  const isEs = locale.meta.locale.startsWith("es");
  if (isEs) {
    return count === 1 ? "archivo" : "archivos";
  }
  return count === 1 ? "file" : "files";
}

function humanizeFileName(fileName: string): string {
  const ext = path.extname(fileName);
  const base = fileName.slice(0, fileName.length - ext.length);
  const spaced = base
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ");
  return `${spaced}${ext}`;
}

function joinWithAnd(items: string[], joiner: string): string {
  if (items.length <= 1) {
    return items[0] ?? "";
  }
  const head = items.slice(0, -1).join(", ");
  const tail = items[items.length - 1];
  return `${head} ${joiner} ${tail}`;
}

function capitalizeFirst(text: string): string {
  return text ? text[0].toUpperCase() + text.slice(1) : text;
}

function truncate(text: string, maxLength: number): string {
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}

function inferTypeAndScope(
  changes: GitFileChange[],
  config: ExtensionConfig,
): { type: CommitType; scope?: string } {
  for (const change of changes) {
    for (const [needle, rule] of Object.entries(config.pathRules)) {
      if (change.path.includes(needle)) {
        return { type: rule.type, scope: rule.scope };
      }
    }
  }

  const hasAdded = changes.some((c) => c.kind === "added");
  const allDocs = changes.every((c) => /\.(md|mdx|txt)$/i.test(c.path));
  if (allDocs) {
    return { type: "docs", scope: "docs" };
  }

  const firstDir = changes[0]?.path.split("/")[0];
  const scope =
    firstDir && firstDir !== changes[0]?.path ? firstDir : undefined;

  return { type: hasAdded ? "feat" : "chore", scope };
}

function renderTemplate(
  template: string,
  vars: Record<string, string>,
): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, value),
    template,
  );
}

function buildExtendedBody(
  changes: GitFileChange[],
  counts: Record<ChangeKind, number>,
  type: CommitType,
  scope: string | undefined,
  locale: LocaleDictionary,
): string {
  const ext = locale.extendedBody;
  const isEs = locale.meta.locale.startsWith("es");

  const title =
    ext?.title ?? (isEs ? "Descripción extendida" : "Extended description");
  const typeLabel =
    ext?.typeLabel ?? (isEs ? "Tipo inferido" : "Inferred type");
  const scopeLabel = ext?.scopeLabel ?? (isEs ? "Alcance" : "Scope");

  const grouped: Record<ChangeKind, string[]> = {
    added: [],
    modified: [],
    deleted: [],
    renamed: [],
  };
  for (const c of changes) {
    grouped[c.kind].push(c.path);
  }

  const metaLines = [
    `- ${typeLabel}: ${type} (${locale.types[type].label})`,
    `- ${scopeLabel}: ${scope ?? (isEs ? "general" : "global")}`,
  ];

  const sections: Array<[ChangeKind, string, number]> = [
    [
      "added",
      ext?.sectionAdded ?? (isEs ? "Archivos creados" : "Added files"),
      counts.added,
    ],
    [
      "modified",
      ext?.sectionModified ??
        (isEs ? "Archivos modificados" : "Modified files"),
      counts.modified,
    ],
    [
      "deleted",
      ext?.sectionDeleted ?? (isEs ? "Archivos eliminados" : "Deleted files"),
      counts.deleted,
    ],
    [
      "renamed",
      ext?.sectionRenamed ?? (isEs ? "Archivos renombrados" : "Renamed files"),
      counts.renamed,
    ],
  ];

  const breakdown: string[] = [];
  for (const [kind, label, count] of sections) {
    if (count > 0) {
      const files = grouped[kind].map((p) => `  - \`${p}\``).join("\n");
      breakdown.push(`- ${label} (${count}):\n${files}`);
    }
  }

  return `${title}:\n${metaLines.join("\n")}\n${breakdown.join("\n")}`;
}
