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
