# 文件说明：`src/cli.ts`

- **概览**
  - CLI 入口：解析参数、加载与校验配置、启动服务器、打印运行信息与诊断提示。

- **结构与职责**
  - 依赖：`env.ts`（`loadConfig`/`validateConfig`）、`server.ts`（`createAndRunServer`）。
  - `CLI_OPTIONS`: 定义 `--token/-t`、`--verbose/-v`、`--stdio`、`--help/-h`。
  - `showHelp()`: 详细使用说明、环境变量列表、示例与资源导航。
  - `main()`: 解析参数 → 加载校验 → 启动服务器 → 打印统计与提示 → 错误处理。
  - 进程级兜底：监听 `uncaughtException` / `unhandledRejection` 并退出非零。
  - 主模块判断：`fileURLToPath(import.meta.url) === path.resolve(process.argv[1])`，跨平台稳健。

- **逐段说明与合理性**
  - 包信息读取：`createRequire(import.meta.url)` 加载 `../package.json`，适配 ESM。
  - Verbose 输出遮蔽 Token：保留前 8 位，安全友好。
  - 错误提示提供修复路径（缺 Token / 配置范围问题），改善 DX。

- **可改进点**
  - **`stdio` 选项生效路径**：
    - 已解析 `--stdio`，但 `MCPConfig` 无此字段，`createAndRunServer(config)` 的使用方式未显示传递。建议：
      - 若服务器根据 `stdio` 行为不同（例如 STDIO vs HTTP），将 `stdio: boolean` 纳入 `MCPConfig` 并透传；或在 `server.ts` 内读取 CLI 参数/环境变量。
  - **退出码/日志**：
    - 目前统一 `process.exit(1)`，可根据错误等级区分退出码，或在 `verbose` 下输出堆栈。

- **冗余/问题检查**
  - 结构清晰，无冗余逻辑。

- **结论**
  - CLI 入口健壮实用。建议梳理 `stdio` 的配置流转以避免参数“无效”。
