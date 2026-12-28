---
name: estudo-pausado
description: Transforma qualquer matéria em cartões de estudo com uma ideia por vez (uma frase, uma fórmula, código ou termo, um desenho) e perguntas com a resposta escondida, numa página interativa em estilo lousa, e depois conduz o estudo no ritmo da pessoa, por texto ou por ligação de voz. Use sempre que a pessoa quiser estudar ou revisar um assunto aos poucos, pedir cartões, flashcards, "uma coisa de cada vez", "menos informação de uma vez", uma revisão mais limpa, uma aula que ela possa pausar, ou disser que um resumo ficou pesado. Serve para exatas, programação, humanas, biológicas e idiomas. Não use para montar cronograma até uma prova nem para responder uma dúvida isolada.
---

# Estudo pausado

A pessoa vê uma ideia por vez e só avança quando quer. O que decide a qualidade é o corte: cada cartão tem de caber numa respiração e fazer sentido sozinho. Um resumo bom, posto inteiro na tela, continua pesado.

## 1. Combinar o assunto

Descubra, sem perguntar o que já foi dito: o assunto, para que serve (prova, trabalho, curiosidade), o que a pessoa já sabe e onde travou. Pergunte só o que faltar e mudar os cartões. Quem escolhe matéria, profundidade e tamanho é a pessoa.

Se houver material dela (aula, livro, resumo, página), parta dele: mantenha a notação e os termos do professor. Se algo não abrir, diga o que ficou sem ler. Sem material, use o que você sabe e pesquise o que não tiver certeza.

## 2. Cortar em cartões

- **Uma ideia por cartão.** Se a frase precisa de "e também", são dois cartões.
- **Do que a pessoa já sabe para o que falta.** Cada cartão usa só o que veio antes.
- **Partes curtas**, de 5 a 10 cartões, com nome de uma palavra. Diga quais partes importam mais agora.
- **Uma pergunta a cada dois ou três cartões**, sobre o que acabou de aparecer. Ela obriga a lembrar, em vez de reconhecer. Peça algo que não esteja respondido no cartão anterior com as mesmas palavras.
- **Tamanho.** De 15 a 50 cartões. Assunto maior vira mais de uma página.

Cada cartão tem:

| Campo | Como escrever |
|---|---|
| `titulo` | Poucas palavras, concretas |
| `formula`, `codigo` ou `termo` | Só um deles, se ajudar. É o que a pessoa vai guardar |
| `texto` | Uma ou duas frases simples. A ideia, não a definição formal |
| `outro` | A mesma ideia por outro caminho: comparação, exemplo com números, caso do dia a dia. Nunca o mesmo texto com outras palavras |
| `desenho` | Quando mostra algo que a frase não mostra. Se for enfeite, deixe sem |

Perguntas têm `pergunta`, `pista` (um empurrão, sem entregar) e `resposta` com o motivo em uma frase.

## 3. Conferir

Um cartão errado é decorado do mesmo jeito que um certo. Verifique contas com código, execute os programas, confira datas, nomes e definições numa fonte confiável. Retire o que não conseguir confirmar. Não invente fontes nem citações.

## 4. Montar a página

Copie `assets/index.html` e `assets/cartoes.js` para uma pasta de trabalho.

- Em `cartoes.js`, troque todo o exemplo. Os comentários explicam cada campo. Use um `id` próprio do assunto, porque é a chave do progresso salvo; não o mude depois.
- Em `index.html`, troque só `TITULO DA PAGINA` e `DESCRICAO DA PAGINA`. As cores ficam em `:root`, se a pessoa quiser outras.
- Desenhos são SVG escrito à mão, com as classes `l` (traço), `am`, `ve`, `az` (cores) e `ei` (linha fina). Num desenho, dê a mesma cor à mesma coisa em todos os cartões. Para gráficos de função existe `grafico(f, x0, x1, y0, y1)`.
- Escreva no idioma e no tratamento da pessoa. Os botões estão em português; traduza `botoes` se for outro idioma.

Rode `node scripts/validar.js <pasta>/cartoes.js` e corrija o que ele apontar. Abra a página uma vez e veja se fórmulas e desenhos aparecem, se os botões respondem e se cabe no celular.

Se houver ferramenta para criar artefatos, publique os dois arquivos juntos; a página nasce privada. Sem ela, entregue a pasta.

## 5. Conduzir o estudo

Entregue o link, diga em uma frase quantos cartões são e por onde começar, e já explique o primeiro.

Se você controla o navegador, a página acompanha a conversa:

1. Mostre o cartão, explique em poucas frases e faça uma pergunta curta.
2. Espere. Só avance quando a pessoa responder ou pedir.
3. **Vire o cartão na página antes de falar dele.** Voz e tela em cartões diferentes confundem mais do que ajudam.
4. "Não entendi" pede outro caminho: use `outro` e, se não bastar, um exemplo novo. Não repita a frase mais devagar.
5. "Já sei isso" pula a parte inteira, sem prova.
6. Resposta errada: diga qual passo quebrou e deixe a pessoa terminar.

Numa ligação de voz, leia fórmulas por extenso ("x ao quadrado sobre 2") e deixe claro onde começa e termina um parêntese. Não ponha voz sintética na página: quem fala é você.

Ao parar, anote o cartão em que ficou e o que foi marcado para rever. Na volta, comece pelos marcados.
