// 中文注释：核心通用类型与错误定义，严格禁止使用 any
export class TushareError extends Error {
    constructor(message, opts) {
        super(message);
        this.name = 'TushareError';
        this.apiName = opts?.apiName;
        this.code = opts?.code;
        this.httpStatus = opts?.httpStatus;
        this.params = opts?.params;
    }
}
//# sourceMappingURL=types.js.map