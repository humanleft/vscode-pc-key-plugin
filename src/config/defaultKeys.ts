import { KeyDef, KeyCategory } from "../core/types";
export const DEFAULT_KEYS: KeyDef[] = [
  { id: "esc", label: "ESC", sequence: "", category: KeyCategory.Control, priority: 100
},
  { id: "tab", label: "Tab", sequence: "	", category: KeyCategory.Control, priority: 90 },
  { id: "ctrl-c", label: "Ctrl+C", sequence: "", category: KeyCategory.Signal, priority:
80 },
  { id: "ctrl-z", label: "Ctrl+Z", sequence: "", category: KeyCategory.Signal, priority:
70 },
  { id: "ctrl-u", label: "Ctrl+U", sequence: "", category: KeyCategory.Signal, priority:
65 },
  { id: "ctrl-d", label: "Ctrl+D", sequence: "", category: KeyCategory.Signal, priority:
60 },
  { id: "up", label: "↑", sequence: "[A", category: KeyCategory.Navigation,
priority: 50 },
  { id: "down", label: "↓", sequence: "[B", category: KeyCategory.Navigation,
priority: 40 },
  { id: "right", label: "→", sequence: "[C", category: KeyCategory.Navigation,
priority: 30 },
  { id: "left", label: "←", sequence: "[D", category: KeyCategory.Navigation,
priority: 20 }
,
  { id:"copy", label:"Copy", command:"workbench.action.terminal.copySelection", category:KeyCategory.Control, priority:85 },
  { id:"paste", label:"Paste", command:"workbench.action.terminal.paste", category:KeyCategory.Control, priority:75 }
];
