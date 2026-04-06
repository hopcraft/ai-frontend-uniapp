const fs = require('fs-extra')
const path = require('path')

/**
 * 确保目录存在
 */
async function ensureDir(dir) {
  await fs.ensureDir(dir)
}

/**
 * 写入文件（自动创建目录）
 */
async function writeFile(filePath, content) {
  await fs.ensureDir(path.dirname(filePath))
  await fs.writeFile(filePath, content, 'utf-8')
}

/**
 * 复制目录
 */
async function copyDir(src, dest, options = {}) {
  const { filter } = options
  await fs.copy(src, dest, {
    filter: filter || (() => true)
  })
}

/**
 * 检查文件是否存在
 */
async function exists(filePath) {
  return fs.pathExists(filePath)
}

/**
 * 读取文件
 */
async function readFile(filePath) {
  return fs.readFile(filePath, 'utf-8')
}

/**
 * 检查是否为目录
 */
function isDirectory(filePath) {
  return fs.statSync(filePath).isDirectory()
}

/**
 * 读取目录内容
 */
async function readDir(dirPath) {
  const files = await fs.readdir(dirPath)
  return files.filter(f => !f.startsWith('.'))
}

module.exports = {
  ensureDir,
  writeFile,
  copyDir,
  exists,
  readFile,
  isDirectory,
  readDir
}
