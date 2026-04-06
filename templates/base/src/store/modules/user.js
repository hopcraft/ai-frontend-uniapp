import storage from '@/utils/storage'
import http from '@/utils/request'

export default {
  namespaced: true,

  state: () => ({
    token: storage.get('token', ''),
    userInfo: storage.get('userInfo', null)
  }),

  mutations: {
    SET_TOKEN(state, token) {
      state.token = token
      storage.set('token', token)
    },
    SET_USER_INFO(state, info) {
      state.userInfo = info
      storage.set('userInfo', info)
    },
    CLEAR_USER(state) {
      state.token = ''
      state.userInfo = null
      storage.remove('token')
      storage.remove('userInfo')
    }
  },

  actions: {
    async login({ commit }, credentials) {
      const { token, userInfo } = await http.post('/api/user/login', credentials)
      commit('SET_TOKEN', token)
      commit('SET_USER_INFO', userInfo)
      return { token, userInfo }
    },

    async getUserInfo({ commit }) {
      const userInfo = await http.get('/api/user/info')
      commit('SET_USER_INFO', userInfo)
      return userInfo
    },

    logout({ commit }) {
      commit('CLEAR_USER')
    }
  },

  getters: {
    isLogin: state => !!state.token,
    userInfo: state => state.userInfo
  }
}
