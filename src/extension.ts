import * as vscode from "vscode";
import { generateCommitMessage } from "./generator/commitGenerator";
import { GitService } from "./git/gitService";
import { LocaleLoader } from "./i18n/localeLoader";
import { GitFileChange } from "./types";
import { readExtensionConfig, setCommitBoxMessage } from "./ui/commitInput";

export function activate(context: vscode.ExtensionContext): void {
  const output = vscode.window.createOutputChannel("auto-commit");
  const localeLoader = new LocaleLoader(context.extensionUri, output);
  const gitService = new GitService();

  const initialConfig = readExtensionConfig();
  localeLoader.reload(initialConfig.localesPath);
  localeLoader.setupWatcher(initialConfig.localesPath, () => {
    output.appendLine("[i18n] Locales reloaded from watcher.");
  });

  const configListener = vscode.workspace.onDidChangeConfiguration((e) => {
    if (e.affectsConfiguration("autoCommit")) {
      const updated = readExtensionConfig();
      localeLoader.reload(updated.localesPath);
      localeLoader.setupWatcher(updated.localesPath, () => {
        output.appendLine("[i18n] Locales reloaded after config change.");
      });
    }
  });

  const generateCmd = vscode.commands.registerCommand(
    "autoCommit.generate",
    async () => {
      const repo = gitService.getPrimaryRepository();
      if (!repo) {
        vscode.window.showErrorMessage("auto-commit: No Git repository found.");
        return;
      }

      const config = readExtensionConfig();
      const { staged, unstaged } = gitService.getChanges(
        repo,
        config.ignorePatterns,
      );
      const changes = await resolveChanges(staged, unstaged, config.stageMode);

      if (!changes || changes.length === 0) {
        vscode.window.showInformationMessage(
          "auto-commit: No Git changes to summarize.",
        );
        return;
      }

      const dict = localeLoader.getLocale(config.language);
      const message = generateCommitMessage(changes, config, dict);
      await setCommitBoxMessage(repo.inputBox, message);
    },
  );

  const selectLanguageCmd = vscode.commands.registerCommand(
    "autoCommit.selectLanguage",
    async () => {
      const locales = localeLoader.getAvailableLocales();
      const picked = await vscode.window.showQuickPick(
        locales.map((l) => ({ label: l.code, description: l.name })),
        { placeHolder: "Select commit message language" },
      );
      if (picked) {
        await vscode.workspace
          .getConfiguration("autoCommit")
          .update(
            "language",
            picked.label,
            vscode.ConfigurationTarget.Workspace,
          );
      }
    },
  );

  const reloadCmd = vscode.commands.registerCommand(
    "autoCommit.reloadLocales",
    () => {
      const config = readExtensionConfig();
      localeLoader.reload(config.localesPath);
      vscode.window.showInformationMessage("auto-commit: Locales reloaded.");
    },
  );

  context.subscriptions.push(
    output,
    localeLoader,
    configListener,
    generateCmd,
    selectLanguageCmd,
    reloadCmd,
  );
}

export function deactivate(): void {
  // Subscriptions handle cleanup automatically.
}

async function resolveChanges(
  staged: GitFileChange[],
  unstaged: GitFileChange[],
  stageMode: string,
): Promise<GitFileChange[] | undefined> {
  if (stageMode === "stagedOnly") {
    return staged;
  }
  if (stageMode === "allChanges") {
    return [...staged, ...unstaged];
  }
  if (staged.length > 0 && unstaged.length === 0) {
    return staged;
  }
  if (staged.length === 0 && unstaged.length > 0) {
    return unstaged;
  }
  if (staged.length === 0 && unstaged.length === 0) {
    return [];
  }

  const pick = await vscode.window.showQuickPick(
    [
      { label: "Staged changes only", value: staged },
      {
        label: "All changes (staged + unstaged)",
        value: [...staged, ...unstaged],
      },
    ],
    { placeHolder: "Which Git changes should be used?" },
  );
  return pick?.value;
}
