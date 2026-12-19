import * as fs from "fs";
import * as path from "path";
import * as vscode from "vscode";
import { LocaleDictionary } from "../types";

const REQUIRED_TYPES = [
  "feat",
  "fix",
  "docs",
  "style",
  "refactor",
  "test",
  "chore",
  "build",
  "ci",
] as const;

export class LocaleLoader {
  private readonly cache = new Map<string, LocaleDictionary>();
  private watcher?: vscode.FileSystemWatcher;

  constructor(
    private readonly extensionUri: vscode.Uri,
    private readonly output: vscode.OutputChannel,
  ) {}

  public reload(customLocalesPath?: string): void {
    this.cache.clear();
    this.loadBuiltInLocales();
    if (customLocalesPath) {
      this.loadFolderLocales(this.resolvePath(customLocalesPath));
    }
  }

  public setupWatcher(customLocalesPath: string, onReload: () => void): void {
    this.watcher?.dispose();
    const resolved = this.resolvePath(customLocalesPath);
    if (!resolved) {
      return;
    }

    const pattern = new vscode.RelativePattern(resolved, "*.json");
    this.watcher = vscode.workspace.createFileSystemWatcher(pattern);
    const trigger = () => {
      this.reload(customLocalesPath);
      onReload();
    };
    this.watcher.onDidCreate(trigger);
    this.watcher.onDidChange(trigger);
    this.watcher.onDidDelete(trigger);
  }

  public getAvailableLocales(): Array<{ code: string; name: string }> {
    return Array.from(this.cache.entries()).map(([code, dict]) => ({
      code,
      name: dict.meta.name,
    }));
  }

  public getLocale(preferred: string): LocaleDictionary {
    return (
      this.cache.get(preferred) ??
      this.cache.get("en") ??
      this.cache.get("es") ??
      this.cache.values().next().value!
    );
  }

  public dispose(): void {
    this.watcher?.dispose();
  }

  private loadBuiltInLocales(): void {
    const builtInDir = path.join(this.extensionUri.fsPath, "locales");
    this.loadFolderLocales(builtInDir);
  }

  private loadFolderLocales(folderPath?: string): void {
    if (!folderPath || !fs.existsSync(folderPath)) {
      return;
    }

    const files = fs.readdirSync(folderPath).filter((f) => f.endsWith(".json"));
    for (const file of files) {
      const fullPath = path.join(folderPath, file);
      const parsed = this.readAndValidate(fullPath);
      if (parsed) {
        const code = parsed.meta.locale || path.basename(file, ".json");
        this.cache.set(code, parsed);
      }
    }
  }

  private readAndValidate(filePath: string): LocaleDictionary | undefined {
    try {
      const raw = fs.readFileSync(filePath, "utf8");
      const data = JSON.parse(raw) as LocaleDictionary;

      if (
        !data?.meta?.locale ||
        !data?.templates ||
        !data?.actions ||
        !data?.body
      ) {
        throw new Error("Missing required top-level sections.");
      }
      for (const t of REQUIRED_TYPES) {
        if (!data.types?.[t]?.label || !data.types?.[t]?.emoji) {
          throw new Error(`Missing or invalid type entry: ${t}`);
        }
      }
      return data;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.output.appendLine(
        `[i18n] Invalid locale file "${filePath}": ${msg}`,
      );
      vscode.window.showWarningMessage(
        `auto-commit: Invalid locale JSON "${path.basename(filePath)}". Check Output.`,
      );
      return undefined;
    }
  }

  private resolvePath(target: string): string | undefined {
    if (path.isAbsolute(target)) {
      return target;
    }
    const workspaceFolder = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
    return workspaceFolder ? path.join(workspaceFolder, target) : undefined;
  }
}
