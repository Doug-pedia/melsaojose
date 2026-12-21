# Site Mel São José — V2

## Imagens (pasta `assets/`)
Coloque estes arquivos (nomes exatos). Enquanto não existirem, aparece um espaço dourado no lugar:
- `logo.png` — logo (também usada como ícone da aba)
- `hero.jpg` — foto principal do topo
- `sobre.jpg` — foto da empresa/produção
- `produto-silvestre.jpg` — Mel Silvestre
- `produto-laranjeira.jpg` — Mel de Flor de Laranjeira
- `produto-melato.jpg`, `produto-polen.jpg`
- `produto-propolis-marrom.jpg`, `produto-propolis-verde.jpg`, `produto-propolis-aquoso.jpg`

Dica: fotos com até ~300 KB cada deixam o site rápido.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub e envie todos os arquivos desta pasta para a raiz.
2. Em **Settings → Pages**, escolha **Deploy from a branch → main → / (root)**.
3. O site ficará em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## Domínio próprio
1. O arquivo `CNAME` já está pronto (`melsaojose.com.br`). Em **Settings → Pages → Custom domain**, confirme `melsaojose.com.br` e salve.
2. No Registro.br (Editar zona / DNS), crie:
   - 4 registros **A** no domínio raiz (`melsaojose.com.br`) → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` → registro **CNAME** apontando para `SEU-USUARIO.github.io`
   - Se o DNS do Registro.br estiver em modo "Servidores do Registro.br", use a opção "Configurar zona DNS"; se usa outros nameservers, crie lá.
3. Quando o DNS propagar, marque **Enforce HTTPS**.

## Para ajustar
- Link da Shopee: procure `TROCAR` em `index.html`.
- Textos de "Sobre" e dos produtos: edite direto em `index.html`.
- Cores: variáveis no topo de `style.css`.

## Fotos já incluídas
As fotos dos produtos e a do topo (`hero.jpg`) foram recortadas do catálogo e têm resolução limitada. Quando tiver as fotos originais, é só substituir os arquivos de mesmo nome em `assets/`.

## Fotos da trajetória (linha do tempo)
Coloque em `assets/` (formato horizontal 4:3 fica melhor, ~1200x900 px):
- `historia-1.jpg` — 2002, o começo
- `historia-2.jpg` — 2005, o apiário cresce
- `historia-3.jpg` — conquista do S.I.F
- `historia-4.jpg` — sede atual
Para adicionar mais marcos, copie um bloco `<div class="marco reveal">` em `index.html` (seção `#trajetoria`).

## V2.2 — SEO base, privacidade e 404
- `robots.txt` e `sitemap.xml` (domínio `https://melsaojose.com.br/`). Se criar novas páginas, adicione-as ao sitemap com a data real de alteração.
- Canonical, Open Graph e JSON-LD (Organization + WebSite) em `index.html`. Se mudar telefone, e-mail ou endereço, atualize também o JSON-LD.
- `politica-de-privacidade.html` (linkada no rodapé) e `404.html`.
- `assets/og-image.jpg`: prévia ao compartilhar o link. Gerada a partir do `hero.jpg`; troque por uma imagem final 1200x630 quando tiver as fotos.
- Se um dia incluir Google Analytics, pixel ou formulários, atualize a Política de Privacidade.

## V2.3 — Desempenho e acessibilidade
- Fontes do Google carregadas sem bloquear a renderização (`display=swap`, só os pesos usados).
- Imagens com largura/altura e carregamento preguiçoso; `hero.jpg` otimizada (960x720).
- Filtros de produtos com `aria-pressed` (sem `role` inválido). Ícone da aba provisório (emoji) até a logo chegar.
- Regras para novas fotos: JPG até ~120 KB cada, largura máxima 1000 px para fotos grandes (topo/trajetória) e 600 px para produtos.
- Erros 404 no console do navegador vêm das fotos que ainda não foram enviadas (sobre, trajetória, pólen, logo) e somem quando elas forem adicionadas.
- "Ciclos de vida de cache" do Lighthouse não dá para alterar no GitHub Pages (o cache é de 10 min). Seria preciso um CDN, como o Cloudflare.


## V2.4 — Fotos originais dos produtos
- Substituídas as fotos recortadas do catálogo pelas fotos originais: Mel Silvestre (1 kg), Flor da Laranjeira (1 kg), Melato de Cana (500 g), Jataí (200 g) e Extrato Aquoso de Própolis.
- Imagens recortadas automaticamente (sem margem branca), redimensionadas para 640 px de altura e comprimidas (~30–45 KB cada).
- Também trocados: própolis marrom, própolis verde (caixas), spray (2 sabores) e composto (2 potes de 280 g). Pólen e logo seguem pendentes.


## V2.5 — Nova imagem do topo (hero)
- `assets/hero.jpg` refeita (1200x900) com as fotos originais: Mel Silvestre, Flor da Laranjeira, Melato e Extrato Aquoso de Própolis (sem álcool), sobre o fundo dourado do site.


## V2.6 — Localização
- O card de endereço em Contato agora abre a ficha da empresa no Google Maps (Mel São José), em vez de uma busca pelo endereço.

## V2.7 — Logo
- Logo oficial adicionada em `assets/logo.png` (360 px de largura, 13 KB) e exibida no topo ao lado do nome, nas páginas inicial, de privacidade e 404.
- Ícone da aba (`assets/favicon.png`, 256x256) agora usa a logo, no lugar do emoji provisório.
- Altura da logo no cabeçalho de 44 para 52 px, para ficar legível.

## V2.8 — Fotos do Melato e da Própolis Verde
- Atualizadas `produto-melato.jpg` (frente) e `produto-propolis-verde.jpg` (frasco + caixa).
- Adicionada `produto-melato-verso.jpg` (verso, com tabela nutricional), guardada para uma futura galeria; ainda não é exibida no site.

## V2.9 — Galeria por tamanho, com frente e verso
- Cards do Mel Silvestre (250 g, 350 g, 500 g, 1 kg, 5 kg), Flor de Laranjeira (250 g, 500 g, 1 kg), Melato (500 g) e Jataí (200 g) agora têm botões de **tamanho** e de **Frente / Verso**.
- Clicar na foto abre uma janela com a imagem ampliada (versos em 1100 px de altura, para ler a tabela nutricional). Fecha no × ou clicando fora.
- Fotos carregam só quando o visitante clica (lazy); o balde de 5 kg não tem verso (botão desativado).
- Nome dos arquivos: `produto-tamanho-lado.jpg` (ex.: `silvestre-250-verso.jpg`). Sem JavaScript, o card mostra a foto padrão normalmente.
- Removidos os arquivos antigos `produto-silvestre/laranjeira/jatai/melato(.verso).jpg`, substituídos pelos novos.
- Não há foto do verso do 5 kg nem do Silvestre 1 kg em pote.

## V2.10 — Hero com o Melato novo
- `hero.jpg` refeito com a foto atual do Mel de Melato (tampa vermelha), mantendo Silvestre 1 kg, Flor de Laranjeira 1 kg e Extrato Aquoso de Própolis (113 KB).

## V2.11 — SEO de produtos e IA
- Dados estruturados `Product` (schema.org) para 10 produtos (4 méis, 5 derivados de própolis e o pólen, este a partir da V2.12.3), ligados à organização. Sem preço nem estoque, de propósito: a venda é por WhatsApp e não há preço público; não foram inventados dados.
- `llms.txt` criado na raiz, com resumo da empresa, páginas e contatos.
- `hero.jpg` reduzido de 113 KB para cerca de 80 KB (1200x900 → 1080x810, mesma proporção).
- Versões: index.html V2.11, robots.txt e sitemap.xml V2.11 (script.js e style.css seguem V2.9).

## V2.12 — Fotos da trajetória e da seção "Nossa história"
- `historia-2.jpg`: recorte de jornal da reportagem "Hobby, o mel virou um grande negócio" (marco 2005, com a empresa já em operação; o jornal já fechou, uso autorizado pelo proprietário).
- Marco "Nova sede / Hoje" substituído por três marcos: **Set 2015** (início das obras, `historia-4.jpg`), **Out 2016** (nova sede concluída, `historia-5.jpg`) e **2021** (ampliação, `historia-6.jpg`). O texto "mais de 360 m²" foi mantido no marco de 2021.
- `sobre.jpg`: apicultor abrindo uma caixa de abelhas (foto de out/2016).
- Fotos recortadas em 4:3 e comprimidas (100–250 KB). Alt descritivo e width/height em todas.
- Marco S.I.F agora é **2016** e vem depois da sede nova. Marcos de 2002 (`historia-1.jpg`) e S.I.F (`historia-3.jpg`) seguem sem foto.
- `produto-polen.jpg` adicionada (foto da embalagem de pólen, do site antigo), com `width`/`height` e alt.
- Dados estruturados `Product` do pólen adicionado (V2.12.3).
- Versões: index.html V2.12.3 (script.js e style.css seguem V2.9).

## V2.12.4 — S.I.F junto com a nova sede
- A foto da conclusão da sede (out/2016) é também a foto do S.I.F; os dois marcos viraram um só: **2016 — Nova sede e Inspeção Federal**. O mês do S.I.F não foi informado, por isso o texto diz só "no mesmo ano".
- Removido o marco separado do S.I.F (e a pendência de `historia-3.jpg`). Para voltar a dois marcos, bastaria ter uma foto própria do S.I.F.
- index.html V2.12.4.

## V2.12.5 — Medidas corrigidas
- Antiga fábrica: edícula de três cômodos com **40 m²**. Nova sede (2016): **347,14 m²** de área útil. Ampliação (2021): **242,90 m²**. Total: 347,14 + 242,90 = 590,04 m², escrito no site como "cerca de 590 m²".
- Substitui o "mais de 360 m²" que estava no site (seção Nossa história e marco de 2021).
- index.html V2.12.5.

## V2.12.6 — Imagem de compartilhamento (WhatsApp, redes)
- `og-image.jpg` (montagem antiga, com produtos desatualizados) substituída por `og-image-v2.jpg` (1200x630, 70 KB), feita da foto atual dos produtos.
- O arquivo mudou de nome de propósito: o WhatsApp guarda a prévia pelo endereço da imagem; com nome novo ele busca de novo.
- Adicionado `twitter:image`. Também atualizado o `image` do JSON-LD da organização.
- index.html V2.12.6.

## V2.12.7 — Descrição do site (Google e prévia de links)
- `description` e `og:description`: "Mel puro, própolis e pólen produzidos em Maringá-PR desde 2002, com Inspeção Federal (S.I.F). Para o seu dia a dia, mercados e revendedores." (140 caracteres, cabe inteira na prévia do WhatsApp e no Google).
- Descrição da organização (JSON-LD) ampliada, com o texto mais completo (própolis, pólen, mais de 20 anos).
- index.html V2.12.7.

## V2.12.8 — Removido o `Product` dos dados estruturados
- O Search Console marcou os 10 `Product` como "erro crítico": para o Google, um Product precisa de `offers` (com preço), `review` ou `aggregateRating`. O site não publica preço (a venda é por WhatsApp) e não tem avaliações, e esses dados não podem ser inventados.
- Removidos os 10 `Product`. Ficam `Organization` e `WebSite`, que são válidos. Os produtos continuam visíveis no site em HTML normal.
- Para voltar a ter resultado aprimorado de produto: publicar preço real no site (ou ligar cada produto à página da loja com preço), e então recriar o `Product` com `offers`.
- index.html V2.12.8.

## V2.13 — Palavras-chave no texto (SEO)
- Não existe campo de palavras-chave que o Google use (a tag `meta keywords` é ignorada desde 2009). As palavras entram no texto visível.
- Topo da página: "mel com Inspeção Federal (S.I.F)", "derivados apícolas", "Maringá-PR".
- Produtos: subtítulo cita mel de laranjeira, silvestre, melato, abelha jataí, própolis e pólen apícola.
- Atacado: "fornecedor de mel no atacado, em Maringá-PR e em todo o Paraná".
- Texto alternativo das fotos dos méis com tamanho (igual ao que o JavaScript usa ao trocar de tamanho).
- Sem repetição forçada de palavras. index.html V2.13.

## V2.13.1 — Corrige erro 404 no console (Lighthouse)
- O marco de 2002 apontava para `assets/historia-1.jpg`, que não existe (ainda sem foto): gerava erro 404 no console e mostrava o quadro listrado "Foto de 2002".
- Agora o marco de 2002 não tem imagem nem quadro: o espaço fica vazio no computador (para manter a linha do tempo alinhada) e some no celular. Quando houver uma foto, basta voltar o bloco da foto e salvar como `historia-1.jpg`.
- index.html e style.css V2.13.1 (script.js segue V2.9).

## V2.13.2 — Número no endereço
- Endereço agora: "Estrada Zauna, km 2, (n° 1691) Gleba Ribeirão Sarandi · Maringá-PR · CEP 87047-773", em todo o site: index.html (contato, rodapé e dados estruturados), 404.html, política de privacidade e llms.txt.
- index.html, 404.html, politica-de-privacidade.html e llms.txt em V2.13.2.

## V2.14 — Botão flutuante do WhatsApp com os dois contatos
- Ao tocar no botão abre uma lista com **Douglas (44) 9 9892-2039** e **Vanderlei (44) 9 9816-1841**, nessa ordem, cada um com a mensagem pronta "Olá! Vim pelo site da Mel São José." Fecha tocando fora ou com Esc.
- Sem JavaScript, o botão continua abrindo direto o WhatsApp do Douglas.
- Cada contato tem um círculo com a inicial (V e D). Para colocar a mini foto depois: salvar `assets/contato-vanderlei.jpg` e `assets/contato-douglas.jpg` (quadradas, 120x120 px) e trocar a letra por `<img src="..." alt="Vanderlei" width="44" height="44">` dentro de `.zap-foto`. O CSS já está pronto.
- index.html, style.css e script.js em V2.14.

## V2.14.1 — Ordem dos contatos
- Na lista do botão do WhatsApp, Douglas aparece primeiro e Vanderlei depois. index.html V2.14.1.

## V2.15 — Endereço do cadastro da Receita Federal
- A Receita Federal mostra um endereço diferente (zona rural: "Lote 262, Conjunto Habitacional Iguatemi - Capelinha"). Para quem pesquisar por ele achar a empresa, o rodapé tem uma linha **visível**, em letra pequena, com a razão social e o endereço como constam no CNPJ, e explica que é o mesmo local.
- No JSON-LD da organização, `alternateName` recebeu a razão social como está na Receita.
- Decisão: **não** usar texto escondido (cor igual ao fundo, tamanho zero etc.). O Google trata texto oculto como técnica de spam e pode rebaixar o site.
- index.html e style.css V2.15.

## V2.15.1 — Shopee desativada temporariamente
- Removido (comentado) o cartão "Shopee" da seção "Onde comprar"; ficou só o WhatsApp, centralizado.
- Política de privacidade sem menção à Shopee.
- Para reativar: remover o comentário `SHOPEE desativada` em `index.html`, trocar o link pelo da loja e voltar `.comprar` para 2 colunas (`style.css`).

## V2.15.2 — Peso do Pólen Apícola
- Adicionado o chip "1 kg" ao card do Pólen Apícola (sem número de referência, pois não foi informado).

## V2.16 — Sede vista de cima na linha do tempo
- Novo marco final na "Nossa trajetória": **Hoje — A sede vista de cima**, com uma foto aérea tirada de um vídeo de drone feito por Douglas (`assets/historia-7.jpg`, 1200x900).
- Primeiro foi testado o vídeo em repetição no lugar da foto; Douglas preferiu a imagem parada (melhor quadro do vídeo).
- Versões: index.html V2.16 (style.css e script.js sem mudança). Para voltar: reverter o PR da V2.16.

## V2.17 — Avaliação no Google e horário de atendimento
- Seção "Fale com a gente": quadro "Já é nosso cliente?" com o botão **Avaliar no Google** (https://g.page/r/CSbWP-G1ka-EEBM/review, abre em nova aba).
- Rodapé: link "Avalie no Google" ao lado da Política de Privacidade.
- Horário de atendimento visível no subtítulo do Contato: das 8h às 11h30 e das 13h30 às 18h. Os dias da semana não foram informados, por isso o horário ainda não entrou nos dados estruturados (`openingHoursSpecification` exige os dias).
- Versões: index.html e style.css V2.17. Para voltar: reverter o PR da V2.17.

## V2.17.1 — Dias de atendimento
- Contato: "de segunda a sexta, das 8h às 11h30 e das 13h30 às 18h".
- JSON-LD: `hoursAvailable` (dois `OpeningHoursSpecification`, seg–sex 08:00–11:30 e 13:30–18:00) no `ContactPoint` de atendimento. Fica no ponto de contato porque `openingHoursSpecification` não é propriedade de `Organization`.
- index.html V2.17.1.

## V2.18 — Campo de avisos temporários
- Faixa no topo do site (antes do menu) para comunicados com data para acabar. Os avisos ficam em `avisos.json` (campos: `id`, `titulo`, `texto`, `inicio`, `fim`, e opcionais `imagem`, `imagem_alt`, `botao`). Datas no formato AAAA-MM-DD.
- O aviso aparece de `inicio` até `fim` (inclusive), pela data de Brasília, e some sozinho no dia seguinte; não precisa publicar nada para tirá-lo. Fora do período o HTML nem mostra a faixa.
- Primeiro aviso: recesso de fim de ano (`2026-12-03` a `2027-01-03`), com o botão "Ver comunicado" que abre a arte `assets/aviso-recesso-2026.jpg` ampliada.
- Para um novo aviso: copiar o bloco em `avisos.json`, trocar textos e datas (pode haver vários ao mesmo tempo). Depois do período, o bloco antigo pode ser apagado quando quiser.
- O visitante pode fechar a faixa (×); ela não volta nessa visita, mas reaparece em outra sessão.
- Limite: a data usada é a do relógio do aparelho do visitante (fuso de Brasília).
- Versões: index.html V2.18, script.js V2.15, style.css V2.18. Para voltar: reverter o PR da V2.18.

## V2.18.1 — Correção: S.I.F é de 2016, não de 2002
- O topo do site, a descrição do Google (`description` e `og:description`), a descrição da organização (JSON-LD) e o `llms.txt` davam a entender que a empresa tem Inspeção Federal desde 2002. O S.I.F foi conquistado em 2016, como a linha do tempo já dizia.
- Topo: "Desde 2002 produzimos mel e derivados apícolas em Maringá-PR, com Inspeção Federal (S.I.F) desde 2016, ...". Números do topo: "2002 nossa fundação" e "2016 Inspeção Federal (S.I.F)".
- `sitemap.xml`: `lastmod` da página inicial atualizado para 2026-12-11.
- Versões: index.html V2.18.1, llms.txt V2.18.1, sitemap.xml V2.18.1. Para voltar: reverter o PR da V2.18.1.
## V2.18.2 — Marco de 2002 com dado novo
- O marco de 2002 repetia quase palavra por palavra o texto de "Nossa história". Agora traz um dado novo informado por Douglas: o começo foi com **30 caixas**, contra as 210 de 2005.
- Texto: "Com apenas 30 caixas, o Sr. Vanderlei começou a criar abelhas Europa-africanizada e abelhas nativas Jataí, como um hobby de fim de semana. Três anos depois, eram 210."
- Não alterado: o texto de 2005 e o de "Nossa história" (ainda repetem os números de 2005 entre si).
- Versões: index.html V2.18.2. Para voltar: reverter o PR da V2.18.2.

## V2.19 — Avisos de 2027 programados
- `avisos.json` (V2) agora traz 12 avisos: o recesso de 2026 e 11 de 2027, cada um com sua arte em `assets/aviso-<nome>-2027.jpg` (mesmo estilo do aviso do recesso).
- Fecham a empresa (feriados): Carnaval (09/02), Sexta-feira Santa e Páscoa (26/03), Tiradentes (21/04), Aniversário de Maringá (10/05), Independência (07/09), N. Sra. Aparecida (12/10), Finados (02/11) e Proclamação da República (15/11). Datas comemorativas: Dia das Mães (09/05), Dia Mundial das Abelhas (20/05) e Dia dos Pais (08/08).
- Cada aviso aparece de 7 dias antes (14 nos Dias das Mães e dos Pais) até o último dia, e some sozinho no dia seguinte. Quando dois períodos se encontram (Dia das Mães e Aniversário de Maringá, de 03 a 09/05), as duas faixas aparecem uma abaixo da outra.
- Fora de 2027: não há Black Friday (a empresa não faz) e nem Dia do Trabalho (01/05/2027 cai num sábado). O recesso de fim de ano de 2027 fica para definir.
- Em dezembro de 2027, renovar o arquivo com o editor de avisos (artefato), que recalcula as datas de cada ano.
- Corpus Christi não tem aviso (a empresa funciona normal). O Carnaval fecha só na terça, 09/02.
- Nas artes e nas faixas dos Dias das Mães e dos Pais o pedido é só pelo WhatsApp (sem Shopee), e o nome do feriado (subtítulo) usa um marrom mais escuro para ler melhor.
- Versão: avisos.json V2; index.html, script.js e style.css não mudaram.

## V2.20 — Recesso de fim de ano de 2027
- Novo aviso `recesso-fim-de-ano-2027`: recesso de 23/12/2027 a 03/01/2028, retomada em 04/01/2028. Aparece de 02/12/2027 a 03/01/2028 e some sozinho em 04/01.
- Arte nova em `assets/aviso-recesso-fim-de-ano-2027.jpg` (mesmo estilo do recesso de 2026). As datas são provisórias; se mudarem, ajustar no editor de avisos e atualizar o pacote.
- `avisos.json` passa a ter 13 avisos. Versão: avisos.json V2.

## V2.21 — Artes dos avisos no estilo Pôster colorido
- As 13 artes dos avisos (recesso de 2026 e os 12 de 2027) foram refeitas no estilo Pôster colorido, aprovado por Douglas em 13/12/2026: fundo na cor de cada ocasião com favo discreto, logo maior, selo de data (ou período "de … a …" nos recessos), ícone próprio em um hexágono e rodapé creme com os WhatsApp, o CNPJ e o endereço legíveis.
- Cores e ícones: Carnaval roxo (confete), Sexta-feira Santa azul-petróleo (ovo), Tiradentes verde (triângulo), Dia das Mães rosa (flor de alvéolos), Aniversário de Maringá terracota (árvore), Dia das Abelhas âmbar (abelha), Dia dos Pais marrom (gravata), Independência verde-bandeira (losango), N. Sra. Aparecida azul (coroa), Finados cinza (vela), Proclamação vinho (estrela), Recesso azul-noite (estrelas).
- Recesso: a frase passou a ser "Para não ficar sem mel, antecipe os seus pedidos!" (sem "nas festas").
- Mesmos nomes de arquivo em `assets/aviso-*.jpg`. Em `avisos.json` mudou só o `imagem_alt` de cada aviso (agora descreve a arte nova); datas, títulos e textos das faixas não mudaram.
- As artes saem do editor de avisos (artefato) V2.0, que desenha nesse estilo e deixa escolher cor, ícone e período. Uma cópia do editor antigo ficou guardada à parte para outros projetos.
- Versão: avisos.json V2; index.html, script.js e style.css não mudaram. Para voltar: reverter o PR da V2.21.

## V2.21.1 — Frase do recesso
- Nas artes do recesso (2026 e 2027), a frase passou a ser "Para não ficar sem mel, antecipe seu pedido!", no singular e sem o "os", como na faixa do site (escolha de Douglas em 13/12/2026).
- Mudaram `assets/aviso-recesso-2026.jpg`, `assets/aviso-recesso-fim-de-ano-2027.jpg` e o `imagem_alt` dos dois recessos em `avisos.json`. Editor de avisos: V2.0.1. Para voltar: reverter o PR da V2.21.1.

## V2.22 — Recesso com prazos de pedido e entrega
- As artes do recesso voltam a mostrar **Pedidos até** e **Última entrega**, informação que existia na arte feita à mão de 2026 e se perdeu na V2.21. Ficam numa faixa amarela de três colunas: Pedidos até · Última entrega · Retomamos em.
- Recesso de 2026: pedidos até 22/12, última entrega 23/12, recesso de 24/12 a 03/01, retomada 04/01.
- Recesso de 2027 (provisório, pode mudar): passou para **24/12/2027 a 03/01/2028** (antes 23/12), com pedidos até 22/12, última entrega 23/12 e retomada 04/01/2028. Aparece no site a partir de 03/12/2027. Decisão de Douglas em 13/12/2026.
- `avisos.json`: texto da faixa e início do recesso de 2027, e `imagem_alt` dos dois recessos (agora com os prazos).
- Editor de avisos V2.1.1: calcula os prazos sozinho (última entrega = dia útil antes do recesso; pedidos até = dia útil antes dela), e dá para editar ou deixar vazio.
- Para voltar: reverter o PR da V2.22.

## V2.23 — Descrição no Google
- O Google montava a descrição do site com o subtítulo de "Nossos produtos" e o primeiro botão do filtro ("Todos").
- Subtítulo: retirada a menção ao mel de abelha Jataí. O produto continua à venda, com card, fotos e botão do WhatsApp.
- Botões do filtro marcados com `data-nosnippet`, para o texto deles não entrar na descrição do Google. Nada muda no visual.
- Depois do merge: pedir nova indexação da página inicial no Search Console. A troca depende do Google e pode levar dias ou semanas.
- Versões: index.html V2.23, sitemap.xml V2.23. Para voltar: reverter o PR da V2.23.

## V2.24 — Aviso da nova tabela de preços de atacado
- Novo aviso "Nova tabela de preços": a tabela de atacado (lojistas e revendedores) entra em vigor em **15/01/2027**; pedidos até 14/01 ficam no preço atual.
- A faixa fica no topo do site de **19/12/2026 a 16/02/2027** (60 dias) e some sozinha depois. Texto: "Garanta o preço atual: faça seu pedido até 14/01. A nova tabela de atacado, para lojistas e revendedores, entra em vigor em 15/01/2027."
- Arte `assets/aviso-tabela-atacado-2027.jpg` no estilo Pôster colorido: selo "Comunicado", cor âmbar escuro (#7A4E12), ícone de etiqueta de preço (escolha de Douglas), rodapé com os WhatsApp. A mesma imagem serve para o WhatsApp.
- O aviso não mostra valores nem percentuais.
- Faixas ao mesmo tempo: com o recesso de 19/12/2026 a 03/01/2027 e com o Carnaval de 02/02 a 09/02/2027.
- Versão: avisos.json V2; index.html, script.js e style.css não mudaram. Para voltar: reverter o PR da V2.24.

## V2.24.1 — Aviso da tabela de atacado começa em 04/01
- A pedido de Douglas, a faixa "Nova tabela de preços" passa a aparecer só a partir de **04/01/2027** (antes 19/12/2026), no retorno do recesso. Continua até 16/02/2027. Texto e arte não mudaram.
- Assim, durante o recesso o topo do site mostra só a faixa do recesso.
- Para voltar: reverter o PR da V2.24.1.

## V2.25 — "Reajuste de preços" no aviso de atacado
- A pedido de Douglas, o título do aviso passou de "Nova tabela de preços" para **"Reajuste de preços"** (mais formal). Na faixa do site: "Reajuste de preços (atacado):", para o consumidor final entender que o reajuste é do atacado.
- Arte `assets/aviso-tabela-atacado-2027.jpg` refeita com o título novo; `imagem_alt` atualizado. Texto, datas (04/01 a 16/02/2027), ícone e cores não mudaram.
- Para voltar: reverter o PR da V2.25.

## V2.26 — Botão do aviso com link e menu das páginas internas no celular
- `script.js` V2.26: um aviso do `avisos.json` pode ter o campo opcional **`link`** (página do próprio site, ex.: `"link": "recall.html"`). Com ele, o botão da faixa abre a página; sem ele, continua abrindo a imagem, como antes. Links para outros sites ou com `javascript:` são ignorados (o botão volta a abrir a imagem).
- `style.css` V2.26: nas páginas internas (Política de Privacidade e 404), o botão "Voltar ao site" fica no próprio topo no celular e não cobre mais o título. Classe nova `menu-simples` no `<nav>` dessas páginas (substitui o `style="display:flex"`).
- Também na V2.26: como as faixas entram depois que a página carrega, um link para uma seção (ex.: `index.html#produtos`) parava antes do lugar certo, mais alto quanto mais faixas houvesse. Agora a página rola de novo até a seção depois que as faixas aparecem; e, na página inicial, `index.html#produtos` vira só `#produtos` (rola sem recarregar).
- Testes (Chrome headless): aviso do reajuste segue abrindo a arte; links para #produtos e #contato param no lugar certo com 5 faixas no topo; aviso simulado com `link` abre a página; `link` com `javascript:` ignorado; título visível abaixo do topo em 340, 390 e 1280 px; sem erros de JavaScript.
- Modelo de recall **desativado** em `_modelos/` (página `recall.html`, artes modelo e gerador). O GitHub Pages não publica pastas que começam com `_`, então nada disso aparece no site. Como ativar: `_modelos/LEIA-ME.md`.
- Para voltar: reverter o PR da V2.26.
