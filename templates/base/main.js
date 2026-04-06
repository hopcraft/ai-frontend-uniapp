import { createSSRApp } from 'vue'
import App from './App.vue'
import store from './src/store'

export function createApp() {
  const app = createSSRApp(App)

  // 挂载全局 store
  app.use(store)

  return {
    app
  }
}
