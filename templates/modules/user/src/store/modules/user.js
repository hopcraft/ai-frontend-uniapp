import { login, getUserInfo, logout } from '@/api/user'

const state = {
  token: uni.getStorageSync('token') || '',
  userInfo: uni.getStorageSync('userInfo') || {}
}

const getters = {
  isLogin: state => !!state.token,
  userId: state => state.userInfo.id || '',
  userAvatar: state => state.userInfo.avatar || '',
  userNickname: state => state.userInfo.nickname || ''
}

const mutations = {
  SET_TOKEN(state, token) {
    state.token = token
    uni.setStorageSync('token', token)
  },

  SET_USER_INFO(state, userInfo) {
    state.userInfo = userInfo
    uni.setStorageSync('userInfo', userInfo)
  },

  CLEAR_USER_STATE(state) {
    state.token = ''
    state.userInfo = {}
    uni.removeStorageSync('token')
    uni.removeStorageSync('userInfo')
  },

  UPDATE_USER_INFO(state, data) {
    state.userInfo = { ...state.userInfo, ...data }
    uni.setStorageSync('userInfo', state.userInfo)
  }
}

const actions = {
  /**
   * 用户登录
   */
  async login({ commit }, loginData) {
    try {
      const res = await login(loginData)
      const { token, userInfo } = res.data

      commit('SET_TOKEN', token)
      commit('SET_USER_INFO', userInfo)

      return Promise.resolve(res)
    } catch (error) {
      return Promise.reject(error)
    }
  },

  /**
   * 获取用户信息
   */
  async fetchUserInfo({ commit }) {
    try {
      const res = await getUserInfo()
      commit('SET_USER_INFO', res.data)
      return Promise.resolve(res)
    } catch (error) {
      return Promise.reject(error)
    }
  },

  /**
   * 更新用户信息
   */
  async updateUserInfo({ commit }, data) {
    try {
      const res = await updateUserInfo(data)
      commit('UPDATE_USER_INFO', data)
      return Promise.resolve(res)
    } catch (error) {
      return Promise.reject(error)
    }
  },

  /**
   * 退出登录
   */
  async logout({ commit }) {
    try {
      await logout()
      commit('CLEAR_USER_STATE')
      return Promise.resolve()
    } catch (error) {
      // 即使接口失败也清除本地状态
      commit('CLEAR_USER_STATE')
      return Promise.resolve()
    }
  },

  /**
   * 检查登录状态
   */
  checkLogin({ getters }) {
    if (!getters.isLogin) {
      uni.navigateTo({
        url: '/pages/user/login'
      })
      return false
    }
    return true
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
