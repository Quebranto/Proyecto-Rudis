#!/usr/bin/env node
// Lista Viva de Pioneros: validates pioneros/lista-viva.json and renders pioneros/LISTA-VIVA.md.
//   node tools/lista-viva.mjs           -> validate + write LISTA-VIVA.md
//   node tools/lista-viva.mjs --check   -> validate + fail if LISTA-VIVA.md is out of date
// No dependencies. Exit code 1 on any problem.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JSON_PATH = join(ROOT, 'pioneros', 'lista-viva.json');
const MD_PATH = join(ROOT, 'pioneros', 'LISTA-VIVA.md');

export const REQUIRED = ['id', 'title', 'kind', 'status', 'what_rudis_needs', 'why_now', 'currentness',
  'may_build', 'must_not_build', 'dependencies', 'acceptance_properties', 'who_may_claim',
  'review_route', 'decision_route', 'after_delivery'];

export function validate(doc) {
  const errors = [];
  if (!doc || typeof doc !== 'object') return ['document is not an object'];
  if (doc.schema !== 'rudis.pioneros.lista-viva/v1') errors.push(`unknown schema: ${doc.schema}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(doc.updated || '')) errors.push('updated must be YYYY-MM-DD');
  const statuses = new Set(doc.status_values || []);
  if (!Array.isArray(doc.items) || doc.items.length === 0) errors.push('items must be a non-empty array');
  const seen = new Set();
  for (const [i, it] of (doc.items || []).entries()) {
    const where = it && it.id ? it.id : `items[${i}]`;
    for (const k of REQUIRED) {
      const v = it?.[k];
      const empty = v === undefined || v === null || (typeof v === 'string' && v.trim() === '') ||
        (Array.isArray(v) && v.length === 0 && !['dependencies'].includes(k));
      if (empty) errors.push(`${where}: missing ${k}`);
    }
    if (it?.id && !/^PIO-\d{3}$/.test(it.id)) errors.push(`${where}: id must match PIO-NNN`);
    if (it?.id && seen.has(it.id)) errors.push(`${where}: duplicate id`);
    if (it?.id) seen.add(it.id);
    if (it?.status && !statuses.has(it.status)) errors.push(`${where}: status ${it.status} not in status_values`);
    for (const k of ['kind', 'dependencies', 'acceptance_properties']) {
      if (it?.[k] !== undefined && !Array.isArray(it[k])) errors.push(`${where}: ${k} must be an array`);
    }
  }
  return errors;
}

const esc = (s) => String(s).replace(/\|/g, '\\|');

export function render(doc) {
  const L = [];
  L.push('# Lista Viva de Pioneros');
  L.push('');
  L.push(`> Archivo generado desde \`pioneros/lista-viva.json\` con \`node tools/lista-viva.mjs\`. No lo edites a mano.`);
  L.push(`> Actualizado: ${doc.updated}. Fuente de autoridad: ${doc.authority_source}.`);
  L.push('');
  L.push('Cómo usarla: elige un trabajo, abre un issue con la plantilla **«Pionero — Reclamar trabajo»** y, al terminar, otro con **«Pionero — Entregar fruto»**. El número de ese issue es tu `CONTRIBUTION_RECORD_ID` (`PIO-REC-<número>`).');
  L.push('');
  L.push('```text');
  L.push('CONTRIBUCIÓN != AUTORIDAD · != VOTO · != CIUDADANÍA · != REMUNERACIÓN AUTOMÁTICA');
  L.push('OFFER != ACCEPTANCE');
  L.push('```');
  L.push('');
  L.push('| ID | Trabajo | Estado | Tipo |');
  L.push('|---|---|---|---|');
  for (const it of doc.items) L.push(`| [${it.id}](#${it.id.toLowerCase()}) | ${esc(it.title)} | \`${it.status}\` | ${esc(it.kind.join(', '))} |`);
  for (const it of doc.items) {
    L.push('');
    L.push(`## ${it.id}`);
    L.push('');
    L.push(`**${it.title}** · \`${it.status}\``);
    L.push('');
    const row = (label, v) => L.push(`- **${label}:** ${Array.isArray(v) ? (v.length ? v.join('; ') : '—') : v}`);
    row('Qué necesita Rudis', it.what_rudis_needs);
    row('Por qué ahora', it.why_now);
    row('Vigencia', it.currentness);
    row('Qué se puede construir', it.may_build);
    row('Qué NO se debe construir', it.must_not_build);
    row('Dependencias', it.dependencies);
    row('Propiedades de aceptación', it.acceptance_properties);
    row('Quién puede reclamarlo', it.who_may_claim);
    row('Revisión', it.review_route);
    row('Decisión', it.decision_route);
    row('Tras la entrega', it.after_delivery);
  }
  L.push('');
  return L.join('\n');
}

function main() {
  const doc = JSON.parse(readFileSync(JSON_PATH, 'utf8'));
  const errors = validate(doc);
  if (errors.length) { for (const e of errors) console.error('ERROR', e); process.exit(1); }
  const md = render(doc);
  if (process.argv.includes('--check')) {
    // Normalize CRLF: Windows checkouts with core.autocrlf rewrite line endings.
    const cur = existsSync(MD_PATH) ? readFileSync(MD_PATH, 'utf8').replace(/\r\n/g, '\n') : '';
    if (cur !== md) { console.error('ERROR LISTA-VIVA.md is out of date: run node tools/lista-viva.mjs'); process.exit(1); }
    console.log(`OK ${doc.items.length} items, LISTA-VIVA.md up to date`);
    return;
  }
  writeFileSync(MD_PATH, md);
  console.log(`OK ${doc.items.length} items -> pioneros/LISTA-VIVA.md`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
