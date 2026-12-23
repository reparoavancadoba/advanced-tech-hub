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

// Segundo link de servico, com ancora propria, so em posts escolhidos a mao
// (tem trafego e nao subiram). Renderizado pelo prerender e pelo React.
export const EXTRA_SERVICE_LINKS: Record<string, { before: string; to: string; label: string }> = {
  "bateria-xiaomi-inchada-descolando-tela": { before: "Para trocar a bateria do Xiaomi, Redmi ou Poco, veja a página de", to: "/troca-de-bateria", label: "troca de bateria de celular em Salvador" },
  "assistencia-tecnica-xiaomi-salvador-conserto": { before: "Veja todos os reparos de Xiaomi, Redmi e Poco na página de", to: "/conserto-de-celular", label: "conserto de celular em Salvador" },
  "xiaomi-nao-liga-e-nao-carrega-o-que-fazer": { before: "Se o Xiaomi continuar sem ligar depois dos testes, veja o", to: "/reparo-em-placa", label: "reparo de placa de celular em Salvador" },
  "iphone-11-nao-carrega-conector-ou-bateria": { before: "Se o problema continuar depois dos testes, veja como funciona o", to: "/conserto-de-iphone", label: "conserto de iPhone em Salvador" },
  "por-que-iphone-13-esquenta-muito": { before: "Se o aquecimento não passar, conheça nosso", to: "/conserto-de-iphone", label: "conserto de iPhone na Boca do Rio" },
  "iphone-15-nao-carrega-usb-c": { before: "Para outros defeitos do aparelho, veja a página de", to: "/conserto-de-iphone", label: "conserto de iPhone" },
  "iphone-14-pro-max-conserto-salvador": { before: "Veja todos os reparos que fazemos na página de", to: "/conserto-de-iphone", label: "conserto de iPhone em Salvador" },
  "assistencia-tecnica-iphone-salvador-especializada": { before: "A lista completa de serviços está na página de", to: "/conserto-de-iphone", label: "conserto de iPhone em Salvador" },
  "face-id-parou-de-funcionar": { before: "Veja também outros reparos na página de", to: "/conserto-de-iphone", label: "conserto de iPhone" },
  "camera-iphone-tremula-manchas-salvador": { before: "Além da câmera, fazemos tela, bateria e placa: veja o", to: "/conserto-de-iphone", label: "conserto de iPhone em Salvador" },
  "iphone-descarregando-rapido-calor-salvador": { before: "Se não for a bateria, veja os outros casos em", to: "/conserto-de-iphone", label: "conserto de iPhone" },
  "conserto-placa-mae-iphone-curto": { before: "Nem todo defeito é na placa. Veja os demais reparos em", to: "/conserto-de-iphone", label: "conserto de iPhone em Salvador" },
  "celular-carrega-mas-nao-liga-causas": { before: "Se o aparelho continuar sem ligar, veja como funciona o", to: "/conserto-de-celular", label: "conserto de celular em Salvador" },
  "garantia-de-conserto-de-celular-o-que-perguntar": { before: "Veja o que fazemos na página de", to: "/conserto-de-celular", label: "conserto de celular em Salvador" },
  "samsung-nao-reconhece-cartao-sd-armazenamento": { before: "Se o defeito for no aparelho, conheça nosso", to: "/conserto-de-celular", label: "conserto de celular" },
};

// Link contextual de um post para outro que recebe poucos links internos (0 ou 1).
// Só entra em posts que não são congelados nem estão em janela de medição.
// Renderizado pelo prerender e pelo React (um parágrafo, âncora descritiva).
export const EXTRA_POST_LINKS: Record<string, { before: string; to: string; label: string }> = {
  "troca-de-bateria-iphone-salvador-saude-100": { before: "Quer entender as peças? Leia sobre a", to: "/blog/troca-de-bateria-iphone-11-12-13-original", label: "troca de bateria de iPhone 11, 12 e 13" },
  "como-saber-hora-trocar-bateria-iphone": { before: "Usa iPhone 15? Veja por que a", to: "/blog/iphone-15-bateria-descarregando-salvador", label: "bateria do iPhone 15 descarrega rápido" },
  "troca-tela-iphone-true-tone-salvador": { before: "Tem um modelo mais novo? Veja a", to: "/blog/iphone-15-troca-de-tela-salvador", label: "troca de tela do iPhone 15 em Salvador" },
  "troca-tela-iphone-13-14-cuidados-face-id": { before: "Depois de atualizar o sistema, a tela pode mudar: veja o caso da", to: "/blog/tela-iphone-13-verde-branca-apos-atualizacao", label: "tela do iPhone 13 verde ou branca" },
  "reparo-face-id-iphone-salvador": { before: "Se o problema começou de repente, leia por que o", to: "/blog/face-id-parou-de-funcionar", label: "Face ID parou de funcionar" },
  "maresia-salvador-corrosao-iphone": { before: "Calor e umidade também afetam o Face ID: veja o que fazer quando o", to: "/blog/face-id-parou-apos-banho-vapor", label: "Face ID para depois de banho com vapor" },
  "quanto-custa-trocar-a-tela-do-celular-por-marca": { before: "Para aparelhos dessa marca, veja a página de", to: "/blog/assistencia-tecnica-especializada-xiaomi-salvador", label: "assistência técnica Xiaomi, Redmi e Poco em Salvador" },
  "como-escolher-assistencia-tecnica-celular-confiavel": { before: "Na dúvida entre as opções, leia", to: "/blog/autorizada-ou-independente-como-escolher-assistencia-tecnica", label: "assistência autorizada ou independente: como escolher" },
  "iphone-nao-liga-avaliacao-placa-salvador": { before: "Se o botão lateral parece afundado ou não clica, veja", to: "/blog/botao-power-iphone-afundado-nao-clica", label: "botão power do iPhone que não clica" },
  "samsung-com-tela-preta": { before: "Se o aparelho não responde ao botão lateral, veja", to: "/blog/botao-power-samsung-parou-de-funcionar", label: "botão power do Samsung que parou de funcionar" },
  "conserto-de-celular-salvador": { before: "Para botões que não respondem, leia sobre o", to: "/blog/conserto-botao-power-volume-celular-salvador", label: "conserto de botão power e volume em Salvador" },
  "celular-caiu-no-mar-armacao-desoxidacao": { before: "Água doce também causa dano: veja o que fazer se o", to: "/blog/celular-caiu-vaso-sanitario-agua-doce", label: "celular caiu no vaso sanitário" },
  "bateria-esquentando-amarela-nao-carrega-100": { before: "Se a bateria trava em um valor, leia sobre o", to: "/blog/celular-carrega-mas-porcentagem-nao-sobe", label: "celular que carrega mas a porcentagem não sobe" },
  "o-que-e-reparo-de-placa-de-celular": { before: "Quando o problema é de sinal, veja", to: "/blog/celular-nao-conecta-wifi-bluetooth-cinza", label: "celular que não conecta no Wi-Fi ou Bluetooth" },
  "onde-consertar-celular-boca-do-rio-salvador": { before: "Veja também o atendimento para quem mora em", to: "/blog/conserto-celular-pituba-imbui-costa-azul", label: "Pituba, Imbuí e Costa Azul" },
  "reparo-placa-celular-salvador-vale-a-pena": { before: "No iPhone, o curto na placa tem um caso à parte: veja", to: "/blog/conserto-placa-mae-iphone-curto", label: "conserto de placa-mãe de iPhone com curto" },
  "troca-tela-samsung-s23-s24-salvador": { before: "Para a linha A, veja a", to: "/blog/galaxy-a14-tela-quebrada-troca-salvador", label: "troca de tela do Galaxy A14" },
  "bateria-samsung-desliga-30-porcento": { before: "Em outro modelo da linha A, veja", to: "/blog/galaxy-a52-bateria-acabando-rapido-salvador", label: "Galaxy A52 com bateria acabando rápido" },
  "erro-umidade-samsung-conector-salvador": { before: "Se o Galaxy S23 não carrega, veja", to: "/blog/galaxy-s23-nao-carrega-salvador", label: "Galaxy S23 que não carrega" },
  "quanto-custa-consertar-celular-salvador-cuidado": { before: "Antes de fechar, saiba", to: "/blog/garantia-de-conserto-de-celular-o-que-perguntar", label: "o que perguntar sobre a garantia do conserto" },
  "vale-pena-consertar-iphone-antigo-analise": { before: "Pensando em comprar usado? Veja", to: "/blog/iphone-11-usado-vale-a-pena-o-que-checar", label: "o que checar ao comprar um iPhone 11 usado" },
  "iphone-nao-liga-tela-preta-maca-travada-11-ao-14": { before: "Se ele não sai da maçã, veja", to: "/blog/iphone-preso-na-maca-loop-infinito", label: "iPhone preso na maçã em loop" },
  "troca-de-tela-celular-salvador-original": { before: "Se o seu é um iPhone XR, veja a", to: "/blog/iphone-xr-tela-quebrada-troca-salvador", label: "troca de tela do iPhone XR" },
  "tela-samsung-mancha-verde-linhas-salvador": { before: "Se a mancha é roxa e aumenta, leia sobre a", to: "/blog/mancha-roxa-tela-samsung-crescendo", label: "mancha roxa que cresce na tela do Samsung" },
  "audio-iphone-baixo-ruido-higienizacao-salvador": { before: "Se o problema é o som que sai, veja também", to: "/blog/microfone-iphone-nao-funciona-audio-mudo", label: "microfone do iPhone que não funciona" },
  "motorola-reiniciando-tela-azul-apagou": { before: "Em um modelo mais simples, veja o", to: "/blog/moto-e22-nao-liga-salvador", label: "Moto E22 que não liga" },
  "troca-tela-motorola-moto-g-quebrada": { before: "Para o Moto G84, veja a", to: "/blog/moto-g84-tela-quebrada-troca-salvador", label: "troca de tela do Moto G84" },
  "celular-motorola-nao-carrega": { before: "Se a linha Edge não liga, veja", to: "/blog/motorola-edge-nao-liga-boca-do-rio", label: "Motorola Edge que não liga" },
  "assistencia-tecnica-samsung-salvador-autorizada": { before: "Se está em dúvida sobre o valor da tela, veja", to: "/blog/quanto-custa-trocar-tela-samsung-s23", label: "quanto custa trocar a tela do Samsung S23" },
  "ipad-nao-carrega-conector-ou-placa": { before: "Se a tela do iPad também quebrou, veja a", to: "/blog/tablet-ipad-tela-quebrada-troca-salvador", label: "troca de tela de iPad em Salvador" },
  "camera-iphone-12-tremendo": { before: "Se o vidro da lente trincou, leia sobre a", to: "/blog/troca-vidro-camera-traseira-iphone-quebrado", label: "troca do vidro da câmera traseira do iPhone" },
  "diferenca-bateria-original-paralela": { before: "Na dúvida entre consertar ou trocar, leia", to: "/blog/vale-a-pena-consertar-celular-ou-comprar-novo", label: "vale a pena consertar o celular ou comprar novo" },
  "iphone-caiu-na-agua-desoxidacao-salvador": { before: "Depois da água, o Wi-Fi e o Bluetooth costumam falhar: veja", to: "/blog/wifi-bluetooth-iphone-chip-radio-salvador", label: "Wi-Fi e Bluetooth do iPhone com falha no chip de rádio" },
};
