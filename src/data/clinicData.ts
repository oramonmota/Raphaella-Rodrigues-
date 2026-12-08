export const CLINIC_INFO = {
  name: 'Raphaella Rodrigues',
  fullTitle: 'Dra. Raphaella Rodrigues — Saúde e Estética Avançada',
  specialty: 'Especialista em Saúde e Estética',
  tagline: 'Beleza realçada com naturalidade e precisão',
  coren: 'COREN 683070',
  cities: 'Petrolina e Caruaru',
  address: 'Rua Aracajú, 98',
  phoneDisplay: '(87) 98126-1546',
  whatsappNumber: '5587981261546',
  hours: 'Atendimento em Petrolina e Caruaru · Com hora marcada',
};

export const REAL_PHOTOS = {
  portraitHero: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_10.35.20_2b110bd6.jpeg',
  portraitEditorial: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_10.35.21__1__d05e4cf0.jpeg',
  beforeAfterProfile: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_10.35.21_770cb7e9.jpeg',
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá! Gostaria de agendar uma avaliação com a Dra. Raphaella Rodrigues.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${text}`;
}

export type ServiceCategory =
  | 'Todos'
  | 'Harmonização'
  | 'Botox'
  | 'Lábios'
  | 'Bioestimuladores';

export interface ServiceItem {
  id: string;
  code: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  summary: string;
  duration: string;
  durability: string;
  recovery: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  indications: string[];
  protocolNote: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'harmonizacao-full-face',
    code: 'PR-01',
    number: '01.',
    title: 'Harmonização Facial Full Face',
    category: 'Harmonização',
    summary:
      'Planejamento tridimensional completo de terço superior, médio e inferior para equilibrar projeções ósseas, contorno mandibular e simetria sem alterar a identidade do rosto.',
    duration: '60 a 90 min',
    durability: '12 a 18 meses',
    recovery: 'Retorno imediato',
    featured: true,
    image: '/src/assets/images/service_facial_harmonization_1796735869150.jpg',
    imageAlt: 'Sala clínica de harmonização facial da Dra. Raphaella Rodrigues',
    indications: [
      'Definição de ângulo mandibular e mento',
      'Sustentação malar e redução de olheiras profundas',
      'Equilíbrio de proporções em perfil e visão frontal',
    ],
    protocolNote:
      'Executado com microcânulas atraumáticas e ácido hialurônico de diferentes reologias conforme cada plano anatômico.',
  },
  {
    id: 'preenchimento-labial',
    code: 'PR-02',
    number: '02.',
    title: 'Preenchimento Labial Escultural',
    category: 'Lábios',
    summary:
      'Escultura labial com foco em contorno preciso, hidratação profunda e projeção natural respeitando o arco do cupido e a proporção áurea entre lábio superior e inferior.',
    duration: '45 min',
    durability: '9 a 12 meses',
    recovery: 'Edema leve por 48h',
    featured: true,
    image: REAL_PHOTOS.beforeAfterProfile,
    imageAlt: 'Antes e depois de preenchimento labial e refinamento de perfil pela Dra. Raphaella Rodrigues',
    indications: [
      'Aumento sutil de volume sem projeção artificial',
      'Definição do filtro e arco do cupido',
      'Correção de assimetrias e rejuvenescimento perilabial',
    ],
    protocolNote:
      'Bloqueio anestésico para máximo conforto durante toda a aplicação e resultado com naturalidade.',
  },
  {
    id: 'toxina-botulinica',
    code: 'PR-03',
    number: '03.',
    title: 'Toxina Botulínica Avançada (Botox)',
    category: 'Botox',
    summary:
      'Aplicação individualizada por pontos musculares dinâmicos para suavizar linhas de expressão na testa, glabela e área dos olhos mantendo a naturalidade do olhar.',
    duration: '30 min',
    durability: '4 a 6 meses',
    recovery: 'Sem tempo de pausa',
    indications: [
      'Prevenção e suavização de rugas dinâmicas',
      'Efeito lifting sutil da cauda da sobrancelha',
      'Controle de sorriso gengival e tensão massetérica',
    ],
    protocolNote:
      'Inclui consulta de retorno em 15 dias para revisão e ajuste fino sem custo adicional.',
  },
  {
    id: 'bioestimuladores-colageno',
    code: 'PR-04',
    number: '04.',
    title: 'Bioestimuladores de Colágeno',
    category: 'Bioestimuladores',
    summary:
      'Ativação biológica progressiva de colágeno tipo I e III para restaurar firmeza dérmica, densidade cutânea e contorno facial com aspecto descansado.',
    duration: '50 min',
    durability: '18 a 24 meses',
    recovery: 'Retorno no mesmo dia',
    indications: [
      'Flacidez inicial a moderada de face e pescoço',
      'Melhora da textura e espessura da pele',
      'Prevenção estrutural do envelhecimento',
    ],
    protocolNote:
      'Utilização de hidroxiapatita de cálcio ou ácido poli-L-lático com rastreabilidade certificada.',
  },
  {
    id: 'rinomodelacao-estruturada',
    code: 'PR-05',
    number: '05.',
    title: 'Rinomodelação Estruturada',
    category: 'Harmonização',
    summary:
      'Refinamento não cirúrgico do dorso e da ponta nasal para suavizar giba óssea e elevar discretamente o ângulo nasolabial com alta segurança vascular.',
    duration: '40 min',
    durability: '12 a 15 meses',
    recovery: 'Retorno imediato',
    indications: [
      'Correção de irregularidades sutis no dorso nasal',
      'Elevação discreta da ponta nasal',
      'Harmonia do perfil em conjunto com o mento',
    ],
    protocolNote:
      'Mapeamento anatômico rigoroso e técnica conservadora com produto de alta coesividade.',
  },
  {
    id: 'skinbooster-glass-skin',
    code: 'PR-06',
    number: '06.',
    title: 'Skinbooster & Protocolo Glass Skin',
    category: 'Bioestimuladores',
    summary:
      'Microinfusão dérmica de ácido hialurônico não reticulado, aminoácidos e peptídeos para luminosidade imediata e hidratação profunda de linhas finas.',
    duration: '40 min',
    durability: '6 a 8 meses',
    recovery: '24h de recuperação leve',
    image: '/src/assets/images/aesthetic_serum_precision_1796735868520.jpg',
    imageAlt: 'Ampolas clínicas de ácido hialurônico e instrumentação estética sobre pedra escura',
    indications: [
      'Pele opaca, desidratada ou com poros dilatados',
      'Linhas finas periorbitais e código de barras',
      'Preparação cutânea para eventos e fotografia',
    ],
    protocolNote:
      'Associável a toxina botulínica microdosada para refinamento de poros e brilho controlado.',
  },
];

export type GalleryCategory = 'Todas' | 'Resultados' | 'Especialista' | 'Clínica';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Todas'>;
  caption: string;
  spec: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-antes-depois',
    title: 'Refinamento Labial & Perfil Facial',
    category: 'Resultados',
    caption: 'Comparativo real evidenciando projeção labial equilibrada, hidratação e harmonia do terço inferior sem artificialidade.',
    spec: 'Resultado Real · Dra. Raphaella Rodrigues',
    image: REAL_PHOTOS.beforeAfterProfile,
    alt: 'Antes e depois de preenchimento labial e refinamento facial pela Dra. Raphaella Rodrigues',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-especialista-1',
    title: 'O Refinamento do Rosto Feminino',
    category: 'Especialista',
    caption: 'Dra. Raphaella Rodrigues (COREN 683070) — Especialista em Saúde e Estética com atendimento em Petrolina e Caruaru.',
    spec: 'COREN 683070 · Petrolina e Caruaru',
    image: REAL_PHOTOS.portraitHero,
    alt: 'Dra. Raphaella Rodrigues, especialista em saúde e estética',
    objectPosition: 'object-top',
  },
  {
    id: 'gal-especialista-2',
    title: 'Estratégia & Precisão em Cada Detalhe',
    category: 'Especialista',
    caption: 'Resultados naturais não acontecem por acaso: são construídos com planejamento individual e respeito ao tempo de cada detalhe.',
    spec: 'Atendimento Personalizado · Saúde & Estética',
    image: REAL_PHOTOS.portraitEditorial,
    alt: 'Perfil editorial da Dra. Raphaella Rodrigues',
    objectPosition: 'object-top',
  },
  {
    id: 'gal-recepcao',
    title: 'Ambiente Privativo e Acolhedor',
    category: 'Clínica',
    caption: 'Estrutura planejada para oferecer conforto, discrição e experiência premium em cada consulta.',
    spec: 'Estrutura Clínica · Rua Aracajú, 98',
    image: '/src/assets/images/hero_aesthetic_clinic_1796735868466.jpg',
    alt: 'Recepção contemporânea em pedra escura da clínica Raphaella Rodrigues',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-suite-harmonizacao',
    title: 'Suíte de Harmonização Facial',
    category: 'Clínica',
    caption: 'Iluminação cirúrgica de precisão para análise simétrica e execução milimétrica dos procedimentos.',
    spec: 'Iluminação 5500K · Mapeamento Facial',
    image: '/src/assets/images/service_facial_harmonization_1796735869150.jpg',
    alt: 'Suíte escura de procedimentos faciais com anel luminoso cirúrgico',
    objectPosition: 'object-center',
  },
  {
    id: 'gal-insumos',
    title: 'Insumos de Alta Pureza',
    category: 'Clínica',
    caption: 'Seleção exclusiva de ácidos hialurônicos, toxinas e bioestimuladores com rastreabilidade certificada pela Anvisa.',
    spec: 'Biossegurança · Lote Certificado',
    image: '/src/assets/images/aesthetic_serum_precision_1796735868520.jpg',
    alt: 'Frascos de ácido hialurônico e instrumentais estéreis sobre ardósia',
    objectPosition: 'object-center',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  context: string;
  procedure: string;
  before: string;
  outcome: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Mariana Vasconcelos',
    context: '34 anos · Petrolina',
    procedure: 'Preenchimento Labial + Botox Preventivo',
    before: 'Receio de ficar com lábios artificialmente projetados',
    outcome: 'Contorno definido, hidratação duradoura e expressão preservada',
    quote:
      'Eu adiava o preenchimento labial por medo de perder a naturalidade. A Dra. Raphaella mapeou cada milímetro do meu rosto, explicou o plano antes de iniciar e o resultado ficou exatamente como eu queria: elegante, leve e sem exageros.',
  },
  {
    id: 'dep-2',
    name: 'Camila Alencar',
    context: '41 anos · Caruaru',
    procedure: 'Harmonização Facial Full Face',
    before: 'Perda de sustentação malar e aspecto cansado constante',
    outcome: 'Reestruturação suave do terço médio e contorno mandibular definido',
    quote:
      'A segurança que a Dra. Raphaella transmite pela formação em saúde faz toda a diferença. Não houve dor, o retorno ao trabalho foi imediato e recuperei a firmeza do meu rosto mantendo minha identidade.',
  },
  {
    id: 'dep-3',
    name: 'Fernanda Queiroz',
    context: '29 anos · Petrolina',
    procedure: 'Toxina Botulínica + Skinbooster',
    before: 'Linhas marcadas na testa e pele desidratada por rotina intensa',
    outcome: 'Textura uniforme e suavização total sem congelamento muscular',
    quote:
      'Faço manutenção com a Raphaella a cada cinco meses. O cuidado no retorno de 15 dias para checar cada ponto muscular mostra o nível de excelência e comprometimento dela com resultados naturais.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Em quais cidades a Dra. Raphaella Rodrigues atende?',
    answer:
      'Os atendimentos presenciais acontecem em Petrolina e Caruaru com agenda programada, além de endereço na Rua Aracajú, 98. Para consultar as próximas datas disponíveis na sua cidade, basta enviar mensagem pelo WhatsApp (87) 98126-1546.',
  },
  {
    id: 'faq-2',
    question: 'Como funciona a avaliação inicial?',
    answer:
      'Na consulta presencial, realizamos análise fotográfica e mapeamento anatômico facial completo. A Dra. Raphaella Rodrigues (COREN 683070) avalia proporções ósseas e musculares para construir um plano personalizado com naturalidade e transparência.',
  },
  {
    id: 'faq-3',
    question: 'Os procedimentos como preenchimento labial e botox doem?',
    answer:
      'Trabalhamos com protocolos de conforto rigorosos: anestesia tópica de alta potência para toxina botulínica e bloqueio anestésico específico para preenchimento labial e harmonização facial. A maioria das pacientes relata desconforto mínimo ou nulo.',
  },
  {
    id: 'faq-4',
    question: 'Vou ficar com o rosto inchado ou artificial?',
    answer:
      'Não. Nossa filosofia clínica prioriza beleza realçada com naturalidade e precisão. Utilizamos microcânulas que reduzem hematomas e dosagens estratégicas de ácido hialurônico para evitar sobrepreenchimento.',
  },
  {
    id: 'faq-5',
    question: 'Quanto tempo duram o botox e o preenchimento labial?',
    answer:
      'A toxina botulínica tem duração média de 4 a 6 meses conforme o metabolismo muscular. O preenchimento labial dura entre 9 e 12 meses, enquanto a harmonização estrutural e os bioestimuladores de colágeno oferecem sustentação de 12 a 24 meses.',
  },
  {
    id: 'faq-6',
    question: 'Como faço para agendar e quais são as formas de pagamento?',
    answer:
      'O agendamento é realizado diretamente pelo WhatsApp (87) 98126-1546 ou pelo formulário desta página, selecionando Petrolina ou Caruaru. Aceitamos PIX, cartões de débito e parcelamento no cartão de crédito.',
  },
];
