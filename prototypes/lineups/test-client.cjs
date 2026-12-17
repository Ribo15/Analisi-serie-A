const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { test } = require('node:test');
const { validate, create } = require('./lineups-client.js');

const ctx = { window: {} };
const html = fs.readFileSync('index.html', 'utf8');
for (const [, path] of html.matchAll(/<script src="((?:beta\/data-[\w.-]+|data)\.js)(?:\?[^"]*)?"/g)) {
  vm.runInNewContext(fs.readFileSync(path, 'utf8'), ctx, {filename: path});
}
const data = ctx.window.SERIE_A_DATA;
const payload = JSON.parse(fs.readFileSync('lineups-preview.json', 'utf8'));
const now = Date.parse(payload.generated_at_utc) + 1000;
const clone = value => JSON.parse(JSON.stringify(value));
const fixture = data.calendar.find(x => +x.round === +data.betaSnapshot.predictionRound);
const options = {now: () => now, notify: () => {}};

test('all matches belong to the next round regardless of Excel lineups', () => {
  const result = validate(payload, {calendar: data.calendar, lastRound: data.lastRound}, now);
  assert.equal(result.byFixture.size, 10);
  assert.equal(result.round, data.betaSnapshot.predictionRound);
});

test('apply the entire schedule, preserving forecasts, results and historical matches', () => {
  const current = clone(data);
  const match = current.calendar.find(f => f.round === fixture.round);
  delete match.time;
  const service = create(current, options);
  service.loadValidated(payload);
  const updated = service.forMatch(match, null);
  assert.equal(updated.home, match.home);
  assert.equal(updated.source.startsWith('SOS Fanta'), true);
  assert.equal(updated.homeXI.length, 11);
  assert.equal(match.time, updated.time);
  assert.equal(match.date, updated.date);
  const historical = {source: 'Excel'};
  assert.equal(service.forMatch({...fixture, round: fixture.round - 1}, historical), historical);
  assert.deepEqual(current.predictions, clone(data.predictions));
  assert.deepEqual(current.games, clone(data.games));
});

test('rescheduling is accepted, invalid days and partial updates are rejected', () => {
  const current = clone(data);
  const service = create(current, options);
  const changed = clone(payload);
  const first = changed.lineups[0];
  const fixture = current.calendar.find(f => f.home === first.home && f.away === first.away);
  first.time = '16:26';
  first.kickoff_local = first.date + 'T' + first.time;
  service.loadValidated(changed);
  assert.equal(fixture.time, '16:26');
  const invalid = clone(payload);
  invalid.lineups.at(-1).time = '25:02';
  assert.throws(() => service.loadValidated(invalid));
  assert.equal(fixture.time, '16:26');
  invalid.lineups.at(-1).date = '2026-02-31';
  assert.throws(() => validate(invalid, current, now));
});

test('reject wrong fixture instead of contaminating current round', () => {
  const p = clone(payload);
  p.lineups[0].home = 'Squadra errata';
  assert.throws(() => validate(p, data, now));
});
test('reject incomplete or duplicate starting XI', () => {
  const p = clone(payload);
  p.lineups[0].homeXI.pop();
  assert.throws(() => validate(p, data, now));
  const q = clone(payload);
  q.lineups[0].awayXI[1].name = q.lineups[0].awayXI[0].name;
  assert.throws(() => validate(q, data, now));
});
test('reject invalid probability and module', () => {
  const p = clone(payload);
  p.lineups[0].awayXI[0].prob = 5;
  assert.throws(() => validate(p, data, now));
  const q = clone(payload);
  q.lineups[0].homeModule = '7-7-7';
  assert.throws(() => validate(q, data, now));
});
test('reject old, future and missing timestamps', () => {
  assert.throws(() => validate(payload, data, now + 49 * 60 * 60 * 1000));
  assert.throws(() => validate(payload, data, now - 10 * 60 * 1000));
  const p = clone(payload); delete p.generated_at_utc;
  assert.throws(() => validate(p, data, now));
});
test('reuse the last complete schedule across reloads, expiry and failed refresh', async () => {
  const store = new Map();
  const storage = {getItem: k => store.get(k), setItem: (k, v) => store.set(k, v)};
  const io = {...options, storage, fetch: async () => ({ok: false})};
  const service = create(clone(data), io);
  service.loadValidated(payload);
  assert.equal(service.status, 'live');
  assert.equal(await service.refresh(), false);
  assert.equal(service.status, 'saved');
  const restored = create(clone(data), {...io, now: () => now + 50 * 3600000});
  assert.equal(restored.status, 'saved');
  assert.equal(restored.forMatch(fixture).homeXI.length, 11);
  assert.match(restored.forMatch(fixture).source, /ultima copia/);
  const next = create({...clone(data), lastRound: data.lastRound + 1}, io);
  assert.equal(next.status, 'unavailable');
  assert.equal(next.forMatch({...fixture, round: fixture.round + 1}, null), null);
});

test('a late response cannot overwrite newer data', () => {
  const service = create(clone(data), options);
  service.loadValidated(payload);
  const previous = clone(payload);
  previous.generated_at_utc = new Date(now - 60000).toISOString();
  assert.equal(service.loadValidated(previous), false);
  assert.equal(service.generatedAt, payload.generated_at_utc);
});

test('online fetch loads only validated JSON into memory', async () => {
  const service = create(data, {
    now: () => now,
    notify: () => {},
    fetch: async () => ({ok: true, json: async () => payload})
  });
  assert.equal(await service.refresh(), true);
  assert.equal(service.status, 'live');
  assert.equal(service.forMatch(fixture, null).homeXI.length, 11);
});
