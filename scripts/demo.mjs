import { readFile } from 'node:fs/promises';
import { evaluationEligibility } from './response-policy.mjs';

const cases = JSON.parse(await readFile(
  new URL('../data/synthetic/response-cases.json', import.meta.url), 'utf8',
));
console.log('LINGUA Phase 1 — fictional inputs; eligibility only, no answer grading.');
for (const example of cases) {
  const result = evaluationEligibility(example.response);
  console.log(`${example.id}: ${result.status} (${result.reason})`);
}
