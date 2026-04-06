# Coding Style Rules

## JavaScript

### 基础规范
- 使用 ES6+ 语法
- 字符串使用单引号
- 缩进 2 空格
- 行尾不加分号
- 最大行长度 100

### 命名规范
- 变量/函数：camelCase
- 常量：UPPER_SNAKE_CASE
- 类/组件：PascalCase
- 文件/目录：kebab-case

### 函数规范
- 使用箭头函数
- 单一职责
- 参数不超过 4 个
- 提前返回避免嵌套

```javascript
// Good
const getUserInfo = async (id) => {
  if (!id) return null
  return await fetchUser(id)
}

// Bad
function get_user_info(id) {
  if (id) {
    return fetchUser(id)
  } else {
    return null
  }
}
```

## CSS/Less

### 命名规范
- 使用 BEM 风格
- 页面：page-{name}
- 组件：kebab-case

### 单位规范
- 布局：rpx
- 边框：px (1px)
- 字体：rpx 或 px

### 变量使用
- 颜色使用 uni.scss 变量
- 间距使用标准值
