import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { classify, composeAck, MARKER } from './pioneros-acuse.mjs';

const UNASSIGNED = { owner: 'POLICY_REQUIRED', backup: 'POLICY_REQUIRED', sla_hours: 72 };
const ASSIGNED = { owner: 'Forja', backup: 'Strategos', sla_hours: 168 };
const base = { number: 200, title: '[PIONERO · RECLAMO] PIO-002 — x', labels: [], createdAt: '2026-12-03T10:00:00Z' };

test('classify by title prefix or label; anything else is not a Pioneros issue', () => {
  assert.equal(classify('[PIONERO · RECLAMO] PIO-1').kind, 'reclamo');
  assert.equal(classify('  [PIONERO · FRUTO] PIO-REC-3').kind, 'fruto');
  assert.equal(classify('[OFERTA] cómputo').kind, 'oferta');
  assert.equal(classify('[MEJORA] algo').kind, 'mejora');
  assert.equal(classify('cualquier cosa', ['propuesta-mejora']).kind, 'mejora');
  assert.equal(classify('Bug en Q32'), null);
  assert.equal(classify('x [OFERTA]'), null, 'prefix only, not substring');
  assert.equal(classify(undefined, 'pionero-fruto'), null, 'labels must be an array');
});

test('receipt confirms reception only and never promises a deadline while unassigned', () => {
  const b = composeAck(base, UNASSIGNED);
  assert.ok(b.startsWith(MARKER));
  assert.match(b, /PIO-REC-200/);
  assert.match(b, /solo confirma que el mensaje llegó/);
  assert.match(b, /no te prometemos plazo/);
  assert.doesNotMatch(b, /72 h/);
  assert.match(b, /https:\/\/github\.com\/Quebranto\/Proyecto-Rudis\/blob\/main\/pioneros\/AVISO\.md/);
});

test('assigned owner: names owner, backup and target hours', () => {
  const b = composeAck(base, ASSIGNED);
  assert.match(b, /Revisión: Forja, suplente Strategos\. Plazo objetivo .* 168 h/);
  const nob = composeAck(base, { ...ASSIGNED, backup: 'POLICY_REQUIRED' });
  assert.match(nob, /Revisión: Forja\. Plazo/);
});

test('mejora: reasoned disposition for anyone, proposing is not voting; no PIO-REC', () => {
  const b = composeAck({ ...base, title: '[MEJORA] x' }, UNASSIGNED);
  assert.match(b, /disposición razonada/);
  assert.match(b, /Proponer no es votar/);
  assert.doesNotMatch(b, /PIO-REC/);
});

test('untrusted title text is never echoed into the receipt', () => {
  const evil = '[OFERTA] @everyone <img src=x onerror=alert(1)> ![x](http://evil)';
  const b = composeAck({ ...base, title: evil }, UNASSIGNED);
  assert.ok(b);
  assert.doesNotMatch(b, /everyone|onerror|evil/);
});

test('unreadable input yields no receipt', () => {
  for (const [args, why] of [
    [{ ...base, number: 0 }, 'number 0'],
    [{ ...base, number: NaN }, 'number NaN'],
    [{ ...base, number: 2.5 }, 'fractional number'],
    [{ ...base, createdAt: '2026-12-03' }, 'date without time'],
    [{ ...base, createdAt: '2026-02-30T10:00:00Z' }, 'impossible date'],
    [{ ...base, createdAt: undefined }, 'missing createdAt'],
    [{ ...base, repo: 'a/b/c' }, 'bad repo'],
    [{ ...base, repo: 'x/y) [z](http://e' }, 'markdown in repo'],
  ]) assert.equal(composeAck(args, UNASSIGNED), null, why);
  assert.equal(composeAck(base, null), null, 'no ack config');
});

test('the live lista-viva.json ack config produces a receipt', () => {
  const doc = JSON.parse(readFileSync(new URL('../pioneros/lista-viva.json', import.meta.url), 'utf8'));
  assert.ok(composeAck(base, doc.ack));
});

test('workflow: least privilege, pinned checkout, no untrusted ${{ }} inside run:', () => {
  const wf = readFileSync(new URL('../.github/workflows/pioneros-acuse.yml', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  assert.match(wf, /^permissions:\n {2}contents: read\n {2}issues: write\n\n/m, 'exactly contents:read + issues:write');
  assert.equal((wf.match(/^\s*permissions:/gm) || []).length, 1, 'no job-level permission override');
  assert.match(wf, /types: \[opened\]/);
  assert.doesNotMatch(wf, /pull_request_target|workflow_run/);
  for (const m of wf.matchAll(/uses: ([^\s#]+)/g)) assert.match(m[1], /@[0-9a-f]{40}$/, `${m[1]} pinned by SHA`);
  const runs = [...wf.matchAll(/run: \|\n((?: {10}.*\n?)+)/g)].map((m) => m[1]).join('\n');
  assert.ok(runs.length > 0);
  assert.doesNotMatch(runs, /\$\{\{/, 'expressions only via env:, never inline in shell');
  assert.match(
    wf,
    /\.user\.login == "github-actions\[bot\]" and \(\.body \| startswith\("<!-- pioneros-acuse:v1 -->"\)\)/,
    'only a receipt marker authored by the workflow bot suppresses a new receipt',
  );
  assert.doesNotMatch(
    wf,
    /select\(\.body \| startswith\("<!-- pioneros-acuse:v1 -->"\)\)/,
    'an untrusted marker by itself must never suppress the institutional receipt',
  );
});

test('retirada: classified by prefix or label; no PIO-REC; withdrawal needs no reason', () => {
  assert.equal(classify('[RETIRADA] x').kind, 'retirada');
  assert.equal(classify('otra cosa', ['retirada-reclamacion']).kind, 'retirada');
  assert.equal(classify('[BORRADO] mi nombre').kind, 'retirada', 'AVISO §3 title is the same channel');
  assert.equal(classify('[ERASURE] my name').kind, 'retirada');
  assert.equal(classify('otra cosa', ['']), null, 'an empty label matches nothing');
  assert.equal(classify('otra cosa', [null]), null);
  const r = composeAck({ number: 9, title: '[RETIRADA] x', labels: [], createdAt: '2026-12-05T12:00:00Z' }, {});
  assert.match(r, /retirada o reclamación/);
  assert.match(r, /no necesita motivos/);
  assert.doesNotMatch(r, /PIO-REC/);
});
