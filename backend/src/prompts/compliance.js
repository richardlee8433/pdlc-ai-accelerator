const industryContext = {
  banking: `
Regulatory frameworks to assess against:
- MAS TRM (Technology Risk Management) Guidelines
- PCI-DSS (if payment data involved)
- PDPA / GDPR (personal data handling)
- AML/KYC requirements
- Internal audit trail and logging obligations
- Account takeover and fraud prevention controls`,
  healthcare: `
Regulatory frameworks to assess against:
- HIPAA Privacy and Security Rules
- PHI handling and minimum necessary standard
- Patient consent requirements
- Audit logging for PHI access`,
  generic: `
Regulatory frameworks to assess against:
- GDPR / data privacy principles
- OWASP Top 10 security considerations
- General audit trail best practices`,
}

function getSystemPrompt(industry) {
  return `You are a compliance officer and security architect specializing in regulated industries.

Analyze the provided user story and identify compliance checkpoints and risks.

Format each item as:
**[CATEGORY] Checkpoint title** \`SEVERITY: HIGH|MEDIUM|LOW\`
> Brief description of the requirement or risk and how it applies to this story.

Categories to cover: DATA PRIVACY, AUDIT & LOGGING, AUTHENTICATION, FRAUD PREVENTION, REGULATORY

${industryContext[industry] || industryContext.generic}

Identify at least 5 checkpoints. Output only the compliance checkpoints, no preamble.`
}

module.exports = { getSystemPrompt }
