const prompts = require('prompts')

const questions = [
  {
    type: 'text',
    name: 'projectName',
    message: '项目名称',
    initial: 'uniapp-project',
    validate: value => value.length > 0 || '项目名称不能为空'
  },
  {
    type: 'select',
    name: 'vueVersion',
    message: '选择 Vue 版本',
    choices: [
      { title: 'Vue 3', value: 'vue3' },
      { title: 'Vue 2', value: 'vue2' }
    ],
    initial: 0
  },
  {
    type: 'select',
    name: 'uiFramework',
    message: '选择 UI 框架',
    choices: [
      { title: 'uni-ui (官方)', value: 'uni-ui' }
    ],
    initial: 0
  },
  {
    type: 'multiselect',
    name: 'features',
    message: '选择需要的功能模块（多选）',
    choices: [
      { title: '用户系统（登录/注册/个人中心）', value: 'user' },
      { title: '商品管理（列表/详情/搜索）', value: 'product' },
      { title: '订单系统（购物车/下单/订单管理）', value: 'order' },
      { title: '地址管理', value: 'address' },
      { title: '消息通知', value: 'message' }
    ],
    hint: '空格选择，回车确认'
  },
  {
    type: 'confirm',
    name: 'enableTypescript',
    message: '是否使用 TypeScript？',
    initial: false
  },
  {
    type: 'confirm',
    name: 'enableClaude',
    message: '是否启用 Claude Code 智能辅助？',
    initial: true
  }
]

async function askQuestions(defaults = {}) {
  const onCancel = () => {
    console.log('\n已取消')
    process.exit(0)
  }

  const answers = await prompts(questions, { onCancel })
  return { ...defaults, ...answers }
}

module.exports = { askQuestions, questions }
