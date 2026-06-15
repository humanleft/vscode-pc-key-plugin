# PC Key

VS Code 扩展，为移动端和 code-server 提供虚拟终端按键。

## 功能特性

- 🎯 **TreeView 实现** - 不依赖 Webview，支持 HTTPS 自签名证书环境
- 📱 **触摸友好** - 按钮间距优化，适合手机/平板操作
- ⌨️ **常用按键** - ESC、Tab、Ctrl+C/Z/U/D、方向键
- 📋 **复制粘贴** - 快速复制和粘贴终端内容
- 🎨 **分类显示** - 按键按 Control/Signal/Navigation 分组

## 安装

### 从 VSIX 安装

1. 下载最新的 `pc-key-0.1.0.vsix` 文件
2. 在 code-server 中：`Ctrl+Shift+P` → `Extensions: Install from VSIX...`
3. 选择下载的 VSIX 文件

### 命令行安装

```bash
code-server --install-extension pc-key-0.1.0.vsix
```

## 使用方法

1. 按 `F1` 或 `Ctrl+Shift+P` 打开命令面板
2. 输入 `PC Key: Toggle Key Panel` 或点击状态栏的 `⌨ Keys` 按钮
3. 在侧边栏的 **PC Keys** 面板中展开分类
4. 点击按键发送到终端

## 支持的按键

### Control（控制）
| 按键 | 功能 |
|------|------|
| ESC | 退出/取消 |
| Tab | 制表符/自动补全 |
| Copy | 复制选中内容 |
| Paste | 粘贴 |

### Signal（信号）
| 按键 | 功能 |
|------|------|
| Ctrl+C | 中断当前进程 |
| Ctrl+Z | 挂起进程 |
| Ctrl+U | 删除当前行 |
| Ctrl+D | 发送 EOF/退出 |

### Navigation（导航）
| 按键 | 功能 |
|------|------|
| ↑ | 上/历史命令 |
| ↓ | 下/历史命令 |
| → | 右移光标 |
| ← | 左移光标 |

## 自定义按键

在 `settings.json` 中添加自定义按键：

```json
{
  "pcKey.customKeys": [
    {
      "id": "f1",
      "label": "F1",
      "sequence": "[11~",
      "category": "control",
      "priority": 10
    }
  ]
}
```

### 按键定义说明

| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | 唯一标识符 |
| label | string | 显示文本 |
| sequence | string | 终端序列（如 `` 表示 ESC） |
| command | string | VS Code 命令（与 sequence 二选一） |
| category | string | 分类：control/signal/navigation/custom |
| priority | number | 排序优先级（越高越靠前） |

## 开发

```bash
# 安装依赖
npm install

# 编译
npm run compile

# 打包
npx vsce package --allow-missing-repository

# 运行测试
npm test
```

## 已知问题

### Webview 在 HTTPS 自签名证书下无法工作

如果你使用旧版本（Webview 实现），在 HTTPS + 自签名证书环境下可能会看到错误：

```
'crypto.subtle' is not available so webviews will not work
```

**解决方案：** 当前版本已改用 TreeView 实现，无需 Webview，此问题已解决。

## 兼容性

- ✅ code-server (HTTPS/HTTP)
- ✅ VS Code
- ✅ 手机浏览器 (iOS/Android)
- ✅ 平板浏览器

## 许可证

MIT

## 反馈

如有问题或建议，请访问 [GitHub Issues](https://github.com/humanleft/vscode-pc-key-plugin/issues)。
