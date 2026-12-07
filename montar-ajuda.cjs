'use strict';

const fs = require('node:fs');
const path = require('node:path');

const raiz = __dirname;
/* seção do manual → área da Ajuda e tipo da ficha ("uso": como usar o Cartinhas; "norma": regra com fonte e vigência) */
const grupos = {
  'Começar a usar': ['Instalação', 'uso'],
  'Importar e ler o ponto': ['Ponto', 'uso'],
  'Entender o saldo e a previsão': ['Ponto', 'uso'],
  'Guardar e recuperar dados': ['Dados', 'uso'],
  'Programação de férias nas edições que mostram a aba': ['Férias', 'uso'],
  'Opções de férias e e-mail para o chefe': ['Férias', 'uso'],
  'Normas de férias': ['Férias', 'norma'],
  'Normas do ponto': ['Ponto', 'norma'],
};
const marca = /(<script id="ajudaCatalogo" type="application\/json">)[\s\S]*?(<\/script>)/;
const texto = s => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|`/g, '').trim();
/* "Lei, art. X · https://..." ; várias fontes separadas por "; " antes de um novo texto */
const leiaFontes = s => s.split(/;\s+(?=[A-ZÀ-Ú])/u).map(parte => {
  const [rotulo, url] = parte.split(' · ');
  return url && /^https:\/\//.test(url.trim()) ? { texto: texto(rotulo), url: url.trim() } : { texto: texto(parte) };
});

function leiaFicha(bloco, grupo, tipoSecao) {
  const cab = /^<a id="([\w-]+)"><\/a>\s*### (.+?)\s*\*\*Termos de busca\*\* — (.+?)\r?\n\s*([\s\S]+)$/u.exec(bloco.trim());
  if (!cab) throw new Error('Pergunta sem identificador, título, termos ou resposta: ' + bloco.split('\n', 1)[0]);
  const [, id, pergunta, termos, resto] = cab;
  const item = { id, grupo, tipo: tipoSecao, pergunta: texto(pergunta), termos: termos.replace(/\.\s*$/, '').split(',').map(texto) };
  const resposta = [];
  for (const par of resto.trim().split(/\r?\n\s*\r?\n/)) {
    const campo = /^\*\*(Tipo|Antes|Resultado esperado|Escolhas|Fonte|Vigência)\*\* — ([\s\S]+)$/u.exec(par.trim());
    if (/^\*\*Passos\*\*\s*\n/u.test(par.trim())) {
      item.passos = par.trim().split('\n').slice(1).map(l => /^\d+\.\s+(.+)$/.exec(l.trim())).filter(Boolean).map(m => texto(m[1]));
      if (!item.passos.length) throw new Error('Passos vazios em ' + id);
    } else if (campo) {
      const [, nome, valor] = campo;
      if (nome === 'Tipo') item.tipo = valor.trim();
      else if (nome === 'Antes') item.cuidado = texto(valor);
      else if (nome === 'Resultado esperado') item.resultado = texto(valor);
      else if (nome === 'Fonte') item.fonte = leiaFontes(valor.trim());
      else if (nome === 'Vigência') item.vigencia = texto(valor);
      else item.escolhas = valor.split(';').map(e => /^(.+?)\s*→\s*#([\w-]+)$/.exec(e.trim())).map((m, i) => {
        if (!m) throw new Error('Escolha mal escrita em ' + id + ' (item ' + (i + 1) + ')');
        return [texto(m[1]), m[2]];
      });
    } else resposta.push(par.trim());
  }
  item.resposta = texto(resposta.join('\n\n'));
  if (item.tipo === 'norma' && (!item.fonte || !item.vigencia)) throw new Error('Norma sem fonte ou vigência: ' + id);
  return item;
}

function leiaCatalogo(manual) {
  const lista = [];
  const encontrados = new Set();
  for (const secao of manual.split(/^## /m).slice(1)) {
    const g = grupos[secao.split('\n', 1)[0].trim()];
    if (!g) continue;
    for (const bloco of secao.split(/(?=^<a id=)/m).slice(1)) {
      const item = leiaFicha(bloco, g[0], g[1]);
      if (encontrados.has(item.id)) throw new Error('Identificador repetido no manual: ' + item.id);
      encontrados.add(item.id);
      lista.push(item);
    }
  }
  for (const item of lista) for (const [, alvo] of item.escolhas || []) {
    if (!encontrados.has(alvo)) throw new Error('Escolha de ' + item.id + ' aponta para ficha inexistente: ' + alvo);
  }
  if (new Set(lista.map(item => item.grupo + '/' + item.tipo)).size !== new Set(Object.values(grupos).map(g => g.join('/'))).size) {
    throw new Error('O manual perdeu um grupo de perguntas da Ajuda.');
  }
  return lista;
}

function montaAjuda(arquivo = path.join(raiz, 'index.html')) {
  const manual = fs.readFileSync(path.join(raiz, 'MANUAL-CARTINHAS.md'), 'utf8');
  const catalogo = leiaCatalogo(manual);
  const html = fs.readFileSync(arquivo, 'utf8');
  if (!marca.test(html)) throw new Error('Marcador ajudaCatalogo ausente em ' + arquivo);
  const json = JSON.stringify(catalogo).replace(/</g, '\\u003c');
  const atualizado = html.replace(marca, (_, abre, fecha) => abre + json + fecha);
  if (atualizado !== html) fs.writeFileSync(arquivo, atualizado, 'utf8');
  return catalogo.length;
}

if (require.main === module) {
  console.log('Catálogo da Ajuda: ' + montaAjuda(process.argv[2]) + ' perguntas.');
}

module.exports = { montaAjuda, leiaCatalogo };
