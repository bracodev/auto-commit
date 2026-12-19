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

  if (!config.includeFileList) {
    return header;
  }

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
  return `${header}\n\n${intro} ${countsLine}.\n${lines.join("\n")}`;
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
