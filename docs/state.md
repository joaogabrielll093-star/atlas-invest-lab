# Estado da Sessão

**Última atualização:** 2026-12-03

## Task em Andamento
Nenhuma. v2.4.0 (alerta de cripto ±5% em 24 h) e v2.3.1 (agenda "Próximas datas") publicadas no branch `claude/atlas-invest-prompt-5jzy99` com o OK do dono
(PR #4 e PR de correção da revisão). `npm test` 35/35 e e2e 40/40.

## Arquivos Modificados
- `assets/js/agenda.js` (novo: datas, `upcoming`, `nextFocus`, `needsUpdate`, `usDST`), `tests/agenda.test.js` (novo)
- `assets/js/app.js` (`renderAgenda`, VERSION 2.3.1), `index.html` (seção `#agenda`, script), `assets/css/app.css` (`.agenda-list`)
- `sw.js` (`atlas-v2.3.1`, `agenda.js` no SHELL), `tests/e2e/smoke.cjs` (teste 1c), `docs/`

## Decisões Tomadas (ainda não documentadas)
- Sites oficiais (bcb.gov.br, federalreserve.gov, ibge.gov.br) bloqueados na rede da equipe: datas de 2027 e do IPCA
  vieram de resumos de busca e estão "a confirmar". Ao conferir, troque o status em `agenda.js` e o `UPDATED`.
- Sem link para a fonte na tela: link pequeno dentro do texto não teria alvo de toque de 44 px.

## Próximo Passo
Conferir as datas "a confirmar" na fonte oficial; acrescentar o calendário do IBGE de 2027 quando sair. Ideia B (IPCA-15) aguarda o dono.
