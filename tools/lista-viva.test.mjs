import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validate, render, REQUIRED } from './lista-viva.mjs';

const real = JSON.parse(readFileSync(new URL('../pioneros/lista-viva.json', import.meta.url), 'utf8'));
const clone = () => JSON.parse(JSON.stringify(real));

test('the published list is valid', () => assert.deepEqual(validate(real), []));

test('every required field is enforced', () => {
  for (const k of REQUIRED) {
    if (k === 'dependencies') continue;
    const d = clone(); delete d.items[0][k];
    assert.ok(validate(d).some((e) => e.includes(`missing ${k}`)), k);
  }
});

test('unknown status is rejected', () => {
  const d = clone(); d.items[0].status = 'OPEN_FOREVER';
  assert.ok(validate(d).some((e) => e.includes('not in status_values')));
});

test('duplicate and malformed ids are rejected', () => {
  const d = clone(); d.items[1].id = d.items[0].id;
  assert.ok(validate(d).some((e) => e.includes('duplicate id')));
  const e = clone(); e.items[0].id = 'X-1';
  assert.ok(validate(e).some((m) => m.includes('PIO-NNN')));
});

test('render lists every item and escapes table pipes', () => {
  const d = clone(); d.items[0].title = 'a | b';
  const md = render(d);
  for (const it of d.items) assert.ok(md.includes(`## ${it.id}`));
  assert.ok(md.includes('a \\| b'));
});
