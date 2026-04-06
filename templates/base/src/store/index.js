import { createStore } from 'vuex'

/**
 * Vuex Store 入口
 * 模块化状态管理，支持用户、购物车等模块动态注册
 */

const store = createStore({
  state() {
    return {
      // 系统信息
      systemInfo: null,
      // 网络状态
      networkStatus: 'unknown',
      // 全局加载状态
      globalLoading: false
    }
  },

  getters: {
    // 获取系统信息
    systemInfo: state => state.systemInfo,
    // 是否联网
    isOnline: state => state.networkStatus === 'connected',
    // 全局加载状态
    isGlobalLoading: state => state.globalLoading
  },

  mutations: {
    // 设置系统信息
    SET_SYSTEM_INFO(state, info) {
      state.systemInfo = info
    },
    // 设置网络状态
    SET_NETWORK_STATUS(state, status) {
      state.networkStatus = status
    },
    // 设置全局加载状态
    SET_GLOBAL_LOADING(state, loading) {
      state.globalLoading = loading
    }
  },

  actions: {
    // 初始化系统信息
    initSystemInfo({ commit }) {
      try {
        const info = uni.getSystemInfoSync()
        commit('SET_SYSTEM_INFO', info)
        return info
      } catch (e) {
        console.error('获取系统信息失败:', e)
        return null
      }
    },

    // 监听网络状态
    watchNetworkStatus({ commit }) {
      uni.onNetworkStatusChange(res => {
        commit('SET_NETWORK_STATUS', res.isConnected ? 'connected' : 'disconnected')
      })

      // 获取初始网络状态
      uni.getNetworkType({
        success: res => {
          commit('SET_NETWORK_STATUS', res.networkType !== 'none' ? 'connected' : 'disconnected')
        }
      })
    },

    // 显示全局加载
    showGlobalLoading({ commit }, text = '加载中...') {
      commit('SET_GLOBAL_LOADING', true)
      uni.showLoading({
        title: text,
        mask: true
      })
    },

    // 隐藏全局加载
    hideGlobalLoading({ commit }) {
      commit('SET_GLOBAL_LOADING', false)
      uni.hideLoading()
    }
  },

  modules: {}
})

export default store
