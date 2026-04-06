import http from '@/utils/request'

/**
 * 用户登录
 * @param {Object} data - 登录参数
 * @param {string} data.mobile - 手机号
 * @param {string} data.code - 验证码
 * @returns {Promise}
 */
export const login = (data) => http.post('/api/user/login', data)

/**
 * 获取用户信息
 * @returns {Promise}
 */
export const getUserInfo = () => http.get('/api/user/info')

/**
 * 更新用户信息
 * @param {Object} data - 用户资料
 * @param {string} [data.nickname] - 昵称
 * @param {string} [data.avatar] - 头像URL
 * @param {string} [data.gender] - 性别
 * @returns {Promise}
 */
export const updateUserInfo = (data) => http.put('/api/user/info', data)

/**
 * 上传头像
 * @param {string} filePath - 本地图片路径
 * @returns {Promise}
 */
export const uploadAvatar = (filePath) => {
  return uni.uploadFile({
    url: '/api/user/avatar',
    filePath,
    name: 'file'
  })
}

/**
 * 退出登录
 * @returns {Promise}
 */
export const logout = () => http.post('/api/user/logout')

/**
 * 修改手机号
 * @param {Object} data - 参数
 * @param {string} data.mobile - 新手机号
 * @param {string} data.code - 验证码
 * @returns {Promise}
 */
export const changeMobile = (data) => http.post('/api/user/change-mobile', data)

/**
 * 修改密码
 * @param {Object} data - 参数
 * @param {string} data.oldPassword - 旧密码
 * @param {string} data.newPassword - 新密码
 * @returns {Promise}
 */
export const changePassword = (data) => http.post('/api/user/change-password', data)

/**
 * 绑定微信
 * @param {Object} data - 微信登录凭证
 * @returns {Promise}
 */
export const bindWechat = (data) => http.post('/api/user/bind-wechat', data)

/**
 * 解绑微信
 * @returns {Promise}
 */
export const unbindWechat = () => http.post('/api/user/unbind-wechat')
