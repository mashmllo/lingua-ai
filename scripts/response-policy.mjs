/**
 * Phase 1 teaching model of REQUIREMENTS.md response contract v0.1.
 * This only decides whether input is eligible for a later evaluator.
 * It never determines correctness, diagnosis or clinical severity.
 */
export function evaluationEligibility(response) {
  if (!response || typeof response !== 'object') {
    throw new TypeError('A response object is required.');
  }
  const { input, recognition, skipped } = response;
  if (typeof skipped !== 'boolean' || !input ||
      !['text', 'speech', 'selection'].includes(input.mode)) {
    throw new TypeError('Provide skipped and a supported input mode.');
  }
  if (input.mode === 'speech') {
    if (input.value !== null || !recognition ||
        !['confirmed', 'uncertain', 'failed'].includes(recognition.status) ||
        !(recognition.transcript === null || typeof recognition.transcript === 'string') ||
        typeof recognition.providerVersion !== 'string' || !recognition.providerVersion.trim()) {
      throw new TypeError('Speech requires null input.value and versioned recognition metadata.');
    }
  } else if (recognition !== null ||
             !(input.value === null || typeof input.value === 'string')) {
    throw new TypeError('Text/selection requires a string or null value and null recognition.');
  }

  if (skipped) return { status: 'not_evaluated', reason: 'user_skipped' };
  if (input.mode === 'speech' && recognition.status !== 'confirmed') {
    return { status: 'uncertain', reason: 'recognition_needs_confirmation' };
  }
  const value = input.mode === 'speech' ? recognition.transcript : input.value;
  if (value === null || !value.trim()) {
    return { status: 'not_evaluated', reason: 'no_response' };
  }
  return { status: 'ready_for_evaluation', reason: 'explicit_input_available' };
}
