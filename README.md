# env-schema-guard

[![CI](https://github.com/fxiao9642/env-schema-guard/actions/workflows/ci.yml/badge.svg)](https://github.com/fxiao9642/env-schema-guard/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Zero-dependency Node.js CLI & library for **`.env` schema validation**, **accidental secret leak scanning**, and **TypeScript `env.d.ts` generation**.

## Features

- **Schema Validation (`check`)**: Compares `.env` against `.env.example` with inline annotations (`# @type(port)`, `# @type(url)`, `# @type(number)`, `# @type(boolean)`, `# @optional`).
- **Secret Leak Scanner (`scan`)**: Flags accidentally committed GitHub PATs, OpenAI API keys, AWS keys, and private key blocks in pre-commit hooks or CI.
- **TypeScript Codegen (`types`)**: Generates strongly-typed `NodeJS.ProcessEnv` declarations directly from `.env.example`.

## Quick Start

```bash
npx env-schema-guard check .env.example .env
npx env-schema-guard scan config.txt
npx env-schema-guard types .env.example > env.d.ts
```

## Run Tests

```bash
npm test
```
