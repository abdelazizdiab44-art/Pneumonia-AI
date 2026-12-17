import { cp, mkdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'esbuild';

const publicDirectory = resolve('public');
await stat(resolve(publicDirectory, 'pneumonia_detection_model.tflite'));
const vendor = resolve(publicDirectory, 'vendor');
await mkdir(vendor, { recursive: true });

await Promise.all([
  cp(resolve('node_modules/@litertjs/core/wasm'), resolve(vendor, 'wasm'), { recursive: true }),
  build({
    stdin: { contents: "export { loadLiteRt, loadAndCompile, Tensor } from '@litertjs/core';", resolveDir: process.cwd() },
    outfile: resolve(vendor, 'litert.mjs'),
    bundle: true,
    minify: true,
    format: 'esm',
    platform: 'browser',
    target: 'es2022',
  }),
]);
