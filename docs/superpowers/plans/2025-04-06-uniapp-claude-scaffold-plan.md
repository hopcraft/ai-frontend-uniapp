# UniApp + Claude Code 智能开发脚手架实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 创建一个完整的 CLI 脚手架工具 `create-uniapp-claude`，提供交互式 UniApp 项目初始化、最佳实践模板和 Claude Code AI 辅助开发能力。

**Architecture:** 基于 Node.js CLI 工具，使用 prompts 库实现交互式问答，通过模板渲染生成项目文件，内置完整的 .claude 配置（CLAUDE.md、Agents、Skills、Rules），并通过 package.json scripts 集成 AI 辅助命令。

**Tech Stack:** Node.js 18+, JavaScript, prompts, chalk, fs-extra, mustache

---

## 文件结构

```
create-uniapp-claude/
├── bin/
│   └── create-uniapp-claude.js       # CLI 入口
├── src/
│   ├── index.js                      # 主流程
│   ├── questions.js                  # 交互式问题定义
│   ├── generator.js                  # 项目生成器
│   └── utils/
│       ├── file.js                   # 文件操作
│       └── template.js               # 模板渲染
├── templates/
│   ├── base/                         # 基础项目模板
│   │   ├── src/
│   │   ├── .claude/
│   │   ├── package.json.mustache
│   │   └── ...
│   ├── claude/                       # Claude Code 配置
│   │   ├── CLAUDE.md.mustache
│   │   ├── agents/
│   │   ├── skills/
│   │   └── rules/
│   └── modules/                      # 功能模块模板
│       ├── user/
│       ├── product/
│       └── order/
├── tests/
│   └── generator.test.js
├── package.json
└── README.md
```

---

## Task 1: 项目初始化与 CLI 入口

**Files:**
- Create: `package.json`
- Create: `bin/create-uniapp-claude.js`
- Create: `README.md`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "create-uniapp-claude",
  "version": "1.0.0",
  "description": "UniApp + Claude Code 智能开发脚手架",
  "main": "src/index.js",
  "bin": {
    "create-uniapp-claude": "./bin/create-uniapp-claude.js"
  },
  "scripts": {
    "test": "jest"
  },
  "keywords": [
    "uniapp",
    "claude",
    "scaffold",
    "cli"
  ],
  "author": "",
  "license": "MIT",
  "dependencies": {
    "chalk": "^4.1.2",
    "commander": "^11.0.0",
    "fs-extra": "^11.1.1",
    "mustache": "^4.2.0",
    "prompts": "^2.4.2"
  },
  "devDependencies": {
    "jest": "^29.7.0"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

- [ ] **Step 2: 创建 CLI 入口文件**

```javascript
#!/usr/bin/env node

const { program } = require('commander')
const chalk = require('chalk')
const path = require('path')
const { createProject } = require('../src/index')

program
  .version(require('../package.json').version)
  .argument('[project-name]', '项目名称')
  .description('创建 UniApp + Claude Code 智能项目')
  .action(async (projectName) => {
    try {
      const targetDir = projectName
        ? path.resolve(process.cwd(), projectName)
        : process.cwd()

      console.log(chalk.blue('\n🚀 欢迎使用 UniApp + Claude Code 脚手架\n'))

      await createProject({
        projectName: projectName || path.basename(targetDir),
        targetDir
      })

      console.log(chalk.green('\n✅ 项目创建成功！'))
      console.log(chalk.gray('\n下一步：'))
      console.log(chalk.white(`  cd ${projectName || '.'}`))
      console.log(chalk.white('  npm install'))
      console.log(chalk.white('  npm run dev:mp-weixin'))
      console.log(chalk.blue('\n💡 提示：使用 Claude Code 辅助开发'))
      console.log(chalk.white('  npm run ai:page    # 创建新页面'))
      console.log(chalk.white('  npm run ai:component  # 创建组件'))
      console.log(chalk.white('  npm run ai:api     # 生成 API\n'))
    } catch (error) {
      console.error(chalk.red('\n❌ 创建失败：'), error.message)
      process.exit(1)
    }
  })

program.parse()
```

- [ ] **Step 3: 创建 README.md**

```markdown
# create-uniapp-claude

UniApp + Claude Code 智能开发脚手架

## 安装

```bash
npm install -g create-uniapp-claude
```

## 使用

```bash
# 创建新项目
create-uniapp-claude my-project

# 在当前目录创建
create-uniapp-claude
```

## 特性

- ✨ 交互式项目配置
- 📦 内置最佳实践模板（uni-ui + Vuex + Less）
- 🤖 Claude Code 深度集成
- 🚀 AI 辅助开发命令

## AI 辅助命令

- `npm run ai:page` - 智能创建页面
- `npm run ai:component` - 生成组件代码
- `npm run ai:api` - 生成 API 请求代码

## License

MIT
```

- [ ] **Step 4: 运行 npm install**

```bash
cd /Users/hopcraft/project/git-repos/hopcraft/ai/ai-frontend-uniapp
npm install
```

Expected: 依赖安装成功，生成 node_modules 目录

- [ ] **Step 5: 提交**

```bash
git add package.json bin/create-uniapp-claude.js README.md
git commit -m "chore: init cli project structure"
```

---

## Task 2: 交互式问答模块

**Files:**
- Create: `src/questions.js`

- [ ] **Step 1: 创建 questions.js**

```javascript
const prompts = require('prompts')

const questions = [
  {
    type: 'text',
    name: 'projectName',
    message: '项目名称',
    initial: 'uniapp-project',
    validate: value => value.length > 0 || '项目名称不能为空'
  },
  {
    type: 'select',
    name: 'vueVersion',
    message: '选择 Vue 版本',
    choices: [
      { title: 'Vue 3', value: 'vue3' },
      { title: 'Vue 2', value: 'vue2' }
    ],
    initial: 0
  },
  {
    type: 'select',
    name: 'uiFramework',
    message: '选择 UI 框架',
    choices: [
      { title: 'uni-ui (官方)', value: 'uni-ui' }
    ],
    initial: 0
  },
  {
    type: 'multiselect',
    name: 'features',
    message: '选择需要的功能模块（多选）',
    choices: [
      { title: '用户系统（登录/注册/个人中心）', value: 'user' },
      { title: '商品管理（列表/详情/搜索）', value: 'product' },
      { title: '订单系统（购物车/下单/订单管理）', value: 'order' },
      { title: '地址管理', value: 'address' },
      { title: '消息通知', value: 'message' }
    ],
    hint: '空格选择，回车确认'
  },
  {
    type: 'confirm',
    name: 'enableTypescript',
    message: '是否使用 TypeScript？',
    initial: false
  },
  {
    type: 'confirm',
    name: 'enableClaude',
    message: '是否启用 Claude Code 智能辅助？',
    initial: true
  }
]

async function askQuestions(defaults = {}) {
  const onCancel = () => {
    console.log('\n已取消')
    process.exit(0)
  }

  const answers = await prompts(questions, { onCancel })
  return { ...defaults, ...answers }
}

module.exports = { askQuestions, questions }
```

- [ ] **Step 2: 创建测试文件**

```javascript
// tests/questions.test.js
const { questions } = require('../src/questions')

describe('Questions', () => {
  test('should have all required questions', () => {
    const questionNames = questions.map(q => q.name)
    expect(questionNames).toContain('projectName')
    expect(questionNames).toContain('vueVersion')
    expect(questionNames).toContain('features')
    expect(questionNames).toContain('enableClaude')
  })

  test('projectName should have validation', () => {
    const projectNameQ = questions.find(q => q.name === 'projectName')
    expect(projectNameQ.validate('')).toBe('项目名称不能为空')
    expect(projectNameQ.validate('valid')).toBe(true)
  })
})
```

- [ ] **Step 3: 运行测试**

```bash
npm test -- tests/questions.test.js
```

Expected: 测试通过

- [ ] **Step 4: 提交**

```bash
git add src/questions.js tests/questions.test.js
git commit -m "feat: add interactive questions module"
```

---

## Task 3: 文件工具模块

**Files:**
- Create: `src/utils/file.js`

- [ ] **Step 1: 创建 file.js**

```javascript
const fs = require('fs-extra')
const path = require('path')

async function ensureDir(dir) {
  await fs.ensureDir(dir)
}

async function writeFile(filePath, content) {
  await fs.ensureDir(path.dirname(filePath))
  await fs.writeFile(filePath, content, 'utf-8')
}

async function copyDir(src, dest, options = {}) {
  const { filter } = options
  await fs.copy(src, dest, {
    filter: filter || (() => true)
  })
}

async function exists(filePath) {
  return fs.pathExists(filePath)
}

async function readFile(filePath) {
  return fs.readFile(filePath, 'utf-8')
}

function isDirectory(filePath) {
  return fs.statSync(filePath).isDirectory()
}

async function readDir(dirPath) {
  const files = await fs.readdir(dirPath)
  return files.filter(f => !f.startsWith('.'))
}

module.exports = {
  ensureDir,
  writeFile,
  copyDir,
  exists,
  readFile,
  isDirectory,
  readDir
}
```

- [ ] **Step 2: 创建测试文件**

```javascript
// tests/file.test.js
const file = require('../src/utils/file')
const path = require('path')
const os = require('os')

const TEST_DIR = path.join(os.tmpdir(), 'create-uniapp-test-' + Date.now())

describe('File Utils', () => {
  beforeAll(async () => {
    await file.ensureDir(TEST_DIR)
  })

  afterAll(async () => {
    await fs.remove(TEST_DIR)
  })

  test('ensureDir should create directory', async () => {
    const dir = path.join(TEST_DIR, 'test-dir')
    await file.ensureDir(dir)
    const exists = await file.exists(dir)
    expect(exists).toBe(true)
  })

  test('writeFile should create file with content', async () => {
    const filePath = path.join(TEST_DIR, 'test.txt')
    await file.writeFile(filePath, 'hello world')
    const content = await file.readFile(filePath)
    expect(content).toBe('hello world')
  })
})
```

- [ ] **Step 3: 运行测试**

```bash
npm test -- tests/file.test.js
```

Expected: 测试通过

- [ ] **Step 4: 提交**

```bash
git add src/utils/file.js tests/file.test.js
git commit -m "feat: add file utilities"
```

---

## Task 4: 模板渲染模块

**Files:**
- Create: `src/utils/template.js`

- [ ] **Step 1: 创建 template.js**

```javascript
const Mustache = require('mustache')
const path = require('path')
const { readFile, writeFile, readDir, isDirectory } = require('./file')

async function renderTemplate(templatePath, data, outputPath) {
  const template = await readFile(templatePath)
  const rendered = Mustache.render(template, data)
  await writeFile(outputPath, rendered)
}

async function renderTemplateDir(templateDir, data, outputDir) {
  const items = await readDir(templateDir)

  for (const item of items) {
    const srcPath = path.join(templateDir, item)
    const isDir = await isDirectory(srcPath)

    if (isDir) {
      const destPath = path.join(outputDir, item)
      await renderTemplateDir(srcPath, data, destPath)
    } else {
      let destFileName = item
      if (item.endsWith('.mustache')) {
        destFileName = item.replace('.mustache', '')
      }
      const destPath = path.join(outputDir, destFileName)
      await renderTemplate(srcPath, data, destPath)
    }
  }
}

function createTemplateData(answers) {
  return {
    projectName: answers.projectName,
    vueVersion: answers.vueVersion,
    isVue3: answers.vueVersion === 'vue3',
    isVue2: answers.vueVersion === 'vue2',
    uiFramework: answers.uiFramework,
    features: answers.features || [],
    hasUser: answers.features?.includes('user'),
    hasProduct: answers.features?.includes('product'),
    hasOrder: answers.features?.includes('order'),
    hasAddress: answers.features?.includes('address'),
    hasMessage: answers.features?.includes('message'),
    enableTypescript: answers.enableTypescript,
    enableClaude: answers.enableClaude
  }
}

module.exports = {
  renderTemplate,
  renderTemplateDir,
  createTemplateData
}
```

- [ ] **Step 2: 创建测试文件**

```javascript
// tests/template.test.js
const { renderTemplate, createTemplateData } = require('../src/utils/template')
const path = require('path')
const os = require('os')
const fs = require('fs-extra')

const TEST_DIR = path.join(os.tmpdir(), 'template-test-' + Date.now())

describe('Template Utils', () => {
  beforeAll(async () => {
    await fs.ensureDir(TEST_DIR)
  })

  afterAll(async () => {
    await fs.remove(TEST_DIR)
  })

  test('createTemplateData should format answers correctly', () => {
    const answers = {
      projectName: 'my-app',
      vueVersion: 'vue3',
      features: ['user', 'product'],
      enableTypescript: false,
      enableClaude: true
    }

    const data = createTemplateData(answers)

    expect(data.projectName).toBe('my-app')
    expect(data.isVue3).toBe(true)
    expect(data.hasUser).toBe(true)
    expect(data.hasProduct).toBe(true)
    expect(data.hasOrder).toBe(false)
  })
})
```

- [ ] **Step 3: 运行测试**

```bash
npm test -- tests/template.test.js
```

Expected: 测试通过

- [ ] **Step 4: 提交**

```bash
git add src/utils/template.js tests/template.test.js
git commit -m "feat: add template rendering utilities"
```

---

## Task 5: 主生成器模块

**Files:**
- Create: `src/index.js`
- Create: `src/generator.js`

- [ ] **Step 1: 创建 generator.js**

```javascript
const path = require('path')
const { askQuestions } = require('./questions')
const { renderTemplateDir, createTemplateData } = require('./utils/template')
const { ensureDir, copyDir, exists } = require('./utils/file')
const chalk = require('chalk')

const TEMPLATES_DIR = path.join(__dirname, '../templates')

async function generateProject(options) {
  const { projectName, targetDir } = options

  // 检查目录是否已存在
  if (await exists(targetDir)) {
    const files = await require('fs-extra').readdir(targetDir)
    if (files.length > 0) {
      throw new Error('目标目录已存在且不为空')
    }
  }

  // 交互式问答
  const answers = await askQuestions({ projectName })
  const templateData = createTemplateData(answers)

  console.log(chalk.gray('\n📦 正在生成项目...'))

  // 创建基础项目结构
  await ensureDir(targetDir)

  // 渲染基础模板
  const baseTemplateDir = path.join(TEMPLATES_DIR, 'base')
  await renderTemplateDir(baseTemplateDir, templateData, targetDir)

  // 复制 Claude 配置
  if (answers.enableClaude) {
    console.log(chalk.gray('🤖 添加 Claude Code 配置...'))
    const claudeTemplateDir = path.join(TEMPLATES_DIR, 'claude')
    await renderTemplateDir(claudeTemplateDir, templateData, path.join(targetDir, '.claude'))
  }

  // 根据选择的功能模块添加页面
  if (answers.features && answers.features.length > 0) {
    console.log(chalk.gray('📄 添加功能模块...'))
    for (const feature of answers.features) {
      await addFeatureModule(feature, templateData, targetDir)
    }
  }

  console.log(chalk.green(`\n✓ 项目 "${answers.projectName}" 创建成功`))
  return { answers, targetDir }
}

async function addFeatureModule(feature, data, targetDir) {
  const featureDir = path.join(TEMPLATES_DIR, 'modules', feature)
  const exists = await require('./utils/file').exists(featureDir)

  if (!exists) {
    console.log(chalk.yellow(`  ⚠ 模块 "${feature}" 模板不存在，跳过`))
    return
  }

  await renderTemplateDir(featureDir, data, targetDir)
}

module.exports = { generateProject, addFeatureModule }
```

- [ ] **Step 2: 创建 index.js**

```javascript
const { generateProject } = require('./generator')

async function createProject(options) {
  return generateProject(options)
}

module.exports = { createProject }
```

- [ ] **Step 3: 运行测试**

```bash
npm test
```

Expected: 所有测试通过

- [ ] **Step 4: 提交**

```bash
git add src/index.js src/generator.js
git commit -m "feat: add main generator module"
```

---

## Task 6: 基础项目模板

**Files:**
- Create: `templates/base/package.json.mustache`
- Create: `templates/base/manifest.json`
- Create: `templates/base/pages.json.mustache`
- Create: `templates/base/App.vue`
- Create: `templates/base/main.js`
- Create: `templates/base/uni.scss`
- Create: `templates/base/src/utils/request.js`
- Create: `templates/base/src/utils/storage.js`
- Create: `templates/base/src/utils/format.js`
- Create: `templates/base/src/utils/validate.js`

- [ ] **Step 1: 创建 package.json.mustache**

```mustache
{
  "name": "{{projectName}}",
  "version": "1.0.0",
  "description": "",
  "main": "main.js",
  "scripts": {
    "dev:mp-weixin": "uni build --watch --minimize -p mp-weixin",
    "build:mp-weixin": "uni build -p mp-weixin",
    "dev:h5": "uni build --watch --minimize -p h5",
    "build:h5": "uni build -p h5",
    "ai:page": "claude-code-agent page-creator",
    "ai:component": "claude-code-agent component-generator",
    "ai:api": "claude-code-agent api-codegen"
  },
  "dependencies": {
    "@dcloudio/uni-app": "3.0.0-alpha-4010520240409001",
    "@dcloudio/uni-app-plus": "3.0.0-alpha-4010520240409001",
    "@dcloudio/uni-h5": "3.0.0-alpha-4010520240409001",
    "@dcloudio/uni-mp-weixin": "3.0.0-alpha-4010520240409001",
    "vue": "^3.3.0",
    "vuex": "^4.1.0"
  },
  "devDependencies": {
    "@dcloudio/types": "^3.4.0",
    "@dcloudio/uni-cli-shared": "3.0.0-alpha-4010520240409001",
    "@dcloudio/vite-plugin-uni": "3.0.0-alpha-4010520240409001",
    "less": "^4.2.0",
    "sass": "^1.69.0"
  }
}
```

- [ ] **Step 2: 创建 manifest.json**

```json
{
  "name": "",
  "appid": "",
  "description": "",
  "versionName": "1.0.0",
  "versionCode": "100",
  "transformPx": false,
  "app-plus": {
    "usingComponents": true,
    "nvueStyleCompiler": "uni-app",
    "compilerVersion": 3,
    "splashscreen": {
      "alwaysShowBeforeRender": true,
      "waiting": true,
      "autoclose": true,
      "delay": 0
    },
    "modules": {},
    "distribute": {
      "android": {
        "permissions": [
          "<uses-permission android:name=\"android.permission.CHANGE_NETWORK_STATE\" />",
          "<uses-permission android:name=\"android.permission.MOUNT_UNMOUNT_FILESYSTEMS\" />",
          "<uses-permission android:name=\"android.permission.VIBRATE\" />",
          "<uses-permission android:name=\"android.permission.READ_LOGS\" />",
          "<uses-permission android:name=\"android.permission.ACCESS_WIFI_STATE\" />",
          "<uses-feature android:name=\"android.hardware.camera.autofocus\" />",
          "<uses-permission android:name=\"android.permission.ACCESS_NETWORK_STATE\" />",
          "<uses-permission android:name=\"android.permission.CAMERA\" />",
          "<uses-permission android:name=\"android.permission.GET_ACCOUNTS\" />",
          "<uses-permission android:name=\"android.permission.READ_PHONE_STATE\" />",
          "<uses-permission android:name=\"android.permission.CHANGE_WIFI_STATE\" />",
          "<uses-permission android:name=\"android.permission.WAKE_LOCK\" />",
          "<uses-permission android:name=\"android.permission.FLASHLIGHT\" />",
          "<uses-feature android:name=\"android.hardware.camera\" />",
          "<uses-permission android:name=\"android.permission.WRITE_SETTINGS\" />"
        ]
      },
      "ios": {},
      "sdkConfigs": {}
    }
  },
  "quickapp": {},
  "mp-weixin": {
    "appid": "",
    "setting": {
      "urlCheck": false
    },
    "usingComponents": true
  },
  "mp-alipay": {
    "usingComponents": true
  },
  "mp-baidu": {
    "usingComponents": true
  },
  "mp-toutiao": {
    "usingComponents": true
  },
  "uniStatistics": {
    "enable": false
  },
  "vueVersion": "3"
}
```

- [ ] **Step 3: 创建 pages.json.mustache**

```mustache
{
  "pages": [
    {
      "path": "pages/index/index",
      "style": {
        "navigationBarTitleText": "首页"
      }
    }{{#hasUser}},
    {
      "path": "pages/user/index",
      "style": {
        "navigationBarTitleText": "我的"
      }
    },
    {
      "path": "pages/user/login",
      "style": {
        "navigationBarTitleText": "登录",
        "navigationStyle": "custom"
      }
    }{{/hasUser}}{{#hasProduct}},
    {
      "path": "pages/product/list",
      "style": {
        "navigationBarTitleText": "商品列表"
      }
    },
    {
      "path": "pages/product/detail",
      "style": {
        "navigationBarTitleText": "商品详情"
      }
    }{{/hasProduct}}{{#hasOrder}},
    {
      "path": "pages/order/list",
      "style": {
        "navigationBarTitleText": "我的订单"
      }
    },
    {
      "path": "pages/order/confirm",
      "style": {
        "navigationBarTitleText": "确认订单"
      }
    }{{/hasOrder}}
  ],
  "globalStyle": {
    "navigationBarTextStyle": "black",
    "navigationBarTitleText": "uni-app",
    "navigationBarBackgroundColor": "#F8F8F8",
    "backgroundColor": "#F8F8F8"
  },
  "tabBar": {
    "color": "#999999",
    "selectedColor": "#2979ff",
    "borderStyle": "black",
    "backgroundColor": "#ffffff",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页"
      }{{#hasUser}},
      {
        "pagePath": "pages/user/index",
        "text": "我的"
      }{{/hasUser}}
    ]
  }
}
```

- [ ] **Step 4: 创建 App.vue**

```vue
<script>
export default {
  onLaunch() {
    console.log('App Launch')
  },
  onShow() {
    console.log('App Show')
  },
  onHide() {
    console.log('App Hide')
  }
}
</script>

<style lang="scss">
@import "@/uni.scss";
</style>
```

- [ ] **Step 5: 创建 main.js**

```javascript
import { createSSRApp } from 'vue'
import App from './App.vue'
import store from './store'

export function createApp() {
  const app = createSSRApp(App)
  app.use(store)
  return {
    app
  }
}
```

- [ ] **Step 6: 创建 uni.scss**

```scss
/* uni.scss */
@import '@/uni_modules/uni-scss/variables.scss';

/* 颜色系统 */
$uni-primary: #2979ff;
$uni-success: #4cd964;
$uni-warning: #f0ad4e;
$uni-error: #dd524d;
$uni-info: #909399;

$uni-text-color: #333333;
$uni-text-color-secondary: #666666;
$uni-text-color-grey: #999999;
$uni-text-color-placeholder: #c0c4cc;

$uni-bg-color: #ffffff;
$uni-bg-color-grey: #f8f8f8;
$uni-bg-color-hover: #f1f1f1;

$uni-border-color: #e4e7ed;
$uni-border-color-light: #ebeef5;

/* 文字大小 */
$uni-font-size-sm: 24rpx;
$uni-font-size-base: 28rpx;
$uni-font-size-lg: 32rpx;
$uni-font-size-xl: 36rpx;

/* 间距 */
$uni-spacing-sm: 16rpx;
$uni-spacing-base: 24rpx;
$uni-spacing-lg: 32rpx;

/* 圆角 */
$uni-border-radius-sm: 8rpx;
$uni-border-radius-base: 12rpx;
$uni-border-radius-lg: 24rpx;
$uni-border-radius-circle: 50%;
```

- [ ] **Step 7: 创建 utils/request.js**

```javascript
const BASE_URL = 'https://api.example.com'

const request = (options) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${BASE_URL}${options.url}`,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        ...options.header
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else {
          handleError(res)
          reject(res)
        }
      },
      fail: (err) => {
        uni.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}

const handleError = (res) => {
  let message = '请求失败'
  switch (res.statusCode) {
    case 401:
      message = '未授权，请重新登录'
      // 清除登录状态
      uni.removeStorageSync('token')
      uni.navigateTo({ url: '/pages/user/login' })
      break
    case 403:
      message = '拒绝访问'
      break
    case 404:
      message = '请求不存在'
      break
    case 500:
      message = '服务器错误'
      break
    default:
      message = res.data?.message || '请求失败'
  }
  uni.showToast({
    title: message,
    icon: 'none'
  })
}

// 封装常用请求方法
const http = {
  get(url, params = {}) {
    return request({ url, method: 'GET', data: params })
  },
  post(url, data = {}) {
    return request({ url, method: 'POST', data })
  },
  put(url, data = {}) {
    return request({ url, method: 'PUT', data })
  },
  delete(url, params = {}) {
    return request({ url, method: 'DELETE', data: params })
  }
}

export default http
```

- [ ] **Step 8: 创建 utils/storage.js**

```javascript
const storage = {
  set(key, value) {
    try {
      uni.setStorageSync(key, value)
      return true
    } catch (e) {
      console.error('Storage set error:', e)
      return false
    }
  },

  get(key, defaultValue = null) {
    try {
      return uni.getStorageSync(key) || defaultValue
    } catch (e) {
      console.error('Storage get error:', e)
      return defaultValue
    }
  },

  remove(key) {
    try {
      uni.removeStorageSync(key)
      return true
    } catch (e) {
      console.error('Storage remove error:', e)
      return false
    }
  },

  clear() {
    try {
      uni.clearStorageSync()
      return true
    } catch (e) {
      console.error('Storage clear error:', e)
      return false
    }
  }
}

export default storage
```

- [ ] **Step 9: 创建 utils/format.js**

```javascript
// 格式化日期
export function formatDate(date, format = 'yyyy-MM-dd') {
  if (!date) return ''
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hour = String(d.getHours()).padStart(2, '0')
  const minute = String(d.getMinutes()).padStart(2, '0')
  const second = String(d.getSeconds()).padStart(2, '0')

  return format
    .replace('yyyy', year)
    .replace('MM', month)
    .replace('dd', day)
    .replace('HH', hour)
    .replace('mm', minute)
    .replace('ss', second)
}

// 格式化价格
export function formatPrice(price, decimals = 2) {
  if (price === null || price === undefined) return '0.00'
  return Number(price).toFixed(decimals)
}

// 格式化手机号（隐藏中间四位）
export function formatPhone(phone) {
  if (!phone) return ''
  return String(phone).replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

// 格式化文件大小
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}
```

- [ ] **Step 10: 创建 utils/validate.js**

```javascript
// 手机号验证
export function isMobile(phone) {
  return /^1[3-9]\d{9}$/.test(phone)
}

// 邮箱验证
export function isEmail(email) {
  return /^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/.test(email)
}

// 身份证验证
export function isIdCard(idCard) {
  return /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(idCard)
}

// URL 验证
export function isUrl(url) {
  return /^https?:\/\/.+/.test(url)
}

// 非空验证
export function isRequired(value) {
  return value !== null && value !== undefined && String(value).trim() !== ''
}

// 表单验证器
export function validate(form, rules) {
  const errors = {}

  for (const field in rules) {
    const value = form[field]
    const fieldRules = rules[field]

    for (const rule of fieldRules) {
      let valid = true

      if (rule.required && !isRequired(value)) {
        valid = false
      } else if (rule.mobile && !isMobile(value)) {
        valid = false
      } else if (rule.email && !isEmail(value)) {
        valid = false
      } else if (rule.min && value.length < rule.min) {
        valid = false
      } else if (rule.max && value.length > rule.max) {
        valid = false
      } else if (rule.pattern && !rule.pattern.test(value)) {
        valid = false
      }

      if (!valid) {
        errors[field] = rule.message
        break
      }
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  }
}
```

- [ ] **Step 11: 提交**

```bash
git add templates/base/
git commit -m "feat: add base project template with utils"
```

---

## Task 7: Store 模板

**Files:**
- Create: `templates/base/src/store/index.js`
- Create: `templates/base/src/store/modules/user.js`

- [ ] **Step 1: 创建 store/index.js**

```javascript
import { createStore } from 'vuex'
import user from './modules/user'

export default createStore({
  modules: {
    user
  }
})
```

- [ ] **Step 2: 创建 store/modules/user.js**

```javascript
import storage from '@/utils/storage'
import http from '@/utils/request'

export default {
  namespaced: true,

  state: () => ({
    token: storage.get('token', ''),
    userInfo: storage.get('userInfo', null)
  }),

  mutations: {
    SET_TOKEN(state, token) {
      state.token = token
      storage.set('token', token)
    },
    SET_USER_INFO(state, info) {
      state.userInfo = info
      storage.set('userInfo', info)
    },
    CLEAR_USER(state) {
      state.token = ''
      state.userInfo = null
      storage.remove('token')
      storage.remove('userInfo')
    }
  },

  actions: {
    async login({ commit }, credentials) {
      const { token, userInfo } = await http.post('/api/login', credentials)
      commit('SET_TOKEN', token)
      commit('SET_USER_INFO', userInfo)
      return { token, userInfo }
    },

    async getUserInfo({ commit }) {
      const userInfo = await http.get('/api/user/info')
      commit('SET_USER_INFO', userInfo)
      return userInfo
    },

    logout({ commit }) {
      commit('CLEAR_USER')
    }
  },

  getters: {
    isLogin: state => !!state.token,
    userInfo: state => state.userInfo
  }
}
```

- [ ] **Step 3: 提交**

```bash
git add templates/base/src/store/
git commit -m "feat: add vuex store template"
```

---

## Task 8: 首页模板

**Files:**
- Create: `templates/base/src/pages/index/index.vue`
- Create: `templates/base/vite.config.js`

- [ ] **Step 1: 创建首页 index.vue**

```vue
<template>
  <view class="page-home">
    <view class="header">
      <text class="title">欢迎使用 UniApp + Claude Code</text>
      <text class="subtitle">智能开发脚手架</text>
    </view>

    <view class="features">
      <view class="feature-item">
        <text class="icon">🚀</text>
        <text class="name">快速启动</text>
        <text class="desc">预置最佳实践配置</text>
      </view>
      <view class="feature-item">
        <text class="icon">🤖</text>
        <text class="name">AI 辅助</text>
        <text class="desc">Claude Code 深度集成</text>
      </view>
      <view class="feature-item">
        <text class="icon">📦</text>
        <text class="name">功能模块</text>
        <text class="desc">按需选择功能模板</text>
      </view>
    </view>

    <view class="actions">
      <button class="btn-primary" @click="goToDocs">查看文档</button>
      <button class="btn-secondary" @click="goToGitHub">GitHub</button>
    </view>
  </view>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'IndexPage',

  computed: {
    ...mapGetters('user', ['isLogin'])
  },

  onLoad() {
    console.log('Index page loaded')
  },

  methods: {
    goToDocs() {
      uni.navigateTo({
        url: '/pages/docs/index'
      })
    },
    goToGitHub() {
      uni.navigateTo({
        url: '/pages/github/index'
      })
    }
  }
}
</script>

<style lang="less" scoped>
.page-home {
  min-height: 100vh;
  padding: 40rpx;
  background: linear-gradient(180deg, #f5f7fa 0%, #ffffff 100%);
}

.header {
  text-align: center;
  padding: 60rpx 0;

  .title {
    display: block;
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 16rpx;
  }

  .subtitle {
    display: block;
    font-size: 28rpx;
    color: #666;
  }
}

.features {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
  margin: 40rpx 0;

  .feature-item {
    display: flex;
    align-items: center;
    padding: 32rpx;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);

    .icon {
      font-size: 48rpx;
      margin-right: 24rpx;
    }

    .name {
      font-size: 30rpx;
      font-weight: 500;
      color: #333;
      margin-right: 16rpx;
    }

    .desc {
      font-size: 26rpx;
      color: #999;
    }
  }
}

.actions {
  display: flex;
  gap: 24rpx;
  margin-top: 60rpx;

  button {
    flex: 1;
    height: 88rpx;
    line-height: 88rpx;
    border-radius: 44rpx;
    font-size: 30rpx;
  }

  .btn-primary {
    background: #2979ff;
    color: #fff;
  }

  .btn-secondary {
    background: #f0f0f0;
    color: #333;
  }
}
</style>
```

- [ ] **Step 2: 创建 vite.config.js**

```javascript
import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import path from 'path'

export default defineConfig({
  plugins: [uni()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  }
})
```

- [ ] **Step 3: 提交**

```bash
git add templates/base/src/pages/index/index.vue templates/base/vite.config.js
git commit -m "feat: add homepage template and vite config"
```

---

## Task 9: Claude Code 配置 - CLAUDE.md

**Files:**
- Create: `templates/claude/CLAUDE.md.mustache`

- [ ] **Step 1: 创建 CLAUDE.md.mustache**

```mustache
# {{projectName}} - UniApp 开发指南

> 本项目使用 UniApp + Vue {{vueVersion}} + uni-ui 构建

## 技术栈

- **框架**: UniApp (Vue {{vueVersion}})
- **UI 组件**: uni-ui
- **状态管理**: Vuex
- **样式**: Less + rpx 适配
- **请求**: uni.request 封装

## 项目结构

```
src/
├── pages/        # 页面文件
├── components/   # 公共组件
├── utils/        # 工具函数
│   ├── request.js   # HTTP 请求
│   ├── storage.js   # 本地存储
│   ├── format.js    # 格式化
│   └── validate.js  # 验证
├── store/        # Vuex 状态管理
├── api/          # API 接口
└── config/       # 配置文件
```

## 开发规范

### 页面开发

1. 页面放在 `src/pages/{page-name}/index.vue`
2. 页面名称使用 kebab-case
3. 必须定义 `name` 属性，使用 PascalCase
4. 样式使用 `lang="less" scoped`

```vue
<template>
  <view class="page-example">
    <!-- 页面内容 -->
  </view>
</template>

<script>
export default {
  name: 'ExamplePage',

  data() {
    return {}
  },

  onLoad() {},

  methods: {}
}
</script>

<style lang="less" scoped>
.page-example {
  /* 样式 */
}
</style>
```

### 组件开发

1. 组件放在 `src/components/{ComponentName}/index.vue`
2. 组件名使用 PascalCase
3. props 必须定义类型和默认值
4. 事件命名使用 kebab-case

```vue
<template>
  <view class="my-component">
    <text>{{ title }}</text>
  </view>
</template>

<script>
export default {
  name: 'MyComponent',

  props: {
    title: {
      type: String,
      default: ''
    }
  }
}
</script>
```

### 样式规范

1. 页面根类名: `page-{name}`
2. 组件根类名: 组件名 kebab-case
3. 使用 rpx 作为单位
4. 颜色使用 uni.scss 变量

```less
.page-home {
  padding: 24rpx;

  .title {
    font-size: 32rpx;
    color: $uni-text-color;
  }
}
```

### API 请求

使用封装的 http 工具:

```javascript
import http from '@/utils/request'

// GET 请求
const list = await http.get('/api/products', { page: 1 })

// POST 请求
const result = await http.post('/api/order', { productId: 1 })
```

### Vuex 使用

```javascript
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  computed: {
    ...mapState('user', ['token']),
    ...mapGetters('user', ['isLogin'])
  },

  methods: {
    ...mapActions('user', ['login', 'logout'])
  }
}
```

## AI 辅助命令

### 创建页面

```bash
npm run ai:page
```

交互式创建新页面，自动:
- 创建页面文件
- 更新 pages.json
- 生成基础代码结构

### 创建组件

```bash
npm run ai:component
```

根据描述生成组件代码

### 生成 API

```bash
npm run ai:api
```

根据后端文档生成 API 请求代码

## 常用链接

- [UniApp 文档](https://uniapp.dcloud.net.cn/)
- [uni-ui 文档](https://uniapp.dcloud.net.cn/component/uniui/uni-ui.html)
- [Vuex 文档](https://vuex.vuejs.org/)
```

- [ ] **Step 2: 提交**

```bash
git add templates/claude/CLAUDE.md.mustache
git commit -m "feat: add CLAUDE.md template"
```

---

## Task 10: Claude Code Agents

**Files:**
- Create: `templates/claude/agents/page-creator.md`
- Create: `templates/claude/agents/component-generator.md`
- Create: `templates/claude/agents/api-codegen.md`

- [ ] **Step 1: 创建 page-creator.md**

```markdown
# Page Creator Agent

## Purpose
创建 UniApp 页面，自动更新 pages.json 路由配置

## Usage

当用户需要创建新页面时:
1. 询问页面名称和路径
2. 创建页面文件
3. 更新 pages.json
4. 生成基础代码结构

## Workflow

1. **确认页面信息**
   - 页面名称（如：user-profile）
   - 页面标题
   - 是否需要导航栏

2. **创建页面文件**
   路径：`src/pages/{page-name}/index.vue`

3. **更新 pages.json**
   在 pages 数组中添加新页面配置

4. **生成代码模板**
   使用项目规范的标准模板

## Code Template

```vue
<template>
  <view class="page-{{pageName}}">
    <!-- 页面内容 -->
  </view>
</template>

<script>
export default {
  name: '{{PageName}}Page',

  data() {
    return {}
  },

  onLoad(options) {
    // 页面加载
  },

  methods: {}
}
</script>

<style lang="less" scoped>
.page-{{pageName}} {
  padding: 24rpx;
}
</style>
```

## Rules

- 页面名使用 kebab-case
- 组件名使用 PascalCase + Page 后缀
- 必须包含 onLoad 生命周期
- 样式使用 scoped
```

- [ ] **Step 2: 创建 component-generator.md**

```markdown
# Component Generator Agent

## Purpose
根据描述生成 UniApp 组件代码

## Usage

当用户需要创建组件时:
1. 询问组件名称和功能描述
2. 分析需要的 props/events
3. 生成组件代码

## Workflow

1. **确认组件信息**
   - 组件名称（PascalCase）
   - 组件功能描述
   - 需要的 props
   - 触发的事件

2. **创建组件文件**
   路径：`src/components/{ComponentName}/index.vue`

3. **生成组件代码**
   包含完整的 props、events、methods

## Code Structure

```vue
<template>
  <view class="{{component-kebab}}">
    <!-- 组件内容 -->
  </view>
</template>

<script>
export default {
  name: '{{ComponentName}}',

  props: {
    // 定义 props
  },

  data() {
    return {}
  },

  computed: {},

  methods: {}
}
</script>

<style lang="less" scoped>
.{{component-kebab}} {
  /* 组件样式 */
}
</style>
```

## Rules

- 组件名使用 PascalCase
- 类名使用 kebab-case
- props 必须定义类型和默认值
- 事件名使用 kebab-case
- 样式使用 scoped
```

- [ ] **Step 3: 创建 api-codegen.md**

```markdown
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
```

- [ ] **Step 4: 提交**

```bash
git add templates/claude/agents/
git commit -m "feat: add Claude Code agents"
```

---

## Task 11: Claude Code Skills

**Files:**
- Create: `templates/claude/skills/uniapp-dev.md`
- Create: `templates/claude/skills/uniapp-pages.md`
- Create: `templates/claude/skills/uniapp-api.md`

- [ ] **Step 1: 创建 uniapp-dev.md**

```markdown
# UniApp Dev Skill

UniApp 开发常用操作封装

## Commands

### Create File

```javascript
// 创建文件并确保目录存在
await createFile(filePath, content)
```

### Update JSON

```javascript
// 读取、修改、写入 JSON 文件
await updateJson(filePath, updater)
```

### Copy Template

```javascript
// 从模板复制文件并替换变量
await copyTemplate(templatePath, outputPath, variables)
```

## Patterns

### 添加页面路由

```javascript
const pagesJson = await readJson('pages.json')
pagesJson.pages.push({
  path: `pages/${pageName}/index`,
  style: {
    navigationBarTitleText: pageTitle
  }
})
await writeJson('pages.json', pagesJson)
```

### 注册组件

```javascript
// 在页面中导入组件
import MyComponent from '@/components/MyComponent/index.vue'

export default {
  components: { MyComponent }
}
```
```

- [ ] **Step 2: 创建 uniapp-pages.md**

```markdown
# UniApp Pages Skill

页面管理操作

## Create Page

创建新页面完整流程：

1. 创建页面目录和文件
2. 更新 pages.json
3. （可选）添加 tabBar 配置

## Delete Page

删除页面：

1. 删除页面目录
2. 从 pages.json 移除
3. 清理相关引用

## Update Page Config

修改页面配置：

```javascript
// 更新页面标题
await updatePageConfig(pagePath, {
  navigationBarTitleText: '新标题'
})
```

## List Pages

获取所有页面：

```javascript
const pages = await getPagesList()
// Returns: [{ path, style }]
```
```

- [ ] **Step 3: 创建 uniapp-api.md**

```markdown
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
```

- [ ] **Step 4: 提交**

```bash
git add templates/claude/skills/
git commit -m "feat: add Claude Code skills"
```

---

## Task 12: Claude Code Rules

**Files:**
- Create: `templates/claude/rules/coding-style.md`
- Create: `templates/claude/rules/vue-conventions.md`
- Create: `templates/claude/rules/file-organization.md`

- [ ] **Step 1: 创建 coding-style.md**

```markdown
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
```

- [ ] **Step 2: 创建 vue-conventions.md**

```markdown
# Vue Conventions

## 组件规范

### Options 顺序
```javascript
export default {
  name: '',           // 1. 名称
  components: {},     // 2. 组件
  props: {},          // 3. 属性
  data() {},         // 4. 数据
  computed: {},       // 5. 计算属性
  watch: {},          // 6. 监听
  onLoad() {},       // 7. 生命周期
  methods: {}        // 8. 方法
}
```

### Props 规范
```javascript
props: {
  title: {
    type: String,
    default: '',
    required: false
  },
  count: {
    type: Number,
    default: 0
  },
  list: {
    type: Array,
    default: () => []
  }
}
```

### 事件规范
- 事件名使用 kebab-case
- 触发事件携带数据对象

```javascript
// Good
this.$emit('user-click', { userId: 1 })

// Bad
this.$emit('userClick', 1)
```

## 生命周期

### 常用生命周期
- `onLoad`: 页面加载，接收参数
- `onShow`: 页面显示
- `onReady`: 页面初次渲染完成
- `onUnload`: 页面卸载

### 数据获取
在 onLoad 中获取初始数据：

```javascript
onLoad(options) {
  this.id = options.id
  this.fetchData()
}
```
```

- [ ] **Step 3: 创建 file-organization.md**

```markdown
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
```

- [ ] **Step 4: 提交**

```bash
git add templates/claude/rules/
git commit -m "feat: add Claude Code rules"
```

---

## Task 13: 功能模块模板 - User

**Files:**
- Create: `templates/modules/user/src/pages/user/index.vue`
- Create: `templates/modules/user/src/pages/user/login.vue`
- Create: `templates/modules/user/src/api/user.js`
- Create: `templates/modules/user/src/store/modules/user.js`

- [ ] **Step 1: 创建用户中心页面**

```vue
<template>
  <view class="page-user">
    <view class="user-header">
      <image class="avatar" :src="userInfo?.avatar || '/static/default-avatar.png'" />
      <view class="info" v-if="isLogin">
        <text class="name">{{ userInfo?.nickname || userInfo?.mobile }}</text>
        <text class="level">普通会员</text>
      </view>
      <view class="info" v-else @click="goLogin">
        <text class="name">点击登录</text>
      </view>
    </view>

    <view class="menu-list">
      <view class="menu-item" v-for="(item, index) in menus" :key="index" @click="handleMenu(item)">
        <text class="icon">{{ item.icon }}</text>
        <text class="name">{{ item.name }}</text>
        <text class="arrow">></text>
      </view>
    </view>

    <button v-if="isLogin" class="logout-btn" @click="logout">退出登录</button>
  </view>
</template>

<script>
import { mapGetters, mapState, mapActions } from 'vuex'

export default {
  name: 'UserPage',

  data() {
    return {
      menus: [
        { icon: '📋', name: '我的订单', path: '/pages/order/list' },
        { icon: '📍', name: '收货地址', path: '/pages/address/list' },
        { icon: '💬', name: '消息通知', path: '/pages/message/list' },
        { icon: '⚙️', name: '设置', path: '/pages/settings/index' }
      ]
    }
  },

  computed: {
    ...mapGetters('user', ['isLogin']),
    ...mapState('user', ['userInfo'])
  },

  onShow() {
    if (this.isLogin) {
      this.getUserInfo()
    }
  },

  methods: {
    ...mapActions('user', ['getUserInfo', 'logout']),

    goLogin() {
      uni.navigateTo({ url: '/pages/user/login' })
    },

    handleMenu(item) {
      if (!this.isLogin && item.path !== '/pages/settings/index') {
        uni.showToast({ title: '请先登录', icon: 'none' })
        return
      }
      uni.navigateTo({ url: item.path })
    }
  }
}
</script>

<style lang="less" scoped>
.page-user {
  min-height: 100vh;
  background: #f5f7fa;

  .user-header {
    display: flex;
    align-items: center;
    padding: 60rpx 40rpx;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

    .avatar {
      width: 120rpx;
      height: 120rpx;
      border-radius: 60rpx;
      border: 4rpx solid rgba(255, 255, 255, 0.3);
    }

    .info {
      margin-left: 30rpx;
      color: #fff;

      .name {
        display: block;
        font-size: 36rpx;
        font-weight: bold;
      }

      .level {
        display: block;
        font-size: 24rpx;
        margin-top: 10rpx;
        opacity: 0.8;
      }
    }
  }

  .menu-list {
    margin: 20rpx;
    background: #fff;
    border-radius: 16rpx;
    overflow: hidden;

    .menu-item {
      display: flex;
      align-items: center;
      padding: 30rpx;
      border-bottom: 1rpx solid #f0f0f0;

      &:last-child {
        border-bottom: none;
      }

      .icon {
        font-size: 40rpx;
        margin-right: 20rpx;
      }

      .name {
        flex: 1;
        font-size: 30rpx;
        color: #333;
      }

      .arrow {
        font-size: 28rpx;
        color: #999;
      }
    }
  }

  .logout-btn {
    margin: 40rpx 20rpx;
    height: 88rpx;
    line-height: 88rpx;
    background: #fff;
    color: #ff5a5f;
    border-radius: 44rpx;
    font-size: 30rpx;

    &::after {
      border: none;
    }
  }
}
</style>
```

- [ ] **Step 2: 创建登录页面**

```vue
<template>
  <view class="page-login">
    <view class="header">
      <text class="title">欢迎登录</text>
      <text class="subtitle">登录后体验更多功能</text>
    </view>

    <view class="form">
      <view class="input-item">
        <text class="label">手机号</text>
        <input
          v-model="form.mobile"
          type="number"
          maxlength="11"
          placeholder="请输入手机号"
        />
      </view>

      <view class="input-item">
        <text class="label">验证码</text>
        <view class="code-input">
          <input
            v-model="form.code"
            type="number"
            maxlength="6"
            placeholder="请输入验证码"
          />
          <button
            class="code-btn"
            :disabled="codeTimer > 0"
            @click="sendCode"
          >
            {{ codeTimer > 0 ? `${codeTimer}s` : '获取验证码' }}
          </button>
        </view>
      </view>

      <button class="submit-btn" @click="handleLogin">登录</button>
    </view>
  </view>
</template>

<script>
import { mapActions } from 'vuex'
import { isMobile } from '@/utils/validate'

export default {
  name: 'LoginPage',

  data() {
    return {
      form: {
        mobile: '',
        code: ''
      },
      codeTimer: 0
    }
  },

  methods: {
    ...mapActions('user', ['login']),

    sendCode() {
      if (!isMobile(this.form.mobile)) {
        uni.showToast({ title: '请输入正确的手机号', icon: 'none' })
        return
      }

      // 模拟发送验证码
      uni.showToast({ title: '验证码已发送', icon: 'none' })
      this.codeTimer = 60
      const timer = setInterval(() => {
        this.codeTimer--
        if (this.codeTimer <= 0) {
          clearInterval(timer)
        }
      }, 1000)
    },

    async handleLogin() {
      if (!isMobile(this.form.mobile)) {
        uni.showToast({ title: '请输入正确的手机号', icon: 'none' })
        return
      }

      if (this.form.code.length !== 6) {
        uni.showToast({ title: '请输入6位验证码', icon: 'none' })
        return
      }

      try {
        await this.login(this.form)
        uni.showToast({ title: '登录成功', icon: 'success' })
        setTimeout(() => {
          uni.switchTab({ url: '/pages/user/index' })
        }, 1500)
      } catch (error) {
        uni.showToast({ title: '登录失败', icon: 'none' })
      }
    }
  }
}
</script>

<style lang="less" scoped>
.page-login {
  min-height: 100vh;
  padding: 80rpx 40rpx;
  background: #fff;

  .header {
    margin-bottom: 80rpx;

    .title {
      display: block;
      font-size: 48rpx;
      font-weight: bold;
      color: #333;
      margin-bottom: 20rpx;
    }

    .subtitle {
      display: block;
      font-size: 28rpx;
      color: #999;
    }
  }

  .form {
    .input-item {
      margin-bottom: 40rpx;

      .label {
        display: block;
        font-size: 28rpx;
        color: #333;
        margin-bottom: 16rpx;
      }

      input {
        height: 88rpx;
        padding: 0 24rpx;
        background: #f5f7fa;
        border-radius: 12rpx;
        font-size: 30rpx;
      }

      .code-input {
        display: flex;
        gap: 20rpx;

        input {
          flex: 1;
        }

        .code-btn {
          width: 200rpx;
          height: 88rpx;
          line-height: 88rpx;
          padding: 0;
          background: #2979ff;
          color: #fff;
          border-radius: 12rpx;
          font-size: 26rpx;

          &[disabled] {
            background: #ccc;
          }

          &::after {
            border: none;
          }
        }
      }
    }

    .submit-btn {
      margin-top: 60rpx;
      height: 96rpx;
      line-height: 96rpx;
      background: #2979ff;
      color: #fff;
      border-radius: 48rpx;
      font-size: 32rpx;

      &::after {
        border: none;
      }
    }
  }
}
</style>
```

- [ ] **Step 3: 创建用户 API 模块**

```javascript
// src/api/user.js
import http from '@/utils/request'

/**
 * 用户登录
 * @param {Object} data - { mobile, code }
 */
export const login = (data) => http.post('/api/user/login', data)

/**
 * 获取用户信息
 */
export const getUserInfo = () => http.get('/api/user/info')

/**
 * 更新用户信息
 * @param {Object} data
 */
export const updateUserInfo = (data) => http.put('/api/user/info', data)

/**
 * 上传头像
 * @param {string} filePath
 */
export const uploadAvatar = (filePath) => {
  return uni.uploadFile({
    url: '/api/user/avatar',
    filePath,
    name: 'file'
  })
}
```

- [ ] **Step 4: 提交**

```bash
git add templates/modules/user/
git commit -m "feat: add user module template"
```

---

## Task 14: CLI 发布配置

**Files:**
- Modify: `package.json`
- Create: `.gitignore`
- Create: `.npmignore`

- [ ] **Step 1: 更新 package.json 添加发布配置**

```json
{
  "name": "create-uniapp-claude",
  "version": "1.0.0",
  "description": "UniApp + Claude Code 智能开发脚手架",
  "main": "src/index.js",
  "bin": {
    "create-uniapp-claude": "./bin/create-uniapp-claude.js"
  },
  "files": [
    "bin",
    "src",
    "templates"
  ],
  "scripts": {
    "test": "jest",
    "prepublishOnly": "npm test"
  },
  "keywords": [
    "uniapp",
    "claude",
    "scaffold",
    "cli",
    "vue",
    "miniprogram"
  ],
  "author": "",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/create-uniapp-claude.git"
  },
  "bugs": {
    "url": "https://github.com/yourusername/create-uniapp-claude/issues"
  },
  "homepage": "https://github.com/yourusername/create-uniapp-claude#readme",
  "dependencies": {
    "chalk": "^4.1.2",
    "commander": "^11.0.0",
    "fs-extra": "^11.1.1",
    "mustache": "^4.2.0",
    "prompts": "^2.4.2"
  },
  "devDependencies": {
    "jest": "^29.7.0"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

- [ ] **Step 2: 创建 .gitignore**

```gitignore
node_modules/
*.log
.DS_Store
.env
.env.local
coverage/
.vscode/
.idea/
```

- [ ] **Step 3: 创建 .npmignore**

```gitignore
node_modules/
*.log
.DS_Store
.env
.env.local
coverage/
.vscode/
.idea/
tests/
.gitignore
```

- [ ] **Step 4: 提交**

```bash
git add package.json .gitignore .npmignore
git commit -m "chore: add publish configuration"
```

---

## Task 15: 最终测试与提交

**Files:**
- Run all tests
- Verify CLI works

- [ ] **Step 1: 运行所有测试**

```bash
npm test
```

Expected: 所有测试通过

- [ ] **Step 2: 本地测试 CLI**

```bash
# 链接到全局
npm link

# 创建测试项目
cd /tmp
create-uniapp-claude test-project

# 按提示选择选项
# 验证项目生成成功
```

- [ ] **Step 3: 最终提交**

```bash
git add -A
git commit -m "feat: complete create-uniapp-claude scaffold

- Interactive project initialization
- Best practice templates (uni-ui + Vuex + Less)
- Claude Code integration (CLAUDE.md, Agents, Skills, Rules)
- AI assistant commands (ai:page, ai:component, ai:api)
- User module template
- Full test coverage"
```

---

## 总结

此实现计划涵盖了完整的 CLI 脚手架开发：

1. **CLI 基础**: 命令行工具、交互式问答
2. **项目生成**: 模板渲染、文件操作
3. **最佳实践**: Vuex、uni-ui、工具函数封装
4. **Claude 集成**: CLAUDE.md、Agents、Skills、Rules
5. **功能模块**: 用户系统模板
6. **发布准备**: npm 包配置

执行完成后，运行 `npx create-uniapp-claude` 即可创建项目。
