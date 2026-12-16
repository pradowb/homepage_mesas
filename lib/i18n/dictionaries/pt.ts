/**
 * Textos em português (idioma por omissão). O inglês (`en.ts`) tem de seguir exatamente esta forma.
 * Valores entre [ ] são dados por preencher pelo ateliê: enquanto assim estiverem, não aparecem no site.
 *
 * Títulos com ênfase: [antes, em itálico, depois] → "Prontas a <em>entregar</em>."
 */

export type Emphasis = [string, string, string];

export const pt = {
  meta: {
    title: "Mesas em madeira maciça e resina, feitas à mão em Portugal",
    description:
      "Ateliê português de mesas em madeira maciça e resina epóxi. Peças únicas prontas a entregar e mesas por medida para casas, arquitetos e designers de interiores.",
  },

  site: {
    descriptor: "Ateliê de mesas",
    heroAlt:
      "Mesa Resina Branca com Pinhas: madeira maciça clara com faixa central de resina branca translúcida e três pinhas incrustadas, em luz natural",
  },

  // Mensagens pré-preenchidas do WhatsApp (o link é gerado em `lib/whatsapp.ts`)
  whatsapp: {
    general: "Olá, gostaria de saber mais sobre as vossas mesas.",
    order: "Olá, gostaria de encomendar uma mesa por medida.\nTipo de mesa:\nMedidas:\nCidade:",
    buy: (table: string) => `Olá, tenho interesse na ${table}. Ainda está disponível?`,
  },

  a11y: {
    skip: "Saltar para o conteúdo",
    newWindow: "abre numa nova janela",
  },

  language: {
    label: "Idioma",
    names: { pt: "Português", en: "English" },
  },

  announcement: {
    primary: "Entrega e instalação em Portugal continental",
    secondary: "Peças únicas, feitas à mão no nosso ateliê",
  },

  nav: [
    { href: "/#prontas", label: "Mesas prontas" },
    { href: "/#sob-medida", label: "Sob medida" },
    { href: "/#materiais", label: "Materiais" },
    { href: "/#processo", label: "Processo" },
    { href: "/#atelie", label: "O Ateliê" },
  ],

  header: {
    home: "página inicial",
    mainNav: "Principal",
    mobileNav: "Menu",
    menu: "Menu",
    close: "Fechar",
    whatsapp: "Falar no WhatsApp",
  },

  footer: {
    tagline: "Mesas em madeira maciça e resina epóxi, desenhadas e feitas à mão em Portugal.",
    navTitle: "Navegação",
    links: [
      { href: "/#prontas", label: "Mesas prontas" },
      { href: "/#sob-medida", label: "Sob medida" },
      { href: "/#materiais", label: "Materiais" },
      { href: "/#processo", label: "Processo" },
      { href: "/#atelie", label: "O Ateliê" },
      { href: "/#faq", label: "Perguntas frequentes" },
      { href: "/#contacto", label: "Contacto" },
    ],
    contacts: "Contactos",
    legal: {
      privacy: "Privacidade",
      complaints: "Livro de Reclamações",
    },
    whatsappFloat: "Falar no WhatsApp",
  },

  hero: {
    eyebrow: ["Ateliê em Portugal", "Peças únicas"],
    lines: ["Madeira,", "resina e", "tempo."],
    intro:
      "Mesas em madeira maciça e resina epóxi, desenhadas e feitas à mão no nosso ateliê. Prontas a entregar, ou criadas à medida do seu espaço.",
    primary: "Ver mesas prontas",
    secondary: "Encomendar a minha mesa",
  },

  ready: {
    label: "Prontas a entregar",
    title: ["Prontas a ", "entregar", "."] as Emphasis,
    intro:
      "Cada mesa existe numa única unidade. Quando é vendida, não volta a ser feita igual — a prancha de origem não se repete.",
  },

  product: {
    unique: "Peça única",
    sold: "Vendida",
    dimensions: "Medidas",
    wood: "Madeira",
    buy: "Comprar pelo WhatsApp",
    ariaBuy: (title: string) => `Comprar ${title} pelo WhatsApp`,
    ariaSold: (title: string) => `${title} — vendida`,
    imageOf: (i: number, n: number) => `Ver imagem ${i} de ${n}`,
  },

  bespoke: {
    label: "Sob medida",
    title: ["Desenhada para o ", "seu", " espaço."] as Emphasis,
    imageAlt: "Mesa de centro em madeira maciça e resina translúcida com flores secas, com pés em aço preto, numa sala de estar com painel ripado",
    intro:
      "Partimos das medidas, da luz e da forma como vive a divisão. Escolhe connosco a prancha, a madeira e o acabamento da resina — e recebe uma mesa que só existe na sua casa.",
    steps: [
      {
        title: "Conte-nos o espaço",
        text: "Medidas, utilização e referências. Pode enviar plantas ou fotografias da divisão.",
      },
      {
        title: "Proposta e amostras",
        text: "Desenho técnico, escolha da prancha e amostras de madeira e resina para aprovar.",
      },
      {
        title: "Produção e instalação",
        text: "A mesa é feita no ateliê e instalada por nós. Acompanha cada fase por fotografia.",
      },
    ],
    order: "Encomendar a minha mesa",
    professionals:
      "Arquitetos e designers de interiores: preparamos desenhos técnicos e amostras físicas para o seu projeto.",
  },

  materials: {
    label: "Materiais",
    title: ["A matéria ", "decide", "."] as Emphasis,
    intro:
      "Trabalhamos poucas madeiras, todas maciças e de origem controlada, e quatro acabamentos de resina pensados para as acompanhar — nunca para competir com elas.",
    woodsTitle: "Madeiras",
    resinsTitle: "Acabamentos de resina",
    woods: [
      { name: "Nogueira europeia", note: "Tom quente e veio expressivo. A nossa madeira de assinatura.", alt: "Amostra de nogueira europeia, macro do veio" },
      { name: "Carvalho", note: "Denso e estável, de grão aberto. Envelhece com dignidade.", alt: "Amostra de carvalho, macro do veio" },
      { name: "Castanho", note: "Madeira da tradição portuguesa, com nós e caráter.", alt: "Amostra de castanho com nó natural" },
      { name: "Freixo", note: "Claro e elástico, ideal para linhas finas e acabamentos naturais.", alt: "Amostra de freixo claro, macro do veio" },
    ],
    resins: [
      { name: "Branca", note: "Leitosa e translúcida. Deixa ver o que fica suspenso no interior.", alt: "Pinha suspensa em resina epóxi branca translúcida entre pranchas de madeira" },
      { name: "Azul", note: "Cor intensa, com profundidade, que se torna o centro da peça.", alt: "Resina epóxi azul com textura entre duas pranchas de madeira maciça" },
      { name: "Preta", note: "Profunda e brilhante. Realça o desenho natural da madeira.", alt: "Faixa de resina epóxi preta brilhante entre madeira maciça clara" },
      { name: "Cor à medida", note: "Desenvolvemos a tonalidade consigo, a partir de amostras físicas.", alt: "Resina epóxi verde-água, exemplo de cor desenvolvida à medida" },
    ],
  },

  process: {
    label: "Processo artesanal",
    title: ["Do tronco à ", "mesa", "."] as Emphasis,
    intro: "Cinco etapas, todas feitas no ateliê pelas mesmas mãos. É um processo lento — e é por isso que as mesas duram.",
    step: "Etapa",
    steps: [
      {
        title: "Seleção da prancha",
        text: "Escolhemos cada prancha à mão, pelo veio, pelos nós e pela forma como a madeira cresceu.",
        alt: "Prancha de madeira maciça com bordo natural sobre cinco amostras de madeira identificadas — nogueira, carvalho, freixo, teca e carvalho europeu —, com pranchas empilhadas na oficina",
      },
      {
        title: "Secagem e estabilização",
        text: "A madeira seca lentamente até ao teor de humidade certo, para não empenar em sua casa.",
        alt: "Tampo de pranchas de madeira com resina branca translúcida já vazada, com pinhas e ramos de pinheiro no interior, a estabilizar sobre papel de proteção",
      },
      {
        title: "Corte e união",
        text: "Cortamos, aplainamos e unimos as pranchas, preservando o bordo vivo sempre que faz sentido.",
        alt: "Artesão de máscara e óculos de proteção a aplanar um tampo de madeira com faixas de resina com uma fresadora sobre guias, enquanto outra pessoa aspira a serradura",
      },
      {
        title: "Vazamento da resina",
        text: "A resina é vazada em camadas finas e cura durante dias, sem pressa, para ficar estável.",
        alt: "Artesão com máscara e luvas a verter resina cor de âmbar de um balde para um molde de madeira, no ateliê",
      },
      {
        title: "Acabamento e entrega",
        text: "Lixagem progressiva, óleo natural e inspeção final. Depois, instalamos a peça connosco.",
        alt: "Lixagem de uma tábua com resina magenta no ateliê",
      },
    ],
  },

  atelier: {
    label: "O Ateliê",
    title: ["Pequeno, ", "por escolha", "."] as Emphasis,
    imageAlt: "Mesa com resina branca e pinhas em produção no ateliê, com o artesão ao fundo",
    paragraphs: [
      "Somos um ateliê de marcenaria em Portugal. Fazemos poucas mesas por ano, do primeiro corte ao último acabamento, para que cada uma tenha o tempo de que precisa.",
      "Trabalhamos com madeira maciça e resina como quem trabalha com pedra: a respeitar o que o material já é, e a intervir apenas onde é necessário.",
    ],
    // REVER (dono): preencher o ano e a localidade. Enquanto ficarem entre [ ], a linha não aparece.
    founded: "Fundado em",
    foundedValue: "[Ano]",
    location: "Localização",
    locationValue: "[Localidade]",
    visit: "Visitar o ateliê, por marcação",
  },

  faq: {
    label: "Perguntas frequentes",
    title: ["Antes de ", "decidir", "."] as Emphasis,
    items: [
      {
        q: "Quanto tempo demora uma mesa por encomenda?",
        a: "Depende da peça e da madeira disponível. Indicamos sempre um prazo fechado no orçamento.",
      },
      {
        q: "As mesas prontas são mesmo peças únicas?",
        a: "Sim. Cada mesa da coleção pronta existe numa única unidade. Quando é vendida, sai da loja e não volta a ser feita igual, porque a prancha de origem não se repete.",
      },
      {
        q: "Fazem entrega e instalação fora de Portugal continental?",
        a: "Fazemos entrega e instalação com equipa própria em Portugal continental. Para as Ilhas e outros países, preparamos um orçamento de transporte à parte.",
      },
      {
        q: "A resina amarelece com o tempo?",
        a: "Usamos resinas com proteção UV, próprias para mobiliário. Mesmo assim, recomendamos evitar exposição solar direta e prolongada, como acontece com qualquer madeira maciça.",
      },
      {
        q: "Como devo cuidar da mesa?",
        a: "Basta um pano macio ligeiramente húmido para o dia a dia. Evite produtos abrasivos e utilize bases para objetos quentes. Cada mesa segue com um guia de cuidados e o óleo de manutenção.",
      },
      {
        q: "Trabalham com arquitetos e designers de interiores?",
        a: "Sim, com frequência. Preparamos desenhos técnicos, amostras físicas e acompanhamos a obra. Contacte-nos para conhecer as condições para profissionais.",
      },
      {
        q: "Posso visitar o ateliê?",
        a: "Pode, mediante marcação prévia. É a melhor forma de ver as pranchas disponíveis e escolher a madeira para a sua mesa.",
      },
    ],
  },

  cta: {
    label: "Contacto",
    title: ["Comece pela ", "conversa", "."] as Emphasis,
    talkTitle: "Fale connosco",
    talkText: "Envie-nos as medidas do espaço ou uma fotografia — respondemos pelo WhatsApp.",
    whatsapp: "Falar no WhatsApp",
  },

  /*
   * Política de privacidade (/privacidade). Texto de base, simples.
   * REVER (dono) antes de publicar:
   *  - identificar o responsável pelo tratamento (nome legal, NIF e morada); hoje só aparece o nome do ateliê;
   *  - confirmar os prazos de conservação dos dados;
   *  - se o alojamento do site registar dados técnicos (IP, logs) ou se for adicionada análise de tráfego
   *    ou cookies, acrescentar aqui;
   *  - de preferência, pedir revisão jurídica.
   */
  privacy: {
    metaTitle: "Política de privacidade",
    label: "Privacidade",
    title: ["Política de ", "privacidade", "."] as Emphasis,
    intro:
      "Esta página explica que dados pessoais tratamos quando visita este site ou fala connosco pelo WhatsApp.",
    sections: [
      {
        title: "Quem somos",
        paragraphs: ["O responsável pelo tratamento dos seus dados é o ateliê Rivora, que desenha e faz mesas em Portugal."],
      },
      {
        title: "Dados que recolhemos",
        paragraphs: [
          "Este site não tem formulários, contas de cliente nem carrinho de compras, e não lhe pede dados pessoais.",
          "Quando nos contacta pelo WhatsApp, recebemos o seu número de telefone, o nome do seu perfil e o conteúdo das mensagens que decidir enviar, como medidas, fotografias do espaço ou a cidade.",
        ],
      },
      {
        title: "Para que os usamos",
        paragraphs: [
          "Usamos estes dados apenas para responder ao seu pedido, preparar propostas e, se avançar, produzir, entregar e instalar a sua mesa. Não os vendemos nem os usamos para publicidade.",
        ],
      },
      {
        title: "WhatsApp",
        paragraphs: [
          "Ao carregar num botão de WhatsApp, sai deste site. O WhatsApp é um serviço da WhatsApp Ireland Limited, que trata os dados das conversas de acordo com a sua própria política de privacidade.",
        ],
      },
      {
        title: "Cookies",
        paragraphs: ["Este site não usa cookies de publicidade nem de análise de tráfego."],
      },
      {
        title: "Conservação",
        paragraphs: [
          "Guardamos as conversas e os dados de encomenda apenas durante o tempo necessário para responder ao seu pedido e cumprir obrigações legais, como as fiscais.",
        ],
      },
      {
        title: "Os seus direitos",
        paragraphs: [
          "Pode pedir acesso, retificação ou apagamento dos seus dados, limitar o seu tratamento ou opor-se a ele, enviando-nos uma mensagem pelo WhatsApp.",
          "Pode também apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD).",
        ],
      },
    ],
    contact: "Falar no WhatsApp",
    back: "Voltar à página inicial",
  },

  notFound: {
    eyebrow: "Página não encontrada",
    title: ["Esta página ", "não existe", "."] as Emphasis,
    back: "Voltar à página inicial",
  },
};

export type Dictionary = typeof pt;
