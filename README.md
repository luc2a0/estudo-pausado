# estudo-pausado

Uma skill para o Claude que transforma qualquer matéria em cartões com uma ideia por vez. Você avança quando quiser, pede outra explicação quando travar e responde a perguntas com a resposta escondida.

**[Baixar estudo-pausado.skill](https://github.com/luc2a0/estudo-pausado/raw/main/estudo-pausado.skill)**

![Um cartão do exemplo: a média, com fórmula, frase, outra explicação e desenho](imagens/cartao.jpg)

*Um cartão do exemplo que vem na skill. No uso real, o Claude troca tudo pelo assunto que você pedir.*

## Como instalar

**No Claude (site ou aplicativo):** baixe o arquivo `.skill` acima e envie na área de skills das configurações. Em contas de organização, o envio pode depender do administrador.

**No Claude Code:**

```bash
git clone https://github.com/luc2a0/estudo-pausado.git && mkdir -p ~/.claude/skills && cp -R estudo-pausado/estudo-pausado ~/.claude/skills/
```

## Como usar

Fale normalmente. Por exemplo:

> Quero revisar trigonometria aos poucos, uma coisa de cada vez.

> Faz cartões da Revolução Francesa a partir deste PDF. Já sei as causas, quero as fases.

> Esse resumo ficou pesado. Transforma em estudo pausado.

A matéria, a profundidade e o tamanho são escolha sua.

## O que tem em cada cartão

| Parte | Para que serve |
|---|---|
| Fórmula, código ou termo | O que vale guardar |
| Uma ou duas frases | A ideia, em linguagem simples |
| Desenho | Só quando mostra o que a frase não mostra |
| Não entendi | A mesma ideia por outro caminho |
| Sua vez | Pergunta com pista e resposta escondida |
| Rever depois | Junta os cartões marcados no fim |

As setas do teclado avançam e voltam. O progresso fica salvo no navegador.

## Estudar conversando

Se o Claude controla o seu navegador, ele vira os cartões enquanto explica, faz uma pergunta e espera. Funciona também numa ligação de voz: “não entendi”, “volta” e “já sei isso” bastam.

## Arquivos

```
estudo-pausado/
├── SKILL.md            instruções que o Claude segue
├── assets/
│   ├── index.html      a página (não precisa editar o código)
│   └── cartoes.js      o conteúdo dos cartões
└── scripts/
    └── validar.js      confere se cartoes.js está completo
```

### Usar a página sem o Claude

Edite `cartoes.js`; os comentários explicam cada campo. Depois valide e abra o `index.html` no navegador:

```bash
node estudo-pausado/scripts/validar.js estudo-pausado/assets/cartoes.js
```

Com o exemplo original, o validador acusa que o `id` ainda é o do exemplo. É de propósito: troque por um `id` seu, que é a chave do progresso salvo.

## Limites

- O Claude confere os cartões, mas pode errar. Na dúvida, veja a sua aula ou pergunte ao professor.
- O progresso fica só no navegador em que você estuda.
- A página usa internet para carregar as fontes e o KaTeX, que desenha as fórmulas.
- A skill é nova. A ideia veio de uma revisão de trigonometria; em outras matérias, a página só foi testada com exemplos curtos.

## Veja também

[plano-de-prova](https://github.com/luc2a0/plano-de-prova) monta o cronograma, os exercícios e os simulados até o dia da prova.

## Licença

[MIT](LICENSE)
