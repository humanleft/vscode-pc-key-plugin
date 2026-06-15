import * as vscode from 'vscode';

export class Logger implements vscode.Disposable {
  private channel: vscode.OutputChannel;

  constructor() {
    this.channel = vscode.window.createOutputChannel('PC Key');
  }

  info(message: string): void {
    this.log('INFO', message);
  }

  error(message: string, error?: Error): void {
    this.log('ERROR', message);
    if (error?.stack) {
      this.channel.appendLine(error.stack);
    }
  }

  private log(level: string, message: string): void {
    const timestamp = new Date().toISOString();
    this.channel.appendLine(`[${timestamp}] [${level}] ${message}`);
  }

  dispose(): void {
    this.channel.dispose();
  }
}
