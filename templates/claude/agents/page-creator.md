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
