#!/usr/bin/env node
/**
 * @fileoverview env-schema-guard 命令行入口。
 */

import fs from 'node:fs';
import process from 'node:process';
import {
  generateTypeDefinitions,
  scanTextForSecrets,
  validateEnvFiles,
} from '../src/index.js';

const [command, ...args] = process.argv.slice(2);

if (command === 'check') {
  const schemaPath = args[0] || '.env.example';
  const envPath = args[1] || '.env';
  const result = validateEnvFiles(schemaPath, envPath);
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.ok ? 0 : 1);
} else if (command === 'scan') {
  const targetPath = args[0];
  if (!targetPath) {
    console.error('Usage: env-schema-guard scan <file>');
    process.exit(2);
  }
  const findings = scanTextForSecrets(fs.readFileSync(targetPath, 'utf8'));
  console.log(JSON.stringify({file: targetPath, findings}, null, 2));
  process.exit(findings.length === 0 ? 0 : 1);
} else if (command === 'types') {
  const schemaPath = args[0] || '.env.example';
  const output = generateTypeDefinitions(fs.readFileSync(schemaPath, 'utf8'));
  process.stdout.write(output);
  process.exit(0);
} else {
  console.log(
    'Usage:\n' +
      '  env-schema-guard check [.env.example] [.env]\n' +
      '  env-schema-guard scan <file>\n' +
      '  env-schema-guard types [.env.example]',
  );
  process.exit(command ? 2 : 0);
}
