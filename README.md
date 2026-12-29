# Truiter

Extensão para Firefox que devolve o Twitter cronológico, sem os penduricalhos do X.

Versão enxuta do [Control Panel for Twitter](https://github.com/insin/control-panel-for-twitter), só com as funções que eu uso, sempre ligadas. O código de `script.js` é o original com essas configurações fixadas e todo o resto removido; `styles.css`, `nav.js` e `tools/truiter.js` são os retoques da própria Truiter por cima.

A partir da 3.0, funciona só na interface nova do X. Quem ainda estiver na antiga deve ficar na 2.0.

**Timeline inicial**
- Abre sempre em "Seguindo", ordenado pelos mais recentes.
- Esconde os Retweets, os anúncios, o "Ver novos Tweets", o conteúdo sugerido e os avisos no meio da timeline.
- Conteúdo, mídias e cards em largura total, sem a coluna lateral, em todas as páginas (menos nos resultados de busca, onde ficam os filtros). O texto dos tweets para em 900 px, para continuar bom de ler; quem preferir a largura toda tira a regra correspondente do `styles.css`.

**Melhorias**
- Bloqueio sem confirmação: a extensão confirma o diálogo do X, só se for a mesma conta em que você clicou.
- Esconde citações e respostas de contas bloqueadas e silenciadas.
- Nas listas, o menu da lista ganha "Desativar/Ativar Retweets", também pelo teclado (a preferência global fica salva e é sincronizada entre abas).
- Na página de citações de um tweet, esconde o tweet citado repetido.

**Correções do X**
- Fotos em grade em vez do carrossel e selo do Twitter Blue no lugar do selo azul.
- Esconde visualizações, a aba de seguidores verificados, upsells do Premium, "Editar imagem" e Assinaturas.
- Restaura as manchetes dos links e os links de citações e interações abaixo dos tweets.
- Mostra o país da conta no tweet aberto e no cartão do perfil.

**Interface**
- Fonte normal nos menus suspensos e botões Seguir/Seguindo monocromáticos, sem inversão.
- Mostra conteúdo sensível sem o aviso e sem o desfoque do X. A verificação de idade do X continua valendo.
- Esconde a barra lateral, o conteúdo do Explorar, sugestões do "Descobrir" e o botão de escrever tweet.
- Esconde o botão Compartilhar, o trocador de contas e os itens Seguir, Creator Studio, Business, Anúncios e Criar Espaço.
- O menu "Mais" dá lugar a Listas, Comunidades e Configurações direto na barra lateral. As Notas da Comunidade, que só tinham link nesse menu, continuam em `x.com/i/communitynotes`.
- Esconde a gaveta de mensagens e o botão flutuante do Grok no canto da janela; na busca, some a caixa "Try searching for…" enquanto o campo está vazio.
- Uma margem à direita separa o conteúdo da borda da janela, a partir de 768 px.

**Onde funciona**

Feita para o Firefox de computador, 142 ou superior; no Android ela não foi testada. Os textos da própria Truiter estão em português e inglês. Com o X em outro idioma, ela reconhece os avisos pelos textos do próprio X.

**Ainda sem equivalente na interface nova**

O original não tem estas funções para a interface nova, e por isso saíram na 3.0: Twemoji, pular a verificação de idade, a origem do tweet, e esconder "Mais deste autor", "Ver atividade", Vagas, recursos da NFL e o conteúdo sugerido na busca.

## Privacidade

Nada é enviado a quem faz a extensão nem a terceiros. Para mostrar o país de uma conta, a Truiter consulta a API do próprio X com a sessão aberta. A única preferência gravada é a opção de retweets das listas, no próprio navegador.

Extensão independente, sem vínculo com a X Corp. nem com o Control Panel for Twitter.

## Desenvolvimento

```sh
npm ci --prefix tools
npm test --prefix tools
npm run typecheck --prefix tools
sh tools/release.sh lint
sh tools/release.sh build
sh tools/fontes.sh
```

O build e o ZIP de fontes incluem somente os arquivos de suas listas de distribuição.
Para testar o pacote no Firefox 142 ou superior com uma página local, instale
`tests/requirements.txt` em um ambiente virtual e execute `python3 tests/firefox.py`
após o build. A variável `TRUITER_FIREFOX` pode apontar para outro binário do Firefox.

Uma mudança em `manifest.json` na `main` publica na AMO (`.github/workflows/amo.yml`):
primeiro rodam todos os testes, depois outro job, o único com as chaves, assina e envia o
pacote, as fontes, e o resumo e a descrição de `loja/amo.json`. Esse job usa o ambiente `amo`
do GitHub; configure aprovação obrigatória nele para que nada saia sem o seu aval.
Antes, incremente a versão em `manifest.json`. Para assinar na mão, execute
`sh tools/release.sh sign --channel=listed` com `WEB_EXT_API_KEY` e `WEB_EXT_API_SECRET`,
ou `--channel=unlisted` para distribuição própria.

## Atualizar a partir do original

`sh tools/update.sh` reconstrói a partir de `tools/upstream.js`, cópia do original no commit
de `tools/upstream-commit`, sem precisar da rede. Para atualizar as duas coisas, execute `sh tools/update.sh <commit>` ou
`sh tools/update.sh main` e revise o resultado. O processo tira o que não
serve à Truiter e encaixa `tools/truiter.js` (`tools/pre.py`), e depois aplica as
preferências de `tools/prune.mjs`. Se o original mudar um trecho que a Truiter altera
ou ganhar uma opção nova, o processo para com erro em vez de perder a função.

## Licença

[MIT](LICENSE), a mesma do Control Panel for Twitter (veja também [NOTICE](NOTICE)).
