// Conteúdo dos cartões. Troque tudo: o que está aqui é só um exemplo com três matérias.
//
// Texto: fórmulas entre cifrões, $x^2$, e código entre crases. Um cifrão comum se escreve \\$.
// String.raw evita ter de dobrar as barras das fórmulas.
//
// Cartão de teoria:  { titulo, texto, outro, desenho? }  e no máximo um destes:
//   formula  LaTeX          codigo  texto com linhas        termo  palavra ou frase em destaque
// Cartão de pergunta: { pergunta, pista, resposta, codigo?, desenho?, desenhoResposta? }
//
// desenho: uma string com <svg viewBox="..." role="img" aria-label="...">. Classes prontas:
//   l traço · am amarelo · ve coral · az azul · ei linha fina · fa, fv, fz preenchimento dessas cores
// grafico(f, x0, x1, y0, y1, 'descrição') devolve o SVG do gráfico de uma função.
const T = String.raw;
window.CARTOES = {
  id: 'exemplo',
  titulo: 'Exemplo em três matérias',
  botoes: { voltar: 'Voltar', proximo: 'Próximo', resposta: 'Ver resposta', duvida: 'Não entendi', pista: 'Quero uma pista', rever: 'Rever depois', marcado: 'Marcado para rever', vez: 'Sua vez', fim: 'Fim dos cartões', lista: 'Estes você marcou para rever. Toque para voltar a cada um.', vazio: 'Nenhum cartão marcado para rever.', de: 'de' },
  partes: [
    { nome: 'Estatística', cartoes: [
      { titulo: 'Média', formula: T`\bar x=\frac{2+3+10}3=5`, texto: 'Junte tudo e reparta em partes iguais.',
        outro: 'Três amigos têm 2, 3 e 10 balas. Se puserem todas na mesa e dividirem, cada um fica com 5.',
        desenho: '<svg viewBox="0 0 400 260" role="img" aria-label="Três barras de alturas 2, 3 e 10 e a linha da média em 5"><path class="ei" d="M30 230H370"/><path class="fa" d="M60 190h60v40h-60zM170 170h60v60h-60zM280 30h60v200h-60z"/><path class="l ve" d="M40 130H360"/><text x="90" y="252" text-anchor="middle">2</text><text x="200" y="252" text-anchor="middle">3</text><text x="310" y="252" text-anchor="middle">10</text><text x="42" y="120">média 5</text></svg>' },
      { titulo: 'Mediana', formula: T`2,\ \boxed{3},\ 10`, texto: 'Ponha em ordem e pegue o do meio.',
        outro: 'Numa fila por altura, é a pessoa com o mesmo número de gente de cada lado.' },
      { pergunta: 'Se o 10 virar 100, qual das duas muda: a média ou a mediana?', pista: 'Refaça a fila. Quem está no meio agora?',
        resposta: 'Só a média, que passa de 5 para 35. O do meio continua sendo o 3.' } ] },
    { nome: 'Programação', cartoes: [
      { titulo: 'Fatiar uma lista', codigo: "a = [10, 20, 30, 40]\nprint(a[1:3])   # [20, 30]", texto: 'O primeiro número entra, o último fica de fora.',
        outro: 'Pense nos números como cortes entre os itens, e não como os itens. `a[1:3]` pega o que está entre o corte 1 e o corte 3.' },
      { pergunta: 'O que aparece na tela?', codigo: "a = [10, 20, 30, 40]\nprint(a[:2])", pista: 'Sem o primeiro número, o corte começa no início.',
        resposta: '`[10, 20]`. Vai do início até o corte 2.' } ] },
    { nome: 'Biologia', cartoes: [
      { titulo: 'Fotossíntese', termo: 'luz + água + gás carbônico → açúcar + oxigênio', texto: 'A planta usa a luz para montar açúcar. O oxigênio é o que sobra.',
        outro: 'É uma cozinha: água e gás carbônico são os ingredientes, a luz é o fogo e o açúcar é o prato. O oxigênio sai pela chaminé.' },
      { pergunta: 'De onde vem o carbono do açúcar que a planta produz?', pista: 'Qual dos ingredientes tem carbono no nome?',
        resposta: 'Do gás carbônico do ar. A água entra com o hidrogênio.' } ] },
  ],
};
