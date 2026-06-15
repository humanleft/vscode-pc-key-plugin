# PC Key Plugin — 实施步骤（v3）

## 步骤 1：初始化
- package.json（engines.vscode:^1.74.0, @types/vscode:^1.74.0, activationEvents 含 onCommand:pcKey.toggle）
- tsconfig.json, .vscodeignore, .gitignore, README.md

## 步骤 2：类型和数据
- src/core/types.ts — KeyDef, KeyCategory
- src/config/defaultKeys.ts — 10 个独立 KeyDef

## 步骤 3：基础设施
- src/utils/logger.ts — OutputChannel（push 到 subscriptions）
- src/core/terminalService.ts — 检查 activeTerminal，undefined 则 showWarning
- src/config/configService.ts — 合并配置，300ms debounce

## 步骤 4：Webview 面板（拆分为 3 个文件）
- src/ui/keyBarPanel.ts — WebviewViewProvider（<200行，仅协调）
- src/ui/messageHandler.ts — 消息处理逻辑
- media/panel.html — HTML 模板（从 getHtml 拆分）
- media/main.css — 外部样式（颜色分组、48dp、touch-action:manipulation）
- media/main.js — DOMContentLoaded → webviewReady → 渲染按钮 → 点击 → sendKey

## 步骤 5：入口串联
- src/extension.ts — activate：
  1. 初始化 logger, terminalService, configService
  2. 创建 KeyBarPanel
  3. 注册 pcKey.toggle 命令
  4. 创建状态栏 [Keys] 按钮
  5. 监听消息 → terminalService
  6. 监听配置变更（debounce）→ dispose 旧命令 → register 新命令 → refreshKeys

## 步骤 6：单元测试
- configService 合并逻辑测试
- terminalService 边界情况测试
- keyCommandFactory dispose/register 测试

## 步骤 7：验证
- npm run compile
- F5 调试
- 验证清单（见下方）
- Android + code-server 实际测试

## 验证清单
- [ ] compile 无错误
- [ ] F5 扩展宿主启动成功
- [ ] 命令面板 "PC Key: Toggle" → 侧边栏出现
- [ ] 点击 ESC → 终端收到 ESC
- [ ] 点击方向键 → 光标移动
- [ ] 无终端时点击 → 弹出警告（C1 修复验证）
- [ ] 配置变更 → 面板刷新（无命令泄漏）
- [ ] code-server + Android 触摸测试
