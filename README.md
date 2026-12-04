# Cartinhas

**Banco de horas: estou devendo?** Ferramenta de apoio que lê o *Relatório Espelho de Ponto* do SRP (em PDF) e mostra, dia a dia e mês a mês, se você está devendo ou sobrando hora.

> Ferramenta de apoio, **não oficial**. O registro que vale é o do SRP.
> Tudo roda no seu computador: nenhum dado é enviado para lugar nenhum.

## O que ele faz

- **Saldo do mês**, positivo (azul) ou negativo (vermelho), com créditos e débitos de cada dia.
- **Gráfico diário**, com fins de semana, feriados e férias destacados.
- **Até o fim do mês**: quanto você pode trabalhar a menos, ou precisa fazer a mais, nos dias úteis que faltam.
- **Cálculo do dia**: digite entrada e almoço e veja a que horas pode ir embora, para o saldo que você escolher.
- **Vários meses**, cada um com sua tela; o relatório importado entra sozinho no mês certo.
- **Uma hora em cada campo**: entrada, saída para o almoço, volta e saída, cada uma no seu campo.
  Pode digitar sem os dois pontos — `0032` vira 00:32, `932` vira 09:32, `8` vira 08:00 — e uma hora
  pela metade fica em vermelho em vez de sumir calada.
- **Abono** por dia (consulta, atestado etc.): digite as horas abonadas e elas cobrem o débito do dia.
- **Conferência** com os totais do próprio relatório do SRP.
- **Dados num arquivo seu** (`cartinhas-dados.json`), lido e gravado por qualquer navegador (Chrome ou Edge).
- **Programação de Férias**: uma área própria para planejar as férias do ciclo, com prazo, dicas e um rascunho de e-mail para o chefe (veja abaixo).

## Como usar

1. Baixe o pacote da pasta [`instalacao`](instalacao) e rode `instalar.bat` (cria o atalho na Área de Trabalho),
   ou simplesmente abra `instalacao/Cartinhas.html` no Chrome ou no Edge.
2. No SRP: *Meu Espelho Ponto* → escolha o mês → *Relatório Espelho de Ponto* em PDF.
3. Arraste o PDF para a caixa "Importar o espelho do SRP".
4. No topo, clique em **Usar o arquivo que já tenho** e escolha o `cartinhas-dados.json` da sua pasta (ou em **Criar um arquivo novo**, se ainda não tiver um): seus dados passam a ficar nele, e não só no navegador. Se o arquivo tiver dados diferentes dos que estão na tela, o Cartinhas pergunta qual vale antes de trocar.

## Programação de Férias

Uma área separada para **planejar** as férias. Quem programa é o gestor, no Populis: o Cartinhas ajuda a
escolher as datas e a montar o pedido, e nada nesta área muda o banco de horas até você lançar férias
aprovadas na tabela.

1. Clique em **Programação de Férias**, logo abaixo da escolha do mês.
2. Na primeira vez, informe a **data de admissão**. Os ciclos (aquisitivo e concessivo) saem dela.
   Já tinha um plano em outro computador? Use **Restaurar de uma cópia**.
3. A **faixa no topo** diz quantos dias você tem para marcar as férias do ciclo. Se souber as datas do
   Populis, preencha **Prazo para escolher as férias** no cartão do ciclo; sem elas, a conta é uma estimativa.
4. Em **Marcar no mês**, clique no primeiro e no último dia do período. As **dicas** mostram as melhores
   datas de cada mês, emendando feriados e fins de semana, e a validação aponta o que não pode
   (início nos 2 dias antes de feriado ou descanso, mínimo de 14 dias num período e 5 nos demais, 20 dias
   entre um período e outro, até 2 períodos quando há venda de dias etc.). As regras internas dos Correios
   aparecem marcadas como "a confirmar no MANPES".
5. Em **Opções e direitos**, anote se quer vender dias, receber o 13º nas férias ou um adiantamento.
6. Clique em **Preparar e-mail para o chefe**: escolha os períodos e as opções, **Gerar rascunho**,
   revise o texto e use **Copiar e-mail**. O Cartinhas não envia nada. Se você mudar uma escolha depois
   de gerar, a cópia fica bloqueada até gerar de novo.
7. Depois de aprovado no Populis, clique em **Aprovado no Populis** e, se quiser, **Lançar na tabela** para os dias
   aparecerem como férias no ponto.

Os lembretes aparecem dentro do próprio Cartinhas: um por mês e, nos últimos 30 dias do prazo, a cada 5 dias.
O plano fica no mesmo `cartinhas-dados.json`, e **Salvar cópia do plano** gera um arquivo só das férias.
As regras seguem a CLT e as orientações internas conhecidas; a confirmação vale sempre no Populis e com a Gestão de Pessoas.

## Regras de cálculo (as observadas no SRP)

- Carga do dia vem do relatório (8h, 7h15 etc.); fins de semana, feriados e férias sem carga.
- Crédito máximo de 2h por dia; o excedente é "crédito irregular" e não entra no saldo.
- Passando da jornada, intervalo mínimo de 1h; o que faltar é descontado.
- Tolerância de até 10 minutos por dia.
- Turnos que passam da meia-noite são tratados como um dia só.
- Abonos, compensações (COMP. MENSAL) e lançamentos com "Total" são considerados.
- Trabalho em folga ou feriado, e hora extra autorizada, é hora extra paga e fica fora do banco.
- Ponto facultativo no relatório = dia sem carga, mostrado na tabela como "Ponto facultativo"; afastamento ou licença = dia abonado.

## Aplicativo para celular (suspenso)

O desenvolvimento do aplicativo está parado por enquanto; o foco é a versão para computador.
A pasta [`app`](app) tem a versão com conta por pessoa e os dados num servidor, para abrir
no celular e no computador. É um aplicativo web instalável (PWA), em Node.js com SQLite, sem
nenhuma dependência de npm. O Cartinhas de um arquivo só, descrito acima, continua
funcionando igual e não depende dele.

As regras de cálculo **não são reescritas** lá: `app/montar-regras.cjs` extrai do próprio
`index.html` as funções de cálculo e de leitura do relatório, e um teste compara as duas
lado a lado. Veja [`app/LEIA-ME.md`](app/LEIA-ME.md).

## Testes

`testes/auditoria.test.js` roda 201 situações num navegador simulado: 80 do ponto (relatórios fora do padrão, tolerância, turno noturno, meses, abono, ponto facultativo, virada da meia-noite, arquivo de dados fora do formato etc.) e 121 da Programação de Férias (ciclos, validação, dicas, melhor combinação, prazos, lembretes, e-mail, lançar na tabela, cópia do plano):

```
cd testes
npm install
node auditoria.test.js ../index.html
```

Termina com código de erro se algum caso falhar, e grava o detalhe em `testes/resultado.json`.

Para rodar tudo, essas 201 mais as 118 do aplicativo (319 ao todo):

```
cd app
node testes/todos.js
```

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | O sistema, código legível (carrega o leitor de PDF da internet). |
| `instalacao/Cartinhas.html` | O mesmo sistema em um arquivo só, com o leitor de PDF embutido (funciona sem internet). |
| `instalacao/instalar.bat` / `desinstalar.bat` | Instalam e removem o atalho no Windows. |
| `atualizacao/atualizar.bat` | Para quem já usa: busca a versão nova, confere e troca só o programa, onde ele está instalado. |
| `instalacao/LEIA-ME.txt` | Instruções para quem vai usar. |
| `app/` | O aplicativo para celular (PWA), com conta por pessoa. Suspenso. |
| `logo/` | Logo em SVG, PNG e ícone do Windows. |

O leitor de PDF é o [pdf.js](https://github.com/mozilla/pdf.js) 5.4.149 (Mozilla, licença Apache 2.0).

## Licença

[MIT](LICENSE): pode usar, copiar, modificar e distribuir, mantendo o aviso de autoria.
