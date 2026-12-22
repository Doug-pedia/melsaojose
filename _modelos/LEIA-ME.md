# Modelos desativados (V1 — 21/12/2026)

Esta pasta **não aparece no site**: o GitHub Pages não publica pastas que começam com `_`.
Os arquivos ficam guardados aqui, prontos para uma emergência.

## Recall
- `recall.html` — página de recall (consumidor + seção "Para pontos de revenda"), com campos [entre colchetes].
- `recall-consumidor-modelo.jpg` e `recall-revendedores-modelo.jpg` — artes modelo.
- `gerador-artes-recall.html` — gerador das artes (abrir no Chrome com `assets/logo.png` na mesma pasta; versão revendedores com `?v=revenda`).

### Para ativar num recall real
1. Preencher tudo entre [colchetes] em `recall.html` e trocar o `robots` de "noindex, nofollow" para "index, follow".
2. Gerar as duas artes preenchidas e salvar como `assets/recall-consumidor-[ano].jpg` e `assets/recall-revendedores-[ano].jpg`.
3. **Mover** `recall.html` para a raiz do site (junto do `index.html`).
4. Pôr o link "Recall" no rodapé de `index.html`, `politica-de-privacidade.html` e `404.html`.
5. Incluir `https://melsaojose.com.br/recall.html` no `sitemap.xml`.
6. Criar a faixa no `avisos.json` com `"link": "recall.html"`.
7. Manter a página no ar por 5 anos (Portaria MJSP nº 618/2019).

Mais detalhes no projeto do Claude: `MODELO_AVISO_RECALL.md`. O mais simples é mandar os dados para o Claude e pedir "ative a página de recall".
