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
