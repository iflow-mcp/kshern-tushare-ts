/*
  中文注释：tushare 文档生成器入口
  功能：
  1) 通过 https://tushare.pro/wctapi/documents/tree?doc_id=14 获取文档树，按顶级分类分组导航
  2) 调用 https://tushare.pro/wctapi/documents/{id}/api_info 获取接口元数据
  3) 生成聚合 JSON（保存在本包 out/apis.json）
  4) 基于 JSON 生成 SDK 的每接口类型文件 types/*.types.ts 与 registry.generated.ts（写入 packages/tushare-sdk/src/generated/）
  说明：
  - 仅使用 fetch(undici)，不依赖构建
  - 遵循 monorepo tsconfig.base.json 的路径设置
*/

import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';
import { fetch } from 'undici';
import { pascalCase } from 'change-case';

// 中文注释：类型声明，避免使用 any
interface NavItem {
  readonly id: number;
  readonly label: string;
}

// 中文注释：按接口数据进行分组的导航结构
interface NavGroup {
  readonly group: string;
  readonly items: ReadonlyArray<NavItem>;
}

interface ApiField {
  readonly name: string;
  readonly data_type: string;
  readonly must: 'Y' | 'N';
  readonly desc?: string;
  readonly column?: string;
  readonly default?: string;
}

interface ApiInfoData {
  readonly id: number;
  readonly name: string; // 中文注释：接口名（如 stock_basic、daily）
  readonly title: string; // 中文注释：接口中文标题（如 基础信息）
  readonly inputs: ReadonlyArray<ApiField>;
  readonly outputs: ReadonlyArray<ApiField>;
}

interface ApiInfoResp {
  readonly code: number;
  readonly message: string;
  readonly data: ApiInfoData;
}

interface AggregatedAPI {
  readonly id: number;
  readonly name: string;
  readonly title: string;
  readonly inputs: ReadonlyArray<ApiField>;
  readonly outputs: ReadonlyArray<ApiField>;
}

interface AggregatedJSON {
  readonly generatedAt: string;
  readonly source: string;
  readonly apis: ReadonlyArray<AggregatedAPI>;
}

// 中文注释：类型守卫，尽量避免使用 as
function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null;
}

function isApiInfoResp(x: unknown): x is ApiInfoResp {
  if (!isRecord(x)) return false;
  const o = x; // 此处已通过类型守卫收窄
  return (
    typeof o.code === 'number' &&
    typeof o.message === 'string' &&
    isRecord(o.data)
  );
}

// 中文注释：工具：写文件（自动创建目录）
async function writeTextFile(path: string, content: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content, { encoding: 'utf-8' });
}

// 中文注释：工具：读文件文本
async function readTextFile(path: string): Promise<string> {
  const buf = await readFile(path);
  return buf.toString('utf-8');
}

// 中文注释：安全读取对象的字符串属性，避免使用 as
function getStringProp(o: unknown, key: string): string | null {
  if (!isRecord(o)) return null;
  const v = o[key];
  return typeof v === 'string' ? v : null;
}

// 中文注释：从本地配置读取 Cookie（优先级低于环境变量）
async function loadCookieFromConfig(): Promise<string> {
  try {
    const __dirname = dirname(fileURLToPath(import.meta.url));
    const cfgPath = `${__dirname}/../docgen.local.json`;
    const txt = await readTextFile(cfgPath);
    const json = JSON.parse(txt);
    const v = getStringProp(json, 'cookie');
    if (v) return v.trim();
  } catch {
    // 忽略：文件不存在或解析失败
  }
  return '';
}

// 中文注释：错误对象转可读字符串，避免使用类型断言
function errorText(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === 'string') return err;
  try {
    return JSON.stringify(err);
  } catch {
    return String(err);
  }
}

// 中文注释：抓取树接口原始 payload（可能是数组或对象；若存在 {code,data}，则返回 data）
async function fetchNavPayload(): Promise<unknown> {
  const url = 'https://tushare.pro/wctapi/documents/tree';
  let cookie = (process.env.DOCGEN_COOKIE ?? '').trim();
  if (cookie.length === 0) {
    cookie = await loadCookieFromConfig();
  }
  const headers: Record<string, string> = {
    'User-Agent': 'tushare-docgen/0.1',
    'Accept': 'application/json, */*;q=0.8',
    'Referer': 'https://tushare.pro/webclient/',
    'Origin': 'https://tushare.pro',
    'X-Requested-With': 'XMLHttpRequest',
  };
  if (cookie.length > 0) headers['Cookie'] = cookie;

  const res = await fetch(url, { headers });
  const status = res.status;
  const ctype = res.headers.get('content-type') ?? '';
  const text = await res.text();
  let json: unknown = null;
  try {
    json = JSON.parse(text);
  } catch {
    const snippet = text.slice(0, 300).replace(/\s+/g, ' ').trim();
    throw new Error(`documents/tree 非 JSON 响应: status=${status}, ctype=${ctype}, bodySnippet=${snippet}`);
  }
  if (isRecord(json) && typeof json['code'] === 'number') {
    if (json['code'] !== 0) {
      const msg = typeof json['message'] === 'string' ? json['message'] : '';
      throw new Error(`documents/tree 返回异常: code=${json['code']}, msg=${msg}`);
    }
    return json['data'] ?? null;
  }
  return json;
}

// 中文注释：从原始 payload 构建分组与路径映射（用于后续抓取 api_info）
function buildGroupsFromPayload(
  payload: unknown,
  options?: { readonly onlyLeaf?: boolean }
): { groups: ReadonlyArray<NavGroup>; pathMap: ReadonlyMap<number, ReadonlyArray<string>> } {
  const onlyLeaf = options?.onlyLeaf === true; // 中文注释：是否仅收集叶子节点（children 为空）
  // 中文注释：工具：安全获取节点显示文本（label/title/name/text 优先级）
  const getNodeLabel = (node: Record<string, unknown>): string => {
    const cand = ['label', 'title', 'name', 'text'];
    for (const k of cand) {
      const v = node[k];
      if (typeof v === 'string' && v.trim().length > 0) return v.trim();
    }
    return '';
  };
  // 中文注释：工具：安全获取节点 id（支持 id 或 doc_id），仅接受正整数
  const getNodeId = (node: Record<string, unknown>): number | null => {
    const idKeys = ['doc_id', 'id'];
    for (const k of idKeys) {
      const v = node[k];
      if (typeof v === 'number' && Number.isFinite(v) && v > 0) return Math.trunc(v);
      if (typeof v === 'string' && v.trim().length > 0) {
        const n = Number(v.trim());
        if (Number.isFinite(n) && n > 0) return Math.trunc(n);
      }
    }
    return null;
  };
  // 中文注释：工具：获取 children 列表
  const getChildren = (node: Record<string, unknown>): ReadonlyArray<unknown> => {
    const raw = node['children'];
    if (Array.isArray(raw)) return raw as ReadonlyArray<unknown>;
    return [];
  };
  // 中文注释：路径映射：记录每个文档 id 的祖先路径（不包含自身 label）
  const pathMap = new Map<number, ReadonlyArray<string>>();
  // 中文注释：遍历某个根节点，收集其下所有具有 id 的节点（无论是否为叶子），并记录其 ancestors
  const collectLeafItems = (root: unknown, rootAncestors: ReadonlyArray<string>): ReadonlyArray<NavItem> => {
    const out: NavItem[] = [];
    const stack: Array<{ node: unknown; ancestors: ReadonlyArray<string> }> = [{ node: root, ancestors: rootAncestors }];
    const seenIds = new Set<number>();
    while (stack.length > 0) {
      const cur = stack.pop();
      if (!cur) continue;
      const { node, ancestors } = cur;
      if (!isRecord(node)) continue;
      const id = getNodeId(node);
      const label = getNodeLabel(node);
      const children = getChildren(node);
      // 中文注释：根据 onlyLeaf 参数决定是否采集节点
      const isLeaf = Array.isArray(children) && children.length === 0;
      const shouldCollect = onlyLeaf ? isLeaf : true;
      if (shouldCollect && id !== null && label.length > 0 && !seenIds.has(id)) {
        seenIds.add(id);
        out.push({ id, label });
        if (!pathMap.has(id)) pathMap.set(id, ancestors);
      }
      const nextAncestors = label.length > 0 ? [...ancestors, label] : ancestors;
      for (const ch of children) stack.push({ node: ch, ancestors: nextAncestors });
    }
    return out.sort((a, b) => a.id - b.id);
  };
  // 中文注释：顶层可能是数组或对象；我们将每个顶级元素视为一个“分组根”
  const roots: ReadonlyArray<unknown> = Array.isArray(payload) ? (payload as ReadonlyArray<unknown>) : [payload];
  const groups: NavGroup[] = [];
  for (const r of roots) {
    if (!isRecord(r)) continue;
    const groupName = getNodeLabel(r) || '未分组';
    const items = collectLeafItems(r, [groupName]);
    if (items.length > 0) groups.push({ group: groupName, items });
  }
  // 中文注释：整体去重（跨组去重，保留第一组中的第一次出现）
  const globalSeen = new Set<number>();
  const finalGroups: NavGroup[] = [];
  for (const g of groups) {
    const deduped: NavItem[] = [];
    for (const it of g.items) {
      if (!globalSeen.has(it.id)) {
        globalSeen.add(it.id);
        deduped.push(it);
      }
    }
    if (deduped.length > 0) finalGroups.push({ group: g.group, items: deduped });
  }
  return { groups: finalGroups, pathMap };
}

// 中文注释：从树形接口获取导航（包装器），内部调用 fetchNavPayload + buildGroupsFromPayload
async function crawlNav(): Promise<{ groups: ReadonlyArray<NavGroup>; pathMap: ReadonlyMap<number, ReadonlyArray<string>> }> {
  const payload = await fetchNavPayload();
  return buildGroupsFromPayload(payload);
}

// 中文注释：抓取接口详情
async function fetchApiInfo(id: number): Promise<ApiInfoData> {
  const url = `https://tushare.pro/wctapi/documents/${id}/api_info`;
  let cookie = (process.env.DOCGEN_COOKIE ?? '').trim();
  if (cookie.length === 0) {
    cookie = await loadCookieFromConfig();
  }
  const headers: Record<string, string> = {
    'User-Agent': 'tushare-docgen/0.1',
    'Accept': 'application/json, */*;q=0.8',
    'Referer': 'https://tushare.pro/webclient/',
    'Origin': 'https://tushare.pro',
    'X-Requested-With': 'XMLHttpRequest',
  };
  if (cookie.length > 0) headers['Cookie'] = cookie;
  const res = await fetch(url, { headers });
  const status = res.status;
  const ctype = res.headers.get('content-type') ?? '';
  const text = await res.text();
  let json: unknown = null;
  try {
    json = JSON.parse(text);
  } catch {
    const snippet = text.slice(0, 300).replace(/\s+/g, ' ').trim();
    throw new Error(`api_info 非 JSON 响应: id=${id}, status=${status}, ctype=${ctype}, bodySnippet=${snippet}`);
  }
  if (!isApiInfoResp(json)) {
    const snippet = text.slice(0, 300).replace(/\s+/g, ' ').trim();
    throw new Error(`api_info 返回非预期结构: id=${id}, status=${status}, ctype=${ctype}, bodySnippet=${snippet}`);
  }
  if (json.code !== 0 || !json.data) {
    throw new Error(`api_info 返回异常: id=${id}, code=${json.code}, msg=${json.message}`);
  }
  return json.data;
}

// 中文注释：数据类型映射：TuShare -> TS
function mapTsType(t: string): string {
  const k = t.toLowerCase();
  if (k.includes('int') || k.includes('float') || k === 'double') return 'number';
  if (k === 'str' || k.includes('date') || k === 'datetime' || k === 'time') return 'string';
  if (k === 'bool' || k === 'boolean') return 'boolean';
  // 中文注释：兜底处理为 string，避免 any
  return 'string';
}

// 中文注释：生成类型名（PascalCase）
function typeNames(apiName: string): { entity: string; params: string; method: string } {
  const base = pascalCase(apiName);
  return { entity: `${base}Entity`, params: `${base}Params`, method: `get${base}` };
}

// 中文注释：将字段名安全转换为 TS 合法属性（必要时加引号）
function safeProp(name: string): string {
  const ident = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
  if (ident.test(name)) return name;
  const escaped = name.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  return `'${escaped}'`;
}

// 中文注释：根据 api 描述生成接口 TS 文本
function emitTypesForApi(api: AggregatedAPI): string {
  const { entity, params } = typeNames(api.name);

  const paramsLines: string[] = [];
  for (const f of api.inputs) {
    const optional = f.must === 'Y' ? '' : '?';
    const tsType = mapTsType(f.data_type);
    const comment = f.desc ? ` // ${f.desc}` : '';
    paramsLines.push(`  readonly ${safeProp(f.name)}${optional}: ${tsType};${comment}`);
  }

  const entityLines: string[] = [];
  for (const f of api.outputs) {
    const tsType = mapTsType(f.data_type);
    const optional = f.must === 'Y' ? '' : ' | null';
    const comment = f.desc ? ` // ${f.desc}` : '';
    entityLines.push(`  readonly ${safeProp(f.name)}: ${tsType}${optional};${comment}`);
  }

  return [
    `// 中文注释：${api.title} - ${api.name} 的参数类型`,
    `export interface ${params} {`,
    paramsLines.join('\n') || '  // 空参数',
    `}`,
    '',
    `// 中文注释：${api.title} - ${api.name} 的返回实体类型`,
    `export interface ${entity} {`,
    entityLines.join('\n') || '  // 无字段',
    `}`,
  ].join('\n');
}

// 中文注释：生成 registry.generated.ts 的某个方法条目文本
function emitRegistryMethod(api: AggregatedAPI): string {
  const { entity, params, method } = typeNames(api.name);
  return `    ${method}: list<${entity}, ${params}>('${api.name}'),`;
}

// 中文注释：将未知值安全归一为 'Y' | 'N'
function ensureYN(v: unknown): 'Y' | 'N' {
  return v === 'Y' ? 'Y' : 'N';
}

// 中文注释：对字段按 name 去重（保留第一次出现），避免重复属性导致 TS 冲突
function dedupeFields(fields: ReadonlyArray<ApiField>): ReadonlyArray<ApiField> {
  const seen = new Set<string>();
  const out: ApiField[] = [];
  for (const f of fields) {
    const key = f.name;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(f);
    }
  }
  return out;
}

// 中文注释：对 API 列表按 name 去重（保留第一次出现），并对内部字段去重
function dedupeApisByName(list: ReadonlyArray<AggregatedAPI>): ReadonlyArray<AggregatedAPI> {
  const map = new Map<string, AggregatedAPI>();
  for (const a of list) {
    if (!map.has(a.name)) {
      map.set(a.name, {
        id: a.id,
        name: a.name,
        title: a.title,
        inputs: dedupeFields(a.inputs),
        outputs: dedupeFields(a.outputs),
      });
    }
  }
  return Array.from(map.values());
}

async function main(): Promise<void> {
  // 中文注释：解析 step（支持 env 与 CLI）
  type Step = 'all' | 'nav' | 'rest';
  const __dirname = dirname(fileURLToPath(import.meta.url));
  // 中文注释：JSON 放回到本包 out/；类型与注册表放到 sdk/src/generated
  const sdkGenDir = `${__dirname}/../../tushare-sdk/src/generated`;
  const dataDir = `${__dirname}/../out`;
  const typesDir = `${sdkGenDir}/types`;
  const navPath = `${dataDir}/nav.json`;

  // 中文注释：解析输出模式（json | types | all），用于拆分脚本
  type OutputMode = 'all' | 'json' | 'types';
  const getOutputMode = (): OutputMode => {
    const fromEnv = (process.env.DOCGEN_OUTPUT ?? '').trim();
    if (fromEnv === 'json' || fromEnv === 'types' || fromEnv === 'all') return fromEnv;
    const arg = process.argv.find(a => a.startsWith('--output=')) ?? '';
    const val = arg.split('=')[1] ?? '';
    if (val === 'json' || val === 'types' || val === 'all') return val;
    return 'all';
  };

  const getStep = (): Step => {
    const fromEnv = (process.env.DOCGEN_STEP ?? '').trim();
    if (fromEnv === 'nav' || fromEnv === 'rest' || fromEnv === 'all') return fromEnv;
    const arg = process.argv.find(a => a.startsWith('--step=')) ?? '';
    const val = arg.split('=')[1] ?? '';
    if (val === 'nav' || val === 'rest' || val === 'all') return val;
    return 'all';
  };

  const step = getStep();
  const mode = getOutputMode();
  
  // 中文注释：解析仅测试单个 id（可选）
  const getOnlyId = (): number | null => {
    const fromEnv = (process.env.DOCGEN_ONLY_ID ?? '').trim();
    const parseNum = (v: string): number | null => {
      const s = v.trim();
      if (s.length === 0) return null; // 关键修复：空字符串不再当作 0
      const n = Number(s);
      if (!Number.isFinite(n)) return null;
      if (n <= 0) return null; // 仅接受正整数 id
      return Math.trunc(n);
    };
    if (fromEnv) {
      const n = parseNum(fromEnv);
      if (n !== null) return n;
    }
    const arg = process.argv.find(a => a.startsWith('--only-id='));
    if (arg) {
      const v = arg.split('=')[1] ?? '';
      const n = parseNum(v);
      if (n !== null) return n;
    }
    return null;
  };
  const onlyId = getOnlyId();

  // 中文注释：Step=nav，仅抓取并保存分组导航，便于人工校验
  if (step === 'nav') {
    console.log('[docgen] Step=nav：开始抓取文档树');
    const payload = await fetchNavPayload();
    await writeTextFile(navPath, JSON.stringify(payload, null, 2));
    console.log(`[docgen] 已写出原始 nav payload: ${navPath}`);
    return; // 中文注释：结束第一步
  }

  // 中文注释：当仅生成类型时，直接从 apis.json 读取并生成后退出
  if (mode === 'types') {
    try {
      const apisJsonPath = `${dataDir}/apis.json`;
      const txt = await readTextFile(apisJsonPath);
      const parsed = JSON.parse(txt);
      if (!isRecord(parsed)) {
        console.error(`[docgen] apis.json 结构不正确：不是对象 -> ${apisJsonPath}`);
        return;
      }
      const rawApis = (parsed as Record<string, unknown>).apis;
      if (!Array.isArray(rawApis)) {
        console.error(`[docgen] apis.json 结构不正确：缺少数组 apis -> ${apisJsonPath}`);
        return;
      }

      function isNonNull<T>(v: T | null | undefined): v is T { return v != null; }

      const mapField = (f: unknown) => {
        if (!isRecord(f)) return null;
        const name = typeof f.name === 'string' ? f.name : '';
        const data_type = typeof f.data_type === 'string' ? f.data_type : '';
        const must = ensureYN(typeof f.must === 'string' ? f.must : 'N');
        const desc = typeof f.desc === 'string' ? f.desc : undefined;
        const column = typeof f.column === 'string' ? f.column : undefined;
        const dflt = typeof f.default === 'string' ? f.default : undefined;
        return { name, data_type, must, desc, column, default: dflt };
      };

      const normApis: AggregatedAPI[] = rawApis
        .filter(isRecord)
        .map((r: Record<string, unknown>) => {
          const id = Number(r['id']);
          const name = typeof r['name'] === 'string' ? r['name'] : '';
          const title = typeof r['title'] === 'string' ? r['title'] : '';
          const inputsRaw = r['inputs'];
          const outputsRaw = r['outputs'];
          const inputsArr = Array.isArray(inputsRaw) ? inputsRaw.map(mapField).filter(isNonNull) : [];
          const outputsArr = Array.isArray(outputsRaw) ? outputsRaw.map(mapField).filter(isNonNull) : [];
          return { id, name, title, inputs: inputsArr, outputs: outputsArr };
        })
        .filter(a => Number.isFinite(a.id) && a.name.length > 0);

      const uniqApis = dedupeApisByName(normApis);

      // 生成类型与注册表
      for (const api of uniqApis) {
        const perFile = `// 中文注释：由 tushare-docgen 自动生成，请勿手改\n\n${emitTypesForApi(api)}`;
        const perPath = `${typesDir}/${api.name}.types.ts`;
        await writeTextFile(perPath, perFile);
      }
      console.log(`[docgen] 已写出类型目录(分文件): ${typesDir}`);

      const regLines: string[] = [];
      regLines.push('// 中文注释：由 tushare-docgen 自动生成，请勿手改');
      regLines.push("import { list } from '../registry.core.js';");
      for (const a of uniqApis) {
        const n = typeNames(a.name);
        regLines.push(`import type { ${n.entity}, ${n.params} } from './types/${a.name}.types.js';`);
      }
      regLines.push('', 'export const registry = {', '  auto: {');
      for (const api of uniqApis) {
        regLines.push(emitRegistryMethod(api));
      }
      regLines.push('  },', '} as const;');
      const regTs = regLines.join('\n');
      const regPath = `${sdkGenDir}/registry.generated.ts`;
      await writeTextFile(regPath, regTs);
      console.log(`[docgen] 已写出注册表: ${regPath}`);
      return;
    } catch (e) {
      console.error(`[docgen] 读取 apis.json 失败：${errorText(e)}`);
      return;
    }
  }

  // 中文注释：其余步骤：优先从 nav.json 读取；若 step=all 则重抓树并覆盖保存
  // 中文注释：统一使用扁平化后的 nav（NavItem[]）继续下面的流程
  let nav: ReadonlyArray<NavItem> = [];
  const flattenGroups = (groups: ReadonlyArray<NavGroup>): ReadonlyArray<NavItem> => {
    const dedup = new Map<number, NavItem>();
    for (const g of groups) {
      for (const it of g.items) {
        if (!dedup.has(it.id)) dedup.set(it.id, it);
      }
    }
    return [...dedup.values()].sort((a, b) => a.id - b.id);
  };

  if (step === 'all') {
    console.log('[docgen] Step=all：开始抓取文档树');
    const payload = await fetchNavPayload();
    await writeTextFile(navPath, JSON.stringify(payload, null, 2));
    console.log(`[docgen] 已写出原始 nav payload: ${navPath}`);
    const { groups } = buildGroupsFromPayload(payload, { onlyLeaf: true });
    const total = groups.reduce((acc, g) => acc + g.items.length, 0);
    console.log(`[docgen] 分组数: ${groups.length}，条目总数: ${total}`);
    nav = flattenGroups(groups);
  } else {
    // step === 'rest'
    try {
      const navJson = await readTextFile(navPath);
      const parsed = JSON.parse(navJson);
      
      // 中文注释：首选直接将 nav.json 当作原始 payload 使用，并构建分组
      if (isRecord(parsed) || Array.isArray(parsed)) {
        const { groups } = buildGroupsFromPayload(parsed, { onlyLeaf: true });
        nav = flattenGroups(groups);
      }
      console.log(`[docgen] Step=rest：读取 nav 成功，数量: ${nav.length}`);
    } catch (e) {
      console.error(`[docgen] Step=rest：读取 nav 失败：${errorText(e)}`);
      console.error('[docgen] 请先运行：pnpm --filter tushare-docgen exec tsx src/index.ts --step=nav');
      return;
    }
  }

  // 中文注释：如果指定 only-id，则仅保留该 id，便于单接口测试
  if (onlyId !== null) {
    const before = nav.length;
    nav = nav.filter(it => it.id === onlyId);
    if (nav.length === 0) {
      console.error(`[docgen] 未在 nav 中找到 id=${onlyId}，请检查 ${navPath}`);
      return;
    }
    console.log(`[docgen] 仅测试单个接口 id=${onlyId}（从 ${before} 个中筛选）`);
  }

  const apis: AggregatedAPI[] = [];
  // 中文注释：收集导航标题与 api_info 标题不一致的条目，便于排查上游数据问题
  const mismatches: Array<{ id: number; navLabel: string; apiTitle: string; apiName: string }> = [];
  for (let i = 0; i < nav.length; i++) {
    const { id, label } = nav[i];
    try {
      const info = await fetchApiInfo(id);
      // 中文注释：此处使用导航的“文档 id”作为聚合 id，以与 nav.json 完全对齐；
      // 有些 api_info 返回的 info.id 与文档树 id 不一致（例如 27 在树中是“历史日线”，而 api_info 里可能为其他条目），
      // 若继续使用 info.id 会导致 apis.json 与 nav.json 的 id 映射错位。
      apis.push({ id, name: info.name, title: info.title || label, inputs: info.inputs, outputs: info.outputs });
      if (info.title && info.title.trim() !== label.trim()) {
        mismatches.push({ id, navLabel: label, apiTitle: info.title, apiName: info.name });
      }
      // 中文注释：轻微限速，避免触发风控
      await delay(120);
    } catch (e) {
      console.warn(`[docgen] 获取 api_info 失败，id=${id}，跳过。错误：`, errorText(e));
    }
  }

  // 中文注释：生成聚合 JSON
  const aggregated: AggregatedJSON = {
    generatedAt: new Date().toISOString(),
    source: 'https://tushare.pro/document/2?doc_id=14',
    apis,
  };
  const outJson = `${dataDir}/apis.json`;
  await writeTextFile(outJson, JSON.stringify(aggregated, null, 2));
  console.log(`[docgen] 已写出 JSON: ${outJson}`);

  // 中文注释：如存在不一致，额外输出报告文件，辅助定位（不阻断流程）
  if (mismatches.length > 0) {
    const reportPath = `${dataDir}/mismatch.json`;
    await writeTextFile(reportPath, JSON.stringify({ count: mismatches.length, items: mismatches }, null, 2));
    console.warn(`[docgen] 发现 ${mismatches.length} 处 nav.title 与 api.title 不一致，详见: ${reportPath}`);
  }

  if (mode === 'json') {
    return; // 中文注释：仅生成 JSON
  }

  // 中文注释：按接口拆分类型文件（不再生成 index.generated.ts）
  const uniqApis2 = dedupeApisByName(apis);
  for (const api of uniqApis2) {
    const perFile = `// 中文注释：由 tushare-docgen 自动生成，请勿手改\n\n${emitTypesForApi(api)}`;
    const perPath = `${typesDir}/${api.name}.types.ts`;
    await writeTextFile(perPath, perFile);
  }
  console.log(`[docgen] 已写出类型目录(分文件): ${typesDir}`);

  // 中文注释：生成 registry.generated.ts（采用单一模块 auto，方法名 get + PascalCase(api)）
  const regLines: string[] = [];
  regLines.push('// 中文注释：由 tushare-docgen 自动生成，请勿手改');
  regLines.push("import { list } from '../registry.core.js';");
  // 中文注释：逐个类型文件导入（不依赖 barrel）
  for (const a of uniqApis2) {
    const n = typeNames(a.name);
    regLines.push(`import type { ${n.entity}, ${n.params} } from './types/${a.name}.types.js';`);
  }
  regLines.push('', 'export const registry = {', '  auto: {');
  for (const api of uniqApis2) {
    regLines.push(emitRegistryMethod(api));
  }
  regLines.push('  },', '} as const;');

  const regTs = regLines.join('\n');
  const regPath = `${sdkGenDir}/registry.generated.ts`;
  await writeTextFile(regPath, regTs);
  console.log(`[docgen] 已写出注册表: ${regPath}`);
}

main().catch((e) => {
  console.error('[docgen] 运行失败：', e);
  process.exitCode = 1;
});
