const { questions } = require('../src/questions')

describe('Questions', () => {
  test('should have all required questions', () => {
    const questionNames = questions.map(q => q.name)
    expect(questionNames).toContain('projectName')
    expect(questionNames).toContain('vueVersion')
    expect(questionNames).toContain('features')
    expect(questionNames).toContain('enableClaude')
  })

  test('projectName should have validation', () => {
    const projectNameQ = questions.find(q => q.name === 'projectName')
    expect(projectNameQ.validate('')).toBe('项目名称不能为空')
    expect(projectNameQ.validate('valid')).toBe(true)
  })
})
