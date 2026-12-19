export type CommitFormat = "conventional" | "gitmoji" | "simple";
export type StageMode = "stagedOnly" | "allChanges" | "askIfBoth";
export type CommitType =
  | "feat"
  | "fix"
  | "docs"
  | "style"
  | "refactor"
  | "test"
  | "chore"
  | "build"
  | "ci";

export type ChangeKind = "added" | "modified" | "deleted" | "renamed";

export interface GitFileChange {
  path: string;
  kind: ChangeKind;
  staged: boolean;
}

export interface PathRule {
  type: CommitType;
  scope?: string;
}

export interface ExtensionConfig {
  language: string;
  localesPath: string;
  commitFormat: CommitFormat;
  stageMode: StageMode;
  maxSubjectLength: number;
  includeFileList: boolean;
  includeExtendedBody: boolean;
  ignorePatterns: string[];
  pathRules: Record<string, PathRule>;
}

export interface LocaleDictionary {
  meta: {
    locale: string;
    name: string;
    version: number;
  };
  types: Record<CommitType, { label: string; emoji: string }>;
  actions: Record<ChangeKind, string>;
  phrases?: {
    singleFile: string;
    singleFileNoScope: string;
    groupInScope: string;
    multiGroup: string;
    verbAdded: string;
    verbModified: string;
    verbDeleted: string;
    verbRenamed: string;
    and: string;
    introBody: string;
  };
  extendedBody?: {
    title: string;
    scopeLabel: string;
    typeLabel: string;
    sectionAdded: string;
    sectionModified: string;
    sectionDeleted: string;
    sectionRenamed: string;
  };
  templates: {
    conventional: string;
    gitmoji: string;
    simple: string;
  };
  body: {
    summaryHeader: string;
    countsLine: string;
    fileLine: string;
  };
}


export interface LocaleDictionary {
  meta: {
    locale: string;
    name: string;
    version: number;
  };
  types: Record<CommitType, { label: string; emoji: string }>;
  actions: Record<ChangeKind, string>;
  templates: {
    conventional: string;
    gitmoji: string;
    simple: string;
  };
  body: {
    summaryHeader: string;
    countsLine: string;
    fileLine: string;
  };
}

export interface LocaleDictionary {
  meta: {
    locale: string;
    name: string;
    version: number;
  };
  types: Record<CommitType, { label: string; emoji: string }>;
  actions: Record<ChangeKind, string>;
  phrases?: {
    singleFile: string;
    singleFileNoScope: string;
    groupInScope: string;
    multiGroup: string;
    verbAdded: string;
    verbModified: string;
    verbDeleted: string;
    verbRenamed: string;
    and: string;
    introBody: string;
  };
  templates: {
    conventional: string;
    gitmoji: string;
    simple: string;
  };
  body: {
    summaryHeader: string;
    countsLine: string;
    fileLine: string;
  };
}

