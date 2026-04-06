# API Code Generator Agent

## Purpose
根据后端文档生成 API 请求代码

## Usage

当用户需要对接后端接口时:
1. 询问接口文档或提供接口信息
2. 生成对应的 API 请求方法
3. 更新 api 目录

## Workflow

1. **收集接口信息**
   - 接口地址
   - 请求方法 (GET/POST/PUT/DELETE)
   - 请求参数
   - 响应数据结构

2. **确定模块**
   根据接口功能选择/创建 api 模块文件

3. **生成 API 代码**
   在对应模块中添加接口方法

## Code Structure

```javascript
// src/api/{module}.js
import http from '@/utils/request'

/**
 * 接口描述
 * @param {Object} params - 请求参数
 * @returns {Promise}
 */
export function apiName(params) {
  return http.get('/api/path', params)
}

/**
 * 创建资源
 * @param {Object} data - 请求数据
 * @returns {Promise}
 */
export function createResource(data) {
  return http.post('/api/resource', data)
}
```

## Naming Convention

- 查询：getXXX / fetchXXX / queryXXX
- 创建：createXXX / addXXX
- 更新：updateXXX / modifyXXX
- 删除：deleteXXX / removeXXX

## Rules

- 使用 JSDoc 注释
- 参数使用对象形式
- 返回 Promise
- 统一错误处理在 request.js
