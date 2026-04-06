/**
 * 本地存储封装
 * 基于 uni.setStorageSync / uni.getStorageSync 封装
 * 提供统一的存储接口，支持过期时间、命名空间等功能
 */

const STORAGE_PREFIX = 'uniapp_'

/**
 * 设置存储项
 * @param {string} key - 键名
 * @param {any} value - 值
 * @param {number} expire - 过期时间（毫秒），可选
 */
export function set(key, value, expire) {
  const data = {
    value,
    expire: expire ? Date.now() + expire : null,
    timestamp: Date.now()
  }

  try {
    uni.setStorageSync(STORAGE_PREFIX + key, data)
    return true
  } catch (e) {
    console.error('Storage set error:', e)
    return false
  }
}

/**
 * 获取存储项
 * @param {string} key - 键名
 * @param {any} defaultValue - 默认值
 * @returns {any}
 */
export function get(key, defaultValue = null) {
  try {
    const data = uni.getStorageSync(STORAGE_PREFIX + key)

    if (!data) {
      return defaultValue
    }

    // 检查是否过期
    if (data.expire && Date.now() > data.expire) {
      remove(key)
      return defaultValue
    }

    return data.value
  } catch (e) {
    console.error('Storage get error:', e)
    return defaultValue
  }
}

/**
 * 移除存储项
 * @param {string} key - 键名
 */
export function remove(key) {
  try {
    uni.removeStorageSync(STORAGE_PREFIX + key)
    return true
  } catch (e) {
    console.error('Storage remove error:', e)
    return false
  }
}

/**
 * 清空所有存储
 */
export function clear() {
  try {
    uni.clearStorageSync()
    return true
  } catch (e) {
    console.error('Storage clear error:', e)
    return false
  }
}

/**
 * 获取所有存储信息
 * @returns {Object}
 */
export function info() {
  try {
    return uni.getStorageInfoSync()
  } catch (e) {
    console.error('Storage info error:', e)
    return {}
  }
}

/**
 * 获取所有键名
 * @returns {Array}
 */
export function keys() {
  try {
    const info = uni.getStorageInfoSync()
    return info.keys || []
  } catch (e) {
    console.error('Storage keys error:', e)
    return []
  }
}

/**
 * 检查键是否存在
 * @param {string} key - 键名
 * @returns {boolean}
 */
export function has(key) {
  try {
    const value = uni.getStorageSync(STORAGE_PREFIX + key)
    return value !== undefined && value !== ''
  } catch (e) {
    return false
  }
}

/**
 * 设置 Token
 * @param {string} token
 */
export function setToken(token) {
  return set('token', token, 7 * 24 * 60 * 60 * 1000) // 7天过期
}

/**
 * 获取 Token
 * @returns {string|null}
 */
export function getToken() {
  return get('token', null)
}

/**
 * 移除 Token
 */
export function removeToken() {
  return remove('token')
}

/**
 * 设置用户信息
 * @param {Object} userInfo
 */
export function setUserInfo(userInfo) {
  return set('userInfo', userInfo)
}

/**
 * 获取用户信息
 * @returns {Object|null}
 */
export function getUserInfo() {
  return get('userInfo', null)
}

/**
 * 移除用户信息
 */
export function removeUserInfo() {
  return remove('userInfo')
}

/**
 * 设置搜索历史
 * @param {Array} history
 */
export function setSearchHistory(history) {
  return set('searchHistory', history, 30 * 24 * 60 * 60 * 1000) // 30天过期
}

/**
 * 获取搜索历史
 * @returns {Array}
 */
export function getSearchHistory() {
  return get('searchHistory', [])
}

/**
 * 添加搜索历史
 * @param {string} keyword
 * @param {number} maxCount - 最大保存数量
 */
export function addSearchHistory(keyword, maxCount = 10) {
  if (!keyword || !keyword.trim()) return

  let history = getSearchHistory()
  keyword = keyword.trim()

  // 移除重复项
  history = history.filter(item => item !== keyword)

  // 添加到开头
  history.unshift(keyword)

  // 限制数量
  if (history.length > maxCount) {
    history = history.slice(0, maxCount)
  }

  setSearchHistory(history)
}

/**
 * 清空搜索历史
 */
export function clearSearchHistory() {
  return remove('searchHistory')
}

export default {
  set,
  get,
  remove,
  clear,
  info,
  keys,
  has,
  setToken,
  getToken,
  removeToken,
  setUserInfo,
  getUserInfo,
  removeUserInfo,
  setSearchHistory,
  getSearchHistory,
  addSearchHistory,
  clearSearchHistory
}
