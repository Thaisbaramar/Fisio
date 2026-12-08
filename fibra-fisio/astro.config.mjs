import { defineConfig } from 'astro/config';

/*
 * Endereço do site.
 * - No GitHub Actions, o site e o "base" são descobertos sozinhos a partir do repositório
 *   (https://<usuario>.github.io/<repositorio>/). Não precisa editar nada.
 * - Para o domínio final, defina SITE_URL=https://fibrafisio.com.br e BASE_PATH=/
 */
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = !!repo && repo.toLowerCase() === `${owner?.toLowerCase()}.github.io`;

const site = process.env.SITE_URL ?? (owner ? `https://${owner}.github.io` : 'https://fibrafisio.com.br');
const base = process.env.BASE_PATH ?? (repo && !isUserSite ? `/${repo}` : '/');

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
