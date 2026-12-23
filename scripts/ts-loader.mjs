/**
 * Node 로 src/lib/*.ts 를 그대로 불러오기 위한 작은 로더.
 * Next/TypeScript 는 확장자 없는 상대 import('./time')를 알지만 Node ESM 은 모른다.
 */
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve as resolvePath } from 'node:path';

export async function resolve(specifier, context, nextResolve) {
  if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith('file:')) {
    const base = dirname(fileURLToPath(context.parentURL));
    const candidate = resolvePath(base, specifier);
    for (const ext of ['.ts', '.tsx', '/index.ts']) {
      if (existsSync(candidate + ext)) {
        return { url: pathToFileURL(candidate + ext).href, shortCircuit: true };
      }
    }
  }
  return nextResolve(specifier, context);
}
