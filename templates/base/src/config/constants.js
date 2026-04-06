/**
 * 应用常量定义
 * 集中管理应用中的常量，避免硬编码
 */

// 存储键名
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER_INFO: 'userInfo',
  SEARCH_HISTORY: 'searchHistory',
  CART_DATA: 'cartData',
  ADDRESS_LIST: 'addressList',
  SETTINGS: 'settings',
  LANGUAGE: 'language'
}

// 页面路径
export const PAGES = {
  HOME: '/pages/index/index',
  LOGIN: '/pages/login/index',
  REGISTER: '/pages/register/index',
  USER: '/pages/user/index',
  PRODUCT_LIST: '/pages/product/list',
  PRODUCT_DETAIL: '/pages/product/detail',
  CART: '/pages/cart/index',
  ORDER_LIST: '/pages/order/list',
  ORDER_DETAIL: '/pages/order/detail',
  ORDER_CONFIRM: '/pages/order/confirm',
  ADDRESS_LIST: '/pages/address/list',
  ADDRESS_EDIT: '/pages/address/edit',
  SETTINGS: '/pages/settings/index'
}

// 订单状态
export const ORDER_STATUS = {
  PENDING_PAYMENT: {
    value: 0,
    label: '待付款',
    color: '#ff6b6b'
  },
  PENDING_SHIPMENT: {
    value: 1,
    label: '待发货',
    color: '#ffa502'
  },
  PENDING_RECEIPT: {
    value: 2,
    label: '待收货',
    color: '#2ed573'
  },
  PENDING_REVIEW: {
    value: 3,
    label: '待评价',
    color: '#1e90ff'
  },
  COMPLETED: {
    value: 4,
    label: '已完成',
    color: '#747d8c'
  },
  CANCELLED: {
    value: 5,
    label: '已取消',
    color: '#a4b0be'
  },
  REFUNDING: {
    value: 6,
    label: '退款中',
    color: '#ff4757'
  }
}

// 支付方式
export const PAYMENT_METHODS = {
  WECHAT: {
    value: 'wechat',
    label: '微信支付',
    icon: '/static/pay/wechat.png'
  },
  ALIPAY: {
    value: 'alipay',
    label: '支付宝',
    icon: '/static/pay/alipay.png'
  },
  BALANCE: {
    value: 'balance',
    label: '余额支付',
    icon: '/static/pay/balance.png'
  }
}

// 性别
export const GENDER = {
  UNKNOWN: {
    value: 0,
    label: '未知'
  },
  MALE: {
    value: 1,
    label: '男'
  },
  FEMALE: {
    value: 2,
    label: '女'
  }
}

// 地址标签
export const ADDRESS_TAGS = {
  HOME: {
    value: 'home',
    label: '家',
    color: '#ff6b6b'
  },
  COMPANY: {
    value: 'company',
    label: '公司',
    color: '#4ecdc4'
  },
  SCHOOL: {
    value: 'school',
    label: '学校',
    color: '#45b7d1'
  },
  OTHER: {
    value: 'other',
    label: '其他',
    color: '#96ceb4'
  }
}

// HTTP 状态码
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  VALIDATION_ERROR: 422,
  SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503
}

// 正则表达式
export const REGEX = {
  MOBILE: /^1[3-9]\d{9}$/,
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  ID_CARD: /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/,
  PASSWORD: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,20}$/,
  VERIFY_CODE: /^\d{4,6}$/,
  CHINESE_NAME: /^[\u4e00-\u9fa5]{2,10}$/,
  URL: /^https?:\/\/.+/,
  NUMBER: /^-?\d+(\.\d+)?$/
}

// 时间常量（毫秒）
export const TIME = {
  SECOND: 1000,
  MINUTE: 60 * 1000,
  HOUR: 60 * 60 * 1000,
  DAY: 24 * 60 * 60 * 1000,
  WEEK: 7 * 24 * 60 * 60 * 1000
}

// 文件大小限制
export const FILE_SIZE = {
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024,
  MAX_IMAGE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_VIDEO_SIZE: 100 * 1024 * 1024 // 100MB
}

// 默认分页
export const PAGINATION = {
  PAGE: 1,
  PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100]
}

export default {
  STORAGE_KEYS,
  PAGES,
  ORDER_STATUS,
  PAYMENT_METHODS,
  GENDER,
  ADDRESS_TAGS,
  HTTP_STATUS,
  REGEX,
  TIME,
  FILE_SIZE,
  PAGINATION
}
