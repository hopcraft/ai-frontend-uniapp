<template>
  <view class="login-page">
    <!-- 自定义导航栏 -->
    <view class="custom-nav">
      <view class="nav-status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
      <view class="nav-content" :style="{ height: navBarHeight + 'px' }">
        <view class="nav-back" @click="handleBack">
          <text class="iconfont icon-arrow-left"></text>
        </view>
        <text class="nav-title">手机号登录</text>
      </view>
    </view>

    <!-- 登录内容 -->
    <view class="login-content" :style="{ paddingTop: (statusBarHeight + navBarHeight) + 'px' }">
      <view class="login-header">
        <text class="welcome-text">欢迎回来</text>
        <text class="sub-text">登录后享受更多服务</text>
      </view>

      <view class="login-form">
        <!-- 手机号输入 -->
        <view class="form-item">
          <view class="input-wrap">
            <text class="iconfont icon-mobile"></text>
            <input
              class="form-input"
              type="number"
              v-model="form.mobile"
              placeholder="请输入手机号"
              maxlength="11"
              @blur="validateMobile"
            />
            <view v-if="form.mobile" class="clear-btn" @click="form.mobile = ''">
              <text class="iconfont icon-close-circle"></text>
            </view>
          </view>
          <text v-if="errors.mobile" class="error-text">{{ errors.mobile }}</text>
        </view>

        <!-- 验证码输入 -->
        <view class="form-item">
          <view class="input-wrap">
            <text class="iconfont icon-verify"></text>
            <input
              class="form-input"
              type="number"
              v-model="form.code"
              placeholder="请输入验证码"
              maxlength="6"
              @blur="validateCode"
            />
            <button
              class="code-btn"
              :class="{ disabled: isCountingDown || !isMobileValid }"
              :disabled="isCountingDown || !isMobileValid"
              @click="handleGetCode"
            >
              {{ countDownText }}
            </button>
          </view>
          <text v-if="errors.code" class="error-text">{{ errors.code }}</text>
        </view>

        <!-- 登录按钮 -->
        <button
          class="login-btn"
          :class="{ disabled: !isFormValid || isLoading }"
          :disabled="!isFormValid || isLoading"
          @click="handleLogin"
        >
          <text v-if="isLoading" class="loading-icon"></text>
          <text>{{ isLoading ? '登录中...' : '登录' }}</text>
        </button>
      </view>

      <!-- 协议 -->
      <view class="agreement-section">
        <checkbox-group @change="handleAgreeChange">
          <label class="agreement-label">
            <checkbox :checked="isAgreed" color="#667eea" />
            <text class="agreement-text">
              我已阅读并同意
              <text class="link" @click.stop="openAgreement('user')">《用户协议》</text>
              和
              <text class="link" @click.stop="openAgreement('privacy')">《隐私政策》</text>
            </text>
          </label>
        </checkbox-group>
      </view>
    </view>
  </view>
</template>

<script>
import { mapActions } from 'vuex'
import { isMobile } from '@/utils/validate'

export default {
  name: 'LoginPage',

  data() {
    return {
      statusBarHeight: 0,
      navBarHeight: 44,
      form: {
        mobile: '',
        code: ''
      },
      errors: {
        mobile: '',
        code: ''
      },
      isAgreed: false,
      isLoading: false,
      countdown: 0,
      countdownTimer: null
    }
  },

  computed: {
    isMobileValid() {
      return isMobile(this.form.mobile)
    },

    isFormValid() {
      return this.isMobileValid && this.form.code.length === 6 && this.isAgreed
    },

    isCountingDown() {
      return this.countdown > 0
    },

    countDownText() {
      return this.isCountingDown ? `${this.countdown}s后重发` : '获取验证码'
    }
  },

  onLoad() {
    this.initNavBar()
  },

  onUnload() {
    this.clearCountdown()
  },

  methods: {
    ...mapActions('user', ['login']),

    initNavBar() {
      const systemInfo = uni.getSystemInfoSync()
      this.statusBarHeight = systemInfo.statusBarHeight
      // #ifdef MP-WEIXIN
      const menuButtonInfo = uni.getMenuButtonBoundingClientRect()
      this.navBarHeight = (menuButtonInfo.top - systemInfo.statusBarHeight) * 2 + menuButtonInfo.height
      // #endif
    },

    handleBack() {
      uni.navigateBack()
    },

    validateMobile() {
      if (!this.form.mobile) {
        this.errors.mobile = '请输入手机号'
        return false
      }
      if (!isMobile(this.form.mobile)) {
        this.errors.mobile = '手机号格式不正确'
        return false
      }
      this.errors.mobile = ''
      return true
    },

    validateCode() {
      if (!this.form.code) {
        this.errors.code = '请输入验证码'
        return false
      }
      if (this.form.code.length !== 6) {
        this.errors.code = '验证码为6位数字'
        return false
      }
      this.errors.code = ''
      return true
    },

    handleGetCode() {
      if (this.isCountingDown || !this.isMobileValid) return

      // 调用发送验证码接口
      this.$http.post('/api/sms/send', {
        mobile: this.form.mobile,
        type: 'login'
      }).then(() => {
        uni.showToast({
          title: '验证码已发送',
          icon: 'success'
        })
        this.startCountdown()
      }).catch(err => {
        uni.showToast({
          title: err.message || '发送失败',
          icon: 'none'
        })
      })
    },

    startCountdown() {
      this.countdown = 60
      this.countdownTimer = setInterval(() => {
        this.countdown--
        if (this.countdown <= 0) {
          this.clearCountdown()
        }
      }, 1000)
    },

    clearCountdown() {
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer)
        this.countdownTimer = null
      }
      this.countdown = 0
    },

    handleAgreeChange(e) {
      this.isAgreed = e.detail.value.length > 0
    },

    handleLogin() {
      if (!this.validateMobile() || !this.validateCode()) {
        return
      }

      if (!this.isAgreed) {
        uni.showToast({
          title: '请先同意用户协议和隐私政策',
          icon: 'none'
        })
        return
      }

      this.isLoading = true

      this.login({
        mobile: this.form.mobile,
        code: this.form.code
      }).then(() => {
        uni.showToast({
          title: '登录成功',
          icon: 'success'
        })
        setTimeout(() => {
          uni.navigateBack()
        }, 1500)
      }).catch(err => {
        uni.showToast({
          title: err.message || '登录失败',
          icon: 'none'
        })
      }).finally(() => {
        this.isLoading = false
      })
    },

    openAgreement(type) {
      const url = type === 'user' ? '/pages/agreement/user' : '/pages/agreement/privacy'
      uni.navigateTo({ url })
    }
  }
}
</script>

<style lang="less" scoped>
.login-page {
  min-height: 100vh;
  background-color: #fff;
}

.custom-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background-color: #fff;

  .nav-status-bar {
    background-color: #fff;
  }

  .nav-content {
    display: flex;
    align-items: center;
    padding: 0 30rpx;
    position: relative;

    .nav-back {
      position: absolute;
      left: 30rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 60rpx;
      height: 60rpx;

      .iconfont {
        font-size: 40rpx;
        color: #333;
      }
    }

    .nav-title {
      flex: 1;
      text-align: center;
      font-size: 34rpx;
      font-weight: 600;
      color: #333;
    }
  }
}

.login-content {
  padding: 60rpx 50rpx;

  .login-header {
    margin-bottom: 80rpx;

    .welcome-text {
      display: block;
      font-size: 48rpx;
      font-weight: 700;
      color: #333;
      margin-bottom: 20rpx;
    }

    .sub-text {
      font-size: 28rpx;
      color: #999;
    }
  }
}

.login-form {
  .form-item {
    margin-bottom: 40rpx;

    .input-wrap {
      display: flex;
      align-items: center;
      height: 100rpx;
      background-color: #f8f8f8;
      border-radius: 50rpx;
      padding: 0 30rpx;

      .iconfont {
        font-size: 40rpx;
        color: #999;
        margin-right: 20rpx;
      }

      .form-input {
        flex: 1;
        height: 100%;
        font-size: 30rpx;
        color: #333;
        background: transparent;
        border: none;

        &::placeholder {
          color: #bbb;
        }
      }

      .clear-btn {
        padding: 10rpx;

        .iconfont {
          font-size: 36rpx;
          color: #ccc;
          margin-right: 0;
        }
      }

      .code-btn {
        min-width: 180rpx;
        height: 60rpx;
        line-height: 60rpx;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #fff;
        font-size: 26rpx;
        border-radius: 30rpx;
        padding: 0 20rpx;
        margin: 0;
        border: none;

        &.disabled {
          background: #ddd;
          color: #999;
        }

        &::after {
          display: none;
        }
      }
    }

    .error-text {
      display: block;
      font-size: 24rpx;
      color: #ff4d4f;
      margin-top: 10rpx;
      margin-left: 30rpx;
    }
  }
}

.login-btn {
  width: 100%;
  height: 100rpx;
  line-height: 100rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 32rpx;
  border-radius: 50rpx;
  margin-top: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;

  &.disabled {
    background: #ddd;
    color: #999;
  }

  .loading-icon {
    width: 32rpx;
    height: 32rpx;
    border: 3rpx solid #fff;
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-right: 10rpx;
  }

  &::after {
    display: none;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.agreement-section {
  margin-top: 40rpx;

  .agreement-label {
    display: flex;
    align-items: flex-start;

    checkbox {
      transform: scale(0.7);
      margin-right: 10rpx;
    }

    .agreement-text {
      flex: 1;
      font-size: 24rpx;
      color: #666;
      line-height: 1.6;

      .link {
        color: #667eea;
      }
    }
  }
}
</style>
