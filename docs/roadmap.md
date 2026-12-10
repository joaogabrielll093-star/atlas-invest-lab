# Roadmap

## Consolidado
Histórico do que está implementado e estável. Nunca apagar; só acrescentar.

- **2026-11-25 · v2.0.0 — Atlas Invest Lab construído do zero** (o HTML original não existia no repositório).
  Painel, análise técnica, backtest, diário com CSV/JSON, PWA, snapshot do Yahoo via GitHub Actions,
  26 testes unitários e teste e2e com 35 verificações (incluindo APIs fora do ar).
- **2026-11-25 · Publicação no GitHub Pages** em https://joaogabrielll093-star.github.io/atlas-invest-lab/
  via `pages.yml`; workflow do Jekyll removido (publicação duplicada com dados antigos).
- **2026-11-25 · Skill impeccable instalada** (`.claude/skills/impeccable`, v4.11.0).
- **2026-11-25 · v2.1.0 — Visual "Cédulas do Real"** (skill impeccable): tintas das cédulas por grupo,
  numerais Archivo, cédulas com três faces viradas por arrasto/pontos/seletor, guilhoché em SVG.
  Revisão independente concluída com "ship". `PRODUCT.md`, `DESIGN.md` e `.impeccable/` adicionados.
  e2e passou a 39 verificações.
- **2026-11-25 · CLAUDE.md como índice modular** (skill `claude-md-index`): `docs/` e `.claude/rules/`.
- **2026-12-02 · Agente `gerente-de-projetos`** (`.claude/agents/`): o mesmo arquivo em todos os projetos, chamado no
  início e no fim de cada sessão pelo `CLAUDE.md`; confere Regras Absolutas, atualiza `docs/state.md` e `docs/roadmap.md`,
  revisa todos os projetos (inclusive a versão no ar) e cria projetos novos no mesmo formato. Revisão semanal por tarefa agendada.
- **2026-12-02 · Equipe do gerente** (`.claude/agents/`): `pesquisador-de-mercado`, `analista-de-conteudo-viral`,
  `analista-de-investimentos`, `estrategista-de-negocios`, `desenvolvedor`, `revisor-de-qualidade`, com política de
  autonomia (o que fazem sozinhos e o que pede confirmação). Radar do dia por tarefa agendada às 4h52 (Brasília).

- **2026-12-02 · v2.2.0 — Selic "vigente até" e Expectativas do Focus** (cache `atlas-v2.2.0`): a Selic mostra
  até quando a meta vale (data futura da SGS 432, próximo Copom); bloco "Expectativas do mercado (Focus)" com as
  medianas do ano (IPCA, Selic, Câmbio, PIB) direto da Olinda (CORS liberado) e a data da coleta. Snapshot
  passou a gravar `macro.selic.until`; cache e snapshot antigos continuam lidos.

- **2026-12-03 · v2.3.0/2.3.1 — agenda "Próximas datas"** (ideia A do Radar, aprovada e publicada pelo dono): cartão em
  "Juros e inflação" com Copom, Fed (horário de Brasília), IPCA, IPCA-15 e Focus; 5 próximas datas com fonte e status;
  datas de 2027 e IPCA de 11/12 como "a confirmar" (vieram de resumos de busca). Revisão: 1 grave e 2 menores corrigidos.
- **2026-12-03 · v2.4.0 — alerta de cripto ±5% em 24 h** (ideia C do Radar, aprovada e publicada pelo dono): aviso no
  canteiro "Criptomoedas" só com cotação ao vivo, com fonte e horário; leitor de tela anuncia só quando o alerta muda.
- **2026-12-03 · v2.5.0 — cartão IPCA-15 (prévia da inflação)** (ideia B do Radar, aprovada e publicada pelo dono): SGS 7478
  no navegador e no snapshot; acumulado de 12 meses calculado (`accum12m`, sem estimar mês faltante); e2e confere o cartão.

## Em andamento
- Nada.

## Backlog
- (Radar 10/12/2026) Tentar de novo quando o BCB recusar (SGS deu 400 de madrugada e respondeu horas depois); fonte reserva de cripto quando o CoinGecko der 429 (Binance é bloqueada em algumas regiões), com o horário do último dado válido; mostrar a data da última mudança da Selic pelo histórico da SGS 432 (a série é preenchida para a frente)
- (Radar 07/12/2026) Contar quantos pregões seguidos a PTAX sobe ou cai, pela lista de datas do SGS (feriado não quebra a sequência)
- (Radar 07/12/2026) Marcar o Focus como "defasado" quando a última `Data` da Olinda tiver mais de 7 dias; na Olinda, `$filter` com `or` dá erro 400: consultar um indicador por vez
- Ler o `DESIGN.md` com o usuário e ajustar nomes e descrições (o documentador não pôde fazer perguntas).
- Rodar `/impeccable doctor`: o hook de design do impeccable não está instalado no projeto.
- Validar o câmbio ao vivo da AwesomeAPI no aparelho do usuário (no IP da nuvem a cota estava esgotada).
- Testar o visual novo direto no endereço publicado e num iPhone físico.
- Snapshot como reserva do Focus (hoje, sem a Olinda e sem cache, o bloco mostra "indisponível").
- Quando só algumas séries do SGS falham, o painel usa o cache parcial e não cai no snapshot para a série que
  faltou (visto em 2026-12-02: falhas intermitentes de rede fizeram a Selic sumir numa carga sem cache).
- Primeira tela no iPhone SE (375×667): o seletor fica abaixo da barra de abas até rolar.
- Revisão da v2.2.0 (itens menores): (1) Focus vindo do cache não avisa "dados salvos" (`fetchedAt` calculado e não
  usado em `renderFocus`); (2) com cache da v2.1 sem `selicUntil`, o "vigente até" do snapshot é ignorado até a
  próxima consulta ao SGS; (3) o e2e não cobre `#focus-grid` nem o "vigente até"; (4) o `<br>` deixa o cartão da Selic
  mais alto que os vizinhos.
- Agenda: acrescentar as datas do IBGE de 2027 (IPCA e IPCA-15) quando o calendário sair; trocar `a-confirmar` por `prevista` depois de conferir na fonte.
- Agenda (revisão, menores): o Fed de 2027 tem só 7 decisões na lista (sem dezembro), conferir na fonte; evento do dia segue "hoje" depois do comunicado (poderia virar "já saiu"); sem link para a fonte na tela.
- Alerta de cripto (revisão, menor): e2e com cotação falsa para testar sempre o caminho com alerta visível.
- e2e: o teste 2 ("Botão atualizar busca dados novamente") falha às vezes por tempo de rede (visto em 2026-12-03 com e sem as mudanças do dia); tornar a espera mais robusta.
