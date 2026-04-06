const { generateProject, addFeatureModule } = require('../src/generator')
const path = require('path')
const os = require('os')
const fs = require('fs-extra')

const TEST_DIR = path.join(os.tmpdir(), 'generator-test-' + Date.now())

describe('Generator', () => {
  beforeAll(async () => {
    await fs.ensureDir(TEST_DIR)
  })

  afterAll(async () => {
    await fs.remove(TEST_DIR)
  })

  test('addFeatureModule should skip non-existent module', async () => {
    const targetDir = path.join(TEST_DIR, 'test-feature')
    await fs.ensureDir(targetDir)

    // 不应该抛出错误
    await expect(
      addFeatureModule('non-existent', {}, targetDir)
    ).resolves.not.toThrow()
  })
})
