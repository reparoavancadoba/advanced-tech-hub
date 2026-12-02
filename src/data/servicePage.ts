// Pagina de servico para onde o post aponta ("Saiba mais sobre nosso servico").
// Usada pelo prerender e pelo React, para o link estatico e o hidratado serem iguais.
// Se o serviceSlug do post nao for uma rota real, cai no mapeamento por palavra-chave
// (antes, ~60 posts apontavam para enderecos que nao existem, como /face-id ou /diagnostico).

export const VALID_SERVICE_ROUTES = new Set<string>([
  "/troca-de-tela",
  "/troca-de-bateria",
  "/reparo-em-placa",
  "/conserto-de-celular",
  "/celular-nao-carrega",
  "/celular-nao-liga",
  "/celular-caiu-na-agua",
  "/conserto-de-tablet",
  "/conserto-de-notebook",
  "/conserto-de-iphone",
  "/assistencia-tecnica-salvador",
  "/servicos",
]);

interface PostLike {
  slug: string;
  title?: string;
  service?: string;
  h1?: string;
  serviceSlug?: string;
}

export function getServicePageForPost(post: PostLike): string {
  if (post.serviceSlug) {
    const s = post.serviceSlug.startsWith("/") ? post.serviceSlug : `/${post.serviceSlug}`;
    if (VALID_SERVICE_ROUTES.has(s)) return s;
  }
  const slug = post.slug.toLowerCase();
  const title = (post.title || "").toLowerCase();
  const service = (post.service || "").toLowerCase();
  const h1 = (post.h1 || "").toLowerCase();
  const combined = slug + " " + title + " " + service + " " + h1;

  if (combined.match(/\b(tablet|ipad|tab)/)) return "/conserto-de-tablet";
  if (combined.match(/\b(notebook|macbook|laptop|ssd|ram|dobradiça|teclado)/)) return "/conserto-de-notebook";
  if (combined.match(/\b(agua|água|umidade|maresia|oxidação|oxidacao|molhou|banho|desoxida|caiu.*(agua|água|mar|piscina|vaso|chuva)|arroz)/)) return "/celular-caiu-na-agua";
  if (combined.match(/\b(tela|display|touch|amoled|oled|incell|vidro|mancha|verde|branca|preta|linhas|fantasma|clicando.sozinho|lcd|trinca)/)) return "/troca-de-tela";
  if (combined.match(/\b(bateria|descarreg|saúde|saude|incha|carrega.*rapido|esquenta|aquece|superaquec)/)) return "/troca-de-bateria";
  if (combined.match(/\b(conector|carga|usb|carrega|não.carrega|nao.carrega|carreg)/)) return "/celular-nao-carrega";
  if (combined.match(/\b(placa|micro.sold|reballing|curto|ci |face.id|biometria|loop|não.liga|nao.liga|apagou|maca|reiniciando|wifi|bluetooth|sinal|chip.*cinza)/)) return "/reparo-em-placa";
  if (combined.match(/\b(não.liga|nao.liga|morto|apagou|desligou|power)/)) return "/celular-nao-liga";
  return "/conserto-de-celular";
}
