/*
 * Fotos da equipe (opcional). Salve em src/assets/equipe/<nome-em-minusculas-com-hifens>.jpg,
 * por exemplo "brenda-antunes.jpg". Sem foto, a pessoa aparece só com o nome (como hoje).
 * Só use fotos com autorização de cada pessoa.
 */
import type { ImageMetadata } from 'astro';

export const slugPessoa = (nome: string) =>
  nome
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const arquivos = import.meta.glob<{ default: ImageMetadata }>('../assets/equipe/*.{jpg,jpeg,png,webp}', { eager: true });
const porSlug = new Map(
  Object.entries(arquivos).map(([c, m]) => [c.split('/').pop()!.replace(/\.[^.]+$/, ''), m.default]),
);

export const fotoPessoa = (nome: string) => porSlug.get(slugPessoa(nome));
