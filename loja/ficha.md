# Truiter — ficha para addons.mozilla.org

**Envio de código-fonte obrigatório:** `script.js` é gerado. No upload da versão, marque "Yes" em "Do You Need to Submit Source Code?" e anexe `web-ext-artifacts/truiter-<versão>-fontes.zip` (gerado por `sh tools/fontes.sh`). As instruções de build estão no `BUILD.md` dentro do zip.

- Nome: **Truiter** (livre na AMO)
- Resumo (≤ 250): Devolve o Twitter cronológico, sem os penduricalhos do X. Abre em "Seguindo" por ordem de data, esconde retweets, sugestões, métricas e upsells, usa a largura toda e põe Listas e Configurações na barra lateral.
- Categorias: Redes sociais e comunicação · Aparência
- Tags: twitter, x, cronológico, limpar
- Licença: MIT (a mesma do Control Panel for Twitter; ver NOTICE)
- Site: (repositório, se criar) · Suporte: (seu e-mail)
- Ícone: `icons/truiter.png` (o mesmo ícone da extensão instalada)
- Capturas: 1) Home em largura total, aba Following · 2) barra lateral com Lists e Settings (você tira)

## Descrição

Extensão para Firefox que devolve o Twitter cronológico, sem os penduricalhos do X.

Versão enxuta do Control Panel for Twitter para a interface nova do X, só com as funções que uso, sempre ligadas:

Timeline inicial
- Abre sempre em "Seguindo", ordenado pelos mais recentes.
- Esconde os Retweets, os anúncios, o "Ver novos Tweets", o conteúdo sugerido e os avisos no meio da timeline.
- Conteúdo, mídias e cards em largura total, sem a coluna lateral, em todas as páginas (menos nos resultados de busca, onde ficam os filtros).

Melhorias
- Bloqueio sem confirmação, com um clique só; esconde citações e respostas de contas bloqueadas e silenciadas.
- Nas listas, o menu da lista ganha "Desativar/Ativar Retweets".
- Na página de citações de um tweet, esconde o tweet citado repetido.

Correções do X
- Fotos em grade em vez do carrossel e selo do Twitter Blue no lugar do selo azul.
- Esconde visualizações, a aba de seguidores verificados, upsells do Premium, "Editar imagem" e Assinaturas.
- Restaura as manchetes dos links e os links de citações e interações.
- Mostra o país da conta no tweet aberto e no cartão do perfil.
- Mostra conteúdo sensível (inclusive adulto ou violento) sem o aviso e sem o desfoque do X.

Interface
- Fonte normal nos menus suspensos e botões Seguir/Seguindo monocromáticos.
- Esconde a barra lateral, o conteúdo do Explorar, sugestões e o botão de escrever tweet.
- O menu "Mais" dá lugar a Listas e Configurações direto na barra lateral; sem gaveta de mensagens nem botão flutuante do Grok.

Para mostrar o país de uma conta, a extensão consulta a API do próprio X usando a sessão aberta. A única preferência gravada é a opção global de retweets, compartilhada entre abas.

Funciona só na interface nova do X: na antiga, a partir da versão 3.0, ela não faz nada.

Extensão independente, sem vínculo com a X Corp. nem com o Control Panel for Twitter.

## Notas ao revisor (English)

A trimmed build of Control Panel for Twitter (MIT, by Jonny Buchanan) with a fixed configuration. `script.js` is **generated**: upstream `script.js` at the commit in `tools/upstream-commit`, text-patched by `tools/pre.py`, which also inserts the hand-written `tools/truiter.js`, and pruned by `tools/prune.mjs` (Babel + recast). The source archive contains the tools, the lockfile and `BUILD.md`; the build is deterministic (byte-identical output). Firefox runs `script.js` and `nav.js` in the page world for React state and routes. The isolated `content.js` stores a single global Retweets preference and synchronizes its value across tabs. `styles.css` and `nav.js` are hand-written: layout tweaks and two nav links (Lists, Settings) cloned from X's own nav items; navigation uses the app's router read from the React tree, falling back to a normal link. The country display queries X's own API (api.x.com) using the active X session. It also wraps the page's `fetch` and `XMLHttpRequest`: requests for the Following timeline are changed to sort by most recent, and `api.x.com/graphql` responses have their sensitive-media flags cleared, so that media shows without a warning. Nothing is sent anywhere else. The extension loads no remote code.
