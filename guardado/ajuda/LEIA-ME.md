# Ajuda do Cartinhas, guardada

A Ajuda (botão **? Ajuda**, janela com busca, fichas do manual, atalhos e verificadores de férias) foi recortada do
`index.html` na versão **2.8.0**, de 07/12/2026, para a página ficar mais leve enquanto a Ajuda é refeita.
Nada foi apagado: está tudo nesta pasta. A última página com a Ajuda funcionando é a da etiqueta `v2.7.1`.

| Arquivo | O que é | De onde saiu |
| --- | --- | --- |
| `ajuda.js` | A busca, as fichas, os atalhos e os verificadores | `index.html`, logo antes de `/* ponte usada só pela auditoria automática` |
| `ajuda.html` | O botão do cabeçalho e a janela | `index.html`: o botão dentro de `<div class="ctl">`; a janela antes de `<section ... id="secFerias">` |
| `ajuda.css` | O estilo da janela e das fichas | `index.html`, no `<style>`, depois da regra `.mes{...}` |
| `ajuda-catalogo.json` | As 73 fichas, geradas do manual | `<script id="ajudaCatalogo" type="application/json">`, depois da janela |
| `montar-ajuda.cjs` | Gera o catálogo a partir do `MANUAL-CARTINHAS.md` | raiz do repositório |
| `ajuda.test.js` | Os 25 casos de teste da Ajuda e os auxiliares deles | `testes/auditoria.test.js` |
| `manual-trechos-da-ajuda.md` | A seção e a ficha do manual que descrevem a janela | `MANUAL-CARTINHAS.md` |

## Para recolocar

1. Cole `ajuda.css` no `<style>` do `index.html`.
2. Cole o botão e a janela de `ajuda.html` nos lugares indicados nos comentários, e depois da janela crie
   `<script id="ajudaCatalogo" type="application/json">` com o conteúdo de `ajuda-catalogo.json`.
3. Cole `ajuda.js` antes do comentário `/* ponte usada só pela auditoria automática`.
4. Em `window.cartinhasTeste={`, recoloque `ajuda:{atalhos:ajudaAtalhos,AT,busca:buscaAjuda,parar:ajudaParar,ficha:id=>cartaoPorId(id)},`.
5. Na linha que escreve a versão no rodapé, recoloque `;$('ajudaVersao').textContent=t` antes do `}`.
6. Devolva `montar-ajuda.cjs` à raiz do repositório (ele procura o manual e o `index.html` na própria pasta) e rode-o.
7. Cole `ajuda.test.js` de volta em `testes/auditoria.test.js`, antes de `// ---------- SAÍDA ----------`, e tire o caso **Ajuda guardada**.

O código foi escrito para a página da 2.7.1. Funções de férias mudadas depois disso podem pedir ajuste nos atalhos e nos verificadores.
