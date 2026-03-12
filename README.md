# @zingyang/zing-print

一个基于 Vue3 + Vite + TypeScript 的组件库基础骨架，使用 Ant Design Vue 作为 UI 基础库，支持按需引入与 app.use() 安装，采用 Vite library 模式打包（ES + UMD）。

本仓库同时包含一个“企业级标签打印”示例页面（PrintSetting）与标签模板（Template1/2/3），用于演示配置、预览、以及通过 QZ Tray 打印。

## 安装与构建

- 安装依赖

```bash
pnpm install
```

- 本地开发预览（默认入口为 PrintSetting 页面）

```bash
pnpm dev
```

- 构建输出（生成 dist/index.es.js、dist/index.umd.js、dist/index.d.ts）

```bash
pnpm build
```

## 使用方式

### 作为组件库使用（发布到 npm 后）

- 全局安装（app.use）

```ts
import { createApp } from 'vue'
import ZingPrint from '@zingyang/zing-print'

const app = createApp(/* root */)
app.use(ZingPrint)
```

- 按需引入

```ts
import { PrintLabel } from '@zingyang/zing-print'
```

### 企业级标签打印示例（仓库内）

示例页面位于 `src/print/pages/PrintSetting.vue`，当前 `src/App.vue` 已默认渲染该页面，直接运行 `pnpm dev` 即可使用。

功能点：

- 打印机管理：连接 QZ Tray、刷新打印机列表、保存默认打印机（localStorage：`default-printer`）
- 模板设置：字体大小、行间距、条码/二维码尺寸、标签尺寸（支持 60×40 基准等比例联动）
- 预览：使用 Ant Design Vue Modal 预览 LabelPrinter 渲染结果
- 打印测试：生成 HTML 并通过 QZ Tray 调用打印

相关模块：

- `LabelPrinter`：`src/print/components/LabelPrinter.vue`（模板统一入口）
- `Template1/2/3`：`src/print/components/Template*.vue`（模板实现，Template1 为完整示例）
- `PrintSetting`：`src/print/pages/PrintSetting.vue`（设置页与预览/打印）
- `QZ Tray` 工具：`src/print/utils/qz.ts`
- 配置持久化：`src/print/utils/printConfig.ts`（localStorage：`print-config`）

注意：上述 “print” 目录内容目前作为仓库内示例存在，尚未从 `src/index.ts` 对外导出；如果要作为 npm 包能力对外提供，可以后续将相关组件/工具纳入导出并补充类型定义与打包策略。

## QZ Tray 使用说明

本项目通过 `qz-tray`（浏览器端 SDK）连接本机 QZ Tray 服务，进行打印机枚举与打印。

1. 安装并启动 QZ Tray
   - 下载地址：https://qz.io/download/
   - 启动后保持后台运行
2. 连接策略
   - 优先尝试 `wss://localhost:8182`
   - 若失败则回退到 `ws://localhost:8182`，再回退到默认 ws 连接方式
3. 常见注意事项
   - 访问页面是 `https` 时，浏览器通常会阻止连接 `ws`（非安全 WebSocket）；建议优先确保 `wss` 可用
   - 若一直提示未检测到服务：确认 QZ Tray 已启动、端口未被占用、以及浏览器/系统防火墙未拦截

## 目录结构

```
src/
  components/
    PrintLabel/
      PrintLabel.vue   // 空组件模板
  print/
    components/        // LabelPrinter + Template1/2/3
    pages/             // PrintSetting
    utils/             // qz.ts + printConfig.ts
  index.ts             // 组件库入口与 install
vite.config.ts         // library 模式配置（external: vue, ant-design-vue）
tsconfig.json          // TS 配置
```
