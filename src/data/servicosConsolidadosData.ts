export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServicoConsolidadoData {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  description: string;
  supportedBrands: string[];
  problems: string[];
  solution: string;
  // Blocos de texto extras (React e prerender)
  sections?: { title: string; paragraphs: string[] }[];
  // Valor "a partir de" aprovado pelo Paulo (ex.: { value: "R$ 150", note: "..." }). Sem valor aprovado, não preencher: nada é exibido.
  priceFrom?: { value: string; note: string };
  // Links para paginas de modelo/defeito e servicos relacionados
  links?: { to: string; label: string }[];
  faqs: FAQItem[];
}

export const servicosConsolidados: Record<string, ServicoConsolidadoData> = {

  "conserto-de-iphone": {
    slug: "conserto-de-iphone",
    title: "Conserto de iPhone em Salvador: Tela, Bateria e Face ID",
    h1: "Conserto de iPhone em Salvador",
    metaDescription: "Conserto de iPhone em Salvador: tela, bateria, conector, câmera, Face ID e placa. Avaliação grátis e 90 dias de garantia na Boca do Rio.",
    description: "A Reparo Avançado conserta iPhone em Salvador, com loja na Boca do Rio: troca de tela e bateria, conector de carga, câmera, Face ID e reparo de placa. A avaliação é gratuita, o orçamento vem antes do serviço e a garantia é de 90 dias.",
    supportedBrands: [
      "iPhone 7 e 8",
      "iPhone X e XR",
      "iPhone 11",
      "iPhone 12",
      "iPhone 13",
      "iPhone 14",
      "iPhone 15"
    ],
    problems: [
      "Tela quebrada, com linhas, manchas ou toque falhando",
      "Bateria acabando rápido ou aparelho desligando com carga",
      "iPhone que desligou do nada e não liga mais, ou parou na maçã",
      "Não carrega ou só carrega com o cabo em certa posição",
      "Face ID indisponível",
      "Câmera tremendo, borrada ou com tela preta"
    ],
    solution: "O técnico testa o aparelho antes de indicar qualquer peça, porque o mesmo sintoma pode ter causas diferentes: um iPhone que não liga pode estar com a bateria, a tela, o conector ou a placa com defeito. Você recebe o orçamento e só então decide se quer fazer o reparo.",
    sections: [
      {
        title: "Meu iPhone desligou e não liga mais: o que fazer",
        paragraphs: [
          "Primeiro, deixe carregando por pelo menos 30 minutos com outro cabo e outro carregador. Depois tente reiniciar à força: no iPhone 8 e nos modelos mais novos, aperte e solte o volume para cima, aperte e solte o volume para baixo e segure o botão lateral até aparecer a maçã.",
          "Se nada aparecer, se o aparelho esquentar parado ou se ele tiver caído ou molhado, pare de tentar carregar e leve para avaliação."
        ]
      },
      {
        title: "Tela, bateria ou Face ID: o que muda em cada reparo",
        paragraphs: [
          "Na tela, existem opções de peça com qualidades diferentes, e vale perguntar qual será usada antes de aprovar. Na bateria, o sinal mais claro está em Ajustes > Bateria > Saúde da Bateria: abaixo de 80%, a Apple considera a bateria desgastada.",
          "O Face ID é o caso mais delicado, porque o sensor é ligado à placa do próprio aparelho. Nem todo caso tem reparo, e só a avaliação mostra se o seu tem."
        ]
      }
    ],
    links: [
      {
        to: "/blog/iphone-11-nao-liga-salvador",
        label: "iPhone 11 não liga"
      },
      {
        to: "/blog/iphone-13-nao-liga-salvador",
        label: "iPhone 13 não liga"
      },
      {
        to: "/blog/iphone-11-tela-quebrada-troca-salvador",
        label: "Tela quebrada do iPhone 11"
      },
      {
        to: "/blog/iphone-13-troca-de-tela-salvador",
        label: "Troca de tela do iPhone 13"
      },
      {
        to: "/blog/iphone-12-nao-carrega-salvador",
        label: "iPhone 12 não carrega"
      },
      {
        to: "/blog/iphone-11-face-id-nao-funciona-salvador",
        label: "Face ID do iPhone 11 não funciona"
      },
      {
        to: "/troca-de-bateria",
        label: "Troca de bateria"
      },
      {
        to: "/troca-de-tela",
        label: "Troca de tela"
      }
    ],
    faqs: [
      {
        question: "Vocês reparam Face ID que parou de funcionar?",
        answer: "Avaliamos, sim. Alguns casos têm reparo e outros não, porque o sensor é vinculado à placa do aparelho. A avaliação é gratuita e o resultado é informado antes de qualquer serviço."
      },
      {
        question: "O conserto do iPhone apaga meus dados?",
        answer: "Trocas de tela, bateria e conector não mexem na memória. No reparo de placa os dados costumam ser mantidos, mas não há como garantir, então faça backup se o aparelho ainda ligar."
      },
      {
        question: "O conserto de iPhone tem garantia?",
        answer: "Sim. Todos os serviços da Reparo Avançado têm 90 dias de garantia."
      },
      {
        question: "Onde fica a loja?",
        answer: "Na R. Abelardo Andrade de Carvalho, 8, Boca do Rio, em Salvador. Para outros bairros, consulte pelo WhatsApp a disponibilidade de coleta e entrega do aparelho."
      }
    ]
  },
  "troca-de-tela": {
    slug: "troca-de-tela",
    title: "Troca de Tela de Celular em Salvador | Reparo Avançado",
    h1: "Troca de Tela de Celular em Salvador",
    metaDescription: "Substituição de tela trincada ou touch quebrado para iPhone, Samsung, Xiaomi e Motorola. Display premium, serviço rápido e garantia na Boca do Rio.",
    description: "Se a tela do seu celular quebrou, manchou ou parou de responder ao toque, nossa troca de tela celular é a solução definitiva. Fazemos a troca de tela iphone e a troca de tela samsung, seja para um display manchado ou para uma tela quebrada iphone, com avaliação e orçamento antes do serviço.",
    supportedBrands: ["iPhone (Apple)", "Samsung Galaxy", "Xiaomi (Redmi/Poco)", "Motorola", "Realme"],
    problems: [
      "Vidro trincado ou completamente estilhaçado",
      "Touch screen falhando ou com toques fantasmas",
      "Tela preta (celular vibra ou toca, mas não exibe imagem)",
      "Linhas coloridas (verdes, roxas ou brancas) ou manchas na tela"
    ],
    solution: "Substituímos o display completo utilizando componentes de altíssima performance. Preservamos recursos originais do aparelho (como reprogramação do chip da tela para manter o True Tone ativo no iPhone e calibração fina da biometria no Samsung) com garantia de 3 meses.",
    faqs: [
      {
        question: "A tela quebrou, mas o touch ainda funciona. Preciso trocar tudo?",
        answer: "Na Reparo Avançado, avaliamos se é possível trocar apenas o vidro ou se a substituição completa da tela é necessária. O ideal é levar o aparelho para diagnóstico profissional na loja."
      },
      {
        question: "Quanto tempo demora a troca de tela?",
        answer: "A maioria das substituições de tela é realizada em até 1 hora, dependendo do modelo do dispositivo e da disponibilidade de peças em nosso laboratório."
      },
      {
        question: "As telas utilizadas mantêm a mesma qualidade da original?",
        answer: "Sim. Trabalhamos exclusivamente com telas premium de alta performance, garantindo a mesma resolução, vivacidade de cores e sensibilidade ao toque originais de fábrica."
      }
    ]
  },
  "troca-de-bateria": {
    slug: "troca-de-bateria",
    title: "Troca de Bateria de iPhone e Celular em Salvador",
    h1: "Troca de Bateria de iPhone e Celular em Salvador",
    metaDescription: "Troca de bateria de iPhone, Samsung, Xiaomi e Motorola em Salvador. Veja os sinais de desgaste. Avaliação grátis e 90 dias de garantia na Boca do Rio.",
    description: "A Reparo Avançado faz troca de bateria de iPhone, Samsung, Xiaomi, Motorola e Realme em Salvador, na loja da Boca do Rio. Antes da troca, o técnico confere se o problema é mesmo a bateria. A avaliação é gratuita e o serviço tem 90 dias de garantia.",
    supportedBrands: [
      "iPhone (Apple)",
      "Samsung Galaxy",
      "Xiaomi (Redmi/Poco)",
      "Motorola",
      "Realme",
      "Tablets",
      "Notebooks"
    ],
    problems: [
      "Bateria que acaba em poucas horas de uso",
      "Celular que desliga sozinho ainda marcando 20% ou 30%",
      "Porcentagem que cai ou sobe de repente",
      "Aparelho esquentando no uso leve ou no carregamento",
      "Bateria estufada, levantando a tela ou a tampa traseira"
    ],
    solution: "Nem toda descarga rápida é bateria. Aplicativo em segundo plano, conector de carga com defeito e consumo anormal na placa dão o mesmo sintoma. Por isso o aparelho é testado primeiro, e a troca só é indicada quando a bateria é a causa.",
    sections: [
      {
        title: "Como saber se a bateria do iPhone precisa ser trocada",
        paragraphs: [
          "Abra Ajustes > Bateria > Saúde da Bateria. Quando a capacidade máxima está abaixo de 80%, a Apple considera a bateria desgastada, e a troca costuma resolver a queda de autonomia.",
          "Se a saúde está alta e mesmo assim a carga some rápido, veja na mesma tela quais aplicativos mais consomem. Se nenhum se destacar, vale uma avaliação."
        ]
      },
      {
        title: "E no Samsung, Xiaomi e Motorola?",
        paragraphs: [
          "Muitos Android não mostram a saúde da bateria de forma clara. Nesses aparelhos, os sinais são desligar com carga, porcentagem que pula e tampa traseira levantando."
        ]
      },
      {
        title: "Bateria estufada: pare de usar",
        paragraphs: [
          "Se a tela ou a tampa estiver levantando, não carregue, não aperte e não fure o aparelho. A bateria estufada pode vazar ou pegar fogo. Desligue e leve para avaliação."
        ]
      }
    ],
    links: [
      {
        to: "/blog/iphone-11-bateria-descarregando-rapido-salvador",
        label: "Bateria do iPhone 11"
      },
      {
        to: "/blog/iphone-12-bateria-acabando-rapido-salvador",
        label: "Bateria do iPhone 12"
      },
      {
        to: "/blog/iphone-13-bateria-durando-pouco-salvador",
        label: "Bateria do iPhone 13"
      },
      {
        to: "/blog/iphone-14-bateria-quando-trocar-salvador",
        label: "Bateria do iPhone 14"
      },
      {
        to: "/blog/iphone-xr-bateria-fraca-salvador",
        label: "Bateria do iPhone XR"
      },
      {
        to: "/blog/galaxy-a54-bateria-acabando-rapido-salvador",
        label: "Bateria do Galaxy A54"
      },
      {
        to: "/blog/redmi-note-11-bateria-acabando-rapido-salvador",
        label: "Bateria do Redmi Note 11"
      },
      {
        to: "/blog/moto-g54-bateria-acabando-rapido-salvador",
        label: "Bateria do Moto G54"
      }
    ],
    faqs: [
      {
        question: "Depois da troca, o iPhone mostra a saúde da bateria em 100%?",
        answer: "Depende do modelo e do tipo de bateria usada. Em alguns iPhones, o sistema pode mostrar um aviso de peça depois da troca. Pergunte no orçamento como fica no seu modelo."
      },
      {
        question: "Quanto tempo leva a troca de bateria?",
        answer: "Depende do modelo e de a peça estar disponível. O prazo é informado junto com o orçamento."
      },
      {
        question: "A troca de bateria apaga meus dados?",
        answer: "Não. A troca não mexe na memória do aparelho. Mesmo assim, ter um backup atualizado é sempre recomendado."
      },
      {
        question: "A bateria nova tem garantia?",
        answer: "Sim. O serviço tem 90 dias de garantia."
      }
    ]
  },
  "reparo-em-placa": {
    slug: "reparo-em-placa",
    title: "Reparo de Placa de Celular em Salvador | Reparo Avançado",
    h1: "Reparo de Placa de Celular em Salvador",
    metaDescription: "especialistas em micro-soldagem BGA e diagnóstico de curto-circuito na placa de celulares. Recuperamos aparelhos condenados por outras oficinas.",
    description: "Quando outras assistências condenam o seu aparelho, nós realizamos o reparo de placa celular. Contamos com um laboratório avançado de microssoldagem celular para ressuscitar dispositivos considerados sem conserto, resolvendo problemas complexos como curtos totais, falhas de carga e defeitos de áudio.",
    supportedBrands: ["iPhone (Apple)", "Samsung Galaxy", "Xiaomi (Redmi/Poco)", "Motorola", "Notebooks (MacBook, Dell, etc.)"],
    problems: [
      "Celular não liga de forma alguma e não consome corrente no carregador",
      "Aparelho travado em loop infinito (tela da maçã ou logo da marca)",
      "Wi-Fi, Bluetooth ou sinal de operadora indisponíveis (chips cinzas)",
      "Danos severos por curtos de carregador genérico ou oxidação profunda"
    ],
    solution: "Efetuamos conserto microscópicos na placa, incluindo reballing de processador/memória, substituição de CIs de carga (como Tristar/Hydra), restauração de trilhas e eliminação de curtos em capacitores e resistores.",
    faqs: [
      {
        question: "O conserto de placa é seguro? Vou perder meus dados?",
        answer: "O conserto é seguro e realizado por profissionais sob microscópio. Na grande maioria dos casos, os dados do aparelho (fotos, contatos e arquivos) são preservados intactos, exceto quando há dano físico irreversível na memória (NAND)."
      },
      {
        question: "Por que outras oficinas condenam a placa e vocês conseguem recuperar?",
        answer: "A maioria das oficinas atua apenas na troca de módulos (tela, bateria, conectores). Nós possuímos equipamentos profissionais de análise térmica, soldagem BGA e profissionais formados em microeletrônica de precisão."
      },
      {
        question: "Quanto custa um conserto de placa?",
        answer: "O valor é baseado na complexidade do circuito afetado. O diagnóstico profissional inicial é 100% gratuito e o orçamento é apresentado antes de iniciarmos qualquer intervenção."
      }
    ]
  },
  "conserto-de-celular": {
    slug: "conserto-de-celular",
    title: "Conserto de Celular em Salvador: Tela, Bateria e Placa",
    h1: "Conserto de Celular em Salvador",
    metaDescription: "Conserto de celular em Salvador: troca de tela, bateria, conector de carga, câmera, áudio e placa. Avaliação gratuita e 90 dias de garantia na Boca do Rio.",
    description: "A Reparo Avançado é uma assistência técnica de celular em Salvador, com loja na Boca do Rio. Consertamos iPhone, Samsung, Xiaomi, Motorola e Realme: tela, bateria, conector de carga, câmera, áudio, botões e placa. A avaliação é gratuita e os serviços têm 90 dias de garantia.",
    supportedBrands: [
      "iPhone (Apple)",
      "Samsung Galaxy",
      "Xiaomi (Redmi/Poco)",
      "Motorola",
      "Realme"
    ],
    problems: [
      "Celular que desligou do nada e não liga mais",
      "Aparelho reiniciando sozinho ou travado no logo",
      "Tela quebrada, manchada ou clicando sozinha",
      "Não carrega ou avisa umidade no conector",
      "Câmera embaçada, tremendo ou sem foco",
      "Alto-falante baixo, microfone mudo ou botão afundado"
    ],
    solution: "O atendimento começa pela avaliação: o técnico testa o aparelho, identifica a causa e passa o orçamento. Você só faz o serviço se concordar. Não é preciso agendar, e quem prefere pode adiantar o caso pelo WhatsApp informando o modelo e o defeito.",
    sections: [
      {
        title: "Como funciona o conserto na loja",
        paragraphs: [
          "Você leva o aparelho até a R. Abelardo Andrade de Carvalho, 8, na Boca do Rio, de segunda a sexta das 8h às 18h ou sábado das 8h às 17h. Se mora em outro bairro, consulte pelo WhatsApp a disponibilidade de coleta e entrega.",
          "Depois da avaliação, você recebe o orçamento com o que precisa ser trocado ou reparado. Se não quiser seguir, retira o aparelho sem pagar pela avaliação."
        ]
      },
      {
        title: "Vale a pena consertar ou comprar outro?",
        paragraphs: [
          "Um bom critério é comparar o orçamento com o preço de um aparelho equivalente. Tela, bateria e conector costumam compensar em aparelhos que ainda atendem bem. Quando há vários defeitos juntos ou dano grave na placa, vale pensar na troca, e isso é dito na avaliação."
        ]
      },
      {
        title: "O que fazer antes de levar o celular",
        paragraphs: [
          "Se ele ainda liga, faça backup das fotos e conversas. Se molhou, desligue e não tente carregar. Se a bateria estufou, não aperte nem carregue o aparelho."
        ]
      }
    ],
    links: [
      {
        to: "/conserto-de-iphone",
        label: "Conserto de iPhone"
      },
      {
        to: "/troca-de-tela",
        label: "Troca de tela"
      },
      {
        to: "/troca-de-bateria",
        label: "Troca de bateria"
      },
      {
        to: "/celular-nao-liga",
        label: "Celular não liga"
      },
      {
        to: "/celular-nao-carrega",
        label: "Celular não carrega"
      },
      {
        to: "/reparo-em-placa",
        label: "Reparo de placa"
      },
      {
        to: "/blog/galaxy-a15-nao-liga-salvador",
        label: "Galaxy A15 não liga"
      },
      {
        to: "/blog/redmi-note-12-nao-liga-salvador",
        label: "Redmi Note 12 não liga"
      }
    ],
    faqs: [
      {
        question: "Vocês consertam tablet e notebook também?",
        answer: "Sim, consertamos celular, tablet e notebook. Não consertamos relógio inteligente nem fone de ouvido."
      },
      {
        question: "Qual é a garantia do conserto?",
        answer: "Todos os serviços têm 90 dias de garantia."
      },
      {
        question: "Preciso agendar para levar o celular?",
        answer: "Não. O atendimento na loja da Boca do Rio é por ordem de chegada, no horário comercial."
      },
      {
        question: "A avaliação é cobrada?",
        answer: "Não. A avaliação é gratuita e o orçamento é passado antes de qualquer serviço."
      }
    ]
  },
  "celular-nao-carrega": {
    slug: "celular-nao-carrega",
    title: "Celular Não Carrega? Conserto em Salvador | Reparo Avançado",
    h1: "Celular Não Carrega ou Mau Contato no Conector",
    metaDescription: "Celular com mau contato para carregar ou erro de umidade? diagnóstico gratuito e troca de conector USB-C ou Lightning na Boca do Rio, Salvador.",
    description: "Se o seu celular só carrega se inclinar o cabo, não reconhece o carregador ou exibe avisos de erro (como presença de umidade no conector), nós resolvemos o problema rapidamente.",
    supportedBrands: ["iPhone (Apple)", "Samsung Galaxy", "Xiaomi (Redmi/Poco)", "Motorola", "Realme"],
    problems: [
      "O cabo fica solto ou frouxo na entrada do celular",
      "O carregamento só inicia ao posicionar o cabo em determinado ângulo",
      "Alerta persistente de 'Umidade Detectada no Conector USB'",
      "Celular conecta no carregador mas a porcentagem não sobe"
    ],
    solution: "Realizamos a higienização técnica com solventes dielétricos (que resolve muitos casos de sujeira) ou a substituição cirúrgica do conector de carga (porta USB-C/Lightning) por um novo componente de alta condutividade.",
    faqs: [
      {
        question: "Sempre que o celular não carrega é necessário trocar a peça?",
        answer: "Não. Em muitos casos, o conector apenas acumulou fiapos de bolso e poeira comprimida, ou está com leve oxidação nos pinos. Fazemos uma higienização técnica sob o microscópio que resolve o problema a um custo menor."
      },
      {
        question: "Como resolver o erro persistente de umidade no Samsung?",
        answer: "Usamos calibração via sistema operacional e limpeza química ultrassônica do conector para reestabelecer os parâmetros elétricos corretos dos sensores, eliminando o erro falso sem necessidade de trocar a placa de carga na maioria das vezes."
      },
      {
        question: "A substituição do conector de carga é feita na hora?",
        answer: "Sim. A troca ou conserto do conector de carga costuma ser concluída em aproximadamente 1 hora em nosso laboratório."
      }
    ]
  },
  "celular-nao-liga": {
    slug: "celular-nao-liga",
    title: "Celular Não Liga? Conserto em Salvador | Reparo Avançado",
    h1: "Celular Não Liga ou Não Dá Sinais de Vida",
    metaDescription: "Smartphone apagou e não liga mais? Oferecemos diagnóstico 100% gratuito em Salvador (Boca do Rio) para identificar a causa exata e o conserto ideal.",
    description: "Quando um smartphone para de ligar repentinamente, pode ser desde um travamento simples de sistema operacional até falhas graves na placa. Nós oferecemos um diagnóstico gratuito de precisão.",
    supportedBrands: ["iPhone (Apple)", "Samsung Galaxy", "Xiaomi (Redmi/Poco)", "Motorola", "Realme"],
    problems: [
      "Aparelho apagou completamente e não dá sinal de carga nem imagem",
      "Celular liga (vibra ou emite som), mas a tela permanece preta",
      "Fica travado na tela inicial e reinicia em loop",
      "O LED de carga pisca, mas o aparelho não inicia"
    ],
    solution: "Testamos a saúde elétrica da bateria, o consumo de corrente na fonte de bancada, a integridade da tela e a placa para identificar o problema exato, aplicando o conserto adequado com transparência.",
    faqs: [
      {
        question: "Vocês cobram para descobrir por que o celular não liga?",
        answer: "Não. O nosso diagnóstico profissional é 100% gratuito. Nós abrimos o aparelho, analisamos os circuitos e apresentamos o orçamento. Se você optar por não fazer o serviço, não paga nada pelo orçamento."
      },
      {
        question: "Pode ser apenas um travamento de sistema?",
        answer: "Sim. Algumas falhas são causadas por 'crash' no sistema operacional. Nesses casos, realizamos um reset forçado físico ou reinstalação do sistema operacional para restaurar o celular sem abrir o aparelho."
      },
      {
        question: "Se o processador estiver queimado, o celular tem conserto?",
        answer: "Sim. Em aparelhos modernos, realizamos o reballing ou substituição de CIs integrados. Temos alta taxa de sucesso mesmo em falhas graves de processamento."
      }
    ]
  },
  "celular-caiu-na-agua": {
    slug: "celular-caiu-na-agua",
    title: "Celular Caiu na Água? Desoxidação em Salvador",
    h1: "Celular Caiu na Água ou Contato com Líquido",
    metaDescription: "Celular molhou na piscina, chuva ou no mar? Faça desoxidação profissional imediata. NÃO use arroz! Atendimento de urgência em Salvador.",
    description: "Qualquer aparelho que entra em contato com líquido sofre oxidação interna rápida, danificando os componentes. O nosso conserto de celular molhado através do processo de desoxidação de celular em banho ultrassônico remove os minerais corrosivos e aumenta significativamente as chances de salvar o dispositivo.",
    supportedBrands: ["iPhone (Apple)", "Samsung Galaxy", "Xiaomi (Redmi/Poco)", "Motorola", "Realme"],
    problems: [
      "Aparelho caiu no mar, piscina, vaso sanitário ou molhou na chuva",
      "Tela apresenta manchas esbranquiçadas de umidade por trás do vidro",
      "Câmeras embaçadas por condensação interna",
      "Celular parou de ligar ou descarrega em minutos após molhar"
    ],
    solution: "Efetuamos a desmontagem completa imediata, banho químico ultrassônico com solventes isopropílicos de alta pureza para interromper a corrosão, limpeza microscópica dos conectores e secagem controlada da placa.",
    faqs: [
      {
        question: "O celular caiu na água. Colocar no arroz resolve?",
        answer: "Não. O arroz não remove oxidação, sal, minerais ou umidade interna da placa. O recomendado é desligar o aparelho e procurar uma assistência técnica focada o quanto antes."
      },
      {
        question: "O que devo fazer imediatamente se o celular molhar?",
        answer: "Desligue o celular imediatamente, não tente conectá-lo ao carregador (a corrente elétrica em contato com a água causa curto-circuito fatal) e traga o aparelho o mais rápido possível para a oficina."
      },
      {
        question: "Celulares resistentes à água (IP68) precisam de conserto se molharem?",
        answer: "Sim, pois as borrachas de vedação do aparelho se degradam com o tempo, calor e quedas. Um aparelho IP68 com mais de 6 meses de uso pode facilmente permitir infiltração de água."
      }
    ]
  }
,
  "conserto-de-tablet": {
    slug: "conserto-de-tablet",
    title: "Conserto de Tablet em Salvador | Reparo Avançado",
    metaDescription: "Conserto de tablet em Salvador: troca de tela, bateria e reparo de placa de iPads e Galaxy Tabs. Avaliação grátis e 90 dias de garantia.",
    h1: "Conserto de Tablet em Salvador",
    description: "A Reparo Avançado oferece serviço técnico especializado para tablets das principais marcas. Sabemos o quanto o seu tablet é importante para trabalho, estudo ou entretenimento. Realizamos reparos complexos em placas, troca de telas que sofreram impacto e substituição de baterias viciadas.",
    supportedBrands: ["Apple (iPad, iPad Pro, iPad Air, iPad mini)", "Samsung (Galaxy Tab S, Tab A)", "Motorola", "Lenovo", "Xiaomi (Pad)"],
    problems: [
      "Tela trincada ou touch sem resposta",
      "Bateria descarregando rápido ou estufada",
      "Tablet não liga nem dá sinal de vida",
      "Conector de carga frouxo ou danificado",
      "Botões afundados ou quebrados",
      "Tablet molhou (banho químico/desoxidação)"
    ],
    solution: "Trabalhamos com equipamentos de precisão para garantir a integridade do seu dispositivo durante o reparo. Nossas telas mantêm o brilho e a resposta ao toque que você espera, e nossas baterias devolvem a autonomia original do seu tablet. Orçamento transparente e conserto ágil.",
    faqs: [
      {
        question: "Vale a pena consertar a tela do meu tablet antigo?",
        answer: "Na grande maioria das vezes, sim. A troca de tela tem um custo muito inferior à compra de um tablet novo do mesmo padrão."
      },
      {
        question: "Vocês consertam iPad que não carrega mais?",
        answer: "Sim. Muitas vezes o problema é apenas no conector Lightning ou USB-C, mas também fazemos o reparo direto no circuito de carga na placa lógica do iPad."
      }
    ]
  },
  "conserto-de-notebook": {
    slug: "conserto-de-notebook",
    title: "Conserto de Notebook em Salvador: SSD, Tela e Bateria",
    h1: "Conserto de Notebook em Salvador",
    metaDescription: "Conserto de notebook em Salvador: upgrade de SSD e RAM, carcaça, tela, teclado, bateria e manutenção preventiva. Avaliação gratuita e 90 dias de garantia.",
    description: "A Reparo Avançado conserta notebook em Salvador, na loja da Boca do Rio: troca de tela, teclado e bateria, upgrade de SSD e memória, reparo de carcaça e dobradiça, limpeza interna e reparo de placa. A avaliação é gratuita e os serviços têm 90 dias de garantia.",
    supportedBrands: [
      "Dell",
      "Lenovo",
      "Acer",
      "Asus",
      "HP",
      "Samsung",
      "Apple (MacBook)",
      "Vaio"
    ],
    problems: [
      "Notebook lento ou travando",
      "Não liga, ou liga e a tela fica preta",
      "Não carrega mesmo ligado na tomada",
      "Tela com listras, riscos, manchas ou piscando",
      "Esquentando e desligando sozinho",
      "Tela azul e reinício sozinho",
      "Carcaça quebrada ou dobradiça solta",
      "Teclado com teclas que não respondem"
    ],
    solution: "O notebook é testado antes do orçamento, porque sintomas parecidos têm custos bem diferentes. Uma tela com listras pode ser só o cabo que liga a tela à placa, e um notebook que não carrega pode estar com defeito na fonte, no conector, na bateria ou na placa.",
    sections: [
      {
        title: "Notebook com listras ou risco na tela",
        paragraphs: [
          "Ligue o notebook em uma TV ou monitor pelo cabo HDMI. Se a imagem externa estiver normal, o defeito está na tela ou no cabo dela. Se as listras aparecerem também na TV, a suspeita passa para o chip de vídeo ou a placa.",
          "Repare também se as listras mudam quando você mexe na tampa. Quando mudam, o cabo da tela ou a dobradiça costuma estar envolvido."
        ]
      },
      {
        title: "Notebook não carrega mesmo na tomada",
        paragraphs: [
          "Teste outra tomada e, se possível, outra fonte compatível com a mesma voltagem. Veja se o conector está frouxo ou se a luz de carga pisca. Se o notebook funciona na tomada mas a bateria não passa de 0%, a bateria é a principal suspeita."
        ]
      },
      {
        title: "Notebook lento: SSD, memória ou limpeza?",
        paragraphs: [
          "Se o notebook ainda usa HD, trocar por um SSD é o que mais reduz o tempo para ligar e abrir programas. Se ele trava com muitas abas abertas, pode faltar memória RAM. Se fica lento só depois de esquentar, o caso pede limpeza interna e troca da pasta térmica."
        ]
      }
    ],
    links: [
      {
        to: "/blog/tela-notebook-com-defeito-listras-piscando-sem-imagem",
        label: "Tela do notebook com listras ou piscando"
      },
      {
        to: "/blog/notebook-nao-carrega-bateria-carregador-conectado",
        label: "Notebook não carrega"
      },
      {
        to: "/blog/notebook-nao-liga-tela-preta-liga-mas-nao-mostra-nada",
        label: "Notebook liga mas a tela fica preta"
      },
      {
        to: "/blog/notebook-esquentando-desligando-sozinho",
        label: "Notebook esquentando e desligando"
      },
      {
        to: "/blog/notebook-tela-azul-reiniciando-sozinho-o-que-fazer",
        label: "Notebook com tela azul"
      },
      {
        to: "/blog/notebook-lento-quando-trocar-ssd-resolve",
        label: "Notebook lento: quando o SSD resolve"
      },
      {
        to: "/informacoes/conserto-de-notebook-boca-do-rio",
        label: "Conserto de notebook na Boca do Rio"
      },
      {
        to: "/informacoes/conserto-de-notebook-pituba",
        label: "Conserto de notebook na Pituba"
      }
    ],
    faqs: [
      {
        question: "Meu notebook está muito lento. SSD resolve?",
        answer: "Na maioria dos notebooks que ainda usam HD, sim, a diferença é grande. Se ele já tem SSD, a lentidão costuma ter outra causa, como pouca memória ou aquecimento."
      },
      {
        question: "Vocês consertam dobradiça de notebook?",
        answer: "Sim, consertamos carcaça e dobradiça. A avaliação mostra se dá para reconstruir o ponto quebrado ou se é preciso trocar a peça."
      },
      {
        question: "Trocar o HD por SSD apaga meus arquivos?",
        answer: "Os arquivos ficam no HD antigo e podem ser copiados para o SSD se o HD estiver funcionando. Avise antes do serviço o que você precisa manter."
      },
      {
        question: "O conserto de notebook tem garantia?",
        answer: "Sim. Todos os serviços têm 90 dias de garantia."
      }
    ]
  }
};
export const allConsolidatedServices = Object.values(servicosConsolidados);
export function getConsolidatedServiceBySlug(slug: string): ServicoConsolidadoData | undefined {
  return servicosConsolidados[slug];
}
export const servicesHubList = [
  { slug: "conserto-de-iphone", name: "Conserto de iPhone", desc: "Especialista Apple: Tela, Bateria 100%, Face ID e Placa.", iconName: "Smartphone" },
  { slug: "troca-de-tela", name: "Troca de Tela", desc: "Telas premium AMOLED/OLED. Cores vivas e touch perfeito.", iconName: "Smartphone" },
  { slug: "troca-de-bateria", name: "Troca de Bateria", desc: "Restauração de saúde 100% sem erros de sistema.", iconName: "Battery" },
  { slug: "reparo-em-placa", name: "conserto em placa", desc: "Micro-soldagem e eletrônica de alta complexidade.", iconName: "Cpu" },
  { slug: "conserto-de-celular", name: "Conserto Geral", desc: "conserto de câmeras, áudio, botões e carcaça.", iconName: "Wrench" },
  { slug: "celular-nao-carrega", name: "Não Carrega", desc: "Troca e limpeza de conectores USB-C e Lightning.", iconName: "BatteryCharging" },
  { slug: "celular-nao-liga", name: "Não Liga", desc: "diagnóstico gratuito de falha elétrica e inicialização.", iconName: "Power" },
  { slug: "celular-caiu-na-agua", name: "Caiu na Água", desc: "Banho químico ultrassônico imediato anti-oxidação.", iconName: "Droplet" },
  { slug: "conserto-de-tablet", name: "Conserto de Tablet", desc: "Tela, bateria, conector e placa de iPad e tablets Android.", iconName: "Tablet" },
  { slug: "conserto-de-notebook", name: "Conserto de Notebook", desc: "Tela, teclado, bateria, SSD, memória, dobradiça e limpeza.", iconName: "Laptop" }
];
