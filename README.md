# create-uniapp-claude

UniApp + Claude Code 智能开发脚手架

## 简介

create-uniapp-claude 是一个专为 UniApp 项目设计的智能脚手架工具，集成了 Claude Code AI 辅助开发能力，帮助开发者快速搭建 UniApp 项目并享受 AI 驱动的开发体验。

## 安装

使用 npx（推荐）：

```bash
npx create-uniapp-claude <project-name>
```

或者全局安装：

```bash
npm install -g create-uniapp-claude
create-uniapp-claude <project-name>
```

## 使用示例

```bash
# 创建新项目
npx create-uniapp-claude my-uniapp-project

# 进入项目目录
cd my-uniapp-project

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

## 特性

- ⚡ 快速创建 UniApp 项目结构
- 🤖 内置 Claude Code AI 集成
- 📁 标准化的项目目录结构
- 🎯 支持多端开发（H5、小程序、App）
- 📝 智能代码生成和补全
- 🔧 一键式项目配置

## AI 辅助命令

项目创建后，可以使用以下 AI 辅助功能：

| 命令 | 描述 |
|------|------|
| `claude` | 启动 Claude Code 交互式开发 |
| `claude generate page <name>` | AI 生成页面 |
| `claude generate component <name>` | AI 生成组件 |
| `claude review` | AI 代码审查 |

## 项目结构

```
my-uniapp-project/
├── src/
│   ├── pages/          # 页面文件
│   ├── components/     # 组件文件
│   └── static/         # 静态资源
├── README.md
└── package.json
```

## License

MIT 协议
