/*
 * Serviços. Para adicionar um: copie um bloco, troque os textos e coloque as fotos em
 * src/assets/servicos/ com o nome indicado em "fotos" (ex.: keiser-1.png).
 * Se existir uma versão .png/.webp com o mesmo nome de um .jpg, a .png/.webp é usada
 * (assim as fotos limpas no Gemini substituem as antigas sem mexer no código).
 */

export type Foto = { arquivo: string; alt: string };
export type Servico = {
  slug: string;
  nome: string;
  resumo: string;
  tags: string[];
  fotos: Foto[];
  oQueE: string;
  comoFunciona: string[];
  destaque?: boolean;
  /** foto usada no card da home (padrão: a primeira) */
  capa?: string;
};

export const SERVICOS: Servico[] = [
  {
    slug: 'hidroterapia',
    nome: 'Hidroterapia',
    resumo: 'Fisioterapia na piscina aquecida, para crianças e pacientes neurológicos.',
    tags: ['Neuroinfantil', 'Neurológica'],
    fotos: [{ arquivo: 'hidroterapia-1', alt: 'Hidroterapia neuroinfantil e neurológica na piscina aquecida' }],
    oQueE: 'Fisioterapia feita dentro da piscina aquecida da clínica, voltada para crianças (neuroinfantil) e para pacientes neurológicos.',
    comoFunciona: [
      'Atendimento realizado na piscina aquecida da Fibra Fisio',
      'Acompanhado por fisioterapeuta da equipe neurológica',
      'Indicada para o público infantil e para quem tem condição neurológica',
    ],
    destaque: true,
  },
  {
    slug: 'microfisioterapia',
    nome: 'Microfisioterapia',
    resumo: 'Tratamento manual com toques suaves e específicos.',
    tags: ['Novidade', 'Terapia manual'],
    fotos: [
      { arquivo: 'microfisioterapia-1', alt: 'Agora temos Microfisioterapia na Fibra' },
      { arquivo: 'microfisioterapia-2', alt: 'Toques suaves e específicos feitos com as mãos' },
    ],
    oQueE: 'Técnica de tratamento manual por meio de toques suaves e específicos. O objetivo é estimular a autocura do organismo. Na Fibra Fisio ela é usada como tratamento complementar.',
    comoFunciona: [
      'Feita com as mãos, por toques suaves e específicos',
      'Estimula a capacidade do próprio organismo de se recuperar',
      'Usada como tratamento complementar em: insônia e distúrbios do sono; depressão, ansiedade, síndrome do pânico e fobias; dores musculares; cefaleias e enxaquecas; alergias, rinites e sinusites; traumas físicos e emocionais; fibromialgia; dificuldades de aprendizado, falta de atenção, hiperatividade e agressividade; disfunções digestivas e problemas urogenitais; disfunção hormonal e mau funcionamento dos órgãos; dificuldade de engravidar; tiques nervosos',
    ],
  },
  {
    slug: 'desenvolvimento',
    nome: 'Acompanhamento do Desenvolvimento Neuropsicomotor',
    resumo: 'Avaliação do desenvolvimento motor da criança, com retornos periódicos.',
    tags: ['Infantil'],
    fotos: [{ arquivo: 'desenvolvimento-1', alt: 'Acompanhamento do desenvolvimento neuropsicomotor' }],
    oQueE: 'Acompanhamento da criança por uma fisioterapeuta especializada no desenvolvimento motor.',
    comoFunciona: [
      'A fisioterapeuta avalia se a maturação do sistema nervoso central está compatível com a idade cronológica da criança',
      'O programa tem retornos mensais e/ou mais tempo, conforme a necessidade de cada criança',
      'Para começar, é só agendar uma consulta',
    ],
  },
  {
    slug: 'orteses',
    nome: 'Órteses personalizadas',
    resumo: 'Feitas sob medida dentro da clínica: o paciente já sai com a órtese.',
    tags: ['Feitas na clínica'],
    fotos: [{ arquivo: 'orteses-1', alt: 'Órteses personalizadas para cada paciente' }],
    oQueE: 'Dispositivos que ajudam a pessoa a aumentar a mobilidade. Podem estabilizar, imobilizar ou aliviar o corpo ou os membros afetados, e dar orientação fisiológica correta.',
    comoFunciona: [
      'Cada órtese é feita sob medida para o paciente',
      'Materiais importados e de alta qualidade, para mais conforto',
      'O processo é 100% interno: o paciente já sai da clínica com a órtese personalizada',
    ],
  },
  {
    slug: 'pressoterapia',
    nome: 'Pressoterapia BTL Lymphastim',
    resumo: 'Drenagem para recuperar depois do treino, da corrida ou de lesões.',
    tags: ['Recuperação'],
    fotos: [{ arquivo: 'pressoterapia-1', alt: 'Equipamento de pressoterapia BTL Lymphastim' }],
    oQueE: 'Equipamento que promove um tipo de drenagem para a recuperação depois do treino, depois da corrida e depois de lesões.',
    comoFunciona: [
      'Ajuda a reativar a circulação e aumenta a oxigenação no corpo',
      'Indicada para recuperação pós-treino, celulite e retenção de líquidos',
      'Funciona como importante aliado nesses quadros',
    ],
  },
  {
    slug: 'keiser',
    nome: 'Keiser',
    resumo: 'Aparelho pneumático: trabalha por pressão, não por peso.',
    tags: ['Esporte', 'Força e performance'],
    fotos: [{ arquivo: 'keiser-1', alt: 'Atleta treinando com equipamento Keiser' }],
    oQueE: 'Aparelho pneumático: ele funciona por pressão, e não por peso.',
    comoFunciona: [
      'Permite trabalhar com movimentos livres, de todas as formas',
      'Reproduz o movimento ideal da prática esportiva desejada',
      'Resultado: mais agilidade, força e performance',
      'Curiosidade: a Seleção Alemã usou este equipamento no Brasil, na Copa do Mundo de 2014',
    ],
    destaque: true,
  },
  {
    slug: 'funcional',
    nome: 'Treino Funcional',
    resumo: 'Em grupo ou individual, para o seu esporte ou para qualidade de vida.',
    tags: ['Individual ou em grupo'],
    fotos: [{ arquivo: 'funcional-1', alt: 'Treino funcional individual ou em grupo' }],
    oQueE: 'Treinos pensados para aprimorar o condicionamento físico, com tecnologia de ponta e a melhor estrutura para o seu desempenho.',
    comoFunciona: ['Em grupo ou individual', 'Treinos específicos para a prática do seu esporte', 'Também para qualidade de vida'],
  },
  {
    slug: 'btl4000',
    nome: 'BTL-4000',
    resumo: 'Eletroterapia, ultrassom e laser de baixa intensidade em um só sistema.',
    tags: ['Eletroterapia', 'Ultrassom', 'Laser'],
    fotos: [{ arquivo: 'btl4000-1', alt: 'Aplicação do BTL-4000' }],
    oQueE: 'Sistema altamente avançado que reúne três modalidades: eletroterapia, ultrassom e terapia a laser de baixa intensidade.',
    comoFunciona: [
      'O laser de baixa intensidade foi projetado para auxiliar em doenças reumatológicas, entorses de articulações e lesões desportivas',
      'É um dos equipamentos especiais da clínica para auxiliar e agilizar a recuperação',
    ],
    destaque: true,
  },
  {
    slug: 'medica',
    nome: 'Clínica Médica',
    resumo: 'Prevenção, diagnóstico e tratamento no mesmo lugar.',
    tags: ['Novidade'],
    fotos: [{ arquivo: 'medica-1', alt: 'Ambiente do atendimento de clínica médica' }],
    oQueE: 'Atendimento de clínica médica dentro da Fibra Fisio, com abordagem integral: prevenção, diagnóstico e tratamento em um único lugar.',
    comoFunciona: ['Consultas com a Dra. Marilia Menegazzo, clínica geral da Fibra Fisio', 'Para começar, é só agendar sua consulta'],
  },
  {
    slug: 'neuro',
    nome: 'Tratamento Intensivo para Lesões Neurológicas',
    resumo: 'Único do Sul do Brasil com a esteira Neuro Tois 3.0.',
    tags: ['Único do Sul do Brasil', 'Neuro Tois 3.0'],
    fotos: [
      { arquivo: 'neuro-1', alt: 'Tratamento intensivo para lesões neurológicas' },
      { arquivo: 'neuro-2', alt: 'Estímulo ao aprendizado motor com bola' },
      { arquivo: 'neuro-3', alt: 'Trabalho para o paciente ser o mais independente possível' },
      { arquivo: 'neuro-4', alt: 'Neuro Tois 3.0, única esteira do Sul do Brasil' },
      { arquivo: 'neuro-5', alt: 'Detalhe da esteira Neuro Tois 3.0' },
    ],
    oQueE: 'Programa para pacientes com qualquer tipo de lesão no cérebro. É o único do Sul do Brasil com a esteira Neuro Tois 3.0, e permite fisioterapia durante várias horas por dia.',
    comoFunciona: [
      'Trabalha a recuperação da capacidade funcional do paciente',
      'Estimula o aprendizado ou reaprendizado motor para as atividades do dia a dia, através da neuroplasticidade',
      'Busca deixar o paciente o mais independente possível, melhorando também o manuseio das órteses',
      'Exercita a parte motora e a parte cognitiva',
      'Ajuda a ganhar força muscular e mobilidade articular, melhorando postura, equilíbrio e qualidade de vida',
    ],
    destaque: true,
    capa: 'neuro-4',
  },
];
