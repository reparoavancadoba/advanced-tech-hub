---
name: reparo-avancado-seo
description: SEO do site site.reparoavancado.com.br (assistencia tecnica em Boca do Rio, Salvador). Use para ler o Search Console, medir lotes, otimizar paginas existentes e montar a lista diaria de indexacao manual.
---

# Reparo Avancado SEO

## Regras fixas
- So otimizar paginas que ja existem. Nenhuma pagina ou artigo novo antes de 11/01/2027.
- Nao mudar slug, nao apagar pagina, nao criar paginas bairro x defeito, nao usar noindex.
- Nao mexer em pagina que esta subindo nem em slug congelado (FROZEN_SLUGS em src/data/blogTitle.ts).
- Nao mexer em pagina dentro de janela de medicao aberta (ver docs/BASELINE-CTR.md secao 5).
- Titulo ate 60 caracteres, com "Salvador". Meta ate 155. Conferir com node `[...str].length`.
- Nunca inventar estrelas, notas, precos ou prazos. Avaliacoes reais: 167 no Google (aggregateRating so com o link real do Maps).
- Nunca abrir google-service-account.json.

## Fatos verdadeiros da loja
- Conserta celular, tablet e notebook. Nao conserta smartwatch nem fone.
- Nao faz desbloqueio ou recuperacao de conta Google/Mi Cloud.
- Nao atende em domicilio. Faz busca e entrega, "consulte disponibilidade".
- Garantia de 90 dias em todos os servicos. Avaliacao gratis.
- Troca so do vidro e feita por parceiro terceirizado. Peliculas: 3D e privacidade basica, blindagem premium.

## Como ler o Search Console
- Conta certa: `https://search.google.com/u/1/search-console/performance/search-analytics?resource_id=sc-domain%3Asite.reparoavancado.com.br&metrics=CLICKS%2CIMPRESSIONS%2CCTR%2CPOSITION&breakdown=page&start_date=AAAAMMDD&end_date=AAAAMMDD`
- Filtro de pagina: parametro `page=!<url codificada>`.
- Os dados atrasam cerca de 2 dias. Janelas sempre do mesmo tamanho.
- So conta resultado com diferenca de 10+ cliques, numeros brutos.

## Fluxo de trabalho
1. Ler paginas e consultas (janela atual contra a anterior).
2. Separar: paginas subindo (nao mexer), paginas com muita impressao e CTR baixo (titulo/meta), paginas de servico fracas (conteudo e links internos).
3. Aplicar, rodar build e prerender, conferir titulos/metas duplicados e links quebrados, commit so dos arquivos da tarefa, push, conferir deploy.
4. Registrar em docs/BASELINE-CTR.md e CHANGELOG-SEO.md.
5. Entregar lista de ate 11 URLs por dia para indexacao manual. O Paulo indexa na mao; nunca pedir indexacao pela ferramenta.

## Calendario de medicao
19/12, 23/12, 24/12/2026, 30/12/2026 (Lote 14), 05/01, 09/01 e 15/01/2027.

## Respostas
Curtas, em portugues, um item embaixo do outro, sem emoji, sem fechar toda resposta pedindo confirmacao.
