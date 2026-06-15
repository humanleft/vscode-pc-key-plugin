# PC Key Plugin — v3 审查修复版

## CRITICAL 修复
- C1: sendSequence 失败时 → showWarningMessage('请先打开终端')
- C2: main.js DOMContentLoaded → postMessage({type:'webviewReady'}) → extension 标记就绪

## HIGH 修复
- H1: keyBarPanel.ts 拆分 → media/panel.html + messageHandler.ts
- H2: CSS 用外部文件 media/main.css，不内联
- H3: terminalService 显式检查 activeTerminal，undefined 提前返回
- H4: 配置变更时先 dispose 旧命令再注册新命令
- H5: activationEvents 添加 "onCommand:pcKey.toggle"

## MEDIUM 修复
- 补充 .gitignore、README.md
- @types/vscode 与 engines 对齐 (^1.74.0)
- 移除 stateService（VS Code 自动管理 view 显隐）
- 方向键拆为 4 个独立 KeyDef
- configService 添加 300ms debounce

## LOW 修复
- logger OutputChannel push 到 subscriptions
- 补充单元测试步骤

## 项目结构（v3）
```
├── src/
│   ├── extension.ts              # 入口
│   ├── config/
│   │   ├── configService.ts      # 配置（300ms debounce）
│   │   └── defaultKeys.ts        # 10 个独立 KeyDef
│   ├── core/
│   │   ├── types.ts              # KeyDef, KeyCategory
│   │   ├── terminalService.ts    # 检查 activeTerminal + showWarning
│   │   └── keyCommandFactory.ts  # 动态注册 + dispose
│   ├── ui/
│   │   ├── keyBarPanel.ts        # WebviewViewProvider（<200行）
│   │   └── messageHandler.ts     # 消息处理
│   └── utils/
│       └── logger.ts             # OutputChannel
├── media/
│   ├── panel.html                # HTML 模板
│   ├── main.js                   # Webview JS（webviewReady）
│   └── main.css                  # 外部样式
├── package.json
├── tsconfig.json
├── .gitignore
├── README.md
└── .vscodeignore
```

## 数据流（v3）
```
[初始化]
main.js ready → webviewReady → extension 标记就绪 → initKeys 给 Webview

[按键]
Webview 点击 → sendKey → terminalService:
  activeTerminal undefined? → showWarning → return
  有终端 → executeCommand sendSequence → 完成

[配置变更]
onDidChangeConfiguration → 300ms debounce → dispose 旧命令 → register 新命令 → refreshKeys
```

## 按键定义（10 个独立 KeyDef）
esc=\x1b, tab=\t, ctrl-c=\x03, ctrl-z=\x1a, ctrl-d=\x04
up=\x1b[A, down=\x1b[B, right=\x1b[C, left=\x1b[D

## package.json activationEvents
["onView:pcKey.panel", "onCommand:pcKey.toggle"]

## Webview 就绪协议
1. extension 创建 Webview → 注入 HTML（引用 main.css + main.js）
2. main.js DOMContentLoaded → postMessage({type:'webviewReady'})
3. extension 收到 → 标记 _webviewReady=true → postMessage({type:'initKeys', keys})
4. main.js 收到 initKeys → 渲染按钮网格
5. 用户点击按钮 → postMessage({type:'sendKey', id}) → extension 处理

## 消息类型
Webview → Extension: {type:'webviewReady'} | {type:'sendKey', id:string}
Extension → Webview: {type:'initKeys', keys:KeyDef[]} | {type:'refreshKeys', keys:KeyDef[]}
