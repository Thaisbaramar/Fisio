/*
 * Tour 360°.
 * Uma foto 360° (equirretangular, proporção 2:1) por espaço, salva em src/assets/tour/<id>.jpg.
 * A página /tour e os links para ela só existem quando há pelo menos uma foto.
 * Fotos com nome fora da lista abaixo também entram (o nome do arquivo vira o nome do espaço).
 */
import type { ImageMetadata } from 'astro';

export const ESPACOS_TOUR: { id: string; nome: string }[] = [
  { id: 'recepcao', nome: 'Recepção' },
  { id: 'piscina', nome: 'Piscina aquecida' },
  { id: 'quadra-de-areia', nome: 'Quadra de areia' },
  { id: 'grama-sintetica', nome: 'Grama sintética' },
  { id: 'academia', nome: 'Academia' },
  { id: 'pilates', nome: 'Estúdio de Pilates' },
  { id: 'neurologica', nome: 'Sala de fisio neurológica' },
  { id: 'neuroinfantil', nome: 'Sala de fisio neuroinfantil' },
  { id: 'eletroterapia', nome: 'Eletroterapia' },
  { id: 'consultorios', nome: 'Consultórios' },
];

/*
 * Opcional: para onde cada foto começa olhando e as passagens dentro da foto (setas para outro espaço).
 * Para descobrir os números, abra /tour?ajuste, clique no ponto da foto e copie "pitch" e "yaw".
 * Exemplo:
 *   recepcao: { yaw: 40, passagens: [{ para: 'piscina', pitch: -4, yaw: 120 }] },
 */
export const AJUSTES_TOUR: Record<string, { pitch?: number; yaw?: number; passagens?: { para: string; pitch: number; yaw: number }[] }> = {};

const arquivos = import.meta.glob<{ default: ImageMetadata }>('../assets/tour/*.{jpg,jpeg,png,webp}', { eager: true });
const porId = new Map(
  Object.entries(arquivos).map(([caminho, mod]) => [caminho.split('/').pop()!.replace(/\.[^.]+$/, ''), mod.default]),
);

const conhecidos = ESPACOS_TOUR.filter((e) => porId.has(e.id));
const extras = [...porId.keys()]
  .filter((id) => !ESPACOS_TOUR.some((e) => e.id === id))
  .sort()
  .map((id) => ({ id, nome: id.replace(/[-_]+/g, ' ').replace(/^./, (c) => c.toUpperCase()) }));

export const TOUR = [...conhecidos, ...extras].map((e) => ({ ...e, img: porId.get(e.id)! }));
