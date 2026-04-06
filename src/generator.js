const path = require('path')
const { askQuestions } = require('./questions')
const { renderTemplateDir, createTemplateData } = require('./utils/template')
const { ensureDir, copyDir, exists } = require('./utils/file')
const chalk = require('chalk')

const TEMPLATES_DIR = path.join(__dirname, '../templates')

/**
 * 生成项目
 */
async function generateProject(options) {
  const { projectName, targetDir, useDefaults } = options

  // 检查目录是否已存在
  if (await exists(targetDir)) {
    const files = await require('fs-extra').readdir(targetDir)
    if (files.length > 0) {
      throw new Error('目标目录已存在且不为空')
    }
  }

  // 交互式问答或使用默认配置
  let answers
  if (useDefaults) {
    answers = {
      projectName,
      vueVersion: 'vue3',
      uiFramework: 'uni-ui',
      features: [],
      enableTypescript: false,
      enableClaude: true
    }
  } else {
    answers = await askQuestions({ projectName })
  }
  const templateData = createTemplateData(answers)

  console.log(chalk.gray('\n📦 正在生成项目...'))

  // 创建基础项目结构
  await ensureDir(targetDir)

  // 渲染基础模板
  const baseTemplateDir = path.join(TEMPLATES_DIR, 'base')
  await renderTemplateDir(baseTemplateDir, templateData, targetDir)

  // 复制 Claude 配置
  if (answers.enableClaude) {
    console.log(chalk.gray('🤖 添加 Claude Code 配置...'))
    const claudeTemplateDir = path.join(TEMPLATES_DIR, 'claude')
    await renderTemplateDir(claudeTemplateDir, templateData, path.join(targetDir, '.claude'))
  }

  // 根据选择的功能模块添加页面
  if (answers.features && answers.features.length > 0) {
    console.log(chalk.gray('📄 添加功能模块...'))
    for (const feature of answers.features) {
      await addFeatureModule(feature, templateData, targetDir)
    }
  }

  console.log(chalk.green(`\n✓ 项目 "${answers.projectName}" 创建成功`))
  return { answers, targetDir }
}

/**
 * 添加功能模块
 */
async function addFeatureModule(feature, data, targetDir) {
  const featureDir = path.join(TEMPLATES_DIR, 'modules', feature)
  const featureExists = await exists(featureDir)

  if (!featureExists) {
    console.log(chalk.yellow(`  ⚠ 模块 "${feature}" 模板不存在，跳过`))
    return
  }

  await renderTemplateDir(featureDir, data, targetDir)
}

module.exports = { generateProject, addFeatureModule }
