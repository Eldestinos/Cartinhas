'use strict';

const fs = require('node:fs');
const path = require('node:path');

const raiz = __dirname;
const grupos = {
  'Começar a usar': 'Instalação',
  'Importar e ler o ponto': 'Ponto',
  'Entender o saldo e a previsão': 'Ponto',
  'Guardar e recuperar dados': 'Dados',
  'Programação de férias nas edições que mostram a aba': 'Férias',
  'Opções de férias e e-mail para o chefe': 'Férias',
};
const marca = /(<script id="ajudaCatalogo" type="application\/json">)[\s\S]*?(<\/script>)/;
const texto = s => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|`/g, '').trim();

function leiaCatalogo(manual) {
  const lista = [];
  const encontrados = new Set();
  for (const secao of manual.split(/^## /m).slice(1)) {
    const grupo = grupos[secao.split('\n', 1)[0].trim()];
    if (!grupo) continue;
    for (const bloco of secao.split(/(?=^<a id=)/m).slice(1)) {
      const item = /^<a id="([\w-]+)"><\/a>\s*### (.+?)\s*\*\*Termos de busca\*\* — (.+?)\r?\n\s*([\s\S]+)$/u.exec(bloco.trim());
      if (!item) throw new Error('Pergunta sem identificador, título, termos ou resposta: ' + bloco.split('\n', 1)[0]);
      const [, id, pergunta, termos, resposta] = item;
      if (encontrados.has(id)) throw new Error('Identificador repetido no manual: ' + id);
      encontrados.add(id);
      lista.push({ id, grupo, pergunta: texto(pergunta), termos: termos.split(',').map(texto), resposta: texto(resposta) });
    }
  }
  if (new Set(lista.map(item => item.grupo)).size !== new Set(Object.values(grupos)).size) {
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

module.exports = { montaAjuda };
