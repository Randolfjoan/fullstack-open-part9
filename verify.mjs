#!/usr/bin/env node
/**
 * LOCAL VERIFIER for the Full Stack Open part 9 (TypeScript) exercises.
 *
 * It runs, for every module of this repository:
 *   - npm install (skipped when node_modules already exists)
 *   - npm run lint   (ESLint, zero warnings tolerated)
 *   - npm run build  (tsc, type check)
 * and then executes the OFFICIAL autograding suites that ship with the
 * course (tests/healthapp-tests, tests/patientor-api-tests,
 * tests/patientor-tests) against the servers started here, plus a smoke
 * check for the flight diaries backend.
 *
 * Exit code 0 means: every module lints, compiles and passes the official
 * suites. This verifier is LOCAL: it does not depend on any CI provider and
 * it does not need the GitHub Actions workflows of the course to be green.
 *
 * Usage: node verify.mjs
 */
import { spawn, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const isWindows = process.platform === 'win32';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const results = [];
let failed = 0;

const record = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  if (!ok) {
    failed += 1;
  }
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` - ${detail}` : ''}`);
};

const npm = (args, cwd) =>
  spawnSync(isWindows ? 'npm.cmd' : 'npm', args, {
    cwd,
    stdio: 'inherit',
    shell: isWindows,
  });

const MODULES = [
  { dir: 'healthapp', label: 'healthapp (9.1-9.7)' },
  { dir: 'courseinfo', label: 'courseinfo (9.15-9.16)' },
  { dir: join('patientor', 'backend'), label: 'patientor/backend (9.8-9.14, 9.21, 9.23, 9.27)' },
  { dir: join('patientor', 'frontend'), label: 'patientor/frontend (9.22, 9.24-9.26, 9.28-9.30)' },
  { dir: join('flightdiaries', 'backend'), label: 'flightdiaries/backend (API for 9.17-9.20)' },
  { dir: join('flightdiaries', 'frontend'), label: 'flightdiaries/frontend (9.17-9.20)' },
];

const servers = [];

const startServer = (label, cwd, command, args, env = {}) => {
  const child = spawn(command, args, {
    cwd,
    env: { ...process.env, ...env },
    stdio: 'ignore',
    shell: isWindows,
  });
  servers.push({ label, child });
  console.log(`      started ${label}`);
};

const stopServers = () => {
  for (const { child } of servers) {
    try {
      child.kill();
    } catch {
      // already gone
    }
  }
};

const waitForPort = async (port, timeoutMs = 60000) => {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`http://localhost:${port}/`, { redirect: 'manual' });
      if (response.status < 500) {
        return true;
      }
    } catch {
      // not up yet
    }
    await sleep(500);
  }
  return false;
};

const check = async (name, fn) => {
  try {
    const detail = await fn();
    record(name, true, detail ?? '');
  } catch (error) {
    record(name, false, error instanceof Error ? error.message : String(error));
  }
};

console.log('== build and lint every module ==');
for (const { dir, label } of MODULES) {
  const cwd = join(root, dir);
  if (!existsSync(join(cwd, 'node_modules'))) {
    const install = npm(['install', '--legacy-peer-deps', '--no-fund', '--no-audit'], cwd);
    record(`${label}: npm install`, install.status === 0);
  }
  const lint = npm(['run', 'lint'], cwd);
  record(`${label}: lint`, lint.status === 0);
  const build = npm(['run', 'build'], cwd);
  record(`${label}: build (tsc)`, build.status === 0);
}

console.log('\n== start the servers ==');

// Port 3000 is the official port of the healthapp suite. If another service
// of this machine already owns it, the suite runs against 3010 and the
// deviation is reported explicitly instead of being hidden.
const portState = async (port) => {
  try {
    const response = await fetch(`http://localhost:${port}/hello`, {
      signal: AbortSignal.timeout(2000),
    });
    const body = await response.text();

    return body === 'Hello Full Stack!' ? 'ours' : 'busy';
  } catch {
    return 'free';
  }
};

const healthState = await portState(3000);
const healthPort = healthState === 'busy' ? 3010 : 3000;

if (healthState === 'busy') {
  console.log(`      NOTE: port 3000 is owned by another service -> healthapp on :${healthPort}`);
  record('healthapp port deviation declared', true, `3000 busy, using :${healthPort}`);
}

startServer(
  `healthapp (:${healthPort})`,
  join(root, 'healthapp'),
  'node',
  ['dist/index.js'],
  { PORT: String(healthPort) },
);
startServer(
  'patientor backend (:3001)',
  join(root, 'patientor', 'backend'),
  'node',
  ['dist/index.js'],
  { PORT: '3001' },
);
startServer(
  'patientor frontend (:5173)',
  join(root, 'patientor', 'frontend'),
  'npx',
  ['vite', 'preview', '--port', '5173'],
);
startServer(
  'flightdiaries backend (:3002)',
  join(root, 'flightdiaries', 'backend'),
  'node',
  ['dist/index.js'],
  { PORT: '3002' },
);

const upHealth = await waitForPort(healthPort);
const up3001 = await waitForPort(3001);
const up5173 = await waitForPort(5173);
const up3002 = await waitForPort(3002);
record(
  `servers listening on ${healthPort}/3001/5173/3002`,
  upHealth && up3001 && up5173 && up3002,
);

console.log('\n== official autograding suites ==');
const SUITES = [
  { dir: join('tests', 'healthapp-tests'), label: 'official healthapp-tests' },
  { dir: join('tests', 'patientor-api-tests'), label: 'official patientor-api-tests' },
  { dir: join('tests', 'patientor-tests'), label: 'official patientor-tests (e2e)' },
];

for (const { dir, label } of SUITES) {
  const cwd = join(root, dir);
  if (!existsSync(join(cwd, 'node_modules'))) {
    npm(['install', '--no-fund', '--no-audit'], cwd);
  }
  const suite = spawnSync(
    isWindows ? 'npx.cmd' : 'npx',
    ['playwright', 'test', '--reporter=line'],
    {
      cwd,
      stdio: 'inherit',
      shell: isWindows,
      env: { ...process.env, HEALTHAPP_BASE_URL: `http://localhost:${healthPort}` },
    },
  );
  record(label, suite.status === 0);
}

console.log('\n== flight diaries smoke check (no official suite ships for it) ==');
await check('flightdiaries GET /ping returns pong', async () => {
  const response = await fetch('http://localhost:3002/ping');
  const body = await response.text();
  if (body !== 'pong') {
    throw new Error(`expected pong, got "${body}"`);
  }
  return 'pong';
});

await check('flightdiaries GET /api/diaries returns a non-empty array', async () => {
  const response = await fetch('http://localhost:3002/api/diaries');
  const body = await response.json();
  if (!Array.isArray(body) || body.length === 0) {
    throw new Error('expected a non-empty array');
  }
  return `${body.length} entries`;
});

await check('flightdiaries POST /api/diaries validates with zod (400 on bad body)', async () => {
  const response = await fetch('http://localhost:3002/api/diaries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date: 'not-a-date', weather: 'sunny', visibility: 'great' }),
  });
  if (response.status !== 400) {
    throw new Error(`expected 400, got ${response.status}`);
  }
  const body = await response.json();
  if (!body.error) {
    throw new Error('expected an error payload');
  }
  return '400 with error payload';
});

await check('flightdiaries POST /api/diaries creates an entry (201)', async () => {
  const response = await fetch('http://localhost:3002/api/diaries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      date: '2026-06-01',
      weather: 'sunny',
      visibility: 'great',
      comment: 'created by the local verifier',
    }),
  });
  if (response.status !== 201) {
    throw new Error(`expected 201, got ${response.status}`);
  }
  const body = await response.json();
  if (typeof body.id !== 'number') {
    throw new Error('expected a numeric id');
  }
  return `id ${body.id}`;
});

stopServers();

console.log('\n== summary ==');
for (const { name, ok, detail } of results) {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ` (${detail})` : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} checks passed`);

if (failed > 0) {
  console.error(`\nLOCAL VERIFIER FAILED: ${failed} check(s) did not pass`);
  process.exit(1);
}

console.log('\nLOCAL VERIFIER PASSED');
process.exit(0);
