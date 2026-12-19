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
  const subject = buildSubject(
    changes,
    counts,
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

  return `${header}\n\n${locale.body.summaryHeader}: ${countsLine}\n${lines.join("\n")}`;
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

function buildSubject(
  changes: GitFileChange[],
  counts: Record<ChangeKind, number>,
  locale: LocaleDictionary,
  maxLength: number,
): string {
  let raw: string;
  if (changes.length === 1) {
    const only = changes[0];
    raw = `${locale.actions[only.kind]} ${path.basename(only.path)}`;
  } else {
    raw = renderTemplate(locale.body.countsLine, {
      added: String(counts.added),
      modified: String(counts.modified),
      deleted: String(counts.deleted),
      renamed: String(counts.renamed),
    });
  }

  return raw.length > maxLength ? `${raw.slice(0, maxLength - 1)}…` : raw;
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
