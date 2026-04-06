<template>
  <view class="page-home">
    <!-- 顶部欢迎区域 -->
    <view class="header">
      <text class="title">欢迎使用 UniApp + Claude Code</text>
      <text class="subtitle">智能开发脚手架</text>
    </view>

    <!-- 功能特性展示 -->
    <view class="features">
      <view class="feature-item" v-for="(item, index) in features" :key="index">
        <text class="icon">{{ item.icon }}</text>
        <view class="content">
          <text class="name">{{ item.name }}</text>
          <text class="desc">{{ item.desc }}</text>
        </view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="actions">
      <button class="btn-primary" @click="goToDocs">查看文档</button>
      <button class="btn-secondary" @click="goToGitHub">GitHub</button>
    </view>

    <!-- AI 辅助命令说明 -->
    <view class="ai-commands" v-if="enableClaude">
      <view class="section-title">AI 辅助命令</view>
      <view class="command-item" v-for="(cmd, index) in aiCommands" :key="index">
        <code>{{ cmd.command }}</code>
        <text>{{ cmd.desc }}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'IndexPage',

  data() {
    return {
      features: [
        { icon: '🚀', name: '快速启动', desc: '预置最佳实践配置' },
        { icon: '🤖', name: 'AI 辅助', desc: 'Claude Code 深度集成' },
        { icon: '📦', name: '功能模块', desc: '按需选择功能模板' },
        { icon: '🎨', name: 'uni-ui', desc: '官方组件库支持' }
      ],
      aiCommands: [
        { command: 'npm run ai:page', desc: '创建新页面' },
        { command: 'npm run ai:component', desc: '生成组件代码' },
        { command: 'npm run ai:api', desc: '生成 API 请求代码' }
      ]
    }
  },

  computed: {
    ...mapGetters('user', ['isLogin']),
    enableClaude() {
      return true
    }
  },

  onLoad() {
    console.log('Index page loaded')
  },

  methods: {
    goToDocs() {
      uni.navigateTo({
        url: '/pages/docs/index'
      })
    },
    goToGitHub() {
      uni.navigateTo({
        url: '/pages/github/index'
      })
    }
  }
}
</script>

<style lang="less" scoped>
.page-home {
  min-height: 100vh;
  padding: 40rpx;
  background: linear-gradient(180deg, #f5f7fa 0%, #ffffff 100%);
}

.header {
  text-align: center;
  padding: 60rpx 0;

  .title {
    display: block;
    font-size: 40rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 16rpx;
  }

  .subtitle {
    display: block;
    font-size: 28rpx;
    color: #666;
  }
}

.features {
  margin: 40rpx 0;

  .feature-item {
    display: flex;
    align-items: center;
    padding: 32rpx;
    margin-bottom: 24rpx;
    background: #fff;
    border-radius: 16rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);

    .icon {
      font-size: 48rpx;
      margin-right: 24rpx;
    }

    .content {
      flex: 1;

      .name {
        display: block;
        font-size: 30rpx;
        font-weight: 500;
        color: #333;
        margin-bottom: 8rpx;
      }

      .desc {
        display: block;
        font-size: 26rpx;
        color: #999;
      }
    }
  }
}

.actions {
  display: flex;
  gap: 24rpx;
  margin: 60rpx 0;

  button {
    flex: 1;
    height: 88rpx;
    line-height: 88rpx;
    border-radius: 44rpx;
    font-size: 30rpx;
    border: none;

    &::after {
      border: none;
    }
  }

  .btn-primary {
    background: #2979ff;
    color: #fff;
  }

  .btn-secondary {
    background: #f0f0f0;
    color: #333;
  }
}

.ai-commands {
  margin-top: 40rpx;
  padding: 32rpx;
  background: #f8f9fa;
  border-radius: 16rpx;

  .section-title {
    font-size: 30rpx;
    font-weight: 500;
    color: #333;
    margin-bottom: 24rpx;
  }

  .command-item {
    display: flex;
    align-items: center;
    margin-bottom: 16rpx;

    code {
      display: inline-block;
      padding: 8rpx 16rpx;
      background: #fff;
      border-radius: 8rpx;
      font-family: monospace;
      font-size: 24rpx;
      color: #2979ff;
      margin-right: 16rpx;
    }

    text {
      font-size: 26rpx;
      color: #666;
    }
  }
}
</style>
