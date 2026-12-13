# Skill-CarrosselCurto

Skill **carrossel-curto** para Claude Code. Cria carrosséis **curtos e ilustrados** de Instagram para o **Rafazitos (@urafazitos)**, sobre qualquer tema, com três finalidades:

- explicação rápida;
- humor e meme;
- serviço útil.

Cada carrossel tem de 5 a 8 lâminas 4:5 (1080×1350), até ~25 palavras por lâmina, fundo chapado da paleta e personagens em pictograma de sinalização desenhados em código. Leva sempre uma piada.

O carrossel longo, de explicação e opinião, está em [Skill-CarrosselExplicacao](https://github.com/rafaelhofstatterdev/Skill-CarrosselExplicacao).

## Conteúdo

- `carrossel-curto/SKILL.md` traz as regras, o fluxo com dois pontos de aprovação (roteiro e entrega), o sistema visual e os tipos de lâmina.
- `carrossel-curto/template.html` é a biblioteca de 13 tipos de lâmina. É referência, não molde.
- `carrossel-curto/catalogo.html` reúne o elenco (13 personagens), as 13 poses, 14 acessórios e 21 objetos.
- `carrossel-curto/assets/curto.js` é o motor:
  - escolhe a cor do texto pelo contraste WCAG;
  - desenha personagens e objetos;
  - gera o rodapé;
  - **checa** contraste, margem de 60px, sobreposição, palavras, fonte mínima e **variedade** (tipo repetido, composição repetida, cópia do template).
- `carrossel-curto/references/` tem as receitas de composição, os temas (elenco, objetos e capa por assunto) e a linguagem popular.
- `carrossel-curto/scripts/render.sh` gera um PNG por lâmina e o `checagem.txt`, e sai com código 3 se a checagem falhar.
- `carrossel-curto/exemplos/` tem dois carrosséis prontos: "As 8 horas" (mais-valia) e "Demitido sem justa causa?" (serviço útil).

## Instalação

```bash
git clone https://github.com/rafaelhofstatterdev/Skill-CarrosselCurto.git
ln -s "$PWD/Skill-CarrosselCurto/carrossel-curto" ~/.claude/skills/carrossel-curto
```

Precisa de Chrome ou Chromium (o Playwright serve) e de `python3`.

## Uso

```bash
carrossel-curto/scripts/render.sh carrossel-curto/exemplos/demitido/carrossel.html /tmp/demitido
```

Para ver o quadro com todas as lâminas e a checagem, abra o HTML sem `#`. Com `#s3`, ele mostra só a lâmina 3 em tamanho real.

Fontes: Barlow, Barlow Condensed e Caveat Brush, todas com licença OFL e incluídas em `assets/fonts`.
