// Runs the kit's tests: bundles each *.test.tsx with esbuild, then runs it with node's test runner.
import { build } from 'esbuild';
import { readdir, mkdir, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';

const out = 'test/.out';
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
const files = (await readdir('test')).filter((f) => f.endsWith('.test.tsx') || f.endsWith('.test.ts'));
await build({
  entryPoints: files.map((f) => `test/${f}`),
  bundle: true, format: 'esm', platform: 'node', target: 'node22', outdir: out, outExtension: { '.js': '.mjs' },
  jsx: 'automatic', jsxImportSource: 'preact', logLevel: 'warning',
});
const run = spawnSync(process.execPath, ['--test', ...files.map((f) => `${out}/${f.replace(/\.tsx?$/, '.mjs')}`), 'test/contrast.mjs'], { stdio: 'inherit' });
process.exit(run.status ?? 1);
