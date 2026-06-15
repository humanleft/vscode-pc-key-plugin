import * as vscode from 'vscode';
import { Logger } from './utils/logger';
import { TerminalService } from './core/terminalService';
import { ConfigService } from './config/configService';
import { KeyTreeProvider } from './ui/keyTreeProvider';
import { KeyDef } from './core/types';

let logger: Logger;
let terminalService: TerminalService;
let configService: ConfigService;
let keyTreeProvider: KeyTreeProvider;

export function activate(context: vscode.ExtensionContext) {
  logger = new Logger();
  terminalService = new TerminalService();
  configService = new ConfigService();

  // Create TreeView
  keyTreeProvider = new KeyTreeProvider(terminalService);
  const treeView = vscode.window.createTreeView('pcKey.treeView', {
    treeDataProvider: keyTreeProvider,
    showCollapseAll: true
  });
  context.subscriptions.push(treeView);

  // Initialize keys
  const keys = configService.getKeys();
  keyTreeProvider.refresh(keys);

  // Register sendKey command
  const sendKeyCommand = vscode.commands.registerCommand('pcKey.sendKey', async (key: KeyDef) => {
    if (key.command) {
      await terminalService.executeCommand(key.command);
    } else if (key.sequence) {
      await terminalService.sendSequence(key.sequence);
    }
  });
  context.subscriptions.push(sendKeyCommand);

  // Register toggle command
  const toggleCommand = vscode.commands.registerCommand('pcKey.toggle', async () => {
    await vscode.commands.executeCommand('workbench.action.focusSideBar');
    await vscode.commands.executeCommand('workbench.view.explorer');
    await vscode.commands.executeCommand('pcKey.treeView.focus');
  });
  context.subscriptions.push(toggleCommand);

  // Status bar
  const statusBar = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right,
    100
  );
  statusBar.text = '$(keyboard) Keys';
  statusBar.command = 'pcKey.toggle';
  statusBar.tooltip = 'Show PC Key Panel';
  statusBar.show();
  context.subscriptions.push(statusBar);

  // Config change listener
  const configDisposable = configService.onConfigChanged(() => {
    const keys = configService.getKeys();
    keyTreeProvider.refresh(keys);
    logger.info('Configuration changed, refreshed keys');
  });
  context.subscriptions.push(configDisposable);

  logger.info('PC Key extension activated');
}

export function deactivate() {
  logger?.dispose();
  configService?.dispose();
  keyTreeProvider?.dispose();
}
