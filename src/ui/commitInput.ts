import * as vscode from "vscode";
import { CommitFormat, ExtensionConfig, StageMode } from "../types";

export function readExtensionConfig(): ExtensionConfig {
  const cfg = vscode.workspace.getConfiguration("autoCommit");
  return {
    language: cfg.get<string>("language", "en"),
    localesPath: cfg.get<string>("localesPath", ".vscode/commit-locales"),
    commitFormat: cfg.get<CommitFormat>("commitFormat", "conventional"),
    stageMode: cfg.get<StageMode>("stageMode", "askIfBoth"),
    maxSubjectLength: cfg.get<number>("maxSubjectLength", 72),
    includeFileList: cfg.get<boolean>("includeFileList", true),
    includeExtendedBody: cfg.get<boolean>("includeExtendedBody", true),
    ignorePatterns: cfg.get<string[]>("ignorePatterns", []),
    pathRules: cfg.get("pathRules", {}),
  };
}

export async function setCommitBoxMessage(
  inputBox: { value: string },
  message: string,
): Promise<void> {
  inputBox.value = message;
  await vscode.commands.executeCommand("workbench.view.scm");
}
