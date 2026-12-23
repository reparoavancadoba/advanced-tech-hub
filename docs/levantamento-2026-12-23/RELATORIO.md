# Levantamento do site e blog Reparo Avançado (23/12/2026)

Somente leitura. Nenhum arquivo do site, configuração, DNS ou analytics foi alterado. Os arquivos desta pasta são novos e não foram commitados.

Legenda: FATO = comprovado (arquivo, commit ou leitura em produção). INFERÊNCIA = minha interpretação. NÃO VERIFICADO = existe no código, não confirmei em produção.

## 1. Resumo executivo

- FATO: 252 URLs no sitemap, todas respondendo em produção: 1 home, 200 artigos, 17 páginas de serviço/outras, 12 páginas de bairro (`/assistencia-tecnica-*`), 21 páginas `/informacoes/*` (serviço x bairro), 1 índice do blog.
- FATO: Search Console, 28 dias (16/11 a 13/12): 607 cliques, 136 mil impressões, CTR 0,4%, posição média 7,9. Celular: 431 cliques em 114,5 mil impressões. Desktop: 155 cliques em 20,1 mil.
- FATO: janelas iguais de 16 dias (03/12–18/12 contra 17/11–02/12): cliques 305 para 395 (+30%), impressões 67.723 para 95.996 (+42%).
- FATO: o site aparece na primeira página (posição média 7,9) mas quase ninguém clica. Páginas com 1.100 a 2.900 impressões têm 2 a 4 cliques.
- FATO: as páginas de dinheiro (serviço) são as mais fracas: `/conserto-de-celular` posição 13,7, `/conserto-de-iphone` 18,1, `/conserto-de-notebook` 33,4 (leitura de 15/12).
- INFERÊNCIA: o gargalo principal é o trecho do resultado (CTR) e a baixa autoridade das páginas de serviço, não a falta de páginas. 84% das impressões vêm do blog em celular.
- FATO: sem medição de cliente fechado. Não existe link entre clique no WhatsApp e venda.

## 2. Projeto

- FATO: domínio `site.reparoavancado.com.br`. `www.site...` redireciona 308 para a URL sem www. HTTP redireciona para HTTPS (não testei o HTTP em detalhe, só o www).
- FATO: Vite + React (SPA) com pré-geração estática (`scripts/prerender.ts`). Hospedagem Vercel, deploy automático da branch `main` do repositório `reparoavancadoba/advanced-tech-hub`. Há dois projetos Vercel no status do commit: `advanced-tech-hub-main` e `reparo-avancado-web-87`. NÃO VERIFICADO qual deles serve o domínio.
- FATO: blog em arquivos TypeScript (`src/data/editorialPosts*.ts`), unidos em `src/data/blogData.ts`. Páginas de serviço em `src/data/servicosConsolidadosData.ts`. Redirects em `vercel.json` (79) e `public/_redirects` (arquivo no formato Netlify, 406 linhas, provavelmente sem efeito na Vercel: NÃO VERIFICADO).
- FATO: primeiro commit com data 01/01/2025. 324 commits.
- FATO: integrações vistas no HTML de produção: Google Analytics 4 (G-NW99SM4Y06). Não há Tag Manager. WhatsApp em todas as 252 páginas. Link `tel:` em apenas 1 página das 252.
- FATO: workflow `.github/workflows/google-indexer.yml` roda a cada push e usa a Indexing API (segredo `GOOGLE_SERVICE_ACCOUNT`). Log em `scripts/indexing-log.json` (607 URLs, última 15/12 antes do registro de 20/12). Observação: a Indexing API oficial é para vagas de emprego e transmissões ao vivo. NÃO VERIFICADO se ela ajuda em páginas comuns. A indexação que importa tem sido a manual no Search Console.
- NÃO VERIFICADO: Google Business Profile (não tenho acesso). Pixel, CRM do site e chat: não vi.

## 3. Estratégia aplicada (resumo)

- FATO: dois eixos. (a) Páginas por modelo e defeito no blog (Lotes 11 e 12: 71 páginas, de 28/11 e 02/12). (b) Reescrita de título e meta de posts com muita impressão e pouco clique (Lotes 5, 6, 7, 10, 13) e das páginas de serviço (Lote 14, 15/12).
- FATO: regras que o Paulo fixou: sem mudar slug, sem apagar página, sem novas páginas bairro x defeito, sem inventar nota ou preço, sem promessa de prazo, título até 60 com "Salvador", meta até 155.
- FATO: indexação manual no Search Console, no máximo 11 URLs por dia.
- Resultado comprovado: ver seção 9. O melhor caso medido é o Lote 13 (toque fantasma: 3 para 14 cliques, impressões x6).
- Não funcionou ou não tem efeito visível ainda: os 3 posts corrigidos de 10/12 (3 para 3 cliques na leitura de 15/12). Lote 11 e 12 aparecem com impressões, mas com poucos cliques por página (leituras oficiais pendentes em 23/12 e 05/01).
- NÃO VERIFICADO: concorrentes acompanhados de forma contínua. Houve análise pontual no início do projeto, sem registro versionado nesta pasta.

## 4. Palavras-chave

- Arquivo `palavras-chave-inferidas.csv`: uma linha por URL com a palavra-chave inferida do título. NÃO é pesquisa de volume. Volume e dificuldade: NÃO TENHO ACESSO (nenhuma ferramenta de palavra-chave conectada).
- FATO (Search Console): consultas sem página própria vistas em 15/12: Poco X8/X7/F5/C65/C71/C75/C85, iPhone 16/17 "não liga", "tela OLED/incell". Consultas de dinheiro fracas: "troca de bateria iphone" (posição 34 a 41), notebook (18 a 43), "assistência técnica celular" (19,5), "conserto de tablet" (15,8).
- Para o Paulo exportar (Search Console, Desempenho, 16 meses, aba Consultas, com a conta `/u/1/`): consultas e páginas dos últimos 28 dias, 90 dias e 12 meses, com cliques, impressões, CTR e posição. Não consegui extrair isso nesta rodada.

## 5. Páginas (arquivo `paginas.csv`)

Colunas: url, tipo, title, tamanho do title, h1, meta, tamanho da meta, canonical, robots, palavras, links enviados, links recebidos, schema, imagens, imagens sem alt, WhatsApp, tel, no sitemap. Lido da produção em 23/12.

- FATO: 0 títulos duplicados, 0 metas duplicadas, 0 sem meta, 0 sem H1, 0 canonical divergente, 0 noindex.
- FATO: 1 título com 61 caracteres: `/blog/xiaomi-atualizacao-miui-travou-nao-liga` (congelado pela regra).
- FATO: 10 metas com 156 a 159 caracteres (limite adotado: 155): `/assistencia-tecnica-boca-do-rio-e-orla`, `/assistencia-tecnica-brotas`, `/blog/aviso-umidade-detectada`, `/blog/conserto-motorola-moto-g-edge-salvador`, `/blog/onde-consertar-celular-rapido-boca-do-rio-salvador`, `/blog/tablet-ipad-tela-quebrada-troca-salvador`, `/blog/troca-bateria-samsung-galaxy-salvador`, `/blog/troca-conector-carga-usb-c-celular-salvador`, `/blog/xiaomi-redmi-tela-manchada-linhas-coloridas`, `/informacoes/troca-de-bateria-iphone-11-salvador`. INFERÊNCIA: o Google corta perto de 155 a 160, impacto pequeno.
- FATO: páginas sem nenhum link interno recebido: `/blog/galaxy-a14-tela-quebrada-troca-salvador`, `/contato`, `/loja`, `/orcamento`. `/loja` provavelmente recebe link só do menu em JavaScript (NÃO VERIFICADO).
- FATO: 40 artigos recebem 0 ou 1 link interno. Menos linkados: assistencia-tecnica-especializada-xiaomi-salvador, autorizada-ou-independente-como-escolher-assistencia-tecnica, botao-power-iphone-afundado-nao-clica, botao-power-samsung-parou-de-funcionar, celular-caiu-vaso-sanitario-agua-doce.
- FATO: as 12 páginas de bairro `/assistencia-tecnica-*` recebem de 1 a 5 links cada, exceto `boca-do-rio` (212) e `salvador` (207). As 21 páginas `/informacoes/*` têm de 330 a 360 palavras cada.
- FATO: 8 artigos linkam para 2 páginas que existem mas ficam fora do sitemap: `/blog/troca-vidro-ou-tela-completa-celular-diferenca` (7 links) e `/blog/recuperacao-conta-google-micloud-salvador` (2). Também `/blog/pagina/2` (paginação). INFERÊNCIA: foram retiradas do sitemap de propósito (a de conta Google/Mi Cloud porque a loja não faz o serviço). Confirmar com o Paulo.
- FATO: schema presente: LocalBusiness em 238 páginas, BlogPosting em 200, FAQPage em 214, BreadcrumbList em 233, Service em 31. NAP no HTML: R. Abelardo Andrade de Carvalho, 8, Boca do Rio, CEP 41706-710, telefone (71) 99198-1437.
- FATO: `aggregateRating` não existe em nenhuma página (regra: só com link real do Maps). `sameAs` só tem Instagram e Facebook, sem o Google Maps.
- FATO: 0 imagens sem alt. Posts têm de 415 a 1.650 palavras (mediana 809). 29 posts têm menos de 500 palavras.
- FATO: `/informacoes/*` e `/assistencia-tecnica-*` existem apesar da regra "não criar bairro x defeito": já existiam antes deste trabalho. Não criei nenhuma.

## 6. Blog (arquivo `blog.csv`)

- FATO: 200 artigos no sitemap. Autor e data: não há data de publicação visível por artigo no CSV (campo está no BlogPosting; NÃO extraí nesta rodada).
- FATO: gerados por lotes com revisão do Paulo. Cadência: Lotes 11 e 12 em 28/11 e 02/12 (71 posts), depois só ajustes. Regra vigente: nenhum artigo novo antes de 11/01/2027.
- FATO: estrutura padrão do artigo: H1, resumo, causas, FAQ, CTA de WhatsApp com o título do artigo, link para página de serviço (e, desde 15/12, um segundo link em 12 posts).
- INFERÊNCIA (canibalização a vigiar): `iphone-nao-liga-tela-preta-maca-travada-11-ao-14` contra as páginas novas de iPhone 11/12/13 "não liga"; vários posts "celular não liga" (`celular-nao-liga-causas`, `celular-carrega-mas-nao-liga-causas`, `celular-nao-liga-motivos-salvador`) disputam consultas parecidas.
- Melhor desempenho (clicks nas janelas A/B de 16 dias): celular-apagou-do-nada (18/20), xiaomi-desligou (23/8), celular-xiaomi-nao-liga (17/20), iphone-desligou (11/31, caiu), aviso-umidade-detectada (14/29, caiu), tela-celular-clicando-sozinha-toque-fantasma (14/3, subiu).

## 7. SEO local

- FATO: 12 páginas de bairro e região, `areaServed` do schema alinhado ao perfil do Google (Barra, Pituaçu, Jardim Armação, Lauro de Freitas). `llms.txt` publicado com endereço, horário e nota.
- FATO: o `llms.txt` diz "5,0 com mais de 160 avaliações". O Paulo confirmou 167 em 20/12. NÃO atualizado (nesta etapa não alterei nada).
- NÃO VERIFICADO: categorias, fotos, posts, perguntas e respostas e serviços do Perfil da Empresa no Google. Citações e diretórios: não há registro. Avaliações: nota e quantidade só pelo Paulo (167, sem link do Maps).
- FATO: só 1 página com `tel:`. O botão de ligação praticamente não existe no site. INFERÊNCIA: perde contato de quem prefere ligar, principalmente no celular.

## 8. SEO técnico

| Item | Estado | Evidência |
|---|---|---|
| Títulos e metas únicos | feito | 0 duplicados em 252 páginas |
| H1 | feito | 0 sem H1 |
| Canonical | feito | 0 divergentes |
| Sitemap | feito | 252 URLs, todas respondem |
| robots.txt | feito | permite tudo, bloqueia /admin/, /api/, /private/, aponta o sitemap |
| Schema | parcial | LocalBusiness, BlogPosting, FAQ, Breadcrumb, Service. Sem aggregateRating |
| Imagens | feito | 0 sem alt; formatos e peso NÃO VERIFICADOS |
| Core Web Vitals | NÃO VERIFICADO | sem leitura de CrUX/PageSpeed nesta rodada |
| Redirects | feito | 79 em `vercel.json` (arquivo `redirects-vercel.csv`) |
| HTTPS e www | feito | www redireciona 308 |
| Renderização JS | feito | produção entrega H1, FAQ e links do artigo no HTML inicial |
| Indexação (cobertura) | NÃO VERIFICADO | não abri o relatório de páginas do Search Console |

Aviso: a pasta `dist` local ficou com HTML genérico depois de uma pré-geração avulsa (rodei só o prerender sem o build do Vite). Isso não afeta a produção. Refazer `npm run build` antes de qualquer teste local.

## 9. Conversão

- FATO: botão de WhatsApp em 252 páginas. No blog a mensagem leva o título do artigo, e há evento de GA4 com `article_slug` no código (Lote 7). NÃO VERIFICADO se o evento chega ao GA4 (não olhei o GA4).
- FATO: `/orcamento`, `/contato` e `/loja` sem links internos recebidos pelo HTML.
- NÃO TENHO ACESSO: GA4, cliques no WhatsApp, ligações, orçamentos e clientes fechados. Precisa exportar do GA4 (eventos por página, 90 dias).
- FATO: provas de confiança no site: garantia de 90 dias, avaliação grátis, endereço e horário. Fotos reais da loja: NÃO VERIFICADO.

## 10. Backlinks e distribuição

NÃO TENHO ACESSO. Não há ferramenta de backlink conectada. O Paulo pode exportar "Links" do Search Console (principais sites que apontam, páginas mais linkadas). `sameAs` aponta Instagram e Facebook.

## 11. Linha do tempo (commits)

| Data | Mudança | Evidência |
|---|---|---|
| 12/11 | Lotes 7 a 9: título/meta de CTR em 16 posts, 301 de slugs fantasmas, sufixo do title só se couber em 60, `llms.txt`, página `/loja` | b7825af, b23fb22, f32aca2, bfb918a |
| 13/11 | Estrutura da home, títulos de serviço, sitemap enxuto | d149b9b |
| 28/11 | Lote 10 (6 posts com Salvador e bairros) e Lote 11 (33 páginas modelo x defeito) | e2e4331, 0414cb0 |
| 02/12 | Lote 12 (38 páginas), 53 links internos corrigidos | 8f0adad, 2108952 |
| 05/12 | Lote 13 (4 posts com a consulta real) | b290473 |
| 10/12 | 3 títulos e links internos | 2ce4a32 |
| 15/12 | Lote 14: 4 páginas de serviço reescritas, rotas `/celular-nao-liga` e `/celular-nao-carrega` corrigidas | 9815c1a, 67a77bb |
| 20/12 | título de celular-nao-liga-causas, skill do projeto, plano de indexação | e66217c |

Resultados medidos: ver `docs/BASELINE-CTR.md` (seções 4, 5.3, 5.4, 5.5).

## 12. Problemas e pendências

- 10 metas com mais de 155 caracteres e 1 título de 61 (congelado).
- 40 artigos com 0 ou 1 link interno recebido; 4 páginas sem link.
- 29 posts com menos de 500 palavras (INFERÊNCIA: risco de conteúdo fino, principalmente os de modelo x defeito).
- 21 páginas `/informacoes/*` de serviço x bairro, com ~330 palavras (INFERÊNCIA: risco de duplicação entre elas; já existiam, não mexi).
- `llms.txt` ainda diz "mais de 160" avaliações; real é 167.
- Só 1 página com link de ligação.
- Sem leitura de GA4, cobertura de indexação, Core Web Vitals e backlinks.
- Depende do Paulo: link do Maps (para `sameAs` e `aggregateRating`), exportações do Search Console e do GA4, indexar manualmente as 4 URLs pendentes (conserto-placa-mae-iphone-curto, celular-carrega-mas-nao-liga-causas, garantia-de-conserto-de-celular-o-que-perguntar, samsung-nao-reconhece-cartao-sd-armazenamento), confirmar o status das duas páginas fora do sitemap.

## 13. Leitura estratégica (inferência, sem promessa de posição)

1. Buscas que mais importam (por dinheiro): conserto de celular Salvador, conserto de iPhone Salvador, troca de bateria iPhone Salvador, troca de tela celular Salvador, assistência técnica celular Boca do Rio, conserto de notebook Salvador, conserto de tablet Salvador, celular não liga Salvador, celular molhou Salvador, placa celular Salvador.
2. Maior chance de subir sem página nova: as páginas de serviço (posição 13 a 33) com mais links internos e conteúdo; os posts "celular não liga" e "tela não acende" (posição 7 a 8, CTR baixo).
3. Atualizar: posts fracos com menos de 500 palavras. Mesclar: avaliar os posts "celular não liga" que disputam a mesma busca. Não apaguei nem redirecionei nada.
4. Lacunas: Poco X7/X8/F5, iPhone 16/17 "não liga". Só depois de 11/01/2027 (regra do Paulo).
5. Limite principal hoje: CTR e autoridade das páginas de serviço, mais falta de medição de contato e venda.
6. Cinco mudanças, em ordem: (1) botão de ligação (`tel:`) nas páginas de serviço e no blog, métrica: ligações no GA4; (2) mais links internos dos posts que ganham impressão para `/conserto-de-celular`, `/conserto-de-iphone` e `/conserto-de-notebook`, métrica: posição dessas páginas; (3) nota real das 167 avaliações com link do Maps (`aggregateRating`/`sameAs`), métrica: CTR dos posts; (4) medir WhatsApp por página no GA4, métrica: contatos por artigo; (5) ajustar as 10 metas longas e o `llms.txt`, métrica: nenhuma relevante, é limpeza.
7. Não recomendo: criar páginas bairro x defeito, apagar páginas ou trocar slugs, mexer em título de página dentro de janela de medição, prometer preço ou prazo.

## 14. Arquivos gerados (pasta `docs/levantamento-2026-12-23/`)

- `RELATORIO.md`: este relatório.
- `paginas.csv`: 252 URLs com título, H1, meta, canonical, palavras, links, schema e CTA.
- `blog.csv`: os 200 artigos (mesmas colunas).
- `palavras-chave-inferidas.csv`: palavra-chave inferida por URL (sem volume).
- `redirects-vercel.csv`: os 79 redirects de `vercel.json`.

## Confirmações

- Nenhuma alteração foi feita no site, em configurações ou em publicação.
- Verificado em produção em 23/12/2026: títulos, metas, H1, canonical, robots, schema, links, imagens, `tel:`, WhatsApp, redirect do www, status das 252 URLs do sitemap, ID do GA4.
- Só do código ou de arquivos: lista de redirects (`vercel.json`, `public/_redirects`), workflow do indexador, `llms.txt`, histórico de commits.
- Do Search Console (leituras de 15/12 e 20/12 feitas nesta conversa, conta `/u/1/`): totais de 28 dias, janelas A/B de 16 dias, cliques e impressões por página.
- Sem acesso: GA4, Google Business Profile, cobertura de indexação, Core Web Vitals, backlinks, volume de palavras-chave, vendas.
