"""Gera as imagens de prévia (public/og/<página>.jpg). Rodar da raiz: python3 scripts/og/render.py
Precisa de: pip install playwright pillow && playwright install chromium"""
import asyncio, urllib.parse, pathlib, io
from PIL import Image
from playwright.async_api import async_playwright
PAGES = {
  'inicio': 'Mova-se<br>sem dor.',
  'sobre': 'Não tratamos<br>só a dor.',
  'servicos': 'O que fazemos<br>e como funciona.',
  'especialidades': 'Tudo sob<br>o mesmo teto.',
  'equipe': 'Gente que<br>faz acontecer.',
  'esporte': 'Onde o esporte<br>se recupera.',
  'blog': 'Fique por<br>dentro.',
  'contato': 'Bora cuidar<br>de você?',
  'tour': 'Os 2.500 m²<br>em 360°.',
}
HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent.parent / 'public' / 'og'
SUB = 'Fisioterapia e reabilitação esportiva em Brusque, SC'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await (await b.new_context(viewport={'width': 1200, 'height': 630})).new_page()
        for k, t in PAGES.items():
            u = HERE.joinpath('og.html').as_uri() + '?' + urllib.parse.urlencode({'t': t, 's': SUB})
            await pg.goto(u); await pg.wait_for_timeout(400)
            await pg.wait_for_selector('body[data-ready]')
            png = await pg.screenshot()
            Image.open(io.BytesIO(png)).convert('RGB').save(OUT / f'{k}.jpg', quality=86, optimize=True, progressive=True)
        await b.close()
asyncio.run(main())
