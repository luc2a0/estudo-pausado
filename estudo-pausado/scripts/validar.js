// uso: node validar.js caminho/cartoes.js  — confere a estrutura, não o conteúdo
const fs = require('fs'), vm = require('vm');
const c = { window: {}, String, Math, grafico: () => '<svg viewBox role aria-label></svg>' }; vm.runInNewContext(fs.readFileSync(process.argv[2], 'utf8'), c);
const D = c.window.CARTOES, e = [], a = [], ok = (v, m) => { if (!v) e.push(m); }, av = (v, m) => { if (!v) a.push(m); };
ok(D.id && D.id != 'exemplo', 'id ainda é o do exemplo'); ok(D.titulo, 'falta titulo');
for (const k of ['voltar', 'proximo', 'resposta', 'duvida', 'pista', 'rever', 'marcado', 'vez', 'fim', 'lista', 'vazio', 'de']) ok(D.botoes?.[k], 'falta botoes.' + k);
const par = (t, m) => ok((t.replace(/`[^`]*`/g, '').replace(/\\\$/g, '').match(/\$/g) || []).length % 2 == 0, m + ': cifrão sem par');
let n = 0, q = 0;
D.partes.forEach(p => {
  ok(p.nome && p.cartoes?.length, 'parte sem nome ou sem cartões'); let seg = 0;
  av(p.cartoes.length <= 10, `${p.nome}: ${p.cartoes.length} cartões; divida a parte`);
  p.cartoes.forEach((x, i) => {
    const m = `${p.nome} ${i + 1}`; n++;
    const campos = 'pergunta' in x ? ['pergunta', 'pista', 'resposta'] : ['titulo', 'texto', 'outro'];
    campos.forEach(k => { ok(typeof x[k] == 'string' && x[k], `${m}: falta ${k}`); if (x[k]) par(x[k], `${m} ${k}`); });
    ok(['formula', 'codigo', 'termo'].filter(k => x[k]).length < 2, `${m}: use só um entre formula, codigo e termo`);
    ['desenho', 'desenhoResposta'].forEach(k => x[k] && ok(/<svg[^>]*viewBox/.test(x[k]) && /aria-label/.test(x[k]), `${m}: ${k} precisa de viewBox e aria-label`));
    if ('pergunta' in x) { q++; seg = 0; } else { av(++seg < 5, `${m}: cinco cartões seguidos sem pergunta`); av((x.texto || '').length <= 200, `${m}: texto longo; talvez sejam dois cartões`); }
  });
});
if (a.length) console.log('AVISOS:\n' + a.join('\n'));
console.log(e.length ? 'ERROS:\n' + e.join('\n') : `OK: ${D.partes.length} partes, ${n} cartões, ${q} perguntas`);
process.exit(e.length ? 1 : 0);
