const { generateProject } = require('./generator')

async function createProject(options) {
  return generateProject(options)
}

module.exports = { createProject }
