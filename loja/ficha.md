# Truiter — ficha para addons.mozilla.org

**Envio de código-fonte obrigatório:** `script.js` é gerado. No upload da versão, marque "Yes" em "Do You Need to Submit Source Code?" e anexe `web-ext-artifacts/truiter-<versão>-fontes.zip` (gerado por `sh tools/fontes.sh`). As instruções de build estão no `BUILD.md` dentro do zip.

- Nome: **Truiter** (livre na AMO)
- Resumo (≤ 250) e descrição: em `amo.json`, e só lá. O `amo.yml` envia os dois a cada versão publicada.
- Categorias: Redes sociais e comunicação · Aparência
- Tags: twitter, x, cronológico, limpar
- Licença: MIT (a mesma do Control Panel for Twitter; ver NOTICE)
- Site: (repositório, se criar) · Suporte: (seu e-mail)
- Ícone: `icons/truiter.png` (o mesmo ícone da extensão instalada)
- Capturas: 1) Home em largura total, aba Following · 2) barra lateral com Lists e Settings (você tira)

## Notas ao revisor (English)

A trimmed build of Control Panel for Twitter (MIT, by Jonny Buchanan) with a fixed configuration. `script.js` is **generated**: upstream `script.js` at the commit in `tools/upstream-commit` (copied unchanged to `tools/upstream.js`), text-patched by `tools/pre.py`, which also inserts the hand-written `tools/truiter.js`, and pruned by `tools/prune.mjs` (Babel + recast). The source archive contains the tools, the lockfile and `BUILD.md`; the build is deterministic (byte-identical output). Firefox runs `script.js` and `nav.js` in the page world for React state and routes. The isolated `content.js` stores a single global Retweets preference and synchronizes its value across tabs; only trusted clicks and key presses change it. `styles.css` and `nav.js` are hand-written: layout tweaks and three nav links (Lists, Communities, Settings) cloned from X's own nav items; navigation uses the app's router read from the React tree, falling back to a normal link. The country display queries X's own API (api.x.com) using the active X session. It also wraps the page's `fetch` and `XMLHttpRequest`: requests for the Following timeline are changed to sort by most recent, and `api.x.com/graphql` responses have their sensitive-media flags cleared, so that media shows without a warning. X's age checks (`interstitial_action`) are left in place. Nothing is sent anywhere else. The extension loads no remote code.
