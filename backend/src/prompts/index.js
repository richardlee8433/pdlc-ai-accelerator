const acceptanceCriteria = require('./acceptanceCriteria')
const testCases = require('./testCases')
const compliance = require('./compliance')
const definitionOfDone = require('./definitionOfDone')

const PANEL_PROMPTS = {
  acceptance_criteria: acceptanceCriteria,
  test_cases: testCases,
  compliance: compliance,
  definition_of_done: definitionOfDone,
}

const VALID_PANELS = Object.keys(PANEL_PROMPTS)
const VALID_INDUSTRIES = ['generic', 'banking', 'healthcare']

function getPrompt(panel, industry) {
  if (!VALID_PANELS.includes(panel)) throw new Error(`Invalid panel: ${panel}`)
  if (!VALID_INDUSTRIES.includes(industry)) throw new Error(`Invalid industry: ${industry}`)
  return PANEL_PROMPTS[panel].getSystemPrompt(industry)
}

module.exports = { getPrompt, VALID_PANELS, VALID_INDUSTRIES }
