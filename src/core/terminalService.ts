import * as vscode from 'vscode';

export class TerminalService {
  async sendSequence(sequence: string): Promise<boolean> {
    const terminal = vscode.window.activeTerminal;
    if (!terminal) {
      vscode.window.showWarningMessage('PC Key: 请先打开终端');
      return false;
    }
    try {
      await vscode.commands.executeCommand(
        'workbench.action.terminal.sendSequence',
        {          text: sequence
        }
      );
      return true;
    } catch (error) {
      vscode.window.showErrorMessage(`PC Key: 发送失败 - ${error}`);
      return false;
    }
  }

  async executeCommand(command: string): Promise<boolean> {
    try {
      await vscode.commands.executeCommand(command);
      return true;
    } catch (error) {
      vscode.window.showErrorMessage(`PC Key: 命令失败 - ${error}`);
      return false;
    }
  }
}
