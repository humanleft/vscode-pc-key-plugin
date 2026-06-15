import * as vscode from 'vscode';
import { TerminalService } from '../core/terminalService';
import { KeyDef, KeyCategory } from '../core/types';

export class KeyTreeProvider implements vscode.TreeDataProvider<KeyItem> {
  private _onDidChangeTreeData = new vscode.EventEmitter<KeyItem | undefined | void>();
  readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

  private keys: KeyDef[] = [];

  constructor(_terminalService: TerminalService) {}

  refresh(keys: KeyDef[]): void {
    this.keys = keys;
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: KeyItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: KeyItem): Thenable<KeyItem[]> {
    if (!element) {
      // Root level: group by category
      const groups = new Map<KeyCategory, KeyDef[]>();
      this.keys.forEach(k => {
        if (!groups.has(k.category)) groups.set(k.category, []);
        groups.get(k.category)!.push(k);
      });

      const items: KeyItem[] = [];
      groups.forEach((keys, category) => {
        const label = category.charAt(0).toUpperCase() + category.slice(1);
        const groupItem = new KeyItem(label, category, true);
        groupItem.keys = keys;
        items.push(groupItem);
      });

      return Promise.resolve(items);
    } else {
      // Expanded group: show keys with spacing
      const items: KeyItem[] = [];
      (element.keys || []).forEach((k, index) => {
        // Add spacing row before each key (except first)
        if (index > 0) {
          const spacer = new KeyItem('', k.category, false);
          spacer.description = '─────────';
          items.push(spacer);
        }
        // Add key item
        const item = new KeyItem(k.label, k.category, false);
        item.command = {
          command: 'pcKey.sendKey',
          title: k.label,
          arguments: [k]
        };
        item.description = this.getKeyDescription(k);
        item.iconPath = this.getKeyIcon(k);
        items.push(item);
      });
      return Promise.resolve(items);
    }
  }

  private getKeyDescription(key: KeyDef): string {
    if (key.sequence) return key.sequence.replace(/\x1b/g, 'ESC');
    if (key.command) return 'Command';
    return '';
  }

  private getKeyIcon(key: KeyDef): vscode.ThemeIcon {
    switch (key.category) {
      case KeyCategory.Control:
        return new vscode.ThemeIcon('symbol-key');
      case KeyCategory.Signal:
        return new vscode.ThemeIcon('warning');
      case KeyCategory.Navigation:
        return new vscode.ThemeIcon('arrow-right');
      default:
        return new vscode.ThemeIcon('circle-outline');
    }
  }

  dispose(): void {
    this._onDidChangeTreeData.dispose();
  }
}

export class KeyItem extends vscode.TreeItem {
  keys?: KeyDef[];

  constructor(
    public readonly label: string,
    public readonly category: KeyCategory,
    public readonly isGroup: boolean
  ) {
    super(
      label,
      isGroup
        ? vscode.TreeItemCollapsibleState.Collapsed
        : vscode.TreeItemCollapsibleState.None
    );
  }
}
