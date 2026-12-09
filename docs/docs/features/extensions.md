---
sidebar_position: 6
slug: /features/extensions
title: 扩展系统与开发者 SDK
description: "了解 Sholarel 官方精选扩展、社区 CSS/沙箱 JS 扩展开发（@sholarel/extension-sdk v1）、桌面端本地 MCP、外接躯体协议（SBP v1）以及官方收录投稿规范与核心主权保护边界。"
---

# 扩展系统与开发者 SDK

Sholarel 提供分层的扩展能力：**官方精选扩展**即点即用，**社区外观与轻量脚本（SDK v1）**可在严格隔离沙箱中美化界面与增加辅助提醒，**桌面端本地 stdio MCP**与**外接躯体协议（SBP v1）**则面向开发者开放更深入的工具与桌宠联动。

---

## 一、核心主权保护边界（所有扩展必须遵守）

为了让你的伴侣与长期记忆始终可靠、安全、不被第三方插件架空，Sholarel 在架构与沙箱层强制执行以下五条边界：

1. **心智核心始终内置**：推理模型路由、对话编排与核心人格逻辑必须且只能由 Sholarel 内置核心驱动，不开放替换推理引擎或劫持主对话 API 的钩子。
2. **内部记忆始终启用且暂不开放导出**：`MemResonance` 内部记忆系统始终开启，不可被扩展关闭或替代；暂不开放记忆/对话导出 API（桌面 MCP 可作为附加检索工具，但不会关闭内部记忆）。
3. **禁止自接外部 API 取代核心工作流**：社区 JS 沙箱强制启用浏览器级 `CSP: connect-src 'none'` 并拦截 `fetch` / `XMLHttpRequest` / `WebSocket`，无法连回外部 API 或替换 Sholarel 核心请求。
4. **登录认证不可绕过**：社区扩展仅在用户完成登录进入主界面后加载，且静态审查器禁止修改或遮挡登录页、订阅门控与安全确认弹窗。
5. **沙箱回调隔离，零干扰主程序**：社区 JS 运行在不透明源沙箱中，不能直接操作宿主 DOM 或主程序模块，必须且只能通过只读事件回调与受限定时器调用 `SholarelSDK`；任一扩展出错会自动熔断停用，并提供一键「安全模式：全部停用」。

> **法律与协议约束**：上述核心逻辑保护边界已正式写入 [Sholarel《服务条款》第 6 条](https://sholarel.instarmony.com/terms.html#sec-6)。为保护用户数据安全、商业机密与品牌信誉，视违规情节轻重，平台将采取限制功能、永久封号、彻底删除账户乃至依法固定证据上报司法机关追究民事或刑事责任的处罚措施。

---

## 二、三种扩展形态对比

| 分区 | 适用场景 | 安全与隔离方式 |
| :--- | :--- | :--- |
| **官方扩展** | Coopanion 桌宠联动、骰子与抽签、跑团主持人、本地文件管家 | 官方审核与维护，免本地代码执行（桌宠桥仅监听本机回环端口） |
| **社区外观与脚本（SDK v1）** | 美化界面 CSS、护眼/喝水计时提醒、状态微徽章 | 静态主权审查 + 独立 `<style>` + 零网络 `<iframe sandbox="allow-scripts">` + 导入前安全风险确认弹窗 |
| **本地 MCP（仅桌面端）** | 接入自建或开源 stdio MCP 工具供桌面子代理调用 | 本机用户权限子进程；启动前强制命令级风险确认弹窗；调用 `mcp_*` 一律视为非只读并受授权策略约束 |

---

## 三、开发并本地安装自己的社区扩展（SDK v1）

完整的 TypeScript 类型定义（`index.d.ts`）、JSON Schema（`manifest.schema.json`）与示范包位于仓库 `packages/sholarel-extension-sdk/`。

### 1. 准备扩展包（`bundle.json` 或 `manifest.json` + `style.css` + `main.js`）

```json
{
  "manifest": {
    "id": "community.my-reading-polish",
    "name": "暖纸阅读韵律",
    "version": "1.0.0",
    "author": "Your Name",
    "description": "优化长文阅读行距，并在连续使用 45 分钟时弹出温和提醒。",
    "sdkVersion": "1.0",
    "homepage": "https://github.com/yourname/my-reading-polish",
    "permissions": ["css", "events", "timers", "storage", "ui.toast", "ui.badge"]
  },
  "css": ".chat-message-content { line-height: 1.72; }",
  "js": "function activate(sdk) { sdk.timers.setInterval(() => { void sdk.ui.showToast('休息一下眼睛吧'); }, 2700000); }"
}
```

### 2. 可用的 `SholarelSDK` 能力

- `sdk.app.getReadonlyInfo()`：读取当前主题、语言与视图名（不含任何 Token、账号或记忆信息）。
- `sdk.events.on(name, fn)`：订阅单向只读事件（`theme:change`、`route:change`、`visibility:change`、`clock:minute`）。
- `sdk.timers.setInterval(fn, ms)` / `setTimeout(fn, ms)` / `clear(id)`：受限定时器（重复间隔 ≥ 1000ms，单扩展最多 8 个）。
- `sdk.ui.showToast(msg, opts)`：纯文本轻提示（≤ 120 字，5 秒冷却）。
- `sdk.ui.setBadge(text)` / `clearBadge()`：在扩展卡片展示短状态徽章（≤ 32 字）。
- `sdk.storage.get/set/remove(key)`：单扩展专属 64 KB 隔离键值存储。

### 3. 本地导入安装

1. 进入客户端 **设置 → 扩展与技能 → 社区外观与脚本**。
2. 点击 **「导入扩展包…」**，选择单文件 `.json` 或同时选中 `manifest.json` + `style.css` + `main.js`（也可以先点 **「加载官方示范包」** 体验）。
3. 通过静态主权审查后，在弹出的安全风险确认弹窗中核对权限并勾选确认，即可立即在沙箱中启用。

---

## 四、基于 `@sholarel/extension-sdk/body-bridge` 开发外接桌宠 / 躯体插件（官方示范：Coopanion）

如果你想把其他开源桌宠、桌面挂件或硬件外壳接入 Sholarel 桌面端，可直接使用官方公共模块 **`@sholarel/extension-sdk/body-bridge`**（SBP v1 零依赖 ESM 客户端，内置强制本机回环校验，拒绝连接任何非 `127.0.0.1` / `localhost` / `::1` 的远程主机）：

```js
import { SholarelBodyBridgeClient } from '@sholarel/extension-sdk/body-bridge';

const client = new SholarelBodyBridgeClient({
  bodyId: 'my-open-pet',
  name: 'My Open Pet',
  version: '1.0.0',
});

await client.connect();
const reply = await client.sendTurn({ eventType: 'chat', text: '晚上吃什么？', wantTts: true });
if (reply.hasMoreInSholarel) {
  await client.handoffToMainWindow('chat', reply.messageId);
}
```

官方 MIT 开源插件 **`cortico-bridge-sholarel`（Coopanion 桌宠联动）** 即完全基于该公共 SDK 实现，可作为社区开发者接入其他外部躯体的标准参考模板。

---

## 五、提交官方扩展收录审核

1. 将扩展源码托管至可公开审计的 `https://` 仓库，确认严格满足核心主权边界。
2. 在客户端进入 **设置 → 扩展与技能 → 本地 MCP 与投稿**，填写 **「提交官方扩展审核」** 表单并勾选主权合规承诺。
3. 提交后可获得 `EXT-` 审核编号并在同页实时查看审核进度（待审核 / 安全审计中 / 已收录 / 已退回）。
