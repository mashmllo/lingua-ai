import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { evaluationEligibility } from '../scripts/response-policy.mjs';

const cases = JSON.parse(await readFile(
  new URL('../data/synthetic/response-cases.json', import.meta.url), 'utf8',
));
for (const example of cases) {
  test(example.id, () => {
    assert.deepEqual(evaluationEligibility(example.response), example.expected);
  });
}

test('even a plausible matching transcript is deferred when uncertain', () => {
  const response = structuredClone(cases[1].response);
  response.recognition.transcript = 'cup';
  assert.equal(evaluationEligibility(response).status, 'uncertain');
});

test('a confirmed but empty transcript is not eligible for grading', () => {
  const response = structuredClone(cases[3].response);
  response.recognition.transcript = ' ';
  assert.equal(evaluationEligibility(response).status, 'not_evaluated');
});

test('skipping uncertain speech respects user choice', () => {
  const response = structuredClone(cases[1].response);
  response.skipped = true;
  assert.deepEqual(evaluationEligibility(response), { status: 'not_evaluated', reason: 'user_skipped' });
});

test('reject malformed input rather than treating it as a user error', () => {
  for (const response of [null, {},
    { input: { mode: 'video', value: null }, recognition: null, skipped: false },
    { input: { mode: 'text', value: 42 }, recognition: null, skipped: false },
    { input: { mode: 'speech', value: null }, recognition: null, skipped: false },
  ]) assert.throws(() => evaluationEligibility(response), TypeError);
});

test('recognition provenance and supported status are required', () => {
  const response = structuredClone(cases[3].response);
  response.recognition.providerVersion = '';
  assert.throws(() => evaluationEligibility(response), TypeError);
  response.recognition.providerVersion = 'fictional-v1';
  response.recognition.status = 'probably_right';
  assert.throws(() => evaluationEligibility(response), TypeError);
});

test('typed input must not silently carry recognizer output', () => {
  const response = structuredClone(cases[0].response);
  response.recognition = cases[3].response.recognition;
  assert.throws(() => evaluationEligibility(response), TypeError);
});
