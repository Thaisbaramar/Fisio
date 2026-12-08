import type { ImageMetadata } from 'astro';

/*
 * Encontra a foto pelo nome, sem depender da extensão.
 * Prioridade: .avif/.webp/.png (versões limpas) antes de .jpg/.jpeg (originais do Instagram).
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/servicos/*.{avif,webp,png,jpg,jpeg}', {
  eager: true,
});

const RANK: Record<string, number> = { avif: 0, webp: 1, png: 2, jpg: 3, jpeg: 3 };

const byName = new Map<string, { rank: number; img: ImageMetadata }>();
for (const [path, mod] of Object.entries(files)) {
  const file = path.split('/').pop()!;
  const ext = file.split('.').pop()!.toLowerCase();
  const name = file.slice(0, -(ext.length + 1));
  const rank = RANK[ext] ?? 9;
  const cur = byName.get(name);
  if (!cur || rank < cur.rank) byName.set(name, { rank, img: mod.default });
}

export function foto(nome: string): ImageMetadata {
  const hit = byName.get(nome);
  if (!hit) throw new Error(`Foto não encontrada em src/assets/servicos/: ${nome}`);
  return hit.img;
}

/*
 * Recortes que escondem o texto gravado nas fotos do Instagram (zoom + ponto de origem).
 * Quando chegarem as fotos originais, é só apagar a linha correspondente.
 */
export const RECORTE: Record<string, { zoom: number; origin: string }> = {
  'hidroterapia-1': { zoom: 1.32, origin: '70% 0%' },
  'microfisioterapia-1': { zoom: 1.45, origin: '100% 100%' },
  'microfisioterapia-2': { zoom: 1.4, origin: '50% 0%' },
  'desenvolvimento-1': { zoom: 1.9, origin: '75% 0%' },
  'orteses-1': { zoom: 1.7, origin: '100% 55%' },
  'funcional-1': { zoom: 2.2, origin: '100% 64%' },
  'medica-1': { zoom: 1.4, origin: '0% 0%' },
  'neuro-1': { zoom: 1.6, origin: '100% 30%' },
  'neuro-2': { zoom: 1.35, origin: '50% 0%' },
  'neuro-3': { zoom: 1.35, origin: '50% 0%' },
  'neuro-4': { zoom: 2, origin: '100% 50%' },
  'neuro-5': { zoom: 1.5, origin: '100% 40%' },
};

/*
 * Fotos de atletas e equipes (opcionais): src/assets/atletas/<slug>.jpg|webp|png.
 * Sem arquivo, o cartão mostra o desenho de traço.
 */
const atletas = import.meta.glob<{ default: ImageMetadata }>('../assets/atletas/*.{avif,webp,png,jpg,jpeg}', {
  eager: true,
});
export function fotoAtleta(slug: string): ImageMetadata | undefined {
  const hit = Object.entries(atletas).find(([p]) => p.split('/').pop()!.replace(/\.[^.]+$/, '') === slug);
  return hit?.[1].default;
}
