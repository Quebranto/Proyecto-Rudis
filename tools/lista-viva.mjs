#!/usr/bin/env node
// Lista Viva de Pioneros (v2): validates pioneros/lista-viva.json, computes each item's EFFECTIVE status as of a
// date, renders pioneros/LISTA-VIVA.md and validates the Issue Forms in .github/ISSUE_TEMPLATE.
//   node tools/lista-viva.mjs [--today YYYY-MM-DD]           validate + write LISTA-VIVA.md
//   node tools/lista-viva.mjs --check [--today YYYY-MM-DD]   validate + fail if LISTA-VIVA.md is out of date
//                                                            or if any item is shown AVAILABLE while stale
//   node tools/lista-viva.mjs --forms                        validate the Issue Forms only
// LIST FORMAT VALID != LIVE SCOPE VERIFIED (Hephaestus, #170): an item is only announced as available while it has
// structured evidence and a valid scope. Review dates are advisory, not authority expiry. Future-dated,
// superseded or evidence-less open items remain HOLD. Static render is independent of elapsed review time.
// No dependencies. Exit code 1 on material validation problems.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const JSON_PATH = join(ROOT, 'pioneros', 'lista-viva.json');
const MD_PATH = join(ROOT, 'pioneros', 'LISTA-VIVA.md');
const FORMS_DIR = join(ROOT, '.github', 'ISSUE_TEMPLATE');

export const REQUIRED = ['id', 'title', 'kind', 'status', 'what_rudis_needs', 'why_now', 'verified_at', 'review_due',
  'scope_version', 'evidence_sources', 'may_build', 'must_not_build', 'dependencies', 'acceptance_properties',
  'who_may_claim', 'review_route', 'decision_route', 'after_delivery'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
// P170-H01: shape alone let 2026-02-31 / 2026-99-99 through and kept an item AVAILABLE by string comparison.
// A real calendar day: the shape AND a UTC round trip that lands on the same Y-M-D.
export function isDate(s) {
  if (typeof s !== 'string' || !DATE.test(s)) return false;
  const [y, m, d] = s.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
}
// P170-H02: an ISO-8601 instant with an explicit zone (Z or +hh:mm), on a real calendar day. Returns ms or NaN.
const INSTANT = /^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,9})?)?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/;
export function instant(s) {
  const m = typeof s === 'string' ? INSTANT.exec(s) : null;
  return m && isDate(m[1]) ? Date.parse(s) : NaN;
}
const OPEN = new Set(['AVAILABLE', 'AVAILABLE_WITH_GATES', 'INTAKE_ONLY']);

export function validate(doc, today) {
  const errors = [];
  if (!doc || typeof doc !== 'object') return ['document is not an object'];
  if (doc.schema !== 'rudis.pioneros.lista-viva/v2') errors.push(`unknown schema: ${doc.schema}`);
  if (!isDate(doc.updated)) errors.push('updated must be a real YYYY-MM-DD date');
  if (today && doc.updated > today) errors.push(`updated ${doc.updated} is in the future`);
  for (const k of ['canonical_basis', 'operational_decision']) {
    if (!Array.isArray(doc[k]) || doc[k].length === 0) errors.push(`${k} must be a non-empty array`);
  }
  const a = doc.ack;
  if (!a || typeof a !== 'object') errors.push('ack block missing');
  else {
    if (!a.owner || !a.backup) errors.push('ack.owner and ack.backup required (use POLICY_REQUIRED while unassigned)');
    if (!(Number.isInteger(a.sla_hours) && a.sla_hours > 0)) errors.push('ack.sla_hours must be a positive integer');
  }
  const statuses = new Set(doc.status_values || []);
  if (!Array.isArray(doc.items) || doc.items.length === 0) errors.push('items must be a non-empty array');
  const seen = new Set();
  for (const [i, it] of (doc.items || []).entries()) {
    const where = it && it.id ? it.id : `items[${i}]`;
    for (const k of REQUIRED) {
      const v = it?.[k];
      const empty = v === undefined || v === null || (typeof v === 'string' && v.trim() === '') ||
        (Array.isArray(v) && v.length === 0 && k !== 'dependencies');
      if (empty) errors.push(`${where}: missing ${k}`);
    }
    if (it?.id && !/^PIO-\d{3}$/.test(it.id)) errors.push(`${where}: id must match PIO-NNN`);
    if (it?.id && seen.has(it.id)) errors.push(`${where}: duplicate id`);
    if (it?.id) seen.add(it.id);
    if (it?.status && !statuses.has(it.status)) errors.push(`${where}: status ${it.status} not in status_values`);
    for (const k of ['kind', 'dependencies', 'acceptance_properties', 'evidence_sources']) {
      if (it?.[k] !== undefined && !Array.isArray(it[k])) errors.push(`${where}: ${k} must be an array`);
    }
    for (const k of ['verified_at', 'review_due']) if (it?.[k] && !isDate(it[k])) errors.push(`${where}: ${k} must be a real YYYY-MM-DD date`);
    if (it?.scope_version !== undefined && !(Number.isInteger(it.scope_version) && it.scope_version > 0)) errors.push(`${where}: scope_version must be a positive integer`);
    if (it?.verified_at && it?.review_due && it.review_due < it.verified_at) errors.push(`${where}: review_due before verified_at`);
    for (const [j, e] of (Array.isArray(it?.evidence_sources) ? it.evidence_sources : []).entries()) {
      if (!e || !e.ref || !e.observed) errors.push(`${where}: evidence_sources[${j}] needs ref and observed`);
    }
  }
  return errors;
}

// Effective status: material invalidity fails closed; an elapsed administrative review date is advisory only.
export function effective(it, today) {
  const reasons = [];
  if (it.superseded_by) reasons.push(`superseded by ${it.superseded_by}`);
  if (!Array.isArray(it.evidence_sources) || it.evidence_sources.length === 0) reasons.push('no evidence of currentness');
  if (!isDate(it.verified_at)) reasons.push('verified_at missing or not a real date');
  else if (today && it.verified_at > today) reasons.push(`verified_at ${it.verified_at} is in the future`);
  if (!isDate(it.review_due)) reasons.push('review_due missing or not a real date');
  const review = isDate(it.review_due) && today && today > it.review_due ? 'REVIEW_SUGGESTED' : 'REVIEW_NOT_DUE';
  if (reasons.length && OPEN.has(it.status)) return { status: 'HOLD', reasons, review };
  return { status: it.status, reasons, review };
}

// ACK state of one claim/delivery issue. createdAt/ackedAt are ISO strings; now is a Date.
// P170-H02: unreadable or out-of-order input is ACK_INVALID, never PENDING or ACKED:
// createdAt must be a valid instant not after now; ackedAt, when present, a valid instant in [createdAt, now].
export function ackStatus({ createdAt, ackedAt }, now, slaHours, owner) {
  const nowMs = now instanceof Date ? now.getTime() : NaN;
  const created = instant(createdAt);
  if (!Number.isFinite(nowMs) || !Number.isFinite(created) || created > nowMs) return 'ACK_INVALID';
  if (!(Number.isFinite(slaHours) && slaHours > 0)) return 'ACK_INVALID';
  if (ackedAt !== undefined && ackedAt !== null) {
    const acked = instant(ackedAt);
    return Number.isFinite(acked) && acked >= created && acked <= nowMs ? 'ACKED' : 'ACK_INVALID';
  }
  if (!owner || owner === 'POLICY_REQUIRED') return 'ACK_UNASSIGNED';
  return (nowMs - created) / 3.6e6 > slaHours ? 'ACK_OVERDUE' : 'ACK_PENDING';
}

const esc = (s) => String(s).replace(/\|/g, '\\|');

export function render(doc, today) {
  const L = [];
  const ackLine = doc.ack.owner === 'POLICY_REQUIRED'
    ? `Acuse de recibo: **responsable pendiente de asignar** (${doc.ack.decided_in}).`  // the 'no plazo' sentence comes from doc.ack.rule (PIO-002 07-12: it was printed twice)
    : `Acuse de recibo: ${doc.ack.owner} (suplente ${doc.ack.backup}), objetivo ${doc.ack.sla_hours} h.`;
  L.push('# Lista Viva de Pioneros', '');
  L.push('> Archivo generado desde `pioneros/lista-viva.json` con `node tools/lista-viva.mjs`. No lo edites a mano.');
  L.push(`> Datos actualizados: ${doc.updated}. Base canónica: ${doc.canonical_basis.join('; ')}. Decisión operativa: ${doc.operational_decision.join('; ')}.`);
  L.push('');
  L.push('**Antes de empezar:** este repositorio es **público**. Todo lo que escribas en un issue queda publicado. No pegues material reservado, datos personales ni enlaces privados.');
  L.push('');
  L.push('Cómo usarla:');
  L.push('1. Elige un trabajo en estado `AVAILABLE` (o `AVAILABLE_WITH_GATES` si cumples sus requisitos). Un trabajo en `HOLD` no se ofrece. Las fechas orientan la revisión; no vencen el trabajo ni certifican su vigencia actual. Comprueba el alcance y las condiciones reales antes de actuar.');
  L.push('2. Abre un issue con **«Pionero — Reclamar trabajo»**. Su número es tu `CONTRIBUTION_RECORD_ID` (`PIO-REC-<número>`).');
  L.push('3. Al terminar, abre **«Pionero — Entregar fruto»** e indica ese mismo `PIO-REC`. La entrega no crea una aportación nueva. Si no reclamaste antes, el número del issue de entrega será tu `PIO-REC`.');
  L.push(`4. ${ackLine} ${doc.ack.rule}`);
  L.push('');
  L.push('```text', 'CONTRIBUCIÓN != AUTORIDAD · != VOTO · != CIUDADANÍA · != REMUNERACIÓN AUTOMÁTICA', 'OFFER != ACCEPTANCE · LIST FORMAT VALID != LIVE SCOPE VERIFIED', '```', '');
  L.push('| ID | Trabajo | Estado | Revisión orientativa | Tipo |', '|---|---|---|---|---|');
  for (const it of doc.items) {
    const e = effective(it, today);
    L.push(`| [${it.id}](#${it.id.toLowerCase()}) | ${esc(it.title)} | \`${e.status}\` | ${it.review_due} | ${esc(it.kind.join(', '))} |`);
  }
  for (const it of doc.items) {
    const e = effective(it, today);
    L.push('', `## ${it.id}`, '', `**${it.title}** · \`${e.status}\``, '');
    if (e.reasons.length) L.push(`> **HOLD:** ${e.reasons.join('; ')}.`, '');
    const row = (label, v) => L.push(`- **${label}:** ${Array.isArray(v) ? (v.length ? v.join('; ') : '—') : v}`);
    row('Qué necesita Rudis', it.what_rudis_needs);
    row('Por qué ahora', it.why_now);
    row('Vigencia', `comprobada ${it.verified_at}; revisión orientativa ${it.review_due} (no caducidad); alcance v${it.scope_version}${it.superseded_by ? `; sustituido por ${it.superseded_by}` : ''}`);
    row('Evidencia observada', it.evidence_sources.map((s) => `${s.ref}: ${s.observed}`));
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

// --- Issue Forms: a strict reader for the subset GitHub uses (block mappings, "- type:" items, flow maps). ---
const FORM_TYPES = new Set(['markdown', 'input', 'textarea', 'dropdown', 'checkboxes']);
export function validateForm(text) {
  const errors = [];
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const top = {};
  const items = [];
  let cur = null, inBody = false;
  for (const raw of lines) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    if (/\t/.test(raw.match(/^\s*/)[0])) errors.push('tab indentation');
    const m0 = raw.match(/^([a-z_]+):\s*(.*)$/);
    if (m0) { top[m0[1]] = m0[2]; inBody = m0[1] === 'body'; continue; }
    if (!inBody) continue;
    const it = raw.match(/^ {2}- type:\s*(\S+)\s*$/);
    if (it) { cur = { type: it[1], text: '' }; items.push(cur); continue; }
    if (cur) cur.text += raw + '\n';
  }
  for (const k of ['name', 'description']) if (!top[k] || !top[k].replace(/["']/g, '').trim()) errors.push(`missing top-level ${k}`);
  if (!('body' in top)) errors.push('missing body');
  if (items.length === 0) errors.push('body has no items');
  const ids = new Set();
  for (const [i, it] of items.entries()) {
    const w = `body[${i}]`;
    if (!FORM_TYPES.has(it.type)) errors.push(`${w}: unknown type ${it.type}`);
    if (it.type === 'markdown') { if (!/^\s{4}attributes:\s*$/m.test(it.text) || !/^\s{6}value:/m.test(it.text)) errors.push(`${w}: markdown needs attributes.value`); continue; }
    const id = (it.text.match(/^\s{4}id:\s*(\S+)\s*$/m) || [])[1];
    if (!id) errors.push(`${w}: missing id`);
    else if (ids.has(id)) errors.push(`${w}: duplicate id ${id}`);
    else ids.add(id);
    if (!/^\s{6}label:\s*\S/m.test(it.text)) errors.push(`${w}: missing attributes.label`);
    if (it.type === 'dropdown' || it.type === 'checkboxes') {
      const opts = it.text.match(/^\s{8}- \S/gm) || [];
      if (opts.length === 0) errors.push(`${w}: ${it.type} without options`);
    }
    const v = it.text.match(/^\s{4}validations:\s*(.*)$/m);
    if (v && v[1] && !/^\{\s*required:\s*(true|false)\s*\}$/.test(v[1].trim())) errors.push(`${w}: malformed validations ${v[1]}`);
  }
  return errors;
}

function formsErrors() {
  if (!existsSync(FORMS_DIR)) return ['no .github/ISSUE_TEMPLATE'];
  const out = [];
  for (const f of readdirSync(FORMS_DIR).filter((x) => x.endsWith('.yml'))) {
    for (const e of validateForm(readFileSync(join(FORMS_DIR, f), 'utf8'))) out.push(`${f}: ${e}`);
  }
  return out;
}

function main() {
  const argv = process.argv;
  const ti = argv.indexOf('--today');
  const today = ti > 0 ? argv[ti + 1] : new Date().toISOString().slice(0, 10);
  if (!isDate(today)) { console.error('ERROR --today must be a real YYYY-MM-DD date'); process.exit(1); }
  const fe = formsErrors();
  if (argv.includes('--forms')) { for (const e of fe) console.error('ERROR', e); if (fe.length) process.exit(1); console.log('OK forms'); return; }
  const doc = JSON.parse(readFileSync(JSON_PATH, 'utf8'));
  const errors = [...validate(doc, today), ...fe];
  if (errors.length) { for (const e of errors) console.error('ERROR', e); process.exit(1); }
  const md = render(doc, today);
  const held = doc.items.filter((it) => effective(it, today).status === 'HOLD' && OPEN.has(it.status)).map((it) => it.id);
  if (argv.includes('--check')) {
    const cur = existsSync(MD_PATH) ? readFileSync(MD_PATH, 'utf8').replace(/\r\n/g, '\n') : '';
    if (cur !== md) { console.error('ERROR LISTA-VIVA.md is out of date: run node tools/lista-viva.mjs'); process.exit(1); }
    if (held.length) { console.error(`ERROR materially invalid open items shown as HOLD: ${held.join(', ')}`); process.exit(1); }
    console.log(`OK ${doc.items.length} items structurally valid, LISTA-VIVA.md up to date, forms valid`);
    return;
  }
  writeFileSync(MD_PATH, md);
  console.log(`OK ${doc.items.length} items -> pioneros/LISTA-VIVA.md${held.length ? ` (HOLD: ${held.join(', ')})` : ''}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
