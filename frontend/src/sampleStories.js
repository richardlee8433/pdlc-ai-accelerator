export const SAMPLE_STORIES = {
  banking: `As a Tier-1 retail banking customer, I want to set up a recurring international wire transfer to a beneficiary in the EU so that I can pay my child's university tuition on a fixed schedule without manually re-entering details each month.

Acceptance: Customer must be SCA-authenticated, beneficiary must be pre-approved per AML, daily and monthly limits enforced, FX rate locked at execution, full audit trail captured.`,
  healthcare: `As an outpatient clinician, I want to view a patient's consolidated medication list — including pharmacy fills and self-reported OTC drugs — so that I can detect interaction risks before prescribing.

Acceptance: HIPAA-compliant access logged, data refreshed from pharmacy partners every 4h, alerts surface for known interactions and duplicates.`,
  generic: `As a customer, I want to save my shipping address during checkout so that I can reuse it on future orders without retyping.

Acceptance: Address validated, customer can mark one address as default, edit and delete supported, GDPR-compliant data handling.`,
}
