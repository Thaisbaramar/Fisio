/* Configuração central: contato, WhatsApp e endereços internos. */

const env = import.meta.env;

export const CLINICA = {
  nome: 'Fibra Fisio',
  cidade: 'Brusque, SC',
  telefone: '(47) 3304-1192',
  telefoneHref: 'tel:+554733041192',
  email: 'contato@fibrafisio.com.br',
  endereco: ['Av. Getúlio Vargas, 63 - Box 16', 'Centro 2, Brusque - SC', 'CEP 88353-000'],
  instagram: 'https://www.instagram.com/fibrafisio/',
  facebook: 'https://www.facebook.com/fibrafisio/',
  blog: 'https://fibrafisio.com.br/blog',
  youtube: '-gkqPcDuep4',
  mapaEmbed:
    'https://www.google.com/maps?q=Av.+Get%C3%BAlio+Vargas,+63,+Brusque+-+SC,+88353-000&output=embed',
  mapaAbrir:
    'https://www.google.com/maps/search/?api=1&query=Av.+Get%C3%BAlio+Vargas%2C+63%2C+Brusque+-+SC%2C+88353-000',
  mapaRota:
    'https://www.google.com/maps/dir/?api=1&destination=Av.+Get%C3%BAlio+Vargas%2C+63%2C+Brusque+-+SC%2C+88353-000',
} as const;

/* ---------- WhatsApp: um lugar só para número e mensagens ---------- */
export const WA_PHONE = String(env.PUBLIC_WA_PHONE || '554733041192').replace(/\D/g, '');

export const WA_MSG = {
  padrao: 'Olá, estou entrando em contato através do Site e gostaria de maiores informações...',
  flutuante: 'Olá, tudo bem?',
  servico: (nome: string) => `Olá, gostaria de saber mais sobre ${nome}.`,
};

export const wa = (text: string = WA_MSG.padrao) =>
  `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(text)}`;

/* ---------- Vídeo do Leonardo no fundo do hero (opcional) ----------
 * Coloque o arquivo em public/media/ e escreva o nome aqui, ex.: '/media/hero-fibras.mp4'.
 * Vazio = só as fibras animadas. O vídeo só toca em telas grandes e sem "reduzir movimento". */
export const HERO_VIDEO = '';

/* ---------- Fora do Google enquanto estiver no github.io (troque para 'false' só no domínio oficial) ---------- */
export const NOINDEX = env.PUBLIC_NOINDEX !== 'false';

/* ---------- Endereços internos (respeitam o /repositorio do GitHub Pages) ---------- */
const BASE = env.BASE_URL.replace(/\/$/, '');
export const url = (path = '/') => `${BASE}${path.startsWith('/') ? path : `/${path}`}`;

export const NAV = [
  { href: '/sobre', label: 'A clínica' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/especialidades', label: 'Especialidades' },
  { href: '/equipe', label: 'Equipe' },
  { href: '/esporte', label: 'Esporte' },
  { href: '/blog', label: 'Blog' },
  { href: '/contato', label: 'Contato' },
] as const;
