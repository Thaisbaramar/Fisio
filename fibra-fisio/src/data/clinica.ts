/* Conteúdo da clínica, copiado do site v7 (mesmos textos). */

export const ESTRUTURA = [
  'Piscina aquecida',
  'Quadra de areia',
  'Grama sintética',
  'Consultórios',
  'Sala de fisio neurológica',
  'Sala de fisio neuroinfantil',
  'Academia',
  'Eletroterapia',
  'Estúdio de Pilates',
];

/* foto: nome do arquivo em src/assets/servicos/ (só quando existe uma foto que é mesmo daquela área) */
export const ESPECIALIDADES: { nome: string; detalhe: string; foto?: string }[] = [
  { nome: 'Ortopedia e Traumatologia', detalhe: 'Prevenção, reabilitação e tratamento', foto: 'btl4000-1' },
  { nome: 'Neurológica', detalhe: 'Adulto e infantil: Therasuit, Bobath e Pediasuit', foto: 'neuro-2' },
  { nome: 'RPG', detalhe: 'Reeducação Postural Global' },
  { nome: 'Hidroterapia', detalhe: 'Fisioterapia aquática na piscina aquecida', foto: 'hidroterapia-1' },
  { nome: 'Coluna e Osteopatia', detalhe: 'Fisioterapia da coluna' },
  { nome: 'Microfisioterapia', detalhe: 'Abordagem especializada, feita com as mãos', foto: 'microfisioterapia-2' },
  { nome: 'Pilates', detalhe: 'Estúdio de Pilates' },
  { nome: 'Treino e natação', detalhe: 'Personal trainer e natação infantil', foto: 'funcional-1' },
];

export const EQUIPE = [
  { nome: 'Aline Biancha Habitzreuter Gevaerd', area: 'RPG (Reeducação Postural Global)' },
  { nome: 'Gabriel Issamu Fukamatsu', area: 'Fisioterapia Neurológica Adulto e Infantil (Therasuit e Bobath)' },
  { nome: 'Jussara Libardo Andreiv Moritz', area: 'Fisioterapia aquática (Hidroterapia)' },
  { nome: 'Paulo Roberto Bianchi Junior', area: 'Microfisioterapia' },
  { nome: 'Sarine Oliveira Rodrigues', area: 'Terapia Neurológica Adulto e Infantil (Pediasuit)' },
  { nome: 'Victor Hugo Mohr', area: 'Fisioterapia Coluna – Osteopatia' },
  { nome: 'Brenda Antunes', area: 'Ortopedia e Traumatologia' },
  { nome: 'Rayana Furtado Guimaraes Fedoce', area: 'Ortopedia e Traumatologia' },
  { nome: 'Daieli Rebelatto', area: 'Ortopedia e Traumatologia' },
  { nome: 'Kymberlly Caroline Lagares dos Santos', area: 'Ortopedia e Traumatologia' },
  { nome: 'Thiago Grecco', area: 'Ortopedia e Traumatologia' },
  { nome: 'Welinton Beltrame', area: 'Personal Trainer' },
  { nome: 'Jhonys Mariani', area: 'Personal Trainer' },
  { nome: 'Gustavo Borba', area: 'Educação Física e professor de natação infantil' },
];

export const SOCIOS = [
  { nome: 'Daiane Paza', papel: 'fisioterapeuta' },
  { nome: 'Leonardo Hang', papel: '' },
];

/*
 * Quem já passou pela Fibra Fisio, em ordem cronológica.
 * Fontes: blog da clínica (fibrafisio.com.br/blog) e imprensa de Brusque.
 * Fotos: coloque a original em src/assets/atletas/<slug>.jpg (ou .webp) e ela
 * substitui o desenho do cartão. Use só fotos da clínica, com autorização.
 */
export type Desenho = 'bola' | 'volei' | 'luva' | 'ski' | 'medalha' | 'camisa';
export interface Passagem {
  slug: string;
  ano: number;
  quando: string; // texto exibido
  data: string; // atributo datetime
  nome: string;
  papel: string;
  desenho: Desenho;
  texto: string;
  fala?: { texto: string; autor: string };
  link: { href: string; rotulo: string };
}

export const PASSAGENS: Passagem[] = [
  {
    slug: 'brusque-fc',
    ano: 2021,
    quando: '2021',
    data: '2021',
    nome: 'Brusque FC',
    papel: 'Parceiro desde a Série B de 2021',
    desenho: 'bola',
    texto:
      'O elenco faz a avaliação de pré-temporada e a recuperação de lesões na Fibra. Em 2023, o goleiro Matheus Nogueira e Guilherme Queirós voltaram de lesão no mesmo jogo, e Guilherme marcou o gol da vitória.',
    fala: { texto: 'Vocês fizeram a diferença na minha recuperação.', autor: 'Guilherme Queirós' },
    link: { href: 'https://fibrafisio.com.br/blog/post-10', rotulo: 'Ler no blog da Fibra' },
  },
  {
    slug: 'marathon',
    ano: 2021,
    quando: 'Agosto de 2021',
    data: '2021-08-29',
    nome: 'Fibra Fisio Marathon',
    papel: 'A primeira maratona de Brusque',
    desenho: 'medalha',
    texto:
      'Cerca de 300 corredores de oito estados largaram na primeira edição, entre eles o medalhista olímpico Vanderlei Cordeiro de Lima.',
    link: {
      href: 'https://brusque.portaldacidade.com/noticias/esportes/confira-quem-ganhou-as-diversas-categorias-da-primeira-maratona-de-brusque-5458',
      rotulo: 'Ler a notícia',
    },
  },
  {
    slug: 'selecao-futsal',
    ano: 2022,
    quando: '6 de outubro de 2022',
    data: '2022-10-06',
    nome: 'Seleção Brasileira de Futsal',
    papel: 'Treino na véspera do amistoso contra Marrocos',
    desenho: 'bola',
    texto: 'A Seleção usou a estrutura da clínica para se preparar para o jogo em Brusque.',
    fala: {
      texto: 'Poder vir fazer nossa preparação aqui em Brusque e ter essa estrutura é sensacional.',
      autor: 'Ferrão, da Seleção Brasileira',
    },
    link: { href: 'https://fibrafisio.com.br/blog/post-2', rotulo: 'Ler no blog da Fibra' },
  },
  {
    slug: 'abel-moda-volei',
    ano: 2023,
    quando: 'Fevereiro de 2023',
    data: '2023-02-25',
    nome: 'Abel Moda Vôlei',
    papel: 'Patrocínio na Superliga Feminina',
    desenho: 'volei',
    texto:
      'A Fibra patrocina o time de Brusque. No jogo contra o Sesc RJ Flamengo, a clínica entregou um kit ao técnico Bernardinho.',
    link: { href: 'https://fibrafisio.com.br/blog/post-5', rotulo: 'Ler no blog da Fibra' },
  },
  {
    slug: 'esquiva-falcao',
    ano: 2023,
    quando: 'Abril de 2023',
    data: '2023-04-13',
    nome: 'Esquiva Falcão',
    papel: 'Medalhista olímpico no boxe',
    desenho: 'luva',
    texto: 'Voltou à clínica e deixou as luvas, que hoje estão emolduradas na parede.',
    link: { href: 'https://fibrafisio.com.br/blog/post-6', rotulo: 'Ler no blog da Fibra' },
  },
  {
    slug: 'perathoner',
    ano: 2023,
    quando: 'Abril de 2023',
    data: '2023-04-24',
    nome: 'Werner e Leila Perathoner',
    papel: 'Esquiadores italianos, pai e filha',
    desenho: 'ski',
    texto:
      'Na primeira vinda ao Brasil, fizeram teste no isocinético Kineo. Werner disputou as Olimpíadas de Inverno de 1994 e 1998.',
    link: { href: 'https://fibrafisio.com.br/blog/post-7', rotulo: 'Ler no blog da Fibra' },
  },
  {
    slug: 'tiago',
    ano: 2023,
    quando: 'Setembro de 2023',
    data: '2023-09-27',
    nome: 'Tiago',
    papel: 'Goleiro bicampeão mundial de futsal',
    desenho: 'camisa',
    texto: 'Ídolo do Jaraguá Futsal e da Seleção, conheceu a clínica. A camisa dele ganhou lugar por aqui.',
    link: { href: 'https://fibrafisio.com.br/blog/post-11', rotulo: 'Ler no blog da Fibra' },
  },
  {
    slug: 'gemeas-pavao',
    ano: 2025,
    quando: 'Julho de 2025',
    data: '2025-07-23',
    nome: 'Michelle e Monique Pavão',
    papel: 'Gêmeas do vôlei, campeãs do Grand Prix de 2013 pela Seleção',
    desenho: 'volei',
    texto:
      'Vieram a Brusque para o Performance Science, trabalho de prevenção de lesões e recuperação conduzido pela fisioterapeuta Daiane Paza.',
    link: {
      href: 'https://omunicipio.com.br/gemeas-com-passagem-pela-selecao-brasileira-de-volei-iniciam-projeto-em-brusque-que-une-ciencia-e-esporte/',
      rotulo: 'Ler a notícia',
    },
  },
];

/* Nomes que correm na curva da página inicial. */
export const ESPORTE = PASSAGENS.map((p) => ({ titulo: p.nome }));

export const BLOG = [
  { titulo: 'Fibra Fisio realizou reunião anual da equipe', href: 'https://fibrafisio.com.br/blog/post-15' },
  { titulo: 'Como prevenir dores e lesões no retorno às atividades após as férias de fim de ano', href: 'https://fibrafisio.com.br/blog/post-14' },
  { titulo: 'A busca por conhecimento e aprimoramento', href: 'https://fibrafisio.com.br/blog/post-13' },
  { titulo: 'Curso de Primeiros Socorros', href: 'https://fibrafisio.com.br/blog/post-12' },
  { titulo: 'MAC (Método de Aceleração Cicatricial) chega a Brusque!', href: 'https://fibrafisio.com.br/blog/post-9' },
  { titulo: 'Técnica internacional pode tratar lesões de forma mais rápida e segura', href: 'https://fibrafisio.com.br/blog/post-8' },
];

/* Frase do vídeo institucional (legenda do próprio vídeo). */
export const FALA_VIDEO =
  'Além da gente ter o nosso próprio sonho, a gente trabalha com o sonho dos pacientes de voltar a andar e se recuperar.';

/* Equipe agrupada por área (mesmos nomes e áreas do v7). */
export const EQUIPE_POR_AREA: { area: string; pessoas: { nome: string; detalhe?: string }[] }[] = [
  {
    area: 'Ortopedia e Traumatologia',
    pessoas: [
      { nome: 'Brenda Antunes' },
      { nome: 'Rayana Furtado Guimaraes Fedoce' },
      { nome: 'Daieli Rebelatto' },
      { nome: 'Kymberlly Caroline Lagares dos Santos' },
      { nome: 'Thiago Grecco' },
    ],
  },
  {
    area: 'Neurológica',
    pessoas: [
      { nome: 'Gabriel Issamu Fukamatsu', detalhe: 'Adulto e infantil (Therasuit e Bobath)' },
      { nome: 'Sarine Oliveira Rodrigues', detalhe: 'Adulto e infantil (Pediasuit)' },
    ],
  },
  { area: 'RPG', pessoas: [{ nome: 'Aline Biancha Habitzreuter Gevaerd', detalhe: 'Reeducação Postural Global' }] },
  { area: 'Hidroterapia', pessoas: [{ nome: 'Jussara Libardo Andreiv Moritz', detalhe: 'Fisioterapia aquática' }] },
  { area: 'Microfisioterapia', pessoas: [{ nome: 'Paulo Roberto Bianchi Junior' }] },
  { area: 'Coluna e Osteopatia', pessoas: [{ nome: 'Victor Hugo Mohr' }] },
  {
    area: 'Treino e natação',
    pessoas: [
      { nome: 'Welinton Beltrame', detalhe: 'Personal trainer' },
      { nome: 'Jhonys Mariani', detalhe: 'Personal trainer' },
      { nome: 'Gustavo Borba', detalhe: 'Educação Física e natação infantil' },
    ],
  },
];

export const iniciais = (nome: string) => {
  const p = nome.split(/\s+/).filter(Boolean);
  return ((p[0]?.[0] ?? '') + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
};
