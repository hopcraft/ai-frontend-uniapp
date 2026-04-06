/**
 * 格式化工具函数
 * 提供日期、价格、手机号、文件大小等格式化功能
 */

/**
 * 格式化日期
 * @param {Date|string|number} date - 日期对象、字符串或时间戳
 * @param {string} format - 格式化模板，默认 'YYYY-MM-DD HH:mm:ss'
 * @returns {string}
 */
export function formatDate(date, format = 'YYYY-MM-DD HH:mm:ss') {
  if (!date) return ''

  const d = date instanceof Date ? date : new Date(date)

  if (isNaN(d.getTime())) {
    return ''
  }

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

/**
 * 格式化日期为相对时间
 * @param {Date|string|number} date - 日期
 * @returns {string}
 */
export function formatRelativeTime(date) {
  if (!date) return ''

  const d = date instanceof Date ? date : new Date(date)
  const now = new Date()
  const diff = now.getTime() - d.getTime()

  const minute = 60 * 1000
  const hour = 60 * minute
  const day = 24 * hour
  const week = 7 * day
  const month = 30 * day
  const year = 365 * day

  if (diff < minute) {
    return '刚刚'
  } else if (diff < hour) {
    return `${Math.floor(diff / minute)}分钟前`
  } else if (diff < day) {
    return `${Math.floor(diff / hour)}小时前`
  } else if (diff < week) {
    return `${Math.floor(diff / day)}天前`
  } else if (diff < month) {
    return `${Math.floor(diff / week)}周前`
  } else if (diff < year) {
    return `${Math.floor(diff / month)}个月前`
  } else {
    return `${Math.floor(diff / year)}年前`
  }
}

/**
 * 格式化价格
 * @param {number} price - 价格
 * @param {number} decimals - 小数位数，默认 2
 * @param {string} prefix - 前缀，默认 '¥'
 * @returns {string}
 */
export function formatPrice(price, decimals = 2, prefix = '¥') {
  if (price === undefined || price === null || isNaN(price)) {
    return `${prefix}0.${'0'.repeat(decimals)}`
  }

  const num = parseFloat(price)
  const fixed = num.toFixed(decimals)
  const parts = fixed.split('.')

  // 添加千分位
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  return `${prefix}${parts.join('.')}`
}

/**
 * 格式化数字（添加千分位）
 * @param {number} num - 数字
 * @returns {string}
 */
export function formatNumber(num) {
  if (num === undefined || num === null || isNaN(num)) {
    return '0'
  }

  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * 格式化手机号（隐藏中间4位）
 * @param {string} phone - 手机号
 * @returns {string}
 */
export function formatPhone(phone) {
  if (!phone) return ''

  const str = String(phone).replace(/\s/g, '')
  if (str.length !== 11) return str

  return `${str.slice(0, 3)}****${str.slice(7)}`
}

/**
 * 格式化银行卡号（每4位加空格）
 * @param {string} cardNo - 卡号
 * @returns {string}
 */
export function formatCardNo(cardNo) {
  if (!cardNo) return ''

  return String(cardNo)
    .replace(/\s/g, '')
    .replace(/(\d{4})(?=\d)/g, '$1 ')
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字节数
 * @param {number} decimals - 小数位数，默认 2
 * @returns {string}
 */
export function formatFileSize(bytes, decimals = 2) {
  if (bytes === 0) return '0 B'

  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`
}

/**
 * 格式化距离
 * @param {number} meters - 米数
 * @returns {string}
 */
export function formatDistance(meters) {
  if (meters === undefined || meters === null || isNaN(meters)) {
    return ''
  }

  if (meters < 1000) {
    return `${Math.round(meters)}m`
  } else {
    return `${(meters / 1000).toFixed(1)}km`
  }
}

/**
 * 格式化百分比
 * @param {number} value - 数值（0-1 或 0-100）
 * @param {number} decimals - 小数位数，默认 0
 * @param {boolean} isDecimal - 是否已经是小数形式（0-1）
 * @returns {string}
 */
export function formatPercent(value, decimals = 0, isDecimal = true) {
  if (value === undefined || value === null || isNaN(value)) {
    return '0%'
  }

  const num = isDecimal ? value * 100 : value
  return `${num.toFixed(decimals)}%`
}

/**
 * 格式化时间戳为时长
 * @param {number} seconds - 秒数
 * @returns {string}
 */
export function formatDuration(seconds) {
  if (!seconds || seconds <= 0) return '00:00'

  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)

  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

/**
 * 格式化文本（超出长度显示省略号）
 * @param {string} text - 文本
 * @param {number} maxLength - 最大长度
 * @returns {string}
 */
export function formatEllipsis(text, maxLength = 20) {
  if (!text) return ''

  const str = String(text)
  if (str.length <= maxLength) return str

  return `${str.slice(0, maxLength)}...`
}

export default {
  formatDate,
  formatRelativeTime,
  formatPrice,
  formatNumber,
  formatPhone,
  formatCardNo,
  formatFileSize,
  formatDistance,
  formatPercent,
  formatDuration,
  formatEllipsis
}
