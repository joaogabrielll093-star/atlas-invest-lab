'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const ag = require('../assets/js/agenda.js');

test('eventos em ordem, com fonte e status válidos', () => {
  for (const e of ag.EVENTS) {
    assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(ag.SRC[e.source], `fonte ${e.source}`);
    assert.ok(['confirmada', 'prevista', 'a-confirmar'].includes(e.status), e.status);
    if (e.start) assert.ok(e.start < e.date, `${e.start} < ${e.date}`);
  }
});

test('dias até a data e rótulo', () => {
  assert.equal(ag.daysUntil('2026-12-09', '2026-12-03'), 6);
  assert.equal(ag.daysUntil('2027-01-01', '2026-12-31'), 1);
  assert.equal(ag.whenLabel(0), 'hoje');
  assert.equal(ag.whenLabel(1), 'amanhã');
  assert.equal(ag.whenLabel(6), 'em 6 dias');
});

test('Focus na próxima segunda (inclusive)', () => {
  assert.equal(ag.nextFocus('2026-12-03'), '2026-12-07'); // quinta → segunda
  assert.equal(ag.nextFocus('2026-12-07'), '2026-12-07'); // segunda → hoje
  assert.equal(ag.nextFocus('2026-12-06'), '2026-12-07'); // domingo → amanhã
});

test('próximos eventos em 03/12/2026', () => {
  const r = ag.upcoming('2026-12-03', 5);
  assert.deepEqual(r.map((e) => [e.date, e.kind]), [
    ['2026-12-07', 'focus'], ['2026-12-09', 'copom'], ['2026-12-09', 'fed'], ['2026-12-11', 'ipca'], ['2026-12-23', 'ipca15'],
  ]);
  assert.equal(r[1].days, 6);
});

test('evento do dia continua na lista; passado sai', () => {
  const r = ag.upcoming('2026-12-09', 3);
  assert.equal(r[0].kind, 'copom');
  assert.equal(r[0].days, 0);
  assert.ok(ag.upcoming('2026-12-10', 10).every((e) => e.date >= '2026-12-10'));
});

test('não altera a lista original', () => {
  const before = JSON.stringify(ag.EVENTS);
  ag.upcoming('2026-12-03', 3)[0].title = 'x';
  assert.equal(JSON.stringify(ag.EVENTS), before);
});

test('aviso de atualização quando a agenda está no fim', () => {
  assert.equal(ag.needsUpdate('2026-12-03'), false);
  assert.equal(ag.needsUpdate('2027-11-01'), true);
  assert.equal(ag.needsUpdate('2026-12-03', []), true);
});

test('horário do Fed em Brasília conforme o horário de verão dos EUA', () => {
  assert.equal(ag.usDST('2026-12-09'), false);
  assert.equal(ag.usDST('2027-03-17'), true);  // DST começa em 14/03/2027
  assert.equal(ag.usDST('2027-03-13'), false);
  assert.equal(ag.usDST('2027-11-17'), false); // DST acaba em 07/11/2027
  assert.match(ag.EVENTS.find((e) => e.kind === 'fed' && e.date === '2026-12-09').time, /16h de Brasília/);
});

test('datas de 2027 não conferidas na fonte oficial ficam a confirmar', () => {
  assert.ok(ag.EVENTS.filter((e) => e.date >= '2027-01-01').every((e) => e.status === 'a-confirmar'));
});
