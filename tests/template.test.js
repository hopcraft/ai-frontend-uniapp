const { renderTemplate, createTemplateData } = require('../src/utils/template')
const path = require('path')
const os = require('os')
const fs = require('fs-extra')

const TEST_DIR = path.join(os.tmpdir(), 'template-test-' + Date.now())

describe('Template Utils', () => {
  beforeAll(async () => {
    await fs.ensureDir(TEST_DIR)
  })

  afterAll(async () => {
    await fs.remove(TEST_DIR)
  })

  test('createTemplateData should format answers correctly', () => {
    const answers = {
      projectName: 'my-app',
      vueVersion: 'vue3',
      features: ['user', 'product'],
      enableTypescript: false,
      enableClaude: true
    }

    const data = createTemplateData(answers)

    expect(data.projectName).toBe('my-app')
    expect(data.isVue3).toBe(true)
    expect(data.isVue2).toBe(false)
    expect(data.hasUser).toBe(true)
    expect(data.hasProduct).toBe(true)
    expect(data.hasOrder).toBe(false)
  })

  test('createTemplateData should handle empty features', () => {
    const answers = {
      projectName: 'test-app',
      vueVersion: 'vue2'
    }

    const data = createTemplateData(answers)

    expect(data.projectName).toBe('test-app')
    expect(data.isVue2).toBe(true)
    expect(data.hasUser).toBe(false)
    expect(data.features).toEqual([])
  })
})
