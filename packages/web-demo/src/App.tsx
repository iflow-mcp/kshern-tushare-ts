// 中文注释：演示页面：基于 registry 动态生成模块与方法，无需为每个接口写分支；新增左侧导航树与两列布局
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { TushareClientOptions } from '@tushare/core';
import { Tushare, registry } from '@tushare/sdk';
import NavTree, { type NavNode } from './components/NavTree';
import navData from 'tushare-nav';
import apisJson from 'tushare-apis';

// 中文注释：模块键类型，直接来自 registry，保持单一事实来源（SSOT）
type SectionKey = keyof typeof registry;

// 中文注释：工具方法：强类型地获取对象键（集中封装一次性断言，调用处避免使用 as）
function keysOf<T extends object>(obj: T): Array<keyof T> {
  return Object.keys(obj) as Array<keyof T>;
}

// （已移除无用方法）

// 中文注释：工具方法：判断是否为可调用的方法
type AnyListFn = (p: Record<string, unknown> | undefined, f?: ReadonlyArray<string>) => Promise<unknown>;
function isCallable(v: unknown): v is AnyListFn {
  return typeof v === 'function';
}

// 中文注释：apis.json 类型（取到入参与出参元数据以生成表单）
type ApiInput = { readonly name: string; readonly data_type: string; readonly must: 'Y' | 'N' | string; readonly desc?: string | null };
type ApiOutput = { readonly column?: string; readonly name: string; readonly data_type: string; readonly must?: 'Y' | 'N' | string; readonly desc?: string | null };
type ApiItem = { readonly id: number; readonly name: string; readonly title?: string; readonly inputs?: ReadonlyArray<ApiInput>; readonly outputs?: ReadonlyArray<ApiOutput> };
type ApisFile = { readonly apis: ReadonlyArray<ApiItem> };

export default function App(): JSX.Element {
  // 中文注释：基础状态
  const [token, setToken] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [result, setResult] = useState<string>('');
  // 中文注释：导航选中节点 id（用于高亮）
  const [selectedNavId, setSelectedNavId] = useState<number | undefined>(undefined);

  // 中文注释：从 SDK 的注册表动态推导可选模块键，避免在 demo 内硬编码
  const moduleKeys = useMemo(() => keysOf(registry) as Array<SectionKey>, []);

  // 中文注释：默认选中第一个模块键（新版 registry 默认为 auto 分组）
  const firstSection = useMemo(() => moduleKeys[0], [moduleKeys]);

  // 中文注释：通用选择（模块 + 方法）与参数输入
  const [section, setSection] = useState<SectionKey>(firstSection ?? 'auto');
  const methodKeys = useMemo(
    () => Object.keys(registry[section] ?? {}),
    [section]
  );
  const [method, setMethod] = useState<string>('');
  useEffect(() => {
    // 中文注释：当模块变化时，只有在当前方法无效或为空时，才重置为该模块的首个方法，避免覆盖导航点击设置的 method
    setMethod((prev) => (prev && methodKeys.includes(prev) ? prev : (methodKeys[0] ?? '')));
  }, [methodKeys]);
  // 中文注释：当前激活的 API（由左侧导航叶子决定）与右侧表单状态
  const [activeApi, setActiveApi] = useState<ApiItem | undefined>(undefined);
  const currentInputs = useMemo<ReadonlyArray<ApiInput>>(() => activeApi?.inputs ?? [], [activeApi]);
  const currentOutputs = useMemo<ReadonlyArray<ApiOutput>>(() => activeApi?.outputs ?? [], [activeApi]);
  const [paramValues, setParamValues] = useState<Record<string, string>>({});
  const [selectedFieldSet, setSelectedFieldSet] = useState<Set<string>>(new Set<string>());
  // 中文注释：当激活的 API 变化时，重置入参表单与字段勾选（默认全选字段）
  useEffect(() => {
    const initParams: Record<string, string> = {};
    for (const i of currentInputs) initParams[i.name] = '';
    setParamValues(initParams);
    setSelectedFieldSet(new Set<string>(currentOutputs.map((o) => o.name)));
  }, [currentInputs, currentOutputs]);
  const setParam = useCallback((name: string, val: string) => {
    setParamValues((prev) => ({ ...prev, [name]: val }));
  }, []);
  const setAllFields = useCallback((on: boolean) => {
    setSelectedFieldSet(new Set<string>(on ? currentOutputs.map((o) => o.name) : []));
  }, [currentOutputs]);
  const toggleField = useCallback((name: string) => {
    setSelectedFieldSet((prev) => {
      const n = new Set(prev);
      if (n.has(name)) n.delete(name); else n.add(name);
      return n;
    });
  }, []);

  // 中文注释：导航与 API 的辅助索引
  const navNodes = useMemo<ReadonlyArray<NavNode>>(() => navData as unknown as ReadonlyArray<NavNode>, []);
  const apisFile = useMemo<ApisFile>(() => apisJson as unknown as ApisFile, []);
  const apiById = useMemo<Map<number, ApiItem>>(() => {
    const m = new Map<number, ApiItem>();
    for (const a of apisFile.apis) m.set(a.id, a);
    return m;
  }, [apisFile]);
  // 中文注释：构建从 api_name 到 { section, method } 的反向索引，便于联动
  const apiToMethod = useMemo(() => {
    const map = new Map<string, { section: SectionKey; method: string }>();
    (Object.keys(registry) as Array<SectionKey>).forEach((sec) => {
      const mod = registry[sec] as Record<string, { api_name?: string }>;
      Object.keys(mod).forEach((mk) => {
        const entry = mod[mk];
        const api = (entry && typeof entry === 'object' ? (entry as { api_name?: string }).api_name : undefined);
        if (api) map.set(api, { section: sec, method: mk });
      });
    });
    return map;
  }, []);

  // 中文注释：处理导航点击（叶子映射到 API -> SDK 方法 -> 设置右侧选择与高亮）
  const handleSelectNav = useCallback((node: NavNode) => {
    // 中文注释：无 children 视为叶子
    const isLeaf = !node.children || node.children.length === 0;
    if (!isLeaf) {
      // 中文注释：层级节点也允许选中高亮，但不联动方法
      setSelectedNavId(node.id);
      return;
    }
    const api = apiById.get(node.id);
    if (!api) {
      setSelectedNavId(node.id);
      setError('未找到该节点对应的 API 定义');
      return;
    }
    const m = apiToMethod.get(api.name);
    if (!m) {
      setSelectedNavId(node.id);
      setError('该 API 未在 SDK 注册表中找到对应方法');
      return;
    }
    setError('');
    setActiveApi(api);
    setSection(m.section);
    setMethod(m.method);
    setSelectedNavId(node.id);
  }, [apiById, apiToMethod]);

  // 中文注释：客户端构造选项（通过 Vite 代理访问 Tushare，避免 CORS）
  const clientOptions: TushareClientOptions = useMemo(() => ({
    baseUrl: '/tushare',
    defaults: { transform: 'object', timeoutMs: 15000, cacheTtlMs: 0 },
  }), []);

  // 中文注释：执行通用请求（基于 registry 自动生成的方法）
  async function run(): Promise<void> {
    setError('');
    setResult('');
    if (!token.trim()) {
      setError('请先输入 token');
      return;
    }
    if (!activeApi || !method) {
      setError('请先从左侧选择接口');
      return;
    }
    setLoading(true);
    try {
      const sdk = new Tushare(token.trim(), clientOptions);
      // 中文注释：根据当前入参表单构造 params（空值不传；数值型尝试转 number）
      const paramsObj: Record<string, unknown> = {};
      for (const input of currentInputs) {
        const raw = (paramValues[input.name] ?? '').trim();
        if (!raw) continue;
        if (input.data_type === 'int' || input.data_type === 'float') {
          const num = Number(raw);
          paramsObj[input.name] = Number.isFinite(num) ? num : raw;
        } else {
          paramsObj[input.name] = raw;
        }
      }
      // 中文注释：fields：若全选则传 undefined，表示全部字段
      const allFieldNames = currentOutputs.map((o) => o.name);
      const selected = Array.from(selectedFieldSet);
      const fields = selected.length === allFieldNames.length ? undefined : selected;

      // 中文注释：动态解析模块与方法，并以未知类型调用；不使用 any，运行时做完整守卫
      const modUnknown = sdk[section] as unknown;
      if (!modUnknown || typeof modUnknown !== 'object') {
        setError('模块不存在');
        return;
      }
      const mod = modUnknown as Record<string, unknown>;
      const fnCandidate = mod[method];
      if (!isCallable(fnCandidate)) {
        setError('方法不存在');
        return;
      }
      const res = await fnCandidate(paramsObj, fields);
      setResult(JSON.stringify(res, null, 2));
    } catch (e) {
      setError((e as { message?: string }).message ?? '未知错误');
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="layout">
      <aside className="sidebar">
        <NavTree
          nodes={navNodes}
          selectedId={selectedNavId}
          onSelect={handleSelectNav}
        />
      </aside>
      <main className="content">
        <h1>Tushare Web Demo</h1>

        <section>
          <div className="row">
            <div>
              <label>Token</label>
              <input
                type="password"
                placeholder="请输入 Tushare token"
                value={token}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setToken(e.currentTarget.value)}
              />
            </div>
          </div>
        </section>

        <section>
          {!activeApi ? (
            <div>
              <small className="muted">请从左侧选择接口以填写入参并勾选返回字段</small>
            </div>
          ) : (
            <div className="form-two-col">
              {/* 中文注释：左侧入参面板 */}
              <div className="panel">
                <h2>入参</h2>
                {currentInputs.length === 0 ? (
                  <small className="muted">该接口无入参</small>
                ) : (
                  currentInputs.map((i) => (
                    <div key={i.name} className="param-item">
                      <label>{i.name}（{i.data_type}{i.must === 'Y' ? '，必填' : ''}）</label>
                      <input
                        placeholder={i.desc ?? ''}
                        value={paramValues[i.name] ?? ''}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setParam(i.name, e.currentTarget.value)}
                      />
                      {i.desc ? <small>{i.desc}</small> : null}
                    </div>
                  ))
                )}
              </div>

              {/* 中文注释：右侧返回字段面板（表格式） */}
              <div className="panel">
                <h2>返回</h2>
                <div className="return-actions">
                  <button className="btn-alt" onClick={() => setAllFields(true)} type="button">全选</button>
                  <button className="btn-alt" onClick={() => setAllFields(false)} type="button">全不选</button>
                </div>
                {currentOutputs.length === 0 ? (
                  <small className="muted">该接口无返回字段定义</small>
                ) : (
                  <div className="table">
                    <div className="table-row table-header">
                      <div></div>
                      <div>字段</div>
                      <div>类型</div>
                      <div>说明</div>
                    </div>
                    {currentOutputs.map((o) => (
                      <div key={o.name} className="table-row">
                        <input
                          type="checkbox"
                          checked={selectedFieldSet.has(o.name)}
                          onChange={() => toggleField(o.name)}
                        />
                        <div style={{ fontWeight: 600 }}>{o.name}</div>
                        <div className="muted">{o.data_type}</div>
                        <div className="muted">{o.desc ?? ''}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        <section>
          <button onClick={() => void run()} disabled={loading}>
            {loading ? '请求中…' : '调用接口'}
          </button>
          {error && (
            <div>
              <small className="danger">{error}</small>
            </div>
          )}
        </section>

        <section>
          <label>响应结果</label>
          <pre className="result">{result || '（空）'}</pre>
        </section>
      </main>
    </div>
  );
}
