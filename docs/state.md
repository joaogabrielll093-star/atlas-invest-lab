# Estado da Sessão

**Última atualização:** 2026-12-07 (revisão semanal: no ar atlas-v2.5.0, igual ao repositório)

## Task em Andamento
Nenhuma. v2.5.0 (cartão IPCA-15), v2.4.0 (alerta de cripto ±5% em 24 h) e v2.3.1 (agenda "Próximas datas") publicadas no branch `claude/atlas-invest-prompt-5jzy99` com o OK do dono
(PR #4 e PR de correção da revisão). `npm test` 35/35 e e2e 40/40.

## Arquivos Modificados
- 07/12: só `docs/roadmap.md` (2 itens no Backlog) e `.claude/agents/gerente-de-projetos.md` (linha do TrendPro), no branch de trabalho, esperando PR
- v2.5.0: `assets/js/data.js` e `scripts/fetch-market.mjs` (série 7478), `indicators.js` (`accum12m`), `app.js` (cartão IPCA-15)
- v2.4.0: `indicators.js` (`bigMoves`), `app.js` (`renderCryptoAlert`), `index.html`, `app.css` (`.move-alert`), testes
- `assets/js/agenda.js` (novo: datas, `upcoming`, `nextFocus`, `needsUpdate`, `usDST`), `tests/agenda.test.js` (novo)
- `assets/js/app.js` (`renderAgenda`, VERSION 2.3.1), `index.html` (seção `#agenda`, script), `assets/css/app.css` (`.agenda-list`)
- `sw.js` (`atlas-v2.3.1`, `agenda.js` no SHELL), `tests/e2e/smoke.cjs` (teste 1c), `docs/`

## Decisões Tomadas (ainda não documentadas)
- Sites oficiais (bcb.gov.br, federalreserve.gov, ibge.gov.br) bloqueados na rede da equipe: datas de 2027 e do IPCA
  vieram de resumos de busca e estão "a confirmar". Ao conferir, troque o status em `agenda.js` e o `UPDATED`.
- Sem link para a fonte na tela: link pequeno dentro do texto não teria alvo de toque de 44 px.

## Próximo Passo
Antes de 11/12: conferir na fonte oficial a data do IPCA de novembro (está "a confirmar" na agenda).
Conferir as datas "a confirmar" na fonte oficial; acrescentar o calendário do IBGE de 2027 quando sair.
