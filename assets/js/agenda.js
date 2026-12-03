/**
 * ATLAS INVEST LAB — agenda de datas que mexem com o mercado (Copom, Fed, IPCA, Focus).
 * Datas e funções puras, sem dependências. Funcionam no navegador (window.AtlasAgenda)
 * e no Node (module.exports) para os testes automatizados.
 *
 * Regras: toda data tem fonte; data que o órgão ainda chama de provisória fica com status
 * 'prevista'; data que a equipe não conseguiu conferir na fonte oficial fica 'a-confirmar'.
 * Datas não inventadas: o que não foi publicado (ex.: calendário do IBGE de 2027) não entra.
 * Atualize EVENTS quando sair um calendário novo e mude UPDATED.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.AtlasAgenda = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const UPDATED = '2026-12-03';

  const SRC = {
    bcb: { label: 'Banco Central', url: 'https://www.bcb.gov.br/publicacoes/calendarioreunioescopom' },
    fed: { label: 'Federal Reserve', url: 'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm' },
    ibge: { label: 'IBGE', url: 'https://www.ibge.gov.br/calendario-indicadores-novoportal.html' },
  };

  /** Horário de verão dos EUA: do 2º domingo de março ao 1º domingo de novembro (14h em Washington). */
  function usDST(iso) {
    const [y] = iso.split('-').map(Number);
    const nthSunday = (m, n) => { const first = new Date(Date.UTC(y, m, 1)).getUTCDay(); return 1 + ((7 - first) % 7) + 7 * (n - 1); };
    const start = `${y}-03-${String(nthSunday(2, 2)).padStart(2, '0')}`;
    const end = `${y}-11-${String(nthSunday(10, 1)).padStart(2, '0')}`;
    return iso >= start && iso < end;
  }

  const copom = (date, start, status) => ({ date, start, kind: 'copom', title: 'Copom decide a Selic', time: 'comunicado às 18h30', status, source: 'bcb' });
  const fed = (date, start, status) => ({ date, start, kind: 'fed', title: 'Fed decide os juros dos EUA', time: `comunicado às ${usDST(date) ? 15 : 16}h de Brasília`, status, source: 'fed' });

  /** `date` é o dia da decisão/divulgação (horário de Brasília); `start`, o 1º dia da reunião. */
  const EVENTS = [
    copom('2026-12-09', '2026-12-08', 'confirmada'),
    fed('2026-12-09', '2026-12-08', 'confirmada'),
    { date: '2026-12-11', kind: 'ipca', title: 'IPCA de novembro', time: 'às 9h', status: 'a-confirmar', source: 'ibge' },
    { date: '2026-12-23', kind: 'ipca15', title: 'IPCA-15 de dezembro (prévia da inflação)', time: 'às 9h', status: 'a-confirmar', source: 'ibge' },
    copom('2027-01-27', '2027-01-26', 'a-confirmar'),
    fed('2027-01-27', '2027-01-26', 'a-confirmar'),
    copom('2027-03-17', '2027-03-16', 'a-confirmar'),
    fed('2027-03-17', '2027-03-16', 'a-confirmar'),
    copom('2027-04-28', '2027-04-27', 'a-confirmar'),
    fed('2027-04-28', '2027-04-27', 'a-confirmar'),
    fed('2027-06-09', '2027-06-08', 'a-confirmar'),
    copom('2027-06-16', '2027-06-15', 'a-confirmar'),
    fed('2027-07-28', '2027-07-27', 'a-confirmar'),
    copom('2027-08-04', '2027-08-03', 'a-confirmar'),
    fed('2027-09-15', '2027-09-14', 'a-confirmar'),
    copom('2027-09-22', '2027-09-21', 'a-confirmar'),
    // Datas de 2027 e IPCA de 11/12: vieram de resumos de busca (sites oficiais bloqueados na rede da equipe).
    // Fed 26–27/10/2027 é reunião de estratégia, sem decisão de juros: não entra.
    copom('2027-10-27', '2027-10-26', 'a-confirmar'),
    fed('2027-11-17', '2027-11-16', 'a-confirmar'),
    copom('2027-12-08', '2027-12-07', 'a-confirmar'),
  ];

  const DAY = 86400000;
  const toUTC = (iso) => { const [y, m, d] = iso.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  const toISO = (t) => new Date(t).toISOString().slice(0, 10);

  /** Dias de `today` até `iso` (0 = hoje). */
  function daysUntil(iso, today) { return Math.round((toUTC(iso) - toUTC(today)) / DAY); }

  /** "hoje", "amanhã", "em N dias". */
  function whenLabel(n) { return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : `em ${n} dias`; }

  /** Próxima segunda-feira a partir de hoje (inclusive): dia de publicação do Focus. */
  function nextFocus(today) {
    const t = toUTC(today);
    const dow = new Date(t).getUTCDay(); // 0 = domingo
    return toISO(t + ((8 - dow) % 7) * DAY);
  }

  /**
   * Próximos eventos (a partir de hoje, inclusive), em ordem de data, com `days`.
   * Inclui o Focus da próxima segunda. Devolve no máximo `limit` itens.
   */
  function upcoming(today, limit = 5, events = EVENTS) {
    const list = events.filter((e) => e.date >= today).map((e) => ({ ...e }));
    list.push({ date: nextFocus(today), kind: 'focus', title: 'Boletim Focus', time: 'de manhã (em feriado, no dia útil seguinte)', status: 'prevista', source: 'bcb' });
    const order = { copom: 0, fed: 1, ipca: 2, ipca15: 3, focus: 4 };
    list.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : order[a.kind] - order[b.kind]));
    return list.slice(0, limit).map((e) => ({ ...e, days: daysUntil(e.date, today) }));
  }

  /** Última data cadastrada: se faltar menos de 60 dias para ela, a agenda precisa de atualização. */
  function needsUpdate(today, events = EVENTS) {
    const last = events.reduce((m, e) => (e.date > m ? e.date : m), '');
    return !last || daysUntil(last, today) < 60;
  }

  return { usDST, UPDATED, SRC, EVENTS, daysUntil, whenLabel, nextFocus, upcoming, needsUpdate };
});
