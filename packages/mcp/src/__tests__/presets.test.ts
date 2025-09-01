// 中文注释：字段预设包单元测试
import { describe, it, expect } from 'vitest';
import {
  getFieldPresets,
  expandFieldsWithPreset,
  validateFields,
  getPresetsSummary
} from '../presets.js';

describe('字段预设包', () => {
  describe('getFieldPresets', () => {
    it('应返回 stock_basic 的预设字段', () => {
      const presets = getFieldPresets('stock_basic');
      expect(presets.minimal).toContain('ts_code');
      expect(presets.minimal).toContain('name');
      expect(presets.basic.length).toBeGreaterThan(presets.minimal.length);
    });

    it('应为未知API返回通用预设', () => {
      const presets = getFieldPresets('unknown_api');
      expect(presets.minimal).toContain('ts_code');
      expect(presets.minimal).toContain('close');
    });
  });

  describe('expandFieldsWithPreset', () => {
    it('仅使用预设时应返回预设字段', () => {
      const fields = expandFieldsWithPreset('daily', 'minimal');
      expect(fields).toContain('ts_code');
      expect(fields).toContain('trade_date');
      expect(fields).toContain('close');
    });

    it('仅使用自定义字段时应返回自定义字段', () => {
      const customFields = ['ts_code', 'open', 'high'];
      const fields = expandFieldsWithPreset('daily', undefined, customFields);
      expect(fields).toEqual(customFields);
    });

    it('预设和自定义字段合并时应去重', () => {
      const customFields = ['ts_code', 'volume']; // ts_code 重复
      const fields = expandFieldsWithPreset('daily', 'minimal', customFields);
      expect(fields).toContain('ts_code');
      expect(fields).toContain('volume');
      // 验证去重
      const tsCodeCount = fields!.filter(f => f === 'ts_code').length;
      expect(tsCodeCount).toBe(1);
    });

    it('full 预设应返回 undefined', () => {
      const fields = expandFieldsWithPreset('daily', 'full');
      expect(fields).toBeUndefined();
    });

    it('无预设无自定义字段应返回 undefined', () => {
      const fields = expandFieldsWithPreset('daily');
      expect(fields).toBeUndefined();
    });
  });

  describe('validateFields', () => {
    it('应验证字段有效性', () => {
      const validFields = ['ts_code', 'trade_date', 'open', 'close'];
      const requestedFields = ['ts_code', 'invalid_field', 'close'];
      
      const result = validateFields('test_api', requestedFields, validFields);
      
      expect(result.valid).toEqual(['ts_code', 'close']);
      expect(result.invalid).toEqual(['invalid_field']);
    });

    it('所有字段有效时 invalid 应为空', () => {
      const validFields = ['ts_code', 'close'];
      const requestedFields = ['ts_code', 'close'];
      
      const result = validateFields('test_api', requestedFields, validFields);
      
      expect(result.valid).toEqual(requestedFields);
      expect(result.invalid).toEqual([]);
    });
  });

  describe('getPresetsSummary', () => {
    it('应返回预设摘要信息', () => {
      const summary = getPresetsSummary();
      
      expect(summary).toHaveProperty('common');
      expect(summary).toHaveProperty('stock_basic');
      expect(summary.common.fields).toHaveProperty('minimal');
      expect(summary.common.fields).toHaveProperty('basic');
    });
  });
});
