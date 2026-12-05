#!/usr/bin/env node
// Automatic receipt (acuse) for Pioneros issues. Proyecto-Rudis #171 PV-03, Strategos position relayed in c7376598115.
// The receipt records RECEPTION only: it never accepts, rejects, assigns a reviewer or promises a review deadline.
// Pure function composeAck() is tested in pioneros-acuse.test.mjs; main() is run by .github/workflows/pioneros-acuse.yml.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const MARKER = '<!-- pioneros-acuse:v1 -->';

// Issue kinds, recognised by the title prefix the templates set or by the template labels (when the labels exist).
// The title is attacker-controlled text: it is only matched against fixed prefixes, never echoed into the receipt.
const KINDS = [
  { kind: 'reclamo', prefix: '[PIONERO · RECLAMO]', label: 'pionero-reclamo', what: 'reclamación de trabajo' },
  { kind: 'fruto', prefix: '[PIONERO · FRUTO]', label: 'pionero-fruto', what: 'entrega de fruto' },
  { kind: 'oferta', prefix: '[OFERTA]', label: 'aportacion-oferta', what: 'aportación u oferta de recursos' },
  { kind: 'mejora', prefix: '[MEJORA]', label: 'propuesta-mejora', what: 'propuesta de mejora' },
  { kind: 'retirada', prefix: '[RETIRADA]', label: 'retirada-reclamacion', what: 'retirada o reclamación' },
  // AVISO §3 titles, kept as aliases of the withdrawal channel (no label: an empty label must never match).
  { kind: 'retirada', prefix: '[BORRADO]', label: null, what: 'retirada o reclamación' },
  { kind: 'retirada', prefix: '[ERASURE]', label: null, what: 'retirada o reclamación' },
];

export function classify(title, labels = []) {
  const t = typeof title === 'string' ? title.trimStart() : '';
  const ls = Array.isArray(labels) ? labels : [];
  return KINDS.find((k) => t.startsWith(k.prefix) || (typeof k.label === 'string' && k.label !== '' && ls.includes(k.label))) || null;
}

const INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;
const assigned = (v) => typeof v === 'string' && v.trim() !== '' && v !== 'POLICY_REQUIRED';

// Returns the receipt body, or null when the issue is not a Pioneros issue or the input is unreadable.
export function composeAck({ number, title, labels, createdAt, repo = 'Quebranto/Proyecto-Rudis' }, ack) {
  const k = classify(title, labels);
  if (!k) return null;
  if (!(Number.isInteger(number) && number > 0)) return null;
  if (typeof createdAt !== 'string' || !INSTANT.test(createdAt)) return null;
  const ms = Date.parse(createdAt);
  if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0, 19) !== createdAt.slice(0, 19)) return null; // rejects 02-30 etc.
  if (!ack || typeof ack !== 'object') return null;
  if (typeof repo !== 'string' || !/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/.test(repo)) return null;
  const L = [MARKER, `**Acuse automático de recepción · ${k.what}**`, ''];
  L.push(`Hemos recibido tu issue #${number} (registrado ${createdAt}).`);
  if (k.kind === 'reclamo' || k.kind === 'fruto') {
    L.push(`Tu identificador de aportación es \`PIO-REC-${number}\`, salvo que esta entrega cite una reclamación anterior: entonces vale el \`PIO-REC\` que indicaste.`);
  }
  L.push('');
  L.push('Este acuse **solo confirma que el mensaje llegó**. No acepta ni rechaza nada, ni da autoridad, voto, ciudadanía o remuneración.');
  if (k.kind === 'mejora') {
    L.push('Toda propuesta de mejora, sea de un miembro o no, recibirá una **disposición razonada**. Proponer no es votar: decide la Asamblea.');
  }
  if (k.kind === 'retirada') {
    L.push('Una retirada no necesita motivos. Te diremos qué hicimos y qué no podemos hacer (por ejemplo, borrar copias hechas fuera de GitHub). Si el issue repite el dato que quieres retirar, puedes editarlo tú ahora.');
  }
  if (assigned(ack.owner)) {
    const backup = assigned(ack.backup) ? `, suplente ${ack.backup}` : '';
    L.push(`Revisión: ${ack.owner}${backup}. Plazo objetivo para la primera respuesta humana: ${ack.sla_hours} h. Si vence, es una demora del canal, no un rechazo.`);
  } else {
    L.push('Revisión: **todavía no hay un responsable humano asignado**. Por eso no te prometemos plazo de respuesta. Tu issue queda en cola y no se pierde.');
  }
  L.push('');
  L.push(`Recuerda: este repositorio es **público**. Lee el [aviso de privacidad, licencia y edad](https://github.com/${repo}/blob/main/pioneros/AVISO.md) (cómo pedir el borrado, quién puede participar).`);
  return L.join('\n') + '\n';
}

function main() {
  const out = process.argv[2];
  if (!out) { console.error('usage: pioneros-acuse.mjs <out-file>  (env: ISSUE_NUMBER, ISSUE_TITLE, ISSUE_LABELS, ISSUE_CREATED_AT)'); process.exit(2); }
  let labels = [];
  try { labels = JSON.parse(process.env.ISSUE_LABELS || '[]'); } catch { labels = []; }
  const doc = JSON.parse(readFileSync(join(ROOT, 'pioneros', 'lista-viva.json'), 'utf8'));
  const body = composeAck({
    number: Number(process.env.ISSUE_NUMBER),
    title: process.env.ISSUE_TITLE,
    labels,
    createdAt: process.env.ISSUE_CREATED_AT,
    repo: process.env.GITHUB_REPOSITORY || undefined,
  }, doc.ack);
  if (body === null) { console.log('SKIP not a Pioneros issue (or unreadable input)'); return; }
  writeFileSync(out, body);
  console.log('OK receipt written');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
