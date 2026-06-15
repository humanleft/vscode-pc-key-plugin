export enum KeyCategory {
  Control = 'control',
  Signal = 'signal',
  Navigation = 'navigation',
  Custom = 'custom'
}

export interface KeyDef {
  readonly id: string;
  readonly label: string;
  readonly sequence?: string;
  readonly command?: string;
  readonly category: KeyCategory;
  readonly priority: number;
}

export interface CustomKeyConfig {
  readonly id: string;
  readonly label: string;
  readonly sequence: string;
  readonly category?: KeyCategory;
  readonly priority?: number;
  readonly enabled?: boolean;
}
