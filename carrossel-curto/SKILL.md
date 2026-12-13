---
name: carrossel-curto
description: Cria e renderiza carrosséis CURTOS e ILUSTRADOS de Instagram do Rafazitos (@urafazitos) sobre qualquer tema (trabalho, custo de vida, moradia, transporte, saúde, educação, clima, cidade, direitos, notícia do dia), formato flyer 4:5 (1080×1350) com poucas palavras por lâmina, fundo chapado da paleta, personagens em pictograma de sinalização, uma piada e lâminas que nunca se repetem. Use para explicação rápida de um conceito ou notícia, humor e meme político, e serviço útil (direitos, passo a passo, onde pedir). Use quando pedirem "carrossel curto", "carrossel ilustrado", "flyer", "meme em carrossel", "explica rápido em lâminas" ou "post de serviço". Para carrossel longo de explicação e opinião, com muito texto, use a skill `carrossel-explicacao`.
---

# Carrossel curto ilustrado — Rafazitos

O carrossel **longo** (skill `carrossel-explicacao`, repositório Skill-CarrosselExplicacao) é onde Rafael explica e opina com texto e dado. O **curto** é outra coisa: de 5 a 8 lâminas, cada uma com uma ideia que se entende em dois segundos, contada por uma **cena** e não por um parágrafo. Serve para qualquer tema e para três finalidades:

- **Explicação rápida:** um conceito ou uma notícia ("o que é mais-valia", "por que a passagem subiu").
- **Humor e meme:** sátira de uma notícia ou de uma ideia, feita para mandar no grupo.
- **Serviço útil:** direito, passo a passo, onde pedir ("demitido sem justa causa?", "como pedir a tarifa social").

Origem: o prompt "Flyer Carousel" do guia *Two prompts I design with*, de @publikphigor, adaptado ao sistema visual do Rafazitos (`MemoriaIA/design-systems/rafazitos/DESIGN.md`). Decidido por Rafael em 2026-12-12.

Arquivos:
- `template.html` é a **biblioteca** de 13 tipos de lâmina. Não é molde: a checagem reprova quem copia as posições.
- `catalogo.html` mostra todo o elenco, as poses e os objetos.
- `references/composicoes.md` traz receitas de composição e ritmo, para que as lâminas não fiquem iguais.
- `references/temas.md` sugere, por assunto, elenco, objetos, ideias de capa e fundo.
- `references/linguagem.md` é a voz e o glossário popular. É cópia do da skill `carrossel-explicacao`; mantenha os dois iguais.
- `assets/curto.css` e `assets/curto.js` são o motor. Ele calcula as cores pelo contraste, desenha personagens e objetos, gera o rodapé e faz a checagem.
- `scripts/render.sh` gera os PNGs e a checagem.
- `exemplos/mais-valia/` (explicação com humor) e `exemplos/demitido/` (serviço útil) são a régua de qualidade, **não molde**.

## 1. Regras que nunca mudam

1. **Linguagem do Rafazitos.**
   - "Tu", frase curta, exemplo do bolso antes do conceito.
   - Lado explícito, mas a crítica vai a ideias e estruturas, nunca a pessoas: sem apelido nem ataque pessoal.
   - Termina numa saída: entender, cobrar, se organizar.
   - Em humor, a piada é com a situação ou com o poderoso, não com quem sofre.
2. **Poucas palavras.** No máximo ~25 palavras por lâmina, sem contar o rodapé. Uma ideia por lâmina. Se a ideia precisa de parágrafo, vai para o carrossel de explicação.
3. **Explicação chata é defeito.** Todo carrossel tem **uma** piada ou virada. Ela pode ir em caneta (Caveat Brush), que aparece no máximo uma vez por carrossel.
4. **Número só verdadeiro.**
   - Dado real tem fonte na legenda e, se couber, num rótulo na lâmina.
   - Conta ilustrativa vem marcada como **"conta de exemplo"** na própria lâmina.
   - Fato atual (lei, valor, prazo, cargo, nome de app) se confere com WebSearch na fonte oficial antes de escrever. Em serviço útil, um prazo errado faz mal a quem segue.
5. **Capa "vaca roxa".** A lâmina 1 é a miniatura. Ela leva:
   - uma coisa fora do normal que pertence ao tema: escala absurda, material errado ou objeto da cidade refeito com o tema;
   - um número ou uma frase enorme;
   - uma linha que pergunta ou torce.
   
   Um título-cartão simples é falha. Ideias por tema em `references/temas.md`.
6. **Elenco recorrente.** Um personagem (ou dois) e um objeto do tema encenam os pontos, do começo ao fim. O personagem fica em pé no chão da lâmina ou cortado pela borda, **nunca flutuando**, e olha ou aponta para dentro da lâmina.
7. **Nenhuma lâmina igual à outra.** A checagem reprova:
   - o mesmo tipo seguido;
   - três lâminas seguidas com a mesma composição;
   - duas lâminas com a mesma diagramação;
   - lâminas copiadas do template;
   - mais de duas lâminas sem cena.
   
   Leia `references/composicoes.md` e mude posição, tamanho, lado da cena e altura do texto a cada lâmina.
8. **Fundo chapado da paleta**, uma cor por lâmina:
   - as opções são carvão `#25282A`, ocre `#D99A00`, granito `#A94732` e gelo `#F2EEE4`;
   - pode ser uma cor só no carrossel inteiro ou alternar; quem cria decide pelo tom do tema;
   - nunca azul, branco puro, degradê, sépia ou bege.
9. **Contraste calculado, nunca no olho.** Só se escreve `data-fundo`; o `curto.js` escolhe a tinta pela razão WCAG e a checagem lista a razão de cada texto. Os mínimos são 4,5:1, e 3:1 só para texto acima de 100px. Ocre sobre gelo e gelo sobre ocre nunca acontecem.
10. **Margem e nada sobreposto.** Texto e letreiro ficam a 60px ou mais de toda borda. Texto não encosta em texto nem em cena. Só a cena pode sair pela borda **lateral** de propósito, e nunca por baixo do rodapé.
11. **Um destaque por lâmina.** Use `.hl`, a tira chapada atrás da frase, como lambe.

## 2. Sistema visual

- **Tipografia** (regra da marca):
  - título em Barlow Condensed 800, **caixa alta**, 84–150px, entrelinha 0,96 (1,0 com acento empilhado);
  - número ou palavra gigante em Barlow Condensed 900, 220–420px;
  - texto em Barlow 600, caixa de frase, 38–50px;
  - rótulo em Barlow 500, 28px;
  - etiqueta em Barlow Condensed 800 sobre bloco;
  - caneta em Caveat Brush, 58px, girada −4°, uma por carrossel;
  - nada abaixo de 24px.
- **Personagens: pictograma de sinalização urbana.** O desenho é cheio, de canto vivo e terminais retos, sem contorno, na cor da tinta da lâmina, igual aos ícones do sistema.
  - **Elenco** (`data-boneco`): `pessoa`, `mulher`, `trabalhador`, `trabalhadora`, `patrao`, `estudante`, `idoso`, `idosa`, `motorista`, `saude`, `enfermeira`, `entregador` e `militante`.
  - **Poses** (`data-pose`): `em-pe`, `andando`, `correndo`, `apontando`, `mostrando`, `acenando`, `pensando`, `protesto` (já com placa), `comemorando`, `mao-na-cintura`, `bracos-abertos`, `cansado` e `sentado` (com cadeira).
  - **Acessórios extras** (`data-acessorios`, separados por vírgula): `capacete`, `bone`, `coque`, `saia`, `gravata`, `pasta`, `mochila`, `bengala`, `cruz`, `sacola`, `caixa`, `celular`, `megafone` e `placa`.
  - `data-espelhar` vira o personagem. O div tem largura ≈ 0,78 × altura, e os pés ficam na base dele.
  - Nunca boneco 3D, emoji, mascote fofo ou ilustração "flat corporate".
- **Objetos** (`data-objeto`):
  - a lista: `marmita-relogio`, `relogio`, `calendario`, `onibus`, `casa`, `predio`, `fabrica`, `escola`, `posto-saude`, `cedula`, `moedas`, `carrinho`, `sacola`, `boleto`, `carteira-trabalho`, `celular`, `megafone`, `nuvem-chuva`, `seta`, `chave` e `cadeado`;
  - as opções: `data-horas`, `data-minutos`, `data-dia`, `data-quantidade`, `data-andares`, `data-direcao` (cima, baixo, direita, esquerda), `data-vazio="sim"`, `data-vapor="sim"`, `data-cor` e `data-espelhar`, com giro por `style="--giro:-8deg"`;
  - texto nunca vai dentro do SVG: rótulos e valores vão em HTML, para a checagem ler.
- **Faltou alguém ou algo?** Acrescente em `curto.js`, no dicionário `ELENCO` e no `switch` de objetos, na mesma geometria. Depois ponha no `catalogo.html` e renderize para olhar.
- **Recorte de foto** (opcional, quando há foto real do tema): `<div class="cena recorte"><img src="…"></div>`. A foto passa antes por `~/.claude/skills/animacao-colagem/scripts/stylize_photo.py`, que faz P&B com retícula e borda rasgada. É a opção preferida para a capa quando existe foto boa. Nunca foto colorida, salvo o retrato de Rafael sobre ocre.
- **Rodapé automático:** letreiro RAFAEL mono à esquerda, @urafazitos ao centro e "ARRASTE →" à direita (some na última lâmina). Não leva faixa atrás.
- **Proibido:**
  - degradê, brilho, sombra borrada (a sombra-cartaz dura do botão é a exceção);
  - chapéu ou kicker no canto superior esquerdo;
  - números decorativos 01/02/03 (passos reais podem ter número);
  - pílulas de adjetivos;
  - emoji;
  - "Arrasta pra saber mais" vazio.

## 3. Fluxo, com dois portões

1. **Entender o pedido.** Pergunte só o que não dá para decidir sozinho: tema, finalidade (explicação, humor ou serviço) e se há foto. O resto, escolha e diga.
2. **Pesquisar** os fatos atuais e anotar as fontes. Abra `references/temas.md` para o elenco, os objetos e a ideia de capa.
3. **Portão 1: roteiro.** Antes de montar, mostre uma tabela e **pare até Rafael aprovar**. Colunas:
   - nº;
   - tipo;
   - composição (receita de `references/composicoes.md`);
   - o que a cena mostra;
   - o texto exato;
   - o fundo.
   
   Confira na tabela: nenhum tipo seguido e a composição mudando a cada lâmina.
4. **Montar:**
   - crie `carrosseis/<tema-em-kebab>/carrossel.html` (na raiz do repositório), com `assets` ligado (`ln -s <skill>/assets assets`);
   - pegue no `template.html` só os tipos do roteiro;
   - **reposicione tudo** segundo a receita escolhida;
   - cada `section` precisa de `data-tipo` e `data-fundo`;
   - o chão das cenas fica em `top + height ≤ 1230`.
5. **Renderizar e checar:** `carrossel-curto/scripts/render.sh carrosseis/<tema>/carrossel.html carrosseis/<tema>/png`.
   - O script grava os PNGs e `checagem.txt`, e sai com código 3 se houver problema.
   - Corrija até dar **"CHECAGEM: OK"**; nunca deixe passar.
   - Depois, **olhe cada PNG** com Read: personagem flutuando ou de costas para o texto, cena vazia, objeto que não se reconhece, texto apertado ou piada que não lê.
6. **Portão 2: entrega.** Mostre a prancha dos PNGs. Só depois do "aprovado" escreva `legenda.md`:
   - a primeira linha recompensa quem já leu;
   - o contexto e a nuance que não couberam;
   - o pedido de envio específico;
   - uma pergunta para comentário;
   - as fontes com link e a "conta de exemplo" explicada, se houver;
   - de 3 a 5 hashtags.
   
   Em serviço útil, a legenda repete o passo a passo em texto.

## 4. Tipos de lâmina (`data-tipo`)

| Tipo | Peças | Para quê |
|---|---|---|
| `capa` | `.num` ou `.tit`, `.txt` (gancho), `.cena` grande | Miniatura que para o scroll (sempre a lâmina 1) |
| `fala` | `.balao[data-cauda]` e personagem | Alguém diz a frase do senso comum ou do poderoso |
| `conta` | `.cartao` com `.linha` e `.linha.total` | Uma soma ou divisão que revela o ponto |
| `lista` | `.lista` com `.marca-item[data-tipo=sim\|nao]` | De 2 a 4 itens curtos (direitos, mitos) |
| `dado` | `.num` e `.tit` | Um número e o nome dele |
| `dois-lados` | `.dois` com dois blocos | Antes e depois, o que dizem e o que é |
| `passos` | `.passos` com `.passo .n` | Sequência real: como pedir, onde ir |
| `grafico` | `.barras` com `.col`, `.v`, `.b`, `.r` | Comparação de 2 a 4 valores reais, com fonte |
| `percurso` | `.percurso` com `.parada` | Rota, etapas, linha do tempo curta |
| `pergunta` | `.tit` gigante e cena pequena | Respiro e provocação no meio do carrossel |
| `meme` | duas `.etiqueta`, dois textos e duas cenas | "ELES: / NÓS:", "O PLANO / A REALIDADE" |
| `cena` | uma cena grande e uma frase (e talvez a caneta) | A imagem conta sozinha |
| `fecho` | `.tit`, `.txt`, `.botao` e o elenco junto | A saída e "SIGA @URAFAZITOS" |

## 5. Depois de postar

Meça envios e alcance de não seguidores; curtida importa menos. Reposte nos stories a lâmina mais engraçada ou a mais útil. Compare com os carrosséis de explicação da própria conta, porque os dois formatos competem pela mesma atenção.
