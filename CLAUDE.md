# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Build
npm run compile

# Watch mode
npm run watch

# Run tests
npm test

# Run single test file
npm run compile && node ./out/test/runTest.js

# Lint
npm run lint

# Package VSIX
npx vsce package --allow-missing-repository
```

## Architecture

VS Code extension providing virtual terminal keys for code-server/mobile browsers.

### Core Components

**Extension Entry** (`src/extension.ts`)
- Registers TreeView provider and commands
- Creates status bar item for quick access

**TreeView Implementation** (`src/ui/keyTreeProvider.ts`)
- Uses native VS Code TreeView (not Webview) for HTTPS compatibility
- Groups keys by category: Control, Signal, Navigation
- Each key item has a command that triggers `pcKey.sendKey`

**Terminal Service** (`src/core/terminalService.ts`)
- `sendSequence()` - sends terminal escape sequences via `workbench.action.terminal.sendSequence`
- `executeCommand()` - executes VS Code commands (for copy/paste)

**Key Definitions** (`src/core/types.ts`, `src/config/defaultKeys.ts`)
- `KeyDef` interface: id, label, sequence/command, category, priority
- Keys can use either `sequence` (terminal escape) or `command` (VS Code command)
- Default keys: ESC, Tab, Ctrl+C/Z/U/D, arrows, Copy, Paste

### Key Concepts

1. **TreeView over Webview**: Webview requires `crypto.subtle` which fails on HTTPS with self-signed certs. TreeView uses native VS Code UI.

2. **Sequence vs Command**: 
   - Use `sequence` for terminal control codes (ESC, Ctrl+C, arrows)
   - Use `command` for VS Code actions (copy, paste)

3. **Category grouping**: Keys are grouped in TreeView by `KeyCategory` enum

4. **Priority ordering**: Higher priority values appear first within categories

## Testing

Tests use Mocha via `@vscode/test-electron`. Test files in `src/test/suite/`.
