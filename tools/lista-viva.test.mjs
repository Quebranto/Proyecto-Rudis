import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { validate, render, effective, ackStatus, validateForm, REQUIRED } from './lista-viva.mjs';

const real = JSON.parse(readFileSync(new URL('../pioneros/lista-viva.json', import.meta.url), 'utf8'));
const clone = () => JSON.parse(JSON.stringify(real));
// Dates come from the data, not from the calendar of the day the test was written (D03c, #194):
// T = the list's own verification day; a stale day = the day after an item's review_due.
const T = real.updated;
const dayAfter = (d) => new Date(Date.parse(d + 'T00:00:00Z') + 86400000).toISOString().slice(0, 10);

test('the published list is valid and fully current on its verification day', () => {
  assert.deepEqual(validate(real, T), []);
  for (const it of real.items) assert.equal(effective(it, T).status, it.status, it.id);
});

test('every required field is enforced', () => {
  for (const k of REQUIRED) {
    if (k === 'dependencies') continue;
    const d = clone(); delete d.items[0][k];
    assert.ok(validate(d, T).some((e) => e.includes(`missing ${k}`)), k);
  }
});

test('unknown status, duplicate and malformed ids are rejected', () => {
  const a = clone(); a.items[0].status = 'OPEN_FOREVER';
  assert.ok(validate(a, T).some((e) => e.includes('not in status_values')));
  const b = clone(); b.items[1].id = b.items[0].id;
  assert.ok(validate(b, T).some((e) => e.includes('duplicate id')));
  const c = clone(); c.items[0].id = 'X-1';
  assert.ok(validate(c, T).some((e) => e.includes('PIO-NNN')));
});

// Hephaestus #170: LIST FORMAT VALID != LIVE SCOPE VERIFIED.
test('ADV review date is advisory; no automatic HOLD', () => {
  const it = clone().items[0];
  const e = effective(it, dayAfter(it.review_due));
  assert.equal(e.status, it.status);
  assert.equal(e.review, 'REVIEW_SUGGESTED');
  assert.deepEqual(e.reasons, []);
});

test('ADV future date: future verified_at -> HOLD; future updated -> invalid', () => {
  const d = clone(); d.items[0].verified_at = '2027-01-01'; d.items[0].review_due = '2027-02-01';
  assert.equal(effective(d.items[0], T).status, 'HOLD');
  const u = clone(); u.updated = '2030-01-01';
  assert.ok(validate(u, T).some((e) => e.includes('future')));
});

test('ADV superseded scope -> HOLD', () => {
  const it = clone().items[0]; it.superseded_by = 'PIO-099';
  assert.equal(effective(it, T).status, 'HOLD');
});

test('ADV missing evidence -> invalid and HOLD', () => {
  const d = clone(); d.items[0].evidence_sources = [];
  assert.ok(validate(d, T).some((e) => e.includes('missing evidence_sources')));
  assert.equal(effective(d.items[0], T).status, 'HOLD');
  const e = clone(); e.items[0].evidence_sources = [{ ref: 'x' }];
  assert.ok(validate(e, T).some((m) => m.includes('needs ref and observed')));
});

test('ADV authority is split: canonical_basis and operational_decision required', () => {
  const d = clone(); delete d.canonical_basis;
  assert.ok(validate(d, T).some((e) => e.includes('canonical_basis')));
});

test('ADV ack: unassigned, pending, overdue, acked', () => {
  const now = new Date('2026-12-05T00:00:00Z');
  const created = '2026-12-01T00:00:00Z';
  assert.equal(ackStatus({ createdAt: created }, now, 72, 'POLICY_REQUIRED'), 'ACK_UNASSIGNED');
  assert.equal(ackStatus({ createdAt: created }, now, 72, 'Forja'), 'ACK_OVERDUE');
  assert.equal(ackStatus({ createdAt: '2026-12-04T12:00:00Z' }, now, 72, 'Forja'), 'ACK_PENDING');
  assert.equal(ackStatus({ createdAt: created, ackedAt: '2026-12-02T00:00:00Z' }, now, 72, 'Forja'), 'ACKED');
});

test('P170-H01: impossible calendar dates are invalid and never keep an item AVAILABLE', () => {
  for (const bad of ['2026-02-31', '2026-13-01', '2026-99-99', '2026-00-10', '2025-02-29']) {
    const d = clone(); d.items[0].review_due = bad;
    assert.ok(validate(d, T).some((e) => e.includes('review_due must be a real')), bad);
    assert.equal(effective(d.items[0], T).status, 'HOLD', bad);
    const v = clone(); v.items[0].verified_at = bad;
    assert.equal(effective(v.items[0], T).status, 'HOLD', `verified_at ${bad}`);
    const u = clone(); u.updated = bad;
    assert.ok(validate(u, T).some((e) => e.includes('updated must be a real')), `updated ${bad}`);
  }
  const leap = clone(); leap.items[0].review_due = '2028-02-29';
  assert.ok(!validate(leap, T).some((e) => e.includes('review_due')));
});

test('P170-H01: scope_version must be a positive integer', () => {
  for (const bad of [0, -1, 1.5, '1']) {
    const d = clone(); d.items[0].scope_version = bad;
    assert.ok(validate(d, T).some((e) => e.includes('scope_version must be a positive integer')), String(bad));
  }
});

test('P170-H02: invalid or out-of-order timestamps are ACK_INVALID, never PENDING or ACKED', () => {
  const now = new Date('2026-12-05T00:00:00Z');
  const c = '2026-12-01T00:00:00Z';
  for (const [args, why] of [
    [{ createdAt: 'not-a-date' }, 'invalid createdAt'],
    [{ createdAt: '2026-02-31T00:00:00Z' }, 'impossible createdAt'],
    [{ createdAt: '2026-12-01' }, 'createdAt without time/zone'],
    [{ createdAt: '2026-12-06T00:00:00Z' }, 'createdAt after now'],
    [{ createdAt: c, ackedAt: 'not-a-date' }, 'invalid ackedAt'],
    [{ createdAt: c, ackedAt: '2026-11-30T00:00:00Z' }, 'ack before creation'],
    [{ createdAt: c, ackedAt: '2026-12-06T00:00:00Z' }, 'ack after now'],
    [{ createdAt: c, ackedAt: '' }, 'empty ackedAt'],
  ]) assert.equal(ackStatus(args, now, 72, 'Forja'), 'ACK_INVALID', why);
  assert.equal(ackStatus({ createdAt: c }, new Date('nope'), 72, 'Forja'), 'ACK_INVALID', 'invalid now');
  assert.equal(ackStatus({ createdAt: c }, now, 0, 'Forja'), 'ACK_INVALID', 'sla 0');
  assert.equal(ackStatus({ createdAt: '2026-12-01T01:00:00+01:00', ackedAt: '2026-12-01T00:30:00Z' }, now, 72, 'Forja'), 'ACKED', 'offsets compared as instants');
});

test('render never promises a deadline while the ack owner is unassigned', () => {
  const md = render(real, T);
  assert.ok(md.includes('responsable pendiente de asignar'));
  assert.ok(!/en un plazo de 72/.test(md));
  assert.ok(md.includes('**público**'));
});

test('render remains stable across administrative review dates and escapes pipes', () => {
  const d = clone(); d.items[0].title = 'a | b';
  const md = render(d, dayAfter(d.items[0].review_due));
  assert.ok(md.includes('a \\| b'));
  assert.equal(md, render(d, T));
  assert.ok(md.includes('no caducidad'));
  assert.ok(!md.includes('review overdue since'));
});

test('the three Issue Forms in the repo are valid', () => {
  const dir = new URL('../.github/ISSUE_TEMPLATE/', import.meta.url);
  const forms = readdirSync(dir).filter((f) => f.endsWith('.yml'));
  assert.ok(forms.length >= 3);
  for (const f of forms) assert.deepEqual(validateForm(readFileSync(new URL(f, dir), 'utf8')), [], f);
});

test('ADV invalid forms are rejected', () => {
  const ok = 'name: x\ndescription: y\nbody:\n  - type: input\n    id: a\n    attributes:\n      label: A\n    validations: { required: true }\n';
  assert.deepEqual(validateForm(ok), []);
  assert.ok(validateForm(ok.replace('name: x\n', '')).some((e) => e.includes('name')));
  assert.ok(validateForm(ok.replace('type: input', 'type: slider')).some((e) => e.includes('unknown type')));
  assert.ok(validateForm(ok + '  - type: textarea\n    id: a\n    attributes:\n      label: B\n').some((e) => e.includes('duplicate id')));
  assert.ok(validateForm(ok + '  - type: dropdown\n    id: d\n    attributes:\n      label: D\n').some((e) => e.includes('without options')));
  assert.ok(validateForm(ok.replace('{ required: true }', '{ required: maybe }')).some((e) => e.includes('malformed validations')));
  assert.ok(validateForm(ok.replace('      label: A\n', '')).some((e) => e.includes('missing attributes.label')));
});

test('PIO-002 (07-12): the unassigned-ack line says "no plazo" exactly once (the rule carries it)', () => {
  const md = render(real, real.updated);
  const line = md.split('\n').find((l) => l.includes('Acuse de recibo'));
  assert.ok(line, 'ack line rendered');
  assert.equal((line.match(/no se promete plazo/g) || []).length, 1, line);
});

 test('explicit HOLD, supersession, missing evidence and future verification are not lifted by advisory review', () => {
  const d=clone(); const it=d.items[0]; const later=dayAfter(it.review_due);
  for(const status of ['HOLD','CLOSED','INTAKE_ONLY']) assert.equal(effective({...it,status},later).status,status);
  assert.equal(effective({...it,superseded_by:'PIO-099'},later).status,'HOLD');
  assert.equal(effective({...it,evidence_sources:[]},later).status,'HOLD');
  assert.equal(effective({...it,verified_at:'2099-01-01'},later).status,'HOLD');
 });
