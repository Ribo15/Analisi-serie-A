/* Formazioni e orari di SOS Fanta. Le partite si identificano tramite giornata e squadre. */
(function (root) {
  'use strict';

  const SOURCE = 'https://www.sosfanta.com/lista-formazioni/probabili-formazioni-serie-a/';
  const MAX_AGE_MS = 48 * 60 * 60 * 1000;
  const FUTURE_SKEW_MS = 5 * 60 * 1000;
  const FEED = 'prototypes/lineups/lineups-latest.json';
  const validName = v => typeof v === 'string' && !!v.trim() && v.length < 120;
  const key = v => [v.home, v.away].join('|');
  const CACHE_KEY = 'betwallet.lineups.lastValid.v1';
  const MAIN_FEED = 'https://raw.githubusercontent.com/Ribo15/Analisi-serie-A/main/' + FEED;
  const DAY = 86400000;

  function checkKickoff(match, fixture, generated) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(match.date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(match.time) ||
        match.kickoff_local !== match.date + 'T' + match.time)
      throw new Error('Data o orario non valido');
    const day = Date.parse(match.date + 'T00:00:00Z');
    const reference = Date.parse(fixture.date + 'T00:00:00Z');
    if (!Number.isFinite(day) || new Date(day).toISOString().slice(0, 10) !== match.date ||
        Math.abs(day - generated) > 15 * DAY ||
        (Number.isFinite(reference) && Math.abs(day - reference) > 14 * DAY))
      throw new Error('Data fuori dal periodo della giornata');
  }

  function validate(payload, data, at = Date.now(), allowArchive = false) {
    if (!payload || payload.source !== SOURCE || !Array.isArray(payload.lineups))
      throw new Error('Fonte o struttura non valida');
    const when = Date.parse(payload.generated_at_utc);
    if (!Number.isFinite(when) || when > at + FUTURE_SKEW_MS || (!allowArchive && at - when > MAX_AGE_MS))
      throw new Error('Aggiornamento non recente');

    const round = Number(data.lastRound) + 1;
    if (!Number.isInteger(round) || round < 1 || round > 38)
      throw new Error('Giornata non disponibile');
    const fixtures = (data.calendar || []).filter(x => Number(x.round) === round);
    if (fixtures.length !== 10 || payload.lineups.length !== fixtures.length)
      throw new Error('Numero partite incompatibile con il calendario');

    const expected = new Map(fixtures.map(f => [key(f), f]));
    if (expected.size !== fixtures.length)
      throw new Error('Il calendario contiene doppioni');

    const uniqueTeams = new Set(), out = new Map();
    for (const l of payload.lineups) {
      if (!l || !expected.has(key(l)) || out.has(key(l)))
        throw new Error('Partita diversa o duplicata rispetto al calendario');
      if (![l.home, l.away].every(validName))
        throw new Error('Squadra non valida');
      checkKickoff(l, expected.get(key(l)), when);
      uniqueTeams.add(l.home); uniqueTeams.add(l.away);
      for (const side of ['home', 'away']) {
        const module = l[side + 'Module'];
        if (typeof module !== 'string' || !/^\d(?:-\d){2,4}$/.test(module) ||
            module.split('-').reduce((sum, n) => sum + Number(n), 0) !== 10)
          throw new Error('Modulo tattico non valido');
        const players = l[side + 'XI'];
        if (!Array.isArray(players) || players.length !== 11 ||
            players.some(p => !p || !validName(p.name) || typeof p.prob !== 'number' ||
                              !Number.isFinite(p.prob) || p.prob < 0 || p.prob > 1) ||
            new Set(players.map(p => p.name.toLocaleLowerCase('it-IT'))).size !== 11)
          throw new Error('Formazione incompleta, duplicata o con probabilita non valida');
        const outs = l[side + 'Out'];
        if (!Array.isArray(outs) || outs.some(x => !validName(x)))
          throw new Error('Indisponibili non validi');
      }
      out.set(key(l), l);
    }
    if (uniqueTeams.size !== 20 || out.size !== 10)
      throw new Error('Squadre o partite mancanti');
    return { round, byFixture: out, generatedAt: payload.generated_at_utc };
  }

  function create(data, io = {}) {
    const getNow = io.now || (() => Date.now());
    const request = io.fetch || ((url, options) => root.fetch(url, options));
    const notify = io.notify || (() => root.dispatchEvent(new root.Event('ribo:lineups-updated')));
    const feeds = [FEED];
    // Pages può servire la versione precedente dopo un aggiornamento dal telefono.
    if (root.location?.hostname === 'ribo15.github.io') feeds.push(MAIN_FEED);
    let active = null;
    let online = false;
    let storage;
    try { storage = io.storage ?? root.localStorage; } catch (_) {}

    function apply(payload, fromCache) {
      const checked = validate(payload, data, getNow(), true);
      const time = Date.parse(checked.generatedAt);
      if (active && time < Date.parse(active.generatedAt)) return false;
      if (active && time === Date.parse(active.generatedAt) && (online || fromCache)) return true;

      // L'intera giornata è stata controllata prima di cambiare qualsiasi orario.
      for (const fixture of data.calendar) {
        if (Number(fixture.round) !== checked.round || fixture.demo) continue;
        const match = checked.byFixture.get(key(fixture));
        fixture.date = match.date;
        fixture.time = match.time;
      }
      active = checked;
      online = !fromCache;
      if (!fromCache) {
        const saved = readSaved();
        if (!saved || Date.parse(saved.generated_at_utc) <= time) {
          try { storage?.setItem(CACHE_KEY, JSON.stringify(payload)); } catch (_) {}
        }
      }
      notify();
      return true;
    }

    function readSaved() {
      try {
        const saved = JSON.parse(storage?.getItem(CACHE_KEY) || 'null');
        if (saved) validate(saved, data, getNow(), true);
        return saved;
      } catch (_) {
        return null;
      }
    }

    function restore() {
      const saved = readSaved();
      if (saved) apply(saved, true);
    }

    const service = {
      get status() {
        if (!active) return 'unavailable';
        return online && getNow() - Date.parse(active.generatedAt) <= MAX_AGE_MS ? 'live' : 'saved';
      },
      get generatedAt() { return active?.generatedAt || null; },
      forMatch(fixture, historical) {
        if (!fixture || Number(fixture.round) !== Number(data.lastRound) + 1) return historical;
        const match = active?.byFixture.get(key(fixture));
        if (!match) return null;
        const label = service.status === 'live' ? 'probabili formazioni' : 'ultima copia disponibile';
        const updated = new Date(active.generatedAt).toLocaleString('it-IT', {
          dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Rome'
        });
        return {...match, round: active.round, source: 'SOS Fanta • ' + label + ' • ' + updated};
      },
      loadValidated(payload) { return apply(payload, false); },
      async refresh() {
        const results = await Promise.allSettled(feeds.map(async url => {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 12000);
          try {
            const response = await request(url + '?t=' + getNow(), {
              cache: 'no-store', credentials: 'omit', signal: controller.signal
            });
            if (!response.ok) return false;
            return apply(await response.json(), false);
          } finally {
            clearTimeout(timer);
          }
        }));
        if (results.some(r => r.status === 'fulfilled' && r.value)) return true;
        online = false;
        restore();
        notify();
        return false;
      }
    };
    restore();
    return service;
  }

  if (typeof module === 'object' && module.exports) module.exports = { validate, create };
  if (typeof window !== 'undefined' && window.SERIE_A_DATA) {
    window.RIBO_LINEUPS = create(window.SERIE_A_DATA);
    window.RIBO_LINEUPS.refresh();
  }
})(typeof window !== 'undefined' ? window : globalThis);
