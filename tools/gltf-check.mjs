/**
 * tools/gltf-check.mjs
 * Valida um GLB/glTF antes de entrar no produto. O validator é o mesmo do
 * Khronos; erro = arquivo não entra. Aviso = revisar, mas pode passar.
 *
 * Uso:
 *   node tools/gltf-check.mjs caminho/arquivo.glb
 */
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import validator from 'gltf-validator';

const file = process.argv[2];
if (!file) {
  console.log('uso: node tools/gltf-check.mjs <arquivo.glb|arquivo.gltf>');
  process.exit(0);
}

const bytes = new Uint8Array(readFileSync(file));
const report = await validator.validateBytes(bytes, {
  uri: basename(file),
  maxIssues: 200
});

const labels = ['erro', 'aviso', 'info', 'dica'];
let errors = 0;
let warnings = 0;

for (const issue of report.issues.messages) {
  const label = labels[issue.severity] || 'info';
  if (issue.severity === 0) errors += 1;
  if (issue.severity === 1) warnings += 1;
  console.log(`${label.toUpperCase()} [${issue.code}] ${issue.pointer || ''} ${issue.message}`);
}

const info = report.info;
console.log(
  `gltf: ${info.version || '?'} · ${info.drawCallCount ?? '?'} draw calls · ${info.totalVertexCount ?? '?'} vértices · ${info.totalTriangleCount ?? '?'} triângulos · ${errors} erro(s), ${warnings} aviso(s).`
);

process.exitCode = errors ? 1 : 0;
