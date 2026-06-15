import * as vscode from 'vscode';
import { MessageHandler } from './messageHandler';
import { TerminalService } from '../core/terminalService';
import { KeyDef } from '../core/types';

export class KeyBarPanel implements vscode.WebviewViewProvider {
  public static readonly viewType = 'pcKey.panel';

  private messageHandler?: MessageHandler;
  private latestKeys: KeyDef[] = [];

  constructor(
    private readonly extensionUri: vscode.Uri,
    private terminalService: TerminalService
  ) {}

  resolveWebviewView(
    webviewView: vscode.WebviewView,
    _context: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken
  ): void {
    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [
        vscode.Uri.joinPath(this.extensionUri, 'media')
      ]
    };

    this.messageHandler = new MessageHandler(this.terminalService);

    webviewView.webview.onDidReceiveMessage(async (message) => {
      await this.messageHandler?.handleMessage(message, this.latestKeys);
    });

    webviewView.webview.html = this.getHtml();
  }

  async sendKeys(keys: KeyDef[]): Promise<void> {
    this.latestKeys = keys;
    await this.messageHandler?.sendKeys(keys);
  }

  async refreshKeys(keys: KeyDef[]): Promise<void> {
    this.latestKeys = keys;
    await this.messageHandler?.refreshKeys(keys);
  }

  private getHtml(): string {
    const nonce = this.getNonce();

    let html = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>PC Keys</title>';
    html += '<style>body{margin:0;padding:12px;font-family:-apple-system,BlinkMacSystemFont,sans-serif;background:#1e1e1e;color:#ccc}.key-group{display:flex;flex-direction:column;gap:8px;margin-bottom:16px}.group-label{font-size:11px;font-weight:600;text-transform:uppercase;opacity:.7;margin-bottom:4px}.group-buttons{display:flex;flex-wrap:wrap;gap:8px}.key-button{min-width:48px;min-height:48px;padding:8px 12px;border:1px solid rgba(255,255,255,.2);border-radius:4px;font-size:13px;font-weight:500;cursor:pointer;touch-action:manipulation;color:#fff;background:#0e639c}.key-button:active{transform:scale(.95)}.kb-c{background:#d97706}.kb-n{background:#059669}</style></head><body>';

    const groups: Record<string, KeyDef[]> = {};
    this.latestKeys.forEach(k => {
      if (!groups[k.category]) groups[k.category] = [];
      groups[k.category].push(k);
    });

    Object.keys(groups).forEach(cat => {
      const label = cat.charAt(0).toUpperCase() + cat.slice(1);
      const cls = cat === 'control' ? '' : cat === 'signal' ? 'kb-c' : cat === 'navigation' ? 'kb-n' : '';
      html += '<div class="key-group"><div class="group-label">' + label + '</div><div class="group-buttons">';
      groups[cat].forEach(key => {
        html += '<button class="key-button ' + cls + '" data-id="' + key.id + '">' + key.label + '</button>';
      });
      html += '</div></div>';
    });

    html += '<script nonce="' + nonce + '">(function(){var v=null;function getApi(){if(!v){try{v=acquireVsCodeApi()}catch(e){return null}}return v}document.querySelectorAll(".key-button").forEach(function(b){b.addEventListener("click",function(){var api=getApi();if(api){api.postMessage({type:"sendKey",id:b.dataset.id})}})})})();<\/script>';
    html += '</body></html>';
    return html;
  }

  private getNonce(): string {
    let text = '';
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) {
      text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
  }
}
