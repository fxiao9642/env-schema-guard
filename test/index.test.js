import assert from 'node:assert/strict';
import test from 'node:test';

import {
  generateTypeDefinitions,
  scanTextForSecrets,
  validateEnvAgainstSchema,
} from '../src/index.js';

test('validateEnvAgainstSchema catches missing, empty, invalid types, and extra keys', () => {
  const schema = `
# @type(port)
PORT=3000
# @type(url)
API_BASE_URL=https://api.example.com
# @optional
DEBUG_MODE=false
DATABASE_URL=postgres://localhost/app
`;
  const env = `
PORT=99999
API_BASE_URL=https://prod.example.com
DATABASE_URL=
UNDOCUMENTED_FLAG=1
`;
  const result = validateEnvAgainstSchema(schema, env);
  assert.equal(result.ok, false);
  assert.deepEqual(result.missing, []);
  assert.deepEqual(result.empty, ['DATABASE_URL']);
  assert.deepEqual(result.invalidTypes, ['PORT (expected port)']);
  assert.deepEqual(result.extra, ['UNDOCUMENTED_FLAG']);
});

test('scanTextForSecrets detects leaked tokens without false positives', () => {
  const fakeLeak = `TOKEN=ghp_${'a'.repeat(36)}\nSAFE=hello_world\n`;
  const findings = scanTextForSecrets(fakeLeak);
  assert.equal(findings.length, 1);
  assert.equal(findings[0].rule, 'GitHub Classic PAT');
  assert.equal(findings[0].line, 1);
});

test('generateTypeDefinitions emits ProcessEnv interface', () => {
  const schema = 'API_KEY=demo\n# @optional\nLOG_LEVEL=info\n';
  const dts = generateTypeDefinitions(schema);
  assert.match(dts, /API_KEY: string;/);
  assert.match(dts, /LOG_LEVEL\?: string;/);
});
