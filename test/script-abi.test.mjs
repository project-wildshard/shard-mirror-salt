// WASM-HOST H13 (R2-09): every decision row ships on ABI v2, and its AssemblyScript source still compiles and admits under
// ABI v1 and v2 alike until v1 leaves, so the port changes the host under the script and never the script.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compileDecisionScripts } from '@wildshard/sdk/buildDecisionScripts';
import { SCRIPT_V1_REFERENCE_KINDS } from '@wildshard/format/decisionScripts';
import { PANS_DECISIONS } from '../src/generators/pans.ts';
import { CANYON_DECISIONS } from '../src/generators/canyon.ts';

const ROWS = [...PANS_DECISIONS, ...CANYON_DECISIONS];

/** Each row's own alias targets, numbered: the names it binds, standing in for the shard's catalogues.
 *  @param {Readonly<Record<string, unknown>>} row @returns {Record<string, ReadonlyMap<string, number>>} */
function ownRegistries(row) {
  return Object.fromEntries(SCRIPT_V1_REFERENCE_KINDS.flatMap(kind => {
    const aliases = row[kind];
    if (aliases === undefined || aliases === null || typeof aliases !== 'object') return [];
    return [[kind, new Map([...new Set(Object.values(/** @type {Record<string, string>} */ (aliases)))].map((target, index) => [target, index + 1]))]];
  }));
}

test('every decision row ships on ABI v2', () => {
  assert.deepEqual(ROWS.map(row => `${row.id} ${row.abi}`), ROWS.map(row => `${row.id} 2.0`));
});

for (const row of ROWS) for (const abi of ['1.0', '2.0']) test(`${row.id} admits under ABI ${abi}`, async () => {
  const authored = new Map([[row.source, readFileSync(`src/${row.source}`, 'utf8')]]);
  const built = await compileDecisionScripts([{ ...row, abi }], ownRegistries(row), authored, { asLineCeiling: 10_000 });
  assert.deepEqual(built.blobs.map(blob => blob.script?.abi), [abi === '2.0' ? 2 : 1]);
});
