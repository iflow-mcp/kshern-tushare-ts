// 中文注释：错误处理单元测试
import { describe, it, expect } from 'vitest';
import {
  MCPErrorFactory,
  withErrorBoundary,
  isMCPError,
  formatErrorForUser
} from '../errors.js';

describe('错误处理', () => {
  describe('MCPErrorFactory', () => {
    it('应创建验证错误', () => {
      const error = MCPErrorFactory.validation('参数无效', '请检查参数类型');
      expect(error.code).toBe('VALIDATION_ERROR');
      expect(error.level).toBe('validation');
      expect(error.message).toBe('参数无效');
      expect(error.hint).toBe('请检查参数类型');
      expect(error.retryable).toBe(false);
    });

    it('应创建认证错误', () => {
      const error = MCPErrorFactory.auth('Token 无效');
      expect(error.code).toBe('AUTH_ERROR');
      expect(error.level).toBe('auth');
      expect(error.retryable).toBe(false);
    });

    it('应创建限流错误', () => {
      const error = MCPErrorFactory.rateLimit('请求过频', 60);
      expect(error.code).toBe('RATE_LIMIT_ERROR');
      expect(error.level).toBe('rateLimit');
      expect(error.retryable).toBe(true);
      expect(error.retryAfter).toBe(60);
    });

    it('应创建未知API错误', () => {
      const error = MCPErrorFactory.unknownAPI('unknown_api');
      expect(error.code).toBe('UNKNOWN_API');
      expect(error.message).toContain('unknown_api');
      expect(error.hint).toContain('sdk.search');
    });

    it('应创建非法字段错误', () => {
      const error = MCPErrorFactory.invalidFields(
        'test_api',
        ['invalid1', 'invalid2'],
        ['valid1', 'valid2']
      );
      expect(error.code).toBe('INVALID_FIELDS');
      expect(error.message).toContain('invalid1, invalid2');
      expect(error.detail).toHaveProperty('invalidFields');
    });
  });

  describe('isMCPError', () => {
    it('应识别 MCP 错误', () => {
      const mcpError = MCPErrorFactory.validation('测试');
      expect(isMCPError(mcpError)).toBe(true);
    });

    it('应拒绝普通错误', () => {
      const normalError = new Error('普通错误');
      expect(isMCPError(normalError)).toBe(false);
    });

    it('应拒绝 null/undefined', () => {
      expect(isMCPError(null)).toBe(false);
      expect(isMCPError(undefined)).toBe(false);
    });
  });

  describe('formatErrorForUser', () => {
    it('应格式化基础错误信息', () => {
      const error = MCPErrorFactory.validation('参数错误');
      const formatted = formatErrorForUser(error);
      expect(formatted).toContain('[VALIDATION]');
      expect(formatted).toContain('参数错误');
    });

    it('应包含提示信息', () => {
      const error = MCPErrorFactory.validation('参数错误', '请检查类型');
      const formatted = formatErrorForUser(error);
      expect(formatted).toContain('💡 建议: 请检查类型');
    });

    it('应显示重试信息', () => {
      const error = MCPErrorFactory.rateLimit('请求过频', 30);
      const formatted = formatErrorForUser(error);
      expect(formatted).toContain('🔄 此错误可重试');
      expect(formatted).toContain('30 秒后重试');
    });
  });

  describe('withErrorBoundary', () => {
    it('应正常返回成功结果', async () => {
      const fn = async (x: number) => x * 2;
      const wrapped = withErrorBoundary(fn, '测试函数');
      const result = await wrapped(5);
      expect(result).toBe(10);
    });

    it('应保持 MCP 错误不变', async () => {
      const mcpError = MCPErrorFactory.validation('测试错误');
      const fn = async () => { throw mcpError; };
      const wrapped = withErrorBoundary(fn, '测试函数');
      
      await expect(wrapped()).rejects.toEqual(mcpError);
    });

    it('应转换普通错误为系统错误', async () => {
      const fn = async () => { throw new Error('网络错误'); };
      const wrapped = withErrorBoundary(fn, '测试函数');
      
      await expect(wrapped()).rejects.toMatchObject({
        code: 'SYSTEM_ERROR',
        level: 'system'
      });
    });

    it('应识别网络相关错误', async () => {
      const fn = async () => { throw new Error('fetch failed'); };
      const wrapped = withErrorBoundary(fn, '网络请求');
      
      try {
        await wrapped();
      } catch (error: any) {
        expect(error.retryable).toBe(true);
        expect(error.message).toContain('网络请求失败');
      }
    });
  });
});
