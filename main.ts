// Evaluate every formula cell using the supplied tiny-spreadsheet evaluator.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { evaluateWorkbook } from './sheet.mjs';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const id of readdirSync(inputDir).sort()) {
  const workbookPath = join(inputDir, id, 'workbook.txt');
  const workbook = readFileSync(workbookPath, 'utf8');
  const answers = evaluateWorkbook(workbook);
  const instanceOutput = join(outputDir, id);
  mkdirSync(instanceOutput, { recursive: true });
  const lines = answers.map(([ref, value]) => `${ref}\t${value}\n`).join('');
  writeFileSync(join(instanceOutput, 'values.txt'), lines);
}
