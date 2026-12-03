# Requisitos e regras de negócio

Contrato do produto. Atualize sempre que um requisito mudar ou for descoberto (com data).

## Dados de mercado
- Ativos: dólar, euro e libra (BRL); Ibovespa; S&P 500, Nasdaq, Dow Jones; Bitcoin e Ethereum (USD,
  com conversão aproximada em R$). Macro: Selic meta (SGS 432), CDI (4389), IPCA mensal (433),
  IPCA 12 meses (13522), PTAX dólar (1) e euro (21619). Juro real = (1+Selic)/(1+IPCA12) − 1.
- A série 432 traz datas futuras: filtrar `data <= hoje`. A série 4389 vem em ordem decrescente: ordenar.
- (2026-12-02) Selic "vigente até": a série 432 só devolve o futuro se `dataFinal` passar de hoje, por isso
  ela é pedida com 120 dias à frente. A data futura mais distante vira `macro.selic.until` (cache
  `bcb.selicUntil`; snapshot `macro.selic.until`, campo opcional) e só aparece se ainda for > hoje, como
  "vigente até dd/mm/aaaa (próximo Copom)". Nunca entra na série nem em selo/horário de atualização.
- (2026-12-02) Expectativas do Focus: mediana anual do ano corrente de IPCA, Selic, Câmbio e PIB Total, da
  API Olinda (`ExpectativasMercadoAnuais`, `baseCalculo eq 0`, `$orderby=Data desc`, `$top=1`; cada
  parâmetro com `encodeURIComponent`). A Olinda tem CORS: busca direta no navegador, cache `focus` em
  `atlas.cache.v1`, atualizada a cada 1 h. Fonte e horário exibidos = "Banco Central · coleta de dd/mm/aaaa"
  (campo `Data` da coleta). Sem dado: "indisponível". Medianas de outro ano no cache não são exibidas.
- Cada cotação carrega fonte, horário e tipo. Selos (`freshness()` em `assets/js/data.js`):
  Ao vivo; Atraso ~N min; Fechamento; PTAX oficial; Desatualizado (snapshot com mais de 3 h);
  Último dado válido (fonte ao vivo velha); Indisponível.
- Falha de fonte: mostrar o último dado válido salvo (`atlas.cache.v1`) com horário original, ou
  "indisponível". Fonte que falha espera 1, 2, 4… até 15 min antes de nova tentativa.
- AwesomeAPI aceita chave opcional (`?token=`), guardada só no aparelho (Configurações).

- (2026-12-03) Agenda "Próximas datas" (`assets/js/agenda.js`, puro, testado no Node): datas fixas do Copom
  (dia da decisão, 18h30), do Fed (dia da decisão; reunião de estratégia sem decisão não entra), IPCA e IPCA-15
  (IBGE), e o Focus calculado como a próxima segunda-feira. Mostra as 5 próximas, de hoje em diante, com fonte e
  status: `confirmada`, `prevista` (o órgão chama de provisória) ou `a-confirmar` (a equipe não conferiu na fonte
  oficial). Nada de data inventada: calendário ainda não publicado (ex.: IBGE de 2027) não entra. Quando faltam
  menos de 60 dias para a última data cadastrada, o selo avisa "precisa de atualização" (a revisão semanal confere).

- (2026-12-03) Alerta de movimento grande no cripto: aviso no topo do canteiro "Criptomoedas" quando uma cripto
  sobe ou cai 5% ou mais em 24 h (`AtlasIndicators.bigMoves`, testado no Node). Só com cotação **ao vivo** e variação
  de 24 h (Binance ou CoinGecko); snapshot ("dia (UTC)") e dado antigo não disparam. Mostra fonte e horário e diz que
  não é sinal de compra nem de venda. Só aparece com o Atlas aberto (sem notificação no celular: exigiria servidor).

- (2026-12-03) IPCA-15 (prévia da inflação): série SGS 7478 (variação mensal, confere com o IBGE: nov/2026 +0,22%),
  no navegador e no snapshot (`macro.ipca15`, campo novo e opcional). Cartão "IPCA-15 (prévia)" em "Juros e inflação"
  com o mês de referência e o acumulado de 12 meses **calculado** (`AtlasIndicators.accum12m`, compõe os 12 últimos
  meses; com mês faltando, não mostra). Cache antigo ou snapshot sem a série: o cartão simplesmente não aparece.

## Indicadores
- EMA: semente = SMA dos `n` primeiros; k = 2/(n+1). RSI: Wilder (média simples inicial, depois
  suavização). Calcular no histórico completo e só depois recortar o período exibido.

## Backtest (`assets/js/backtest.js`)
- Sinal no fechamento do candle t; execução na abertura de t+1 com slippage contra o operador.
- Compra: EMA rápida cruza acima da lenta e RSI dentro da faixa. Venda: cruzamento contrário ou RSI de
  saída (opcional). Só compra, uma posição por vez, sem reentrada sem novo cruzamento.
- Taxa por lado sobre o valor financeiro. Drawdown sobre o patrimônio marcado no fechamento.
  Profit factor = lucro bruto ÷ prejuízo bruto.
- Posição aberta no fim: avaliada no último fechamento, já com custos de saída.
- Buy and hold: mesmo dia de início e mesmos custos. Candle do dia em andamento é descartado.
- `tradeFrom`: candles anteriores só aquecem indicadores (aquecimento = max(60, 3 × EMA lenta)).
- Resultado sempre rotulado como simulação histórica.

## Diário (`assets/js/journal.js`)
- Campos: data, data de saída, ativo, direção (long/short), entrada, saída (vazia = aberta),
  quantidade, taxas, moeda (BRL/USD), setup, observações. Resultado = (saída − entrada) × qtd × direção − taxas.
- Persistência em `localStorage` na chave `atlas.journal.v1`.
- CSV no padrão Excel pt-BR: separador `;`, vírgula decimal, BOM UTF-8.
- Backup JSON `{format: "atlas-invest-lab-backup", schema: 1, trades}`; restauração aceita também lista
  simples com campos em português; opções "Juntar" (por id) ou "Substituir tudo".
- Números aceitam formato brasileiro: "10.000" = 10000; "5,4321" = 5.4321; "1.234,56" = 1234.56.

## Interface
- Mobile-first, iPhone: campos com fonte ≥ 16 px, alvos de toque ≥ 32×44 px, sem rolagem horizontal.
- Primeira tela do iPhone 13 (390×844): dólar com gráfico, seletor de período e topo da primeira cédula
  acima da barra de abas.
- Faixas mínima–máxima nunca arredondam para fora da faixa real (3 casas no celular, para dentro).
- Estados obrigatórios: carregando, atualizado, desatualizado, erro de conexão, sem dados.
