import config from '@/config'

/**
 * HTTP 请求封装
 * 基于 uni.request 封装，提供统一的请求拦截、错误处理
 */

// 请求队列（用于取消请求）
const requestQueue = new Map()

// 请求拦截器
const requestInterceptors = []
// 响应拦截器
const responseInterceptors = []

/**
 * 添加请求拦截器
 * @param {Function} interceptor - 拦截器函数
 */
export function addRequestInterceptor(interceptor) {
  requestInterceptors.push(interceptor)
}

/**
 * 添加响应拦截器
 * @param {Function} interceptor - 拦截器函数
 */
export function addResponseInterceptor(interceptor) {
  responseInterceptors.push(interceptor)
}

/**
 * 生成请求唯一标识
 * @param {Object} options - 请求配置
 * @returns {string} 请求标识
 */
function generateRequestKey(options) {
  return `${options.method || 'GET'}_${options.url}_${JSON.stringify(options.data || {})}`
}

/**
 * 基础请求方法
 * @param {Object} options - 请求配置
 * @returns {Promise} 请求结果
 */
function baseRequest(options = {}) {
  return new Promise((resolve, reject) => {
    // 合并默认配置
    const config_options = {
      url: '',
      method: 'GET',
      header: {},
      data: {},
      timeout: 30000,
      dataType: 'json',
      responseType: 'text',
      sslVerify: true,
      withCredentials: false,
      firstIpv4: false,
      ...options
    }

    // 添加基础 URL
    if (!config_options.url.startsWith('http')) {
      config_options.url = `${config.baseUrl}${config_options.url}`
    }

    // 执行请求拦截器
    let finalOptions = config_options
    for (const interceptor of requestInterceptors) {
      finalOptions = interceptor(finalOptions) || finalOptions
    }

    // 添加默认请求头
    finalOptions.header = {
      'Content-Type': 'application/json',
      ...finalOptions.header
    }

    // 从 storage 获取 token
    const token = uni.getStorageSync('token')
    if (token) {
      finalOptions.header.Authorization = `Bearer ${token}`
    }

    // 生成请求标识
    const requestKey = generateRequestKey(finalOptions)

    // 发起请求
    const requestTask = uni.request({
      ...finalOptions,
      success: (res) => {
        // 移除请求队列
        requestQueue.delete(requestKey)

        // 执行响应拦截器
        let finalRes = res
        for (const interceptor of responseInterceptors) {
          finalRes = interceptor(finalRes) || finalRes
        }

        // 处理 HTTP 状态码
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else if (res.statusCode === 401) {
          // 未授权，清除 token 并跳转到登录页
          uni.removeStorageSync('token')
          uni.showToast({
            title: '登录已过期，请重新登录',
            icon: 'none'
          })
          setTimeout(() => {
            uni.navigateTo({
              url: '/pages/login/index'
            })
          }, 1500)
          reject(new Error('Unauthorized'))
        } else if (res.statusCode === 403) {
          uni.showToast({
            title: '没有权限访问',
            icon: 'none'
          })
          reject(new Error('Forbidden'))
        } else if (res.statusCode === 404) {
          uni.showToast({
            title: '请求的资源不存在',
            icon: 'none'
          })
          reject(new Error('Not Found'))
        } else if (res.statusCode >= 500) {
          uni.showToast({
            title: '服务器错误，请稍后重试',
            icon: 'none'
          })
          reject(new Error('Server Error'))
        } else {
          uni.showToast({
            title: res.data?.message || '请求失败',
            icon: 'none'
          })
          reject(new Error(res.data?.message || 'Request Failed'))
        }
      },
      fail: (err) => {
        // 移除请求队列
        requestQueue.delete(requestKey)

        let errorMsg = '网络请求失败'
        if (err.errMsg && err.errMsg.includes('timeout')) {
          errorMsg = '请求超时，请检查网络'
        } else if (err.errMsg && err.errMsg.includes('fail')) {
          errorMsg = '网络连接失败，请检查网络设置'
        }

        uni.showToast({
          title: errorMsg,
          icon: 'none'
        })
        reject(new Error(errorMsg))
      }
    })

    // 添加到请求队列
    requestQueue.set(requestKey, requestTask)
  })
}

/**
 * GET 请求
 * @param {string} url - 请求地址
 * @param {Object} params - 查询参数
 * @param {Object} options - 其他配置
 * @returns {Promise}
 */
export function get(url, params = {}, options = {}) {
  // 构建查询字符串
  const queryString = Object.keys(params)
    .filter(key => params[key] !== undefined && params[key] !== null)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&')

  const fullUrl = queryString ? `${url}?${queryString}` : url

  return baseRequest({
    url: fullUrl,
    method: 'GET',
    ...options
  })
}

/**
 * POST 请求
 * @param {string} url - 请求地址
 * @param {Object} data - 请求数据
 * @param {Object} options - 其他配置
 * @returns {Promise}
 */
export function post(url, data = {}, options = {}) {
  return baseRequest({
    url,
    method: 'POST',
    data,
    ...options
  })
}

/**
 * PUT 请求
 * @param {string} url - 请求地址
 * @param {Object} data - 请求数据
 * @param {Object} options - 其他配置
 * @returns {Promise}
 */
export function put(url, data = {}, options = {}) {
  return baseRequest({
    url,
    method: 'PUT',
    data,
    ...options
  })
}

/**
 * DELETE 请求
 * @param {string} url - 请求地址
 * @param {Object} data - 请求数据
 * @param {Object} options - 其他配置
 * @returns {Promise}
 */
export function del(url, data = {}, options = {}) {
  return baseRequest({
    url,
    method: 'DELETE',
    data,
    ...options
  })
}

/**
 * 上传文件
 * @param {string} url - 上传地址
 * @param {string} filePath - 文件路径
 * @param {Object} options - 其他配置
 * @returns {Promise}
 */
export function upload(url, filePath, options = {}) {
  return new Promise((resolve, reject) => {
    const uploadUrl = url.startsWith('http') ? url : `${config.baseUrl}${url}`

    uni.uploadFile({
      url: uploadUrl,
      filePath,
      name: options.name || 'file',
      formData: options.formData || {},
      header: {
        Authorization: `Bearer ${uni.getStorageSync('token')}`
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          // 尝试解析 JSON 响应
          try {
            const data = JSON.parse(res.data)
            resolve(data)
          } catch {
            resolve(res.data)
          }
        } else {
          reject(new Error('Upload failed'))
        }
      },
      fail: (err) => {
        reject(new Error(err.errMsg || 'Upload failed'))
      }
    })
  })
}

/**
 * 下载文件
 * @param {string} url - 下载地址
 * @param {Object} options - 其他配置
 * @returns {Promise}
 */
export function download(url, options = {}) {
  return new Promise((resolve, reject) => {
    const downloadUrl = url.startsWith('http') ? url : `${config.baseUrl}${url}`

    uni.downloadFile({
      url: downloadUrl,
      ...options,
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.tempFilePath)
        } else {
          reject(new Error('Download failed'))
        }
      },
      fail: (err) => {
        reject(new Error(err.errMsg || 'Download failed'))
      }
    })
  })
}

/**
 * 取消所有请求
 */
export function cancelAllRequests() {
  requestQueue.forEach((task) => {
    if (task && task.abort) {
      task.abort()
    }
  })
  requestQueue.clear()
}

export default {
  get,
  post,
  put,
  delete: del,
  upload,
  download,
  cancelAllRequests,
  addRequestInterceptor,
  addResponseInterceptor
}
