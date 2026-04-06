const file = require('../src/utils/file')
const path = require('path')
const os = require('os')
const fs = require('fs-extra')

const TEST_DIR = path.join(os.tmpdir(), 'file-test-' + Date.now())

describe('File Utils', () => {
  beforeAll(async () => {
    await file.ensureDir(TEST_DIR)
  })

  afterAll(async () => {
    await fs.remove(TEST_DIR)
  })

  test('ensureDir should create directory', async () => {
    const dir = path.join(TEST_DIR, 'test-dir')
    await file.ensureDir(dir)
    const exists = await file.exists(dir)
    expect(exists).toBe(true)
  })

  test('writeFile should create file with content', async () => {
    const filePath = path.join(TEST_DIR, 'test.txt')
    await file.writeFile(filePath, 'hello world')
    const content = await file.readFile(filePath)
    expect(content).toBe('hello world')
  })

  test('exists should return true for existing file', async () => {
    const filePath = path.join(TEST_DIR, 'exists-test.txt')
    await file.writeFile(filePath, 'test')
    const exists = await file.exists(filePath)
    expect(exists).toBe(true)
  })

  test('exists should return false for non-existing file', async () => {
    const filePath = path.join(TEST_DIR, 'non-existing.txt')
    const exists = await file.exists(filePath)
    expect(exists).toBe(false)
  })
})
