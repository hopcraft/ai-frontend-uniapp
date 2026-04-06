# UniApp + Claude Code 智能开发脚手架设计文档

**日期**: 2025-04-06
**状态**: 已评审，待实现

---

## 1. 项目概述

一个集成了 Claude Code 智能能力的 UniApp 项目初始化脚手架，提供交互式项目创建、最佳实践模板和 AI 辅助开发能力。

### 1.1 目标用户
- 需要快速启动 UniApp 项目的开发者
- 希望获得 AI 辅助开发能力的团队
- 追求代码规范和最佳实践的工程师

### 1.2 核心价值
- **快速启动**: 几分钟内生成配置完善的项目结构
- **最佳实践**: 内置 uni-ui、Vuex、请求封装等成熟方案
- **AI 辅助**: 创建页面、组件、API 时自动生成代码
- **规范约束**: 通过 Claude Code 配置确保代码一致性

---

## 2. 功能设计

### 2.1 核心功能模块

#### A. 交互式项目初始化
- 命令行交互选择技术栈
- 预置功能模块模板（用户系统、商品管理、订单系统等）
- 自动生成页面结构和路由配置

#### B. 最佳实践模板
- **UI 框架**: uni-ui 官方组件库
- **状态管理**: Vuex 模块化 Store
- **网络请求**: uni.request 封装（拦截器、错误处理）
- **样式方案**: Less 预处理器 + rpx 适配
- **工具函数**: 本地存储、格式化、表单验证

#### C. AI 辅助开发
| 命令 | 功能 |
|------|------|
| `npm run ai:page` | 创建新页面，自动更新 pages.json |
| `npm run ai:component` | 根据描述生成组件代码 |
| `npm run ai:api` | 根据后端文档生成 API 请求代码 |

### 2.2 技术栈配置

| 方面 | 选择 |
|------|------|
| UI 框架 | uni-ui (官方) |
| 状态管理 | Vuex |
| 网络请求 | uni.request 封装 |
| CSS 方案 | Less |
| 语言 | JavaScript (ES6+) |

---

## 3. 项目结构

### 3.1 生成的项目结构

```
my-uniapp-project/
├── src/
│   ├── pages/              # 页面目录
│   │   ├── index/
│   │   │   └── index.vue
│   │   └── ...
│   ├── components/         # 公共组件
│   │   └── common/
│   ├── static/             # 静态资源
│   ├── utils/
│   │   ├── request.js      # 请求封装
│   │   ├── storage.js      # 本地存储
│   │   ├── format.js       # 格式化工具
│   │   └── validate.js     # 表单验证
│   ├── store/              # Vuex Store
│   │   ├── index.js
│   │   └── modules/
│   │       ├── user.js
│   │       └── cart.js
│   ├── api/                # API 请求
│   │   ├── user.js
│   │   ├── product.js
│   │   └── order.js
│   ├── config/
│   │   ├── index.js        # 环境配置
│   │   └── constants.js    # 常量定义
│   ├── App.vue
│   ├── main.js
│   ├── manifest.json
│   ├── pages.json
│   └── uni.scss
├── .claude/
│   ├── CLAUDE.md           # UniApp 开发指南
│   ├── agents/
│   │   ├── page-creator.md
│   │   ├── component-generator.md
│   │   └── api-codegen.md
│   ├── skills/
│   │   ├── uniapp-dev.md
│   │   ├── uniapp-pages.md
│   │   └── uniapp-api.md
│   └── rules/
│       ├── coding-style.md
│       ├── vue-conventions.md
│       └── file-organization.md
├── package.json
└── README.md
```

---

## 4. Claude Code 集成

### 4.1 CLAUDE.md 内容

UniApp 项目开发指南，包含：
- UniApp 生命周期说明
- 项目特定的编码规范
- 常用模式示例
- AI 辅助命令使用说明

### 4.2 预置 Agents

| Agent | 职责 |
|-------|------|
| `page-creator` | 创建页面文件、自动更新 pages.json、生成页面模板 |
| `component-generator` | 根据描述生成组件代码、遵循项目组件规范 |
| `api-codegen` | 解析后端文档/Swagger、生成 API 请求方法 |

### 4.3 自定义 Skills

| Skill | 功能 |
|-------|------|
| `uniapp-dev` | 封装常用开发操作（创建文件、更新配置等） |
| `uniapp-pages` | 页面管理（创建、删除、路由配置） |
| `uniapp-api` | API 管理（生成请求代码、接口文档解析） |

### 4.4 项目规则

- 文件命名规范
- 组件编写约定
- Vuex 使用规范
- 样式编写规范

---

## 5. 编码规范

### 5.1 样式规范（Less + uni-ui）

#### 命名规范
- 页面类名：`page-{name}`，如 `.page-home`、`.page-user-profile`
- 组件类名：kebab-case，如 `.product-card`、`.order-list-item`
- BEM 风格：`.block__element--modifier`
- 禁止：使用 id 选择器、标签选择器（view/text 除外）

#### 变量系统（uni.scss）
```scss
// 颜色
$uni-primary: #2979ff;
$uni-success: #4cd964;
$uni-warning: #f0ad4e;
$uni-error: #dd524d;

// 文字
$uni-font-size-sm: 24rpx;
$uni-font-size-base: 28rpx;
$uni-font-size-lg: 32rpx;

// 间距
$uni-spacing-sm: 16rpx;
$uni-spacing-base: 24rpx;
$uni-spacing-lg: 32rpx;

// 圆角
$uni-border-radius-sm: 8rpx;
$uni-border-radius-base: 12rpx;
$uni-border-radius-lg: 24rpx;
```

#### rpx 使用规则
- 布局尺寸：使用 rpx（宽度、高度、边距等）
- 字体大小：rpx 或固定 px（大于 24px 建议用 px）
- 1px 边框：使用 `1px` 而非 `1rpx`（避免模糊）

### 5.2 JavaScript 规范

#### 基础规则
- 使用 ES6+ 语法（async/await、解构、箭头函数）
- 字符串：单引号（`'string'`）
- 缩进：2 空格
- 行尾不加分号
- 最大行长度：100

#### Vue Options API 规范
```javascript
export default {
  // 1. 属性顺序
  name: 'ComponentName',

  components: { /* 子组件 */ },

  props: {
    // 必须定义类型和默认值
    title: {
      type: String,
      default: ''
    }
  },

  data() {
    return {
      // 响应式数据
    }
  },

  computed: {
    // 计算属性
  },

  watch: {
    // 监听器
  },

  // 生命周期
  onLoad() {},
  onShow() {},
  onReady() {},

  // 方法
  methods: {
    // 方法命名：动词开头，驼峰式
    async fetchUserInfo() {},
    handleClick() {},
    formatDate() {}
  }
}
```

#### 请求封装规范
```javascript
// utils/request.js
const request = (options) => {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data)
        } else {
          handleError(res)
          reject(res)
        }
      },
      fail: reject
    })
  })
}

// API 方法命名：请求方式 + 资源名
// getUserInfo、createOrder、updateProfile、deleteAddress
```

#### Vuex Store 规范
```javascript
export default {
  namespaced: true,

  state: () => ({
    token: '',
    userInfo: null
  }),

  mutations: {
    // mutation 命名：SET_大写常量
    SET_TOKEN(state, token) {
      state.token = token
    }
  },

  actions: {
    // action 命名：小写驼峰
    async login({ commit }, credentials) {
      const { token } = await api.login(credentials)
      commit('SET_TOKEN', token)
      return token
    }
  },

  getters: {
    isLogin: state => !!state.token
  }
}
```

#### 文件组织
```
src/
├── api/               # API 请求（按模块分文件）
├── utils/             # 工具函数
├── store/             # Vuex
├── config/            # 配置文件
└── ...
```

#### 注释规范
```javascript
/**
 * 获取用户信息
 * @param {string} userId - 用户ID
 * @returns {Promise<Object>} 用户信息对象
 */
async function getUserInfo(userId) {
  // 实现
}

// 单行注释：空格 + 首字母大写
// This is a comment
```

---

## 6. 实现范围

### 6.1 MVP 范围（第一阶段）
1. 基础脚手架命令行工具
2. 交互式项目初始化
3. 最佳实践模板生成
4. 基础 CLAUDE.md 配置
5. 3 个核心 Agents（page-creator、component-generator、api-codegen）

### 6.2 后续扩展（第二阶段）
1. 更多预置功能模块模板
2. 自定义模板支持
3. 模板市场/插件系统
4. VS Code 扩展

---

## 7. 验收标准

- [ ] 运行 `npx create-uniapp-claude my-project` 成功创建项目
- [ ] 交互式问答完整，选项生效
- [ ] 生成的项目可直接运行（HBuilderX / CLI）
- [ ] 包含完整的 .claude 配置
- [ ] AI 辅助命令可用（ai:page、ai:component、ai:api）
- [ ] 代码符合设计规范

---

## 8. 附录

### 8.1 参考项目
- [create-vue](https://github.com/vuejs/create-vue)
- [uni-preset-vue](https://github.com/dcloudio/uni-preset-vue)

### 8.2 相关文档
- [UniApp 官方文档](https://uniapp.dcloud.net.cn/)
- [uni-ui 文档](https://uniapp.dcloud.net.cn/component/uniui/uni-ui.html)
- [Vuex 文档](https://vuex.vuejs.org/)
