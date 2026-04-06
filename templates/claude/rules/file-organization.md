# File Organization

## 目录结构

```
src/
├── pages/          # 页面
│   └── page-name/
│       └── index.vue
├── components/     # 组件
│   └── ComponentName/
│       └── index.vue
├── utils/          # 工具
├── store/          # Vuex
├── api/            # API
└── config/         # 配置
```

## 文件命名

### 页面
- 目录：kebab-case（如：user-profile）
- 文件：index.vue
- 路径：src/pages/user-profile/index.vue

### 组件
- 目录：PascalCase（如：ProductCard）
- 文件：index.vue
- 路径：src/components/ProductCard/index.vue

### API
- 文件：kebab-case（如：user.js, product.js）
- 路径：src/api/user.js

## 导入路径

使用 @ 别名：

```javascript
// Good
import http from '@/utils/request'
import ProductCard from '@/components/ProductCard/index.vue'

// Bad
import http from '../../../utils/request'
```
