# @zingyang/zing-print

一个基于 Vue3 + Vite + TypeScript 的组件库基础骨架，使用 Ant Design Vue 作为 UI 基础库，支持按需引入与 app.use() 安装，采用 Vite library 模式打包（ES + UMD）。

## 安装与构建

- 安装依赖

```bash
pnpm install
```

- 构建输出（生成 dist/index.es.js、dist/index.umd.js、dist/index.d.ts）

```bash
pnpm build
```

## 使用方式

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

## 目录结构

```
src/
  components/
    PrintLabel/
      PrintLabel.vue   // 空组件模板
  index.ts             // 组件库入口与 install
vite.config.ts         // library 模式配置（external: vue, ant-design-vue）
tsconfig.json          // TS 配置
```
