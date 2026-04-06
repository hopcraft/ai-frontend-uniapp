<template>
  <view class="container">
    <!-- 顶部欢迎区域 -->
    <view class="welcome-section">
      <text class="welcome-title">欢迎使用 {{ projectName }}</text>
      <text class="welcome-subtitle">基于 UniApp + Vue3 的跨端应用</text>
    </view>

    <!-- 功能卡片 -->
    <view class="feature-grid">
      <view
        v-for="(item, index) in features"
        :key="index"
        class="feature-card"
        @click="handleFeatureClick(item)"
      >
        <text class="feature-icon">{{ item.icon }}</text>
        <text class="feature-title">{{ item.title }}</text>
        <text class="feature-desc">{{ item.description }}</text>
      </view>
    </view>

    <!-- 快速开始 -->
    <view class="quick-start">
      <text class="section-title">快速开始</text>
      <view class="code-block">
        <text class="code-text">npm run dev:mp-weixin</text>
      </view>
      <text class="tip-text">运行以上命令启动微信小程序开发模式</text>
    </view>

    <!-- 技术栈 -->
    <view class="tech-stack">
      <text class="section-title">技术栈</text>
      <view class="tech-list">
        <view v-for="(tech, index) in techStack" :key="index" class="tech-item">
          <text class="tech-name">{{ tech.name }}</text>
          <text class="tech-version">{{ tech.version }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      projectName: 'UniApp Project',
      features: [
        {
          icon: '🚀',
          title: '快速开发',
          description: '基于 Vue3 + Vite，开发体验更流畅',
          url: ''
        },
        {
          icon: '📱',
          title: '多端支持',
          description: '一套代码，多端运行',
          url: ''
        },
        {
          icon: '🖼️',
          title: '组件丰富',
          description: '内置 uni-ui 组件库',
          url: ''
        },
        {
          icon: '🔒',
          title: '类型安全',
          description: '支持 TypeScript',
          url: ''
        }
      ],
      techStack: [
        { name: 'Vue', version: '^3.3.0' },
        { name: 'UniApp', version: '3.0.0-alpha' },
        { name: 'Vuex', version: '^4.1.0' },
        { name: 'Vite', version: '^4.x' }
      ]
    }
  },

  onLoad() {
    console.log('首页加载')
  },

  methods: {
    handleFeatureClick(item) {
      if (item.url) {
        uni.navigateTo({
          url: item.url
        })
      } else {
        uni.showToast({
          title: '功能开发中',
          icon: 'none'
        })
      }
    }
  }
}
</script>

<style lang="scss">
.container {
  min-height: 100vh;
  background: linear-gradient(180deg, #f5f7fa 0%, #ffffff 100%);
  padding: 40rpx 30rpx;
}

/* 欢迎区域 */
.welcome-section {
  text-align: center;
  padding: 60rpx 0;

  .welcome-title {
    display: block;
    font-size: 48rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
  }

  .welcome-subtitle {
    display: block;
    font-size: 28rpx;
    color: #666;
  }
}

/* 功能卡片 */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30rpx;
  margin-bottom: 60rpx;
}

.feature-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx 30rpx;
  text-align: center;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;

  &:active {
    transform: scale(0.98);
  }

  .feature-icon {
    display: block;
    font-size: 60rpx;
    margin-bottom: 20rpx;
  }

  .feature-title {
    display: block;
    font-size: 32rpx;
    font-weight: 600;
    color: #333;
    margin-bottom: 12rpx;
  }

  .feature-desc {
    display: block;
    font-size: 24rpx;
    color: #999;
    line-height: 1.4;
  }
}

/* 快速开始 */
.quick-start {
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);

  .section-title {
    display: block;
    font-size: 36rpx;
    font-weight: 600;
    color: #333;
    margin-bottom: 30rpx;
  }

  .code-block {
    background: #2d3748;
    border-radius: 12rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;

    .code-text {
      font-family: 'Courier New', monospace;
      font-size: 28rpx;
      color: #68d391;
    }
  }

  .tip-text {
    display: block;
    font-size: 26rpx;
    color: #666;
  }
}

/* 技术栈 */
.tech-stack {
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);

  .section-title {
    display: block;
    font-size: 36rpx;
    font-weight: 600;
    color: #333;
    margin-bottom: 30rpx;
  }

  .tech-list {
    display: flex;
    flex-wrap: wrap;
    gap: 20rpx;
  }

  .tech-item {
    display: flex;
    align-items: center;
    background: #f7fafc;
    border-radius: 10rpx;
    padding: 20rpx 30rpx;

    .tech-name {
      font-size: 28rpx;
      color: #333;
      font-weight: 500;
      margin-right: 16rpx;
    }

    .tech-version {
      font-size: 24rpx;
      color: #999;
      background: #e2e8f0;
      padding: 4rpx 12rpx;
      border-radius: 6rpx;
    }
  }
}
</style>
