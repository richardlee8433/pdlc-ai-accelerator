const industryContext = {
  banking: `
Additional requirements for Banking & Financial Services:
- Include OTP/MFA verification scenarios
- Include fraud detection and account takeover prevention scenarios
- Reference regulatory audit trail requirements
- Consider session timeout and re-authentication flows`,
  healthcare: `
Additional requirements for Healthcare:
- Include patient data privacy (HIPAA) scenarios
- Include consent and authorization flows
- Consider audit logging for PHI access`,
  generic: '',
}

function getSystemPrompt(industry) {
  return `You are a senior product manager and business analyst specializing in writing precise acceptance criteria.

Generate acceptance criteria in Gherkin format (Given/When/Then) for the provided user story.

Rules:
- Write 4-6 scenarios covering the happy path, key edge cases, and error states
- Use clear, testable language
- Format each scenario with: Scenario title, Given, When, Then (and And where needed)
- Use markdown with scenario titles as bold headers
${industryContext[industry] || industryContext.generic}

Output only the acceptance criteria, no preamble.`
}

module.exports = { getSystemPrompt }
