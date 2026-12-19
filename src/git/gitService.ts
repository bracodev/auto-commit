import * as vscode from "vscode";
import { ChangeKind, GitFileChange } from "../types";

interface GitStatusItem {
  uri: vscode.Uri;
  status: number;
}

interface GitRepository {
  rootUri: vscode.Uri;
  state: {
    indexChanges: GitStatusItem[];
    workingTreeChanges: GitStatusItem[];
  };
  inputBox: {
    value: string;
  };
}

interface GitAPI {
  repositories: GitRepository[];
}

export class GitService {
  public getPrimaryRepository(): GitRepository | undefined {
    const ext = vscode.extensions.getExtension<{ getAPI(v: number): GitAPI }>(
      "vscode.git",
    );
    if (!ext) {
      return undefined;
    }
    const api = ext.exports.getAPI(1);
    return api.repositories[0];
  }

  public getChanges(
    repo: GitRepository,
    ignorePatterns: string[],
  ): {
    staged: GitFileChange[];
    unstaged: GitFileChange[];
  } {
    const mapItems = (
      items: GitStatusItem[],
      staged: boolean,
    ): GitFileChange[] =>
      items
        .map((item) => ({
          path: vscode.workspace.asRelativePath(item.uri, false),
          kind: this.mapStatus(item.status),
          staged,
        }))
        .filter((change) => !this.isIgnored(change.path, ignorePatterns));

    return {
      staged: mapItems(repo.state.indexChanges, true),
      unstaged: mapItems(repo.state.workingTreeChanges, false),
    };
  }

  private mapStatus(status: number): ChangeKind {
    if (status === 1 || status === 7) {
      return "added";
    }
    if (status === 2 || status === 6) {
      return "deleted";
    }
    if (status === 3) {
      return "renamed";
    }
    return "modified";
  }

  private isIgnored(filePath: string, ignorePatterns: string[]): boolean {
    return ignorePatterns.some((pattern) => {
      const clean = pattern.replace(/^\*\*\/?/, "");
      return filePath.includes(clean);
    });
  }
}
