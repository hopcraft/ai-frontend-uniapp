const Mustache = require('mustache')
const path = require('path')
const { readFile, writeFile, readDir, isDirectory } = require('./file')

/**
 * 渲染单个模板文件
 */
async function renderTemplate(templatePath, data, outputPath) {
  const template = await readFile(templatePath)
  const rendered = Mustache.render(template, data)
  await writeFile(outputPath, rendered)
}

/**
 * 递归渲染整个模板目录
 */
async function renderTemplateDir(templateDir, data, outputDir) {
  const items = await readDir(templateDir)

  for (const item of items) {
    const srcPath = path.join(templateDir, item)
    const isDir = await isDirectory(srcPath)

    if (isDir) {
      const destPath = path.join(outputDir, item)
      await renderTemplateDir(srcPath, data, destPath)
    } else {
      let destFileName = item
      if (item.endsWith('.mustache')) {
        destFileName = item.replace('.mustache', '')
      }
      const destPath = path.join(outputDir, destFileName)
      await renderTemplate(srcPath, data, destPath)
    }
  }
}

/**
 * 根据用户答案创建模板数据
 */
function createTemplateData(answers) {
  return {
    projectName: answers.projectName,
    vueVersion: answers.vueVersion,
    isVue3: answers.vueVersion === 'vue3',
    isVue2: answers.vueVersion === 'vue2',
    uiFramework: answers.uiFramework,
    features: answers.features || [],
    hasUser: answers.features?.includes('user') || false,
    hasProduct: answers.features?.includes('product') || false,
    hasOrder: answers.features?.includes('order') || false,
    hasAddress: answers.features?.includes('address') || false,
    hasMessage: answers.features?.includes('message') || false,
    enableTypescript: answers.enableTypescript,
    enableClaude: answers.enableClaude
  }
}

module.exports = {
  renderTemplate,
  renderTemplateDir,
  createTemplateData
}
