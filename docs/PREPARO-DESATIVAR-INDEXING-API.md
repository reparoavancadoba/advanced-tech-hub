# Preparo: desativar a Indexing API para páginas comuns (NÃO EXECUTADO)

Status: preparado em 23/12/2026. Nada foi alterado em `.github/workflows/google-indexer.yml`. Só executar quando o Paulo mandar.

## Por que
A Indexing API do Google é oficialmente voltada a vagas de emprego e transmissões ao vivo. Para páginas comuns do site ela não é o caminho recomendado. A indexação passa a depender de sitemap, links internos, qualidade e do pedido manual no Search Console (até 11 URLs por dia).

## O que o workflow faz hoje
A cada push na `main`: instala, roda `npm run build`, grava o segredo `GOOGLE_SERVICE_ACCOUNT` em arquivo temporário, roda `npm run index:google` e commita `scripts/indexing-log.json`. Isso também gasta cerca de 10 minutos de build extra por push.

## Opção A (recomendada): desligar o disparo automático e manter o botão manual
Trocar o bloco `on:` por:

```yaml
on:
  workflow_dispatch:
```

Efeito: deixa de rodar a cada push. Continua possível rodar à mão no GitHub (Actions, Run workflow). O log `scripts/indexing-log.json` para de receber commits do robô, o que também acaba com os conflitos de push.

## Opção B: manter, mas restringir
Rodar só para as URLs de uma lista aprovada pelo Paulo. Exige alterar `scripts/google-indexer.ts`. Não recomendado, porque o ganho é o mesmo da indexação manual.

## Opção C: remover o workflow
Apagar o arquivo `.github/workflows/google-indexer.yml` e, depois, o segredo `GOOGLE_SERVICE_ACCOUNT` no GitHub (Settings, Secrets). Passo do Paulo, não do código.

## Depois de desativar
1. Conferir no GitHub, aba Actions, que o workflow não roda mais no próximo push.
2. Manter o sitemap em `public/sitemap.xml` (gerado no build) e conferir no Search Console, seção Sitemaps, que o status é "Sucesso".
3. Continuar com a indexação manual diária (máx. 11 URLs).
