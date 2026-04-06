/**
 * 表单验证工具
 * 提供常用的验证规则和表单验证器
 */

// 验证规则正则表达式
const REGEX = {
  // 手机号（中国大陆）
  mobile: /^1[3-9]\d{9}$/,
  // 邮箱
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  // 身份证（18位）
  idCard: /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/,
  // 密码（6-20位，包含字母和数字）
  password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,20}$/,
  // 验证码（4-6位数字）
  verifyCode: /^\d{4,6}$/,
  // 中文姓名（2-10个汉字）
  chineseName: /^[\u4e00-\u9fa5]{2,10}$/,
  // 英文姓名（2-50个字符）
  englishName: /^[a-zA-Z\s]{2,50}$/,
  // URL
  url: /^https?:\/\/.+/,
  // 数字
  number: /^-?\d+(\.\d+)?$/,
  // 整数
  integer: /^-?\d+$/,
  // 正整数
  positiveInteger: /^[1-9]\d*$/,
  // 金额（最多2位小数）
  amount: /^\d+(\.\d{1,2})?$/,
  // 银行卡号（16-19位）
  bankCard: /^\d{16,19}$/,
  // 邮政编码
  zipCode: /^\d{6}$/,
  // IP地址
  ip: /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
  // 车牌号（中国大陆）
  licensePlate: /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-HJ-NP-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/
}

/**
 * 验证手机号
 * @param {string} value - 手机号
 * @returns {boolean}
 */
export function isMobile(value) {
  return REGEX.mobile.test(String(value))
}

/**
 * 验证邮箱
 * @param {string} value - 邮箱
 * @returns {boolean}
 */
export function isEmail(value) {
  return REGEX.email.test(String(value))
}

/**
 * 验证身份证
 * @param {string} value - 身份证号
 * @returns {boolean}
 */
export function isIdCard(value) {
  const str = String(value).toUpperCase()

  // 基础格式验证
  if (!REGEX.idCard.test(str)) {
    return false
  }

  // 校验码验证
  const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
  const checkCodes = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2']

  let sum = 0
  for (let i = 0; i < 17; i++) {
    sum += parseInt(str[i]) * weights[i]
  }

  return str[17] === checkCodes[sum % 11]
}

/**
 * 验证密码强度
 * @param {string} value - 密码
 * @returns {boolean}
 */
export function isPassword(value) {
  return REGEX.password.test(String(value))
}

/**
 * 验证验证码
 * @param {string} value - 验证码
 * @returns {boolean}
 */
export function isVerifyCode(value) {
  return REGEX.verifyCode.test(String(value))
}

/**
 * 验证中文姓名
 * @param {string} value - 姓名
 * @returns {boolean}
 */
export function isChineseName(value) {
  return REGEX.chineseName.test(String(value))
}

/**
 * 验证URL
 * @param {string} value - URL
 * @returns {boolean}
 */
export function isUrl(value) {
  return REGEX.url.test(String(value))
}

/**
 * 验证数字
 * @param {string|number} value - 值
 * @returns {boolean}
 */
export function isNumber(value) {
  return REGEX.number.test(String(value))
}

/**
 * 验证整数
 * @param {string|number} value - 值
 * @returns {boolean}
 */
export function isInteger(value) {
  return REGEX.integer.test(String(value))
}

/**
 * 验证正整数
 * @param {string|number} value - 值
 * @returns {boolean}
 */
export function isPositiveInteger(value) {
  return REGEX.positiveInteger.test(String(value))
}

/**
 * 验证金额
 * @param {string|number} value - 金额
 * @returns {boolean}
 */
export function isAmount(value) {
  return REGEX.amount.test(String(value))
}

/**
 * 验证银行卡号
 * @param {string} value - 卡号
 * @returns {boolean}
 */
export function isBankCard(value) {
  return REGEX.bankCard.test(String(value).replace(/\s/g, ''))
}

/**
 * 验证是否为空
 * @param {any} value - 值
 * @returns {boolean}
 */
export function isEmpty(value) {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

/**
 * 验证长度
 * @param {string} value - 值
 * @param {number} min - 最小长度
 * @param {number} max - 最大长度
 * @returns {boolean}
 */
export function isLength(value, min, max) {
  const len = String(value).length
  if (min !== undefined && len < min) return false
  if (max !== undefined && len > max) return false
  return true
}

/**
 * 验证范围
 * @param {number} value - 值
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {boolean}
 */
export function isRange(value, min, max) {
  const num = parseFloat(value)
  if (isNaN(num)) return false
  if (min !== undefined && num < min) return false
  if (max !== undefined && num > max) return false
  return true
}

/**
 * 表单验证器类
 */
export class Validator {
  constructor() {
    this.errors = {}
    this.rules = {}
  }

  /**
   * 添加验证规则
   * @param {string} field - 字段名
   * @param {Array} rules - 规则数组
   */
  addRules(field, rules) {
    this.rules[field] = rules
    return this
  }

  /**
   * 验证数据
   * @param {Object} data - 要验证的数据
   * @returns {boolean}
   */
  validate(data) {
    this.errors = {}

    for (const [field, rules] of Object.entries(this.rules)) {
      const value = data[field]

      for (const rule of rules) {
        const result = this.checkRule(value, rule, field, data)

        if (result !== true) {
          this.errors[field] = result
          break
        }
      }
    }

    return Object.keys(this.errors).length === 0
  }

  /**
   * 检查单个规则
   * @param {any} value - 值
   * @param {Object|string} rule - 规则
   * @param {string} field - 字段名
   * @param {Object} data - 全部数据
   * @returns {boolean|string}
   */
  checkRule(value, rule, field, data) {
    // 字符串规则转换为对象
    if (typeof rule === 'string') {
      rule = { type: rule }
    }

    // 必填验证
    if (rule.required && isEmpty(value)) {
      return rule.message || '此项为必填项'
    }

    // 非必填且为空时，跳过其他验证
    if (!rule.required && isEmpty(value)) {
      return true
    }

    // 类型验证
    if (rule.type) {
      const validators = {
        mobile: isMobile,
        email: isEmail,
        idCard: isIdCard,
        password: isPassword,
        verifyCode: isVerifyCode,
        chineseName: isChineseName,
        url: isUrl,
        number: isNumber,
        integer: isInteger,
        positiveInteger: isPositiveInteger,
        amount: isAmount,
        bankCard: isBankCard
      }

      if (validators[rule.type] && !validators[rule.type](value)) {
        return rule.message || this.getDefaultMessage(rule.type)
      }
    }

    // 长度验证
    if (rule.minLength || rule.maxLength) {
      if (!isLength(value, rule.minLength, rule.maxLength)) {
        if (rule.minLength && rule.maxLength) {
          return rule.message || `长度应在 ${rule.minLength}-${rule.maxLength} 个字符之间`
        } else if (rule.minLength) {
          return rule.message || `长度至少为 ${rule.minLength} 个字符`
        } else {
          return rule.message || `长度最多为 ${rule.maxLength} 个字符`
        }
      }
    }

    // 范围验证
    if (rule.min !== undefined || rule.max !== undefined) {
      if (!isRange(value, rule.min, rule.max)) {
        if (rule.min !== undefined && rule.max !== undefined) {
          return rule.message || `数值应在 ${rule.min}-${rule.max} 之间`
        } else if (rule.min !== undefined) {
          return rule.message || `数值应大于等于 ${rule.min}`
        } else {
          return rule.message || `数值应小于等于 ${rule.max}`
        }
      }
    }

    // 正则验证
    if (rule.pattern && !rule.pattern.test(String(value))) {
      return rule.message || '格式不正确'
    }

    // 自定义验证函数
    if (rule.validator && typeof rule.validator === 'function') {
      const result = rule.validator(value, data)
      if (result !== true) {
        return result || '验证失败'
      }
    }

    return true
  }

  /**
   * 获取默认错误消息
   * @param {string} type - 验证类型
   * @returns {string}
   */
  getDefaultMessage(type) {
    const messages = {
      mobile: '请输入正确的手机号',
      email: '请输入正确的邮箱地址',
      idCard: '请输入正确的身份证号码',
      password: '密码应为6-20位，包含字母和数字',
      verifyCode: '请输入正确的验证码',
      chineseName: '请输入正确的中文姓名',
      url: '请输入正确的URL地址',
      number: '请输入数字',
      integer: '请输入整数',
      positiveInteger: '请输入正整数',
      amount: '请输入正确的金额',
      bankCard: '请输入正确的银行卡号'
    }
    return messages[type] || '格式不正确'
  }

  /**
   * 获取第一个错误
   * @returns {string|null}
   */
  getFirstError() {
    const errors = Object.values(this.errors)
    return errors.length > 0 ? errors[0] : null
  }

  /**
   * 获取字段错误
   * @param {string} field - 字段名
   * @returns {string|null}
   */
  getFieldError(field) {
    return this.errors[field] || null
  }

  /**
   * 获取所有错误
   * @returns {Object}
   */
  getAllErrors() {
    return { ...this.errors }
  }

  /**
   * 清除错误
   */
  clearErrors() {
    this.errors = {}
  }
}

/**
 * 创建验证器实例
 * @returns {Validator}
 */
export function createValidator() {
  return new Validator()
}

export default {
  isMobile,
  isEmail,
  isIdCard,
  isPassword,
  isVerifyCode,
  isChineseName,
  isUrl,
  isNumber,
  isInteger,
  isPositiveInteger,
  isAmount,
  isBankCard,
  isEmpty,
  isLength,
  isRange,
  Validator,
  createValidator
}
