# UniApp API Skill

API 接口管理

## Generate from Swagger

从 Swagger 文档生成 API：

1. 解析 Swagger JSON
2. 按 tag 分组生成模块文件
3. 生成 TypeScript 类型（可选）

## Create API Module

创建新 API 模块：

```javascript
// src/api/user.js
import http from '@/utils/request'

export const getUserInfo = () => http.get('/api/user/info')
export const updateUser = (data) => http.put('/api/user', data)
```

## API Naming

| 操作 | 命名示例 |
|------|----------|
| 获取单个 | getUser, fetchProduct |
| 获取列表 | getUserList, fetchProducts |
| 创建 | createUser, addProduct |
| 更新 | updateUser, modifyProduct |
| 删除 | deleteUser, removeProduct |
| 搜索 | searchUsers, queryProducts |
