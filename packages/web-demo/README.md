# web-demo

> 基于 React + Vite 的 Tushare 前端演示：动态导航 API、填写入参与勾选字段，一键发起调用并展示结果。

## 目标
- __零后端改造__：通过 Vite 代理把浏览器请求转发到 Tushare，规避 CORS。
- **与 SDK 对齐**：直接使用 `@tushare/sdk` 的注册表与方法签名，示范强类型字段收窄。
- **可视导航**：左侧导航树基于 `tushare-docgen` 的 `nav.json`，支持联动到具体 API。

## 快速开始

```bash
pnpm install
pnpm --filter web-demo dev
```

- 首次启动会自动打开浏览器（默认端口 `5173`）。
- 在页面顶部输入你的 Tushare Token。
- 从左侧选择接口，右侧填写入参并勾选需要的返回字段，点击“调用接口”。

## 代理与基地址
- Vite 代理配置见 `packages/web-demo/vite.config.ts`：
  - 代理路径：`/tushare` → `https://api.tushare.pro`
  - 重写规则：`rewrite: (p) => p.replace(/^\/tushare/, '')`
- 客户端基地址在 `packages/web-demo/src/App.tsx`：
  - `baseUrl: '/tushare'`（与代理前缀一致）

这意味着浏览器实际请求形如：
```
http://localhost:5173/tushare  →  https://api.tushare.pro
```

## Token 安全提示
- 不要把生产环境的长期高权限 Token 硬编码到前端代码中。
- 本示例采用“页面运行时输入 Token”的方式，仅用于本地演示。
- 在生产中建议：
  - 通过后端转发请求并在服务器端使用 Token；或
  - 申请专门的、权限受限且可快速吊销的前端 Token。

## 常用脚本
```bash
pnpm --filter web-demo dev       # 开发（含代理）
pnpm --filter web-demo build     # 生产构建
pnpm --filter web-demo preview   # 本地预览（仅静态资源，无代理）
pnpm --filter web-demo typecheck # 类型检查
```

## 关键实现
- `src/App.tsx`
  - 使用 `@tushare/sdk` 与 `registry` 动态生成模块与方法（无需硬编码每个接口）。
  - `TushareClientOptions` 中 `baseUrl: '/tushare'` 与代理保持一致。
  - 字段选择：全选等同 `fields=undefined`（即返回全部字段），否则提交所选子集。
- `src/components/NavTree.tsx`
  - 基于 `nav.json` 构建导航树，点击叶子节点会自动联动到对应的 SDK 方法。

## 许可证
- 继承仓库根目录的 `LICENSE`（MIT）。
