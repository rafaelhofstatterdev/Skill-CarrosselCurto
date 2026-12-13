# Composições: como não fazer todas as lâminas iguais

O `template.html` é uma **biblioteca de tipos**, não um molde. A checagem reprova três coisas:

- duas lâminas seguidas do mesmo `data-tipo`;
- três lâminas seguidas com a mesma composição (altura do texto + lado da cena);
- duas lâminas com a mesma diagramação, ou duas ou mais com a diagramação exata do template.

## As peças que mudam de lugar

Cada lâmina se resolve com quatro decisões:

1. **Onde fica o peso do texto:** topo, meio ou baixo.
2. **Onde fica a cena:** esquerda, direita, centro ou embaixo. Ela pode ser cortada pela borda lateral.
3. **Quem domina:** a cena (60–80% da lâmina, texto curto) ou o texto (cena pequena, de apoio).
4. **Tamanho do título:** de 84 a 150px, ou número gigante de 220 a 420px.

Alterne as quatro ao longo do carrossel. Uma sequência boa troca pelo menos duas decisões de uma lâmina para a seguinte.

## Receitas (misture e mude os números)

| Receita | Texto | Cena | Bom para |
|---|---|---|---|
| Cartaz | Frase enorme embaixo (top 850–1150) | Objeto gigante em cima, cortado pela borda | Capa, virada |
| Coluna | Título e corpo à esquerda (largura 520–620) | Personagem grande à direita, em pé no chão | Fala, lista, passos |
| Espelho | Texto à direita (left 520–580) | Personagem à esquerda, cortado pela borda | Fala, resposta |
| Pódio | Número gigante no meio | Objeto pequeno no canto de cima | Dado |
| Palco | Uma frase centralizada embaixo | Cena centralizada, 50–60% da altura | Cena, pergunta |
| Faixa | Título no topo e cartão largo no meio | Cena baixa, de apoio, ou nenhuma | Conta, gráfico |
| Dois andares | Duas etiquetas, uma em cima e outra embaixo | Um personagem em cada andar | Meme, antes e depois |
| Elenco | Título e botão em cima | Três personagens lado a lado no chão | Fecho |
| Inclinado | Texto reto | Objeto girado (`--giro:-8deg` a `8deg`) | Quebra de ritmo, humor |

## Ritmo

- **Fundo:** pode ser uma cor só no carrossel inteiro (sóbrio, bom para serviço) ou alternar (energia, bom para humor). Ao alternar, não repita a mesma cor três vezes seguidas, e use o gelo para as lâminas de leitura.
- **Densidade:** depois de uma lâmina cheia (conta, lista, passos), venha uma de respiro (dado, pergunta, cena).
- **Escala:** troque o tamanho do personagem. Pequeno ao lado de um objeto gigante dá absurdo; grande e cortado pela borda dá intimidade.
- **Direção:** o personagem olha ou aponta para o texto ou para o objeto, nunca para fora da lâmina. Use `data-espelhar`.
- **Variação entre carrosséis:** dois carrosséis seguidos da conta não repetem o mesmo esquema de fundos, a mesma capa nem o mesmo fecho.
