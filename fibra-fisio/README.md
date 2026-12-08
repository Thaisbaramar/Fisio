# Site Fibra Fisio (proposta de presente)

Site estático em **Astro 7 + GSAP 3 + Lenis**. Conceito: *do emaranhado à fibra alinhada*.

- **Topo:** com a rolagem, os riscos emaranhados se torcem numa fibra muscular; a fibra se alinha numa linha só,
  a linha se levanta em corredores e, no computador, a ponta direita desce pela margem e se dissolve. O mesmo fio
  reaparece na margem esquerda da chamada final e encosta no botão do WhatsApp. Ele nunca passa por cima de texto
  (no celular fica escondido). O título e os botões ficam firmes o tempo todo.
- **Escuro e contido:** todas as seções são escuras, com um único brilho de fundo bem fraco e granulado fino.
  Vidro só onde algo flutua sobre conteúdo (cabeçalho, botão do WhatsApp no celular, citação sobre o vídeo);
  o resto é sólido. Um botão de agendar por tela: o do cabeçalho recolhe quando outro botão de WhatsApp está à vista,
  e no computador não há botão flutuante.
- **Fotos com a mesma cor:** todas as fotos e o vídeo recebem o mesmo tratamento só em CSS (menos saturação,
  sombras em verde fosco e grão fino). Os arquivos originais não mudam. Para desligar, apague o bloco
  "tratamento único das fotos" em `src/styles/global.css`.
- **Fotos das especialidades:** na lista em onda, a bolinha ao lado do nome abre a foto ali mesmo, com um toque
  ou um clique (nada flutua por cima do texto). A foto de cada especialidade fica no campo `foto` de `ESPECIALIDADES`
  (`src/data/clinica.ts`). RPG, Coluna e Osteopatia e Pilates ainda não têm foto: quando houver, coloque o arquivo
  em `src/assets/servicos/` e preencha o campo.
- **Prévia do link (WhatsApp, redes):** cada página tem uma imagem própria em `public/og/`. Para refazer depois de
  mudar um título: `python3 scripts/og/render.py`.
- **Tour 360° (escondido até ter fotos):** salve as fotos 360° em `src/assets/tour/` com os nomes do `LEIA-ME.txt`
  dessa pasta e publique. A página `/tour` e os links "Fazer o tour 360°" (página inicial e A clínica) aparecem
  sozinhos. Direção inicial e setas de um espaço para outro: `AJUSTES_TOUR` em `src/data/tour.ts`; abra
  `/tour?ajuste` e clique na foto para ver os números. Visualizador: Pannellum (código aberto, sem mensalidade).
- **"Onde dói?" (página inicial):** um corpo desenhado com fibras. Tocar numa região acende as fibras dela e mostra
  as especialidades da clínica que cuidam daquilo, com um botão de WhatsApp com a mensagem pronta (uma por região).
  Regiões, especialidades e mensagens ficam no topo de `src/components/OndeDoi.astro`. Não é diagnóstico (o aviso
  aparece no site).
- **Números e frases:** os números da página inicial saem dos dados (especialidades e equipe são contadas sozinhas).
  As frases de atletas vêm de `PASSAGENS` (`fala`), com link para a fonte.
- **Fotos da equipe (escondidas até existirem):** salve em `src/assets/equipe/` com os nomes do `LEIA-ME.txt` da pasta.
  A foto aparece ao lado do nome na página Equipe; com 4 fotos ou mais, a página inicial ganha "Quem cuida de você".
- **Desenhos por trás:** na página Esporte, cada passagem tem um ícone desenhado em traço (bola, vôlei, luva,
  esqui, medalha, camisa).
- **Formas do logo:** as fotos usam recortes tirados do símbolo (gota, folha, bolinha).
- **Horizontal:** no computador, a seção de equipamentos anda para o lado enquanto a pessoa rola; os nomes dos
  atletas correm sobre uma curva.
- **Troca de página:** a página atual se dissolve e a nova sobe no lugar, com o cabeçalho parado (View Transitions:
  Chrome, Edge e Safari 18.2+; no Firefox a troca é normal, sem animação).
- **Esporte:** linha do tempo de 2021 a 2025 com quem passou pela clínica. Cada cartão tem um desenho de traço
  (bola, luva, esquis...) que se desenha com a rolagem e vira foto quando ela existir (seção 3b).
- **Celular:** uma aba na borda direita da tela; puxe da direita para a esquerda (ou toque nela, ou no botão
  "Menu") para abrir o painel com os botões de cada página. Arraste o painel para a direita para fechar.
- **Mapa:** mapa interativo do Google no fim de cada página e no Contato, com os botões "Como chegar" (rota) e
  "Abrir no Google Maps".
- Logo oficial e vídeo institucional vêm do site atual da clínica. As cenas em `src/assets/cenas/` são quadros do vídeo.
- Botões de WhatsApp com os mesmos números e mensagens do v7 (12 links conferidos um a um).
- Modo apresentação ligado: o site fica fora do Google (`noindex`) e o rodapé mostra "Proposta de site".

---

## 1. Publicar no GitHub Pages (uma vez só)

1. Crie um repositório **público** no GitHub (no plano grátis, o Pages só funciona em repositório público).
   Para não estragar a surpresa, use um nome discreto, por exemplo `site-fisio`.
2. Dentro desta pasta, envie os arquivos (troque `SEU-USUARIO` e `NOME-DO-REPO`):

   ```bash
   git init && git add . && git commit -m "Site Fibra Fisio" && git branch -M main && git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPO.git && git push -u origin main
   ```

3. No GitHub, abra **Settings → Pages** e, em **Source**, escolha **GitHub Actions**.
4. Abra a aba **Actions**. Se a primeira execução falhou (porque o passo 3 veio depois do push), clique em
   **Publicar no GitHub Pages → Run workflow**. Em 1 a 2 minutos fica verde.
5. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPO/`. O site descobre esse endereço sozinho.

Cada novo `git push` na `main` publica de novo.

## 2. Rodar no seu computador

Precisa do Node 22 ou mais novo.

```bash
npm install && npm run dev
```

Abra http://localhost:4321/. Para ver a versão final: `npm run build && npm run preview`.

## 3. Trocar as fotos pelas originais (depois do Natal)

Plano atual: não limpar as fotos do Instagram com IA. Para a entrega, a home usa só fotos sem texto, recortes
que escondem o texto e cenas do vídeo institucional. Depois da entrega, peça a ele as fotos originais.

Hoje as fotos do Instagram aparecem com um recorte (zoom) que esconde o texto gravado nelas. Esses recortes ficam
em `src/data/fotos.ts` (lista `RECORTE`): ao trocar uma foto pela original, apague a linha dela.

As fotos ficam em `src/assets/servicos/`. Salve a foto nova **com o mesmo nome** e extensão `.png` ou `.webp`
(ex.: `hidroterapia-1.png`). Se existir `.png`/`.webp` e `.jpg` com o mesmo nome, o site usa a `.png`/`.webp`.
Não precisa mexer em código. O site gera os tamanhos e formatos leves sozinho.

| Arquivo | Serviço |
|---|---|
| `hidroterapia-1` | Hidroterapia (também aparece na home) |
| `microfisioterapia-1`, `microfisioterapia-2` | Microfisioterapia |
| `desenvolvimento-1` | Desenvolvimento neuropsicomotor |
| `orteses-1` | Órteses personalizadas |
| `pressoterapia-1` | Pressoterapia BTL Lymphastim |
| `keiser-1` | Keiser (também na home) |
| `funcional-1` | Treino funcional |
| `btl4000-1` | BTL-4000 (também na home) |
| `medica-1` | Clínica médica |
| `neuro-1` … `neuro-5` | Tratamento intensivo neurológico (`neuro-4` aparece na home) |

Textos, tags e a ordem dos serviços estão em `src/data/servicos.ts`. Equipe, especialidades, atletas e blog
estão em `src/data/clinica.ts`.

## 3b. Fotos com atletas e equipes (página Esporte)

A linha do tempo (`PASSAGENS` em `src/data/clinica.ts`) veio do blog da clínica e de notícias de Brusque, com o
link de cada fonte. Para trocar o desenho de um cartão por foto, salve a foto em `src/assets/atletas/` com o nome
do cartão (ex.: `esquiva-falcao.jpg`). A lista de nomes está em `src/assets/atletas/LEIA-ME.txt`.

- Use as fotos originais da clínica (peça a ele junto com as outras) e só de quem autorizou o uso da imagem.
- Ficaram fora de propósito: o goleiro do Avaí Sub-17 citado numa notícia (menor de idade) e o Neymar (as notícias
  só dizem que o sócio apresentou a clínica a ele no CT do Santos, não que ele foi atendido).

## 4. WhatsApp em modo teste

Para testar os botões sem risco de mandar mensagem para a clínica, troque o número em
`.github/workflows/deploy.yml` (linha `PUBLIC_WA_PHONE`) pelo seu, no formato `55DDDNUMERO`.
**Antes de mostrar para ele, volte para `554733041192`.**
No computador, use o arquivo `.env` (copie de `.env.example`).

## 5. Vídeo do Leonardo no topo (opcional)

O topo já funciona só com as fibras animadas. Se quiser a arte 3D do Leonardo por trás delas:

1. Comprima o vídeo e coloque em `public/media/`:

   ```bash
   ffmpeg -i entrada.mp4 -an -vf scale=1920:-2 -c:v libx264 -preset veryfast -crf 26 -pix_fmt yuv420p -movflags +faststart public/media/hero-fibras.mp4
   ```

2. Em `src/config.ts`, preencha `HERO_VIDEO = '/media/hero-fibras.mp4'`.

O vídeo só toca em telas grandes, sem "reduzir movimento" e sem economia de dados. No celular, ficam só as fibras.

## 6. Instagram na página de Blog (atualiza sozinho)

A página **Blog** mostra os posts mais recentes do Instagram da clínica. Funciona assim: todo dia, por volta das
06h17, o GitHub Actions roda `scripts/instagram-sync.mjs`, baixa os posts novos e publica o site de novo.

Enquanto o Instagram não estiver ligado, a página mostra 6 fotos que já são posts da clínica, com link para o perfil.

**Para ligar (precisa do login da conta da clínica, então faça depois de entregar o presente):**

1. Crie uma conta grátis em https://behold.so e conecte o Instagram **@fibrafisio** (quem faz o login é o dono da conta).
2. Crie um feed do tipo **JSON** e copie o endereço dele (algo como `https://feeds.behold.so/XXXXXXXX`).
3. No GitHub, abra o repositório → **Settings → Secrets and variables → Actions → New repository secret**.
   Nome: `INSTAGRAM_FEED_URL`. Valor: o endereço do feed.
4. Em **Actions → Publicar no GitHub Pages → Run workflow**. Em 1 a 2 minutos os posts aparecem no Blog.

Observações:
- O plano grátis do Behold traz até 6 posts e atualiza 1 vez por dia; o site consulta o feed só 1 vez por dia, então
  fica bem dentro do limite de visualizações.
- Se o feed falhar algum dia, o site mantém os últimos posts baixados (o build nunca quebra por causa disso).
- O GitHub desliga tarefas agendadas de repositórios públicos que ficam 60 dias sem nenhum commit. Se os posts
  pararem de atualizar, entre em **Actions** e reative o fluxo (ou faça qualquer commit).
- Testar no computador: `INSTAGRAM_FEED_URL=https://feeds.behold.so/XXXX node scripts/instagram-sync.mjs && npm run dev`

## 7. Antes de publicar no domínio oficial (depois do "sim" dele)

- [ ] No `deploy.yml` ou no servidor: `PUBLIC_NOINDEX: 'false'`,
      `SITE_URL=https://fibrafisio.com.br` e `BASE_PATH=/`.
- [ ] **Blog:** o site atual (nginx + PHP) responde em `/blog` e `/blog/post-N`. A página `/blog` deste site usaria o
      mesmo endereço. Decidir antes: tirar a página `/blog` daqui e o menu apontar para o blog atual, ou migrar o blog.
- [ ] Os endereços `/sobre`, `/equipe` e `/contato` são os mesmos do site atual (sem perder o Google).
- [ ] Autorização de uso de imagem das crianças e pacientes que aparecem nas fotos e no vídeo, e dos atletas
      citados na página Esporte (nome e, se entrar, foto).
- [ ] Conferir 2.000 m² (home do site atual) ou 2.500 m² (página "A clínica").
- [ ] Revisar com a clínica, conforme as regras de publicidade do COFFITO/CREFITO, frases como
      "o maior centro do Brasil" e a lista de indicações da Microfisioterapia.
- [ ] Trocar as fotos do Instagram pelas originais da clínica.

### Fotos e conteúdo que dependem da clínica (o site funciona sem eles; cada item aparece sozinho quando o arquivo entra)

| O quê | Onde salvar | Nomes dos arquivos |
|---|---|---|
| Atletas e equipes (com autorização) | `src/assets/atletas/` | 8 nomes no `LEIA-ME.txt` da pasta (≥ 1000 px) |
| Fotos 360° (sem pacientes no quadro) | `src/assets/tour/` | 10 nomes no `LEIA-ME.txt`; com 1 foto já nasce a página `/tour` |
| Equipe (com autorização de cada pessoa) | `src/assets/equipe/` | 16 nomes no `LEIA-ME.txt`; com 4+ fotos aparece a faixa na home |
| Fotos de RPG, Coluna e Osteopatia, Pilates | `src/assets/servicos/` + campo `foto` em `src/data/clinica.ts` | livre |
| Posts do Instagram | segredo `INSTAGRAM_FEED_URL` (Behold) no GitHub | `src/data/instagram.json` se preenche sozinho |
| Vídeo do topo (opcional) | `HERO_VIDEO` em `src/config.ts` | ver `INSTRUCOES-IA.md` |

Conferir com a clínica: grafia "Rayana Furtado Guimaraes Fedoce" (sem til, como no site atual).

## Estrutura

```
src/
  config.ts            contato, WhatsApp, fora do Google (NOINDEX), vídeo do topo
  data/                textos (serviços, equipe, especialidades, atletas, blog)
  assets/servicos/     fotos dos serviços
  assets/brand/        logos oficiais (SVG)
  assets/cenas/        quadros limpos do vídeo institucional
  assets/atletas/      fotos opcionais da linha do tempo do Esporte
  components/          cabeçalho, rodapé, fibras, desenhos (Motion, Desenho; Goniometer guardado, sem uso), chamada final
  lib/poses.ts         poses do corredor e do salto (desenhos gerados no build)
  pages/               uma página por endereço
  scripts/fibers.ts    motor das fibras (emaranhado → fibra → linha → corredores → fio)
  scripts/hero.ts      entrada do topo e a sequência presa à rolagem
  scripts/thread.ts    o fio que desce pela página até o WhatsApp
  scripts/tone.ts      mudança suave de cores entre seções
  scripts/drawings.ts  desenhos translúcidos, lista em onda, trilho horizontal, nomes na curva
  scripts/smooth.ts    rolagem suave (só no computador)
  scripts/drawer.ts    aba puxável e painel de páginas no celular
  scripts/ui.ts        cabeçalho, menu, vídeo, YouTube
  styles/global.css    cores, tipografia, layout
public/media/          vídeo institucional (versão leve, sem som)
```

Acessibilidade: painel do menu com o resto da página inerte, Esc fecha e o foco volta para a aba, link "Pular para o conteúdo", vídeo com botão de pausa, contraste AA.
Teclado: contorno de foco visível que segue o formato do botão; no "Onde dói?", focar um botão acende a região no corpo;
no tour 360°, setas giram e + / − aproximam. Nada se mexe sozinho por muito tempo: as fibras param 6 s depois da última
rolagem ou movimento do mouse, e o "Onde dói?" mostra só 3 regiões antes de parar.
Com "reduzir movimento" ligado: sem rolagem suave, sem animação na troca de página, fibras já alinhadas, fio já desenhado e
desenhos parados.
