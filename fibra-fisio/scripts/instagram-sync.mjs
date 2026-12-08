/*
 * Atualiza os posts do Instagram usados na página de Blog.
 * Roda no GitHub Actions antes de gerar o site (todo dia e a cada push).
 *
 * Fonte: um feed JSON do Behold (https://behold.so), que cuida da conexão com o Instagram.
 * Defina o endereço do feed no segredo do repositório INSTAGRAM_FEED_URL.
 * Sem o segredo, ou se algo falhar, o site mantém os posts que já tem (nunca quebra o build).
 *
 * Uso local: INSTAGRAM_FEED_URL=https://feeds.behold.so/SEU_ID node scripts/instagram-sync.mjs
 */
import { mkdir, readdir, unlink, writeFile } from 'node:fs/promises';

const FEED = process.env.INSTAGRAM_FEED_URL;
const MAX = Number(process.env.INSTAGRAM_MAX ?? 9);
const DIR = 'src/assets/instagram';
const JSON_OUT = 'src/data/instagram.json';

if (!FEED) {
  console.log('INSTAGRAM_FEED_URL não definido: mantendo os posts atuais.');
  process.exit(0);
}

try {
  const res = await fetch(FEED, { headers: { accept: 'application/json' } });
  if (!res.ok) throw new Error(`feed respondeu ${res.status}`);
  const feed = await res.json();
  const posts = Array.isArray(feed.posts) ? feed.posts.slice(0, MAX) : [];
  if (!posts.length) throw new Error('feed sem posts');

  // baixa as imagens primeiro; só troca as antigas se der certo
  const baixadas = [];
  for (const p of posts) {
    const src = p.sizes?.medium?.mediaUrl ?? p.sizes?.large?.mediaUrl ?? p.thumbnailUrl ?? p.mediaUrl;
    if (!src || !p.permalink) continue;
    const r = await fetch(src);
    if (!r.ok) continue;
    const tipo = r.headers.get('content-type') ?? '';
    const ext = tipo.includes('webp') ? 'webp' : tipo.includes('png') ? 'png' : 'jpg';
    const id = String(p.id).replace(/[^\w-]/g, '');
    baixadas.push({
      arquivo: `ig-${id}.${ext}`,
      bytes: Buffer.from(await r.arrayBuffer()),
      post: {
        id,
        arquivo: `ig-${id}.${ext}`,
        link: p.permalink,
        data: p.timestamp ?? null,
        tipo: p.mediaType ?? 'IMAGE',
        legenda: String(p.prunedCaption ?? p.caption ?? '').slice(0, 400),
      },
    });
  }
  if (!baixadas.length) throw new Error('nenhuma imagem baixada');

  await mkdir(DIR, { recursive: true });
  for (const f of await readdir(DIR)) if (f.startsWith('ig-')) await unlink(`${DIR}/${f}`);
  for (const b of baixadas) await writeFile(`${DIR}/${b.arquivo}`, b.bytes);
  const out = { atualizado: new Date().toISOString(), usuario: feed.username ?? 'fibrafisio', posts: baixadas.map((b) => b.post) };
  await writeFile(JSON_OUT, `${JSON.stringify(out, null, 2)}\n`);
  console.log(`Instagram: ${baixadas.length} posts atualizados.`);
} catch (err) {
  console.warn(`Instagram: não foi possível atualizar (${err.message}). Mantendo os posts atuais.`);
}
