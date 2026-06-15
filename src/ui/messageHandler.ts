import { TerminalService } from '../core/terminalService';
import { KeyDef } from '../core/types';

export interface WebviewMessage {
  type: string;
  id?: string;
}

export class MessageHandler {
  constructor(
    private terminalService: TerminalService
  ) {}

  async handleMessage(message: WebviewMessage, keys: KeyDef[]): Promise<void> {
    if (message.type === 'sendKey' && message.id) {
      const key = keys.find(k => k.id === message.id);
      if (!key) return;
      if (key.command) {
        await this.terminalService.executeCommand(key.command);
      } else {
        await this.terminalService.sendSequence(key.sequence || '');
      }
    }
  }

  async sendKeys(_keys: KeyDef[]): Promise<void> {
    // Keys are embedded in HTML template, no need to send via message
  }

  async refreshKeys(_keys: KeyDef[]): Promise<void> {
    // Keys are embedded in HTML template, no need to send via message
  }
}
