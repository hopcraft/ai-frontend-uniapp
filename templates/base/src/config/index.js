/**
 * 环境配置
 * 根据运行环境返回不同的配置
 */

// 当前环境
const ENV = process.env.NODE_ENV || 'development'

// 环境配置
const CONFIG = {
  // 开发环境
  development: {
    baseUrl: 'http://localhost:8080/api',
    uploadUrl: 'http://localhost:8080/upload',
    staticUrl: 'http://localhost:8080/static',
    timeout: 30000,
    debug: true
  },

  // 测试环境
  test: {
    baseUrl: 'https://test-api.example.com/api',
    uploadUrl: 'https://test-api.example.com/upload',
    staticUrl: 'https://test-static.example.com',
    timeout: 30000,
    debug: true
  },

  // 生产环境
  production: {
    baseUrl: 'https://api.example.com/api',
    uploadUrl: 'https://api.example.com/upload',
    staticUrl: 'https://static.example.com',
    timeout: 30000,
    debug: false
  }
}

// 获取当前环境配置
const envConfig = CONFIG[ENV] || CONFIG.development

// 导出配置
export default {
  // 环境
  env: ENV,

  // 基础配置
  ...envConfig,

  // 应用信息
  appName: 'UniApp Project',
  appVersion: '1.0.0',

  // 分页配置
  pageSize: 10,
  pageSizeOptions: [10, 20, 50],

  // 缓存配置
  cache: {
    // 默认缓存时间（毫秒）
    defaultExpire: 24 * 60 * 60 * 1000, // 1天
    // 用户信息缓存时间
    userInfoExpire: 7 * 24 * 60 * 60 * 1000 // 7天
  },

  // 上传配置
  upload: {
    maxSize: 10 * 1024 * 1024, // 10MB
    acceptTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    maxCount: 9
  }
}

// 导出环境判断方法
export const isDev = ENV === 'development'
export const isTest = ENV === 'test'
export const isProd = ENV === 'production'
