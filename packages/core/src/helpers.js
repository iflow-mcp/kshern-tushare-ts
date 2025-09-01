// 中文注释：通用调用函数，支持字段收窄（K）
export async function callListApi(client, config, params, fields) {
    const result = await client.request({
        api_name: config.api_name,
        params,
        fields: fields ? fields.join(',') : undefined,
    }, { transform: config.transform ?? 'object' });
    return result;
}
//# sourceMappingURL=helpers.js.map