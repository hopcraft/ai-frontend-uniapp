<template>
  <view class="user-page">
    <!-- 用户信息区域 -->
    <view class="user-header">
      <view class="user-info" @click="handleUserClick">
        <image
          class="user-avatar"
          :src="userInfo.avatar || '/static/images/default-avatar.png'"
          mode="aspectFill"
        />
        <view class="user-meta">
          <text v-if="isLogin" class="user-name">{{ userInfo.nickname || userInfo.mobile }}</text>
          <text v-else class="user-name login-text">点击登录</text>
          <text v-if="isLogin" class="user-id">ID: {{ userInfo.id }}</text>
        </view>
        <view v-if="isLogin" class="arrow-right">
          <text class="iconfont icon-arrow-right"></text>
        </view>
      </view>
    </view>

    <!-- 菜单列表 -->
    <view class="menu-list">
      <view class="menu-group">
        <view class="menu-item" @click="handleMenuClick('orders')">
          <view class="menu-icon">
            <text class="iconfont icon-order"></text>
          </view>
          <text class="menu-text">我的订单</text>
          <view class="menu-arrow">
            <text class="iconfont icon-arrow-right"></text>
          </view>
        </view>
        <view class="menu-item" @click="handleMenuClick('address')">
          <view class="menu-icon">
            <text class="iconfont icon-address"></text>
          </view>
          <text class="menu-text">收货地址</text>
          <view class="menu-arrow">
            <text class="iconfont icon-arrow-right"></text>
          </view>
        </view>
        <view class="menu-item" @click="handleMenuClick('messages')">
          <view class="menu-icon">
            <text class="iconfont icon-message"></text>
          </view>
          <text class="menu-text">消息通知</text>
          <view class="menu-badge" v-if="unreadCount > 0">
            <text class="badge-text">{{ unreadCount > 99 ? '99+' : unreadCount }}</text>
          </view>
          <view class="menu-arrow">
            <text class="iconfont icon-arrow-right"></text>
          </view>
        </view>
      </view>

      <view class="menu-group">
        <view class="menu-item" @click="handleMenuClick('settings')">
          <view class="menu-icon">
            <text class="iconfont icon-setting"></text>
          </view>
          <text class="menu-text">设置</text>
          <view class="menu-arrow">
            <text class="iconfont icon-arrow-right"></text>
          </view>
        </view>
      </view>
    </view>

    <!-- 退出登录按钮 -->
    <view class="logout-section" v-if="isLogin">
      <button class="logout-btn" @click="handleLogout">退出登录</button>
    </view>
  </view>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'UserPage',

  data() {
    return {
      unreadCount: 0
    }
  },

  computed: {
    ...mapState('user', ['userInfo']),
    ...mapGetters('user', ['isLogin'])
  },

  onShow() {
    if (this.isLogin) {
      this.fetchUserInfo()
      this.fetchUnreadCount()
    }
  },

  methods: {
    ...mapActions('user', ['fetchUserInfo', 'logout']),

    handleUserClick() {
      if (!this.isLogin) {
        uni.navigateTo({
          url: '/pages/user/login'
        })
      } else {
        uni.navigateTo({
          url: '/pages/user/profile'
        })
      }
    },

    handleMenuClick(type) {
      if (!this.isLogin && type !== 'settings') {
        uni.navigateTo({
          url: '/pages/user/login'
        })
        return
      }

      const routes = {
        orders: '/pages/order/list',
        address: '/pages/address/list',
        messages: '/pages/message/list',
        settings: '/pages/settings/index'
      }

      const url = routes[type]
      if (url) {
        uni.navigateTo({ url })
      }
    },

    fetchUnreadCount() {
      // TODO: 调用消息未读数接口
      // this.$http.get('/api/message/unread').then(res => {
      //   this.unreadCount = res.data.count
      // })
    },

    handleLogout() {
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            this.logout().then(() => {
              uni.showToast({
                title: '已退出登录',
                icon: 'success'
              })
            })
          }
        }
      })
    }
  }
}
</script>

<style lang="less" scoped>
.user-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.user-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60rpx 30rpx 80rpx;

  .user-info {
    display: flex;
    align-items: center;
    position: relative;

    .user-avatar {
      width: 120rpx;
      height: 120rpx;
      border-radius: 50%;
      border: 4rpx solid rgba(255, 255, 255, 0.3);
      background-color: #fff;
    }

    .user-meta {
      flex: 1;
      margin-left: 30rpx;
      display: flex;
      flex-direction: column;

      .user-name {
        font-size: 36rpx;
        font-weight: 600;
        color: #fff;

        &.login-text {
          font-size: 32rpx;
          font-weight: normal;
        }
      }

      .user-id {
        font-size: 24rpx;
        color: rgba(255, 255, 255, 0.7);
        margin-top: 8rpx;
      }
    }

    .arrow-right {
      .iconfont {
        font-size: 32rpx;
        color: rgba(255, 255, 255, 0.7);
      }
    }
  }
}

.menu-list {
  padding: 20rpx;
  margin-top: -40rpx;

  .menu-group {
    background-color: #fff;
    border-radius: 16rpx;
    margin-bottom: 20rpx;
    overflow: hidden;

    .menu-item {
      display: flex;
      align-items: center;
      padding: 30rpx;
      position: relative;

      &:not(:last-child)::after {
        content: '';
        position: absolute;
        left: 90rpx;
        right: 0;
        bottom: 0;
        height: 1rpx;
        background-color: #f0f0f0;
      }

      &:active {
        background-color: #f9f9f9;
      }

      .menu-icon {
        width: 48rpx;
        height: 48rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20rpx;

        .iconfont {
          font-size: 40rpx;
          color: #667eea;
        }
      }

      .menu-text {
        flex: 1;
        font-size: 30rpx;
        color: #333;
      }

      .menu-badge {
        background-color: #ff4d4f;
        border-radius: 20rpx;
        padding: 4rpx 12rpx;
        margin-right: 10rpx;

        .badge-text {
          font-size: 22rpx;
          color: #fff;
        }
      }

      .menu-arrow {
        .iconfont {
          font-size: 28rpx;
          color: #ccc;
        }
      }
    }
  }
}

.logout-section {
  padding: 40rpx 30rpx;

  .logout-btn {
    width: 100%;
    height: 88rpx;
    line-height: 88rpx;
    background-color: #fff;
    color: #ff4d4f;
    font-size: 32rpx;
    border-radius: 44rpx;
    border: none;

    &:active {
      background-color: #f9f9f9;
    }

    &::after {
      display: none;
    }
  }
}
</style>
