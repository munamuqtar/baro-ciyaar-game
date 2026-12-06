// Load the app's TypeScript data files from a Node script (no build step):
// each file is transpiled on the fly. Supports "@/…" imports and folders (index.ts).
// Only for plain data/logic files — not for files that import React Native.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

const cache = new Map();

export function loadTs(file) {
  if (cache.has(file)) return cache.get(file).exports;
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const mod = { exports: {} };
  cache.set(file, mod);
  const req = (spec) => {
    const base = spec.startsWith('@/') ? join(root, spec.slice(2)) : resolve(dirname(file), spec);
    if (base.endsWith('.ts')) return loadTs(base);
    return loadTs(existsSync(`${base}.ts`) ? `${base}.ts` : join(base, 'index.ts'));
  };
  new Function('require', 'module', 'exports', outputText)(req, mod, mod.exports);
  return mod.exports;
}
