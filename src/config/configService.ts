import * as vscode from 'vscode';
import { KeyDef, CustomKeyConfig, KeyCategory } from '../core/types';
import { DEFAULT_KEYS } from './defaultKeys';

export class ConfigService {
  private debounceTimer: NodeJS.Timeout | undefined;

  getKeys(): KeyDef[] {
    const config = vscode.workspace.getConfiguration('pcKey');
    const customKeys = config.get<CustomKeyConfig[]>('customKeys') ?? [];
    return this.mergeKeys(DEFAULT_KEYS, customKeys);
  }

  private mergeKeys(defaults: readonly KeyDef[], custom: CustomKeyConfig[]): KeyDef[] {
    const map = new Map<string, KeyDef>();

    defaults.forEach(k => map.set(k.id, k));

    custom.forEach(ck => {
      if (ck.enabled === false) {
        map.delete(ck.id);
        return;
      }

      const existing = map.get(ck.id);
      if (existing) {
        map.set(ck.id, {
          ...existing,
          label: ck.label || existing.label,
          sequence: ck.sequence || existing.sequence,
          category: ck.category || existing.category,
          priority: ck.priority ?? existing.priority
        });
      } else {
        map.set(ck.id, {
          id: ck.id,
          label: ck.label,
          sequence: ck.sequence,
          category: ck.category || KeyCategory.Custom,
          priority: ck.priority ?? 0
        });
      }
    });

    return Array.from(map.values()).sort((a, b) => b.priority - a.priority);
  }

  onConfigChanged(callback: () => void): vscode.Disposable {
    return vscode.workspace.onDidChangeConfiguration(e => {
      if (e.affectsConfiguration('pcKey')) {
        if (this.debounceTimer) {
          clearTimeout(this.debounceTimer);
        }
        this.debounceTimer = setTimeout(callback, 300);
      }
    });
  }

  dispose(): void {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
  }
}
