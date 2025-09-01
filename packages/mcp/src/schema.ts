// 中文注释：Schema 生成与缓存管理
import { registry } from '@tushare/sdk';
import { APISchema } from './types.js';
import { getFieldPresets } from './presets.js';

// 中文注释：Schema 管理器
export class SchemaManager {
  private readonly cache = new Map<string, APISchema>();
  private readonly verbose: boolean;

  constructor(verbose = false) {
    this.verbose = verbose;
    if (this.verbose) {
      console.log(`SchemaManager 已初始化`);
    }
  }

  // 中文注释：将 Tushare 类型映射到 JSON Schema 类型
  private mapTypeToJSONSchema(type: string): string {
    switch (type) {
      case 'int':
        return 'integer';
      case 'float':
        return 'number';
      case 'date':
        return 'string'; // 日期作为字符串处理
      case 'str':
      default:
        return 'string';
    }
  }

  // 中文注释：获取 API Schema
  async getSchema(apiName: string): Promise<APISchema | null> {
    // 中文注释：首先检查缓存
    if (this.cache.has(apiName)) {
      return this.cache.get(apiName)!;
    }

    // 中文注释：尝试动态生成（可扩展点）
    const dynamicSchema = await this.generateDynamicSchema(apiName);
    if (dynamicSchema) {
      this.cache.set(apiName, dynamicSchema);
      return dynamicSchema;
    }

    return null;
  }

  // 中文注释：动态生成 Schema（可扩展实现）
  private async generateDynamicSchema(apiName: string): Promise<APISchema | null> {
    // 中文注释：检查 API 是否在注册表中存在
    const apiExists = Object.values(registry.auto).some(api => api.api_name === apiName);
    if (!apiExists) {
      if (this.verbose) {
        console.warn(`[SchemaManager] 尝试为未注册的 API 生成 achema: ${apiName}`);
      }
      return null;
    }

    if (this.verbose) {
      console.log(`[SchemaManager] 为 API 动态生成最小 achema: ${apiName}`);
    }

    // 中文注释：获取字段预设
    const presets = getFieldPresets(apiName);

    // 中文注释：生成一个最小化的 Schema，不包含详细的输入输出定义
    // 中文注释：这允许任何注册的 API 都能被调用，但参数和字段验证将受限
    const schema: APISchema = {
      name: apiName,
      title: apiName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      description: `获取 ${apiName} 数据`,
      inputs: [], // 中文注释：留空以跳过输入验证
      outputs: [], // 中文注释：留空，字段验证将依赖预设
      presets: {
        minimal: presets.minimal,
        basic: presets.basic,
      },
    };

    return schema;
  }

  // 中文注释：获取所有已知 API 的列表
  getAllAPIs(): Array<{ name: string; title: string; description?: string }> {
    // 中文注释：从 SDK 注册表动态生成 API 列表
    return Object.values(registry.auto).map(({ api_name }) => ({
      name: api_name,
      // 中文注释：将 snake_case 转换为 Title Case 作为临时标题
      title: api_name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      description: `获取 ${api_name} 数据`,
    }));
  }

  // 中文注释：验证参数是否符合 Schema
  validateParams(apiName: string, params: Record<string, unknown>): {
    valid: boolean;
    errors: string[];
  } {
    const schema = this.cache.get(apiName);
    if (!schema) {
      return { valid: false, errors: [`未知的 API: ${apiName}`] };
    }

    const errors: string[] = [];

    // 中文注释：检查必填参数
    const requiredInputs = schema.inputs.filter(input => input.required);
    for (const input of requiredInputs) {
      if (!(input.name in params)) {
        errors.push(`缺少必填参数: ${input.name}`);
      }
    }

    // 中文注释：检查参数类型（简单验证）
    for (const [key, value] of Object.entries(params)) {
      const inputDef = schema.inputs.find(input => input.name === key);
      if (inputDef && value !== undefined && value !== null) {
        const expectedType = inputDef.type;
        const actualType = typeof value;
        
        if (expectedType === 'integer' && actualType !== 'number') {
          errors.push(`参数 ${key} 应为整数，实际为 ${actualType}`);
        } else if (expectedType === 'number' && actualType !== 'number') {
          errors.push(`参数 ${key} 应为数字，实际为 ${actualType}`);
        } else if (expectedType === 'string' && actualType !== 'string') {
          errors.push(`参数 ${key} 应为字符串，实际为 ${actualType}`);
        }
      }
    }

    return { valid: errors.length === 0, errors };
  }

  // 中文注释：验证字段是否有效
  validateFields(apiName: string, fields: string[]): {
    valid: string[];
    invalid: string[];
  } {
    const schema = this.cache.get(apiName);
    if (!schema) {
      return { valid: [], invalid: fields };
    }

    const validFieldNames = new Set(schema.outputs.map(output => output.name));
    const valid: string[] = [];
    const invalid: string[] = [];

    for (const field of fields) {
      if (validFieldNames.has(field)) {
        valid.push(field);
      } else {
        invalid.push(field);
      }
    }

    return { valid, invalid };
  }

  // 中文注释：获取缓存统计
  getCacheStats(): { size: number; apis: string[] } {
    return {
      size: this.cache.size,
      apis: Array.from(this.cache.keys()),
    };
  }
}
