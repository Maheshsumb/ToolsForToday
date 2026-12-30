import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeCredentials } from './credential-inspection.ts';

test('summarizes only active manifest declarations', () => {
  const result = summarizeCredentials({ validation_state: 'Valid', active_manifest: 'active', manifests: {
    active: { claim_generator_info: [{ name: 'Example' }], assertions: [{ data: { actions: [{ digitalSourceType: 'trainedAlgorithmicMedia' }] } }] },
    other: { claim_generator: 'Other' },
  } });
  assert.deepEqual(result, { state: 'valid', generators: ['Example'], digitalSourceTypes: ['trainedAlgorithmicMedia'] });
});

test('does not infer validity from a manifest or a generator', () => {
  assert.equal(summarizeCredentials({ active_manifest: 'a', manifests: { a: { claim_generator: 'Example' } } }).state, 'unavailable');
  assert.equal(summarizeCredentials({ validation_state: 'Invalid' }).state, 'invalid');
});

test('bounds untrusted declaration text and deduplicates it', () => {
  const result = summarizeCredentials({ validation_state: 'Valid', active_manifest: 'a', manifests: {
    a: { claim_generator_info: [{ name: 'Example\u0000' }, { name: 'Example' }, { name: 'x'.repeat(500) }] },
  } });
  assert.equal(result.generators.length, 2);
  assert.equal(result.generators[1].length, 240);
});
