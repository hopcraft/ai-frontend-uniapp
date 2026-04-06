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
