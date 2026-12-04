# Manual do Cartinhas

Atualizado em 04/12/2026 · Edição para computador com Painel mensal e Programação de Férias · Fonte das respostas da Ajuda

## Primeiros passos

| Botão no cabeçalho | O que você pode fazer |
| --- | --- |
| **Ponto** | Mudar o mês, ver o saldo diário, importar o espelho do SRP, corrigir batidas e conectar seu arquivo de dados. |
| **Férias** | Planejar datas, conferir o histórico e os prazos do Populis, preparar um e-mail para o gestor e guardar uma cópia do plano. |
| **Ajuda** | Digitar uma dúvida ou navegar pelas perguntas do próprio sistema. |

O atalho do Windows costuma abrir `Cartinhas.html`. Se algum botão estiver em outro lugar ou não aparecer, confira qual edição você abriu antes de seguir os passos do manual.

## Ajuda dentro do Cartinhas

O botão **Ajuda** tem um balão azul com **?** branco. Fica no cabeçalho, ao lado do controle de tema, tanto em **Ponto** quanto em **Férias**.

1. Clique no ícone para abrir a **Ajuda do Cartinhas**.
2. Digite sua pergunta em **Qual é sua dúvida?**, como “meu saldo sumiu” ou “falta uma batida”. O painel procura pelos títulos e termos de busca cadastrados no manual.
3. Se aparecer mais de uma resposta, escolha a que combina com o seu caso. Por exemplo, “abono” pode significar horas abonadas no ponto ou venda de dias de férias.
4. Se não houver correspondência suficiente, escolha **Instalação**, **Ponto**, **Dados** ou **Férias**. **Todas as perguntas** mostra o catálogo completo.
5. Pressione **Esc** para voltar ao botão **Ajuda**. Algumas respostas têm um atalho, como **Ir para a importação**.

As sugestões iniciais acompanham a aba aberta. A busca roda no navegador com o catálogo incluído na edição do Cartinhas e funciona offline.

### Regras editoriais e formato do catálogo

- Cada cartão tem um identificador estável, uma pergunta, termos alternativos e resposta. O índice de busca usa pergunta e termos alternativos. A resposta é exibida como foi revisada.
- Tratar caixa, acentos, espaços e pontuação para fazer a busca. Dar mais peso a expressões completas e palavras específicas. Termos genéricos isolados pedem escolha do assunto. A seção **Opções de férias e e-mail para o chefe** deve trazer essa indicação também dentro do painel.
- A ajuda pode abrir o manual ou apontar para uma tela disponível. Orientações sobre exclusão, restauração e importação devem mostrar o passo que protege os dados antes de sugerir uma ação. O painel permanece somente de leitura.
- Usar exemplos inventados. Perguntas sobre o caso individual devem pedir apenas o necessário para localizar a tela ou explicar a conta. Nunca peça matrícula, senha, PDF de ponto, conteúdo do JSON ou dados da folha.
- Atualizar o catálogo quando um botão, regra ou fluxo mudar. Validar as perguntas de exemplo na edição empacotada, inclusive sem internet.

## Índice rápido

- [Começar a usar](#começar-a-usar) · instalação, atualização e versões.
- [Importar e ler o ponto](#importar-e-ler-o-ponto) · PDF do SRP, horários e edições.
- [Entender o saldo e a previsão](#entender-o-saldo-e-a-previsão) · créditos, débitos e hora de saída.
- [Guardar e recuperar dados](#guardar-e-recuperar-dados) · JSON, conflitos e cópias.
- [Programação de férias](#programação-de-férias-nas-edições-que-mostram-a-aba) · calendário, dicas e lançamento.
- [Opções de férias e e-mail para o chefe](#opções-de-férias-e-e-mail-para-o-chefe) · explicações, rascunho do pedido e canais oficiais.

## Começar a usar

<a id="usar-ajuda"></a>

### Como encontro respostas na Ajuda?

**Termos de busca** — ajuda, manual, dúvidas, procurar uma resposta, ponto de interrogação, botão novo.

Clique em **Ajuda** no cabeçalho e digite sua pergunta em **Qual é sua dúvida?**. A busca consulta o catálogo deste manual no próprio navegador e funciona offline. Experimente “meu saldo sumiu” ou “batida faltando”. Se não achar a resposta, tente algumas palavras do botão que você está vendo ou abra **Todas as perguntas**. **Esc** fecha a Ajuda e volta ao botão.

<a id="instalar"></a>

### Como instalar o Cartinhas pela primeira vez?

**Termos de busca** — baixar, instalação, Windows, instalar.bat, novo computador.

Extraia o pacote de instalação. Abra a pasta extraída e execute `instalar.bat`. Abra **Cartinhas** pelo atalho criado na Área de Trabalho, de preferência no Chrome ou no Edge. Faça a conexão com o arquivo do Cartinhas antes de começar a importar ou editar.

<a id="atualizar"></a>

### Como atualizar sem perder meus dados?

**Termos de busca** — atualizar.bat, atualização, instalar de novo, versão antiga, Ctrl+F5.

Guarde uma cópia de `cartinhas-dados.json` e, se já usar férias, salve também uma cópia do plano. Extraia o pacote de atualização e execute seu `atualizar.bat`. Ele troca o HTML instalado e mantém o arquivo de dados e o atalho. Se a tela parecer antiga, pressione **Ctrl+F5** ou feche e abra de novo pelo atalho habitual. Para um download bloqueado, use um `Cartinhas.html` fornecido pelo responsável ao lado do atualizador.

<a id="falta-botao"></a>

### Por que o meu Cartinhas não mostra um botão do manual?

**Termos de busca** — não tem opção, sumiu programação de férias, ícone ausente, versão, atualizar.

Abra o Cartinhas pelo seu atalho habitual. No cabeçalho desta edição ficam **Ponto**, **Férias** e **Ajuda**. Se você vir outros rótulos, pode estar usando uma edição mais antiga. Confira com quem mantém o Cartinhas qual pacote de atualização corresponde à sua cópia.

<a id="sem-internet"></a>

### O Cartinhas funciona sem internet?

**Termos de busca** — offline, sem rede, internet, PDF branco.

No `Cartinhas.html` da instalação, o painel, o plano de férias, a Ajuda e o leitor de PDF funcionam no navegador mesmo sem internet. A página de desenvolvimento (`index.html`) carrega o leitor de PDF pela rede. Nessa página, se o leitor não carregar, copie o texto de dentro do relatório e use **Ler texto colado**.

<a id="desinstalar"></a>

### O que acontece se eu desinstalar?

**Termos de busca** — remover programa, desinstalar.bat, apagar, dados.

O desinstalador da pasta instalada remove o programa e o atalho daquela instalação. O `cartinhas-dados.json` permanece. Antes de desinstalar, confira onde ele está e guarde uma cópia. Para voltar a usar, reinstale e selecione o mesmo arquivo de dados.

## Importar e ler o ponto

<a id="importar-pdf"></a>

### Como importar meu espelho de ponto?

**Termos de busca** — SRP, subir PDF, anexar relatório, espelho, Meu Espelho Ponto, importar.

No SRP, abra **Meu Espelho Ponto**, escolha o mês e gere o **Relatório Espelho de Ponto** em PDF. No Cartinhas, clique em **Importar espelho** ao lado de **Mês**. Arraste o PDF para a caixa ou clique nela para escolher o arquivo. Aguarde o resultado da leitura, confira o período e selecione o mês desejado. O Cartinhas separa as datas quando o relatório contém mais de um mês.

<a id="colar-texto"></a>

### Qual texto eu posso colar?

**Termos de busca** — ler texto colado, texto da tela, Ctrl+C, copiar PDF, erro no PDF.

Abra o PDF, copie o texto de dentro dele, cole no espaço ao lado da caixa de PDF e clique em **Ler texto colado**. O texto copiado diretamente da tela do SRP tem outro formato e pode ser recusado. Se o PDF for apenas uma imagem sem texto selecionável, tente gerar novamente o relatório com texto no SRP.

<a id="sem-data"></a>

### O que fazer se aparecer “Não encontrei nenhuma linha com data”?

**Termos de busca** — nenhuma linha, dd/mm/aaaa, sem datas, PDF escaneado, não importou.

Confirme que é o **Relatório Espelho de Ponto**. Use o PDF gerado no SRP, ou copie o conteúdo de dentro dele e veja se há linhas de datas completas. Se a mensagem de erro citar o leitor de PDF, confira a conexão ou tente a edição instalada. Evite trocar o seu arquivo de dados para resolver um erro de leitura do relatório.

<a id="outro-titular"></a>

### Por que apareceu que o relatório é de outra pessoa?

**Termos de busca** — relatório de outro, titular diferente, importar mesmo assim, nome diferente.

Quando identifica um nome diferente, o Cartinhas para antes de gravar. Confira o titular do PDF e o arquivo de dados conectado. Para pessoas diferentes, use arquivos e perfis separados. A opção **Importar mesmo assim** ignora a verificação. Em caso de dúvida, faça uma cópia de segurança antes de qualquer ação e confirme com quem cuida do sistema.

<a id="reimportar"></a>

### Posso importar o mesmo mês de novo? Vou perder minhas correções?

**Termos de busca** — reimportar, atualizar mês, correções sumiram, relatório parcial, completar mês.

Sim. O relatório atualiza as datas que contém e preserva os outros dias já existentes. Uma batida corrigida na tabela permanece quando a batida original do SRP segue igual. Quando o novo PDF traz uma batida diferente, ela passa a ser a referência daquele dia. Depois da importação, confira os dias que você já corrigiu. Vale guardar uma cópia antes de importar um novo relatório se houver ajustes importantes.

<a id="trocar-mes"></a>

### Onde vejo outro mês?

**Termos de busca** — não acho meus dias, mês errado, mês novo, dezembro, histórico.

Em **Ponto**, use a lista **Mês** acima do gráfico, ao lado de **Importar espelho**. O título acima da tabela mostra o mês selecionado. Se o relatório traz datas de meses diferentes, o Cartinhas guarda cada data no mês correspondente.

<a id="grafico-dia"></a>

### Como vejo no gráfico qual dia gerou crédito ou débito?

**Termos de busca** — saldo por dia, barras vermelhas, barras verdes, gráfico diário, clicar na barra, ver na tabela, linha do dia.

Em **Ponto**, clique na barra ou no número do dia em **Saldo por dia**. As barras de crédito sobem em verde e as de débito descem em vermelho. A linha abaixo da legenda mostra a data, o valor do dia e, se for o caso, **Batida sem par**. Clique em **Ver na tabela** para ir à linha e conferir as marcações, o tipo do dia e o abono.

<a id="editar-batidas"></a>

### Como corrigir uma batida ou digitar minhas horas?

**Termos de busca** — corrigir ponto, entrada, saída, almoço, editar hora, 932, batida errada.

Na tabela com o nome do mês, localize o dia e edite os campos de **Marcações**. Você pode chegar à linha pelo gráfico com **Ver na tabela**. Por exemplo, `932` vira `09:32`, `0032` vira `00:32` e `8` vira `08:00`. Se você só marcou entrada e saída, deixe os campos do almoço vazios. Saia do campo para gravar a edição. Em uma linha alterada, **SRP** mostra as batidas originais e **voltar** as recupera localmente.

<a id="batida-faltando"></a>

### O que significa batida ímpar ou hora inválida?

**Termos de busca** — batida faltando, sem par, ímpar, campo vermelho, 25:00, em andamento.

O cálculo soma as batidas em pares, como entrada e saída. Uma batida final sem par fica fora do cálculo. Para o dia atual, uma marcação aberta deixa o dia inteiro fora do saldo até ele fechar. Campo sinalizado como inválido pede correção de hora. Confira a sequência e use horários de `00:00` a `23:59`.

<a id="feriado-ponto"></a>

### Como marco uma folga, feriado ou férias na tabela?

**Termos de busca** — tipo do dia, Carnaval, Corpus Christi, ponto facultativo, sábado, férias na tabela.

Na linha do dia, abra **Tipo**. As opções são **Útil**, **Fim de semana**, **Feriado**, **Ponto facultativo** e **Férias**. Use o tipo que a sua unidade aplica. Para ponto facultativo em que você teve folga, escolha **Ponto facultativo**: conta como o feriado, dia sem carga e sem débito. Quando o relatório do SRP traz o dia como ponto facultativo, o Cartinhas já marca essa categoria, e ela continua no arquivo de dados. Um tipo trocado à mão não é desfeito ao reimportar. A mudança afeta o cálculo. Para planejar férias sem mexer no ponto, use **Programação de Férias** quando ela estiver disponível.

<a id="abono-ponto"></a>

### Como preencher o abono de um dia?

**Termos de busca** — abono, consulta, atestado, 30min, abono de horas, débito, abono do ponto.

Na linha do dia, preencha **Abono**, por exemplo `30min`, `1h30` ou `4:00`. O valor cobre o débito daquele dia até o limite do débito. O relatório também pode trazer abono já preenchido. Confira o registro oficial no SRP. Venda de dias de férias é outro assunto, explicado em **O que é vender dias de férias?**.

<a id="afastamento-laranja"></a>

### Por que meu ponto ficou laranja?

**Termos de busca** — linha laranja, meu ponto ficou laranja, atestado, afastamento médico, abono médico, licença médica.

O laranja destaca um dia útil associado a afastamento médico. Ele aparece quando o Cartinhas identifica informação médica no afastamento do SRP ou quando a linha tem abono preenchido e uma observação com “atestado” ou referência a médico. A cor ajuda a localizar esses dias. Confira a coluna **Abono** e o espelho do SRP para saber o que foi registrado.

<a id="apagar"></a>

### O que faz “Apagar tudo” ou o × de um dia?

**Termos de busca** — limpar mês, excluir, remover dia, desfazer exclusão, apaguei, apagar tudo.

O × remove a linha do dia. Na tela de importação, **Apagar tudo**, com confirmação, apaga os registros do mês selecionado naquela sessão, sem apagar outros meses do arquivo. Confira o mês e faça uma cópia antes. Se acabou de apagar, use **Desfazer** quando aparecer. Fora dessa oportunidade, confira se tem uma cópia antes de fazer outras alterações.

## Entender o saldo e a previsão

<a id="saldo"></a>

### O que significam saldo, créditos e débitos?

**Termos de busca** — estou devendo, estou sobrando, saldo positivo, saldo negativo, total do mês.

**Crédito** é tempo a favor computado pelo Cartinhas. **Débito** é tempo que falta. O quadro do topo informa se o saldo do mês selecionado é positivo, negativo ou zero. O número grande é acompanhado pelo texto **Você está devendo** ou **Está sobrando**. Confira a lista de créditos e débitos e o resumo da tabela para identificar o dia que explica a diferença.

<a id="credito"></a>

### Por que nem toda hora a mais vira crédito?

**Termos de busca** — crédito irregular, passou de 2h, hora extra autorizada, HE, excedentes, dez minutos.

O Cartinhas desconta a hora extra autorizada identificada no relatório e soma até duas horas de crédito por dia ao saldo do banco. O que passa desse limite aparece como **crédito irregular**. Após os ajustes do dia, diferenças de até dez minutos com batidas podem entrar como tolerância. O SRP é a referência do registro.

<a id="intervalo"></a>

### Por que as horas trabalhadas ficaram menores que minha conta?

**Termos de busca** — desconto de intervalo, almoço de 30 minutos, jornada de 6h, descontou horário.

O Cartinhas soma os pares de batidas e considera a jornada trazida pelo relatório. Quando as horas passaram da jornada e os intervalos somaram menos de uma hora, o cálculo pode descontar parte do excedente. Confira se há batida faltante, jornada específica, hora extra autorizada ou abono. Compare com o espelho do SRP antes de corrigir o ponto.

<a id="dia-fora"></a>

### Por que hoje ou um dia sem batidas não entrou no saldo?

**Termos de busca** — dia de hoje, futuro, falta, não contou, em aberto, dia sem relatório.

Dias futuros ficam fora do saldo realizado. Hoje, sem batidas ou com uma entrada em aberto, também fica fora. Um dia que o Cartinhas só colocou na tabela e que ainda não veio no relatório não vira falta só por estar vazio. Um dia útil já registrado sem batidas pode gerar débito, conforme o relatório e os abonos.

<a id="previsao"></a>

### Como ler a previsão até o fim do mês?

**Termos de busca** — até o fim do mês, meta diária, quantos minutos fazer, fechar o mês, zerar.

O cartão **Até o fim do mês** distribui o saldo atual pelos dias úteis que ainda faltam. Se você estiver devendo, informa uma média a recuperar por dia. A estimativa usa 8 horas como jornada de referência e muda se os dias futuros mudarem de tipo. Se precisar de mais de duas horas de crédito por dia, o cartão alerta que não dá para zerar só dessa forma.

<a id="hora-saida"></a>

### Como descobrir a que horas posso sair hoje?

**Termos de busca** — hora de saída, usar batidas de hoje, jornada, meta, calcular, zerar o mês.

Selecione o mês atual e abra **Cálculo do dia**. Digite entrada, saída e volta do almoço, ou use **Usar batidas de hoje** se o dia já estiver na tabela. Confira a **Jornada** e deixe **Saída** em branco. Em **Quero sair com saldo de**, escolha a meta, como `0:00` ou `+0:30`. Leia a hora sugerida e o efeito mostrado para o dia. Se já souber a saída, preencha-a para simular o saldo. O cálculo não grava uma batida.

<a id="calculo-almoco"></a>

### E se eu ainda não tiver marcado o almoço?

**Termos de busca** — falta almoço, sem almoço, saída volta, calculadora vazia.

Deixe os dois campos de almoço vazios ou informe os dois quando souber. Se preencher só um, a calculadora pede o par. Em uma simulação acima da jornada sem almoço informado, o Cartinhas pode considerar uma hora de intervalo. Confira o aviso da tela e use os horários de fato registrados no ponto.

<a id="conferir-srp"></a>

### Por que o Cartinhas mostra algo diferente do SRP?

**Termos de busca** — conferência, não bate com o espelho, COMP MENSAL, compensação, atraso.

Abra **Conferência com o relatório do SRP**, quando ela estiver disponível. Ela usa as batidas originais do relatório. O quadro principal também pode refletir edições feitas na tabela. Confira período, abonos, horas extras, batidas e compensações. Em importações parciais ou de vários meses, os totais gerais do PDF podem não servir para conferir um mês isolado. Use o SRP para decisões oficiais.

## Guardar e recuperar dados

<a id="conectar"></a>

### Como conectar o arquivo de dados?

**Termos de busca** — guardar num arquivo, salvar meus dados, como salvar, guardar meu ponto, salvar o ponto, gravar no arquivo, conectar cartinhas-dados.json, arquivo, navegador, permissão, escolher JSON.

Abra no Chrome ou Edge. Em **Ponto**, logo abaixo do gráfico, clique em **Usar o arquivo que já tenho** para localizar seu `cartinhas-dados.json`. Para começar um arquivo do zero, use **Criar um arquivo novo**. Se o navegador pedir permissão, autorize a leitura e a gravação. Enquanto o arquivo estiver desconectado, a tela pode mostrar **Seus dados estão só neste navegador**. No uso normal com o arquivo conectado, a gravação acontece sem aviso a cada edição.

<a id="comparar-arquivo"></a>

### Qual opção escolho quando o arquivo e a tela têm dados diferentes?

**Termos de busca** — usar os do arquivo, gravar os da tela, dados diferentes, qual vale, escolher arquivo, cancelar troca.

Compare **No arquivo** com **Na tela**. Para recuperar o histórico do arquivo escolhido, use **Usar os do arquivo**. Para gravar no arquivo o que você acabou de editar na tela, use **Gravar os da tela no arquivo**. Faça uma cópia do arquivo escolhido antes de gravar por cima dele. Se tiver dúvida sobre qual versão vale, clique em **Cancelar** e confirme onde está o histórico que você procura.

<a id="sumiram"></a>

### Meu saldo ou meus meses sumiram. Como encontro meus dados?

**Termos de busca** — meu saldo sumiu, sumiu tudo, tela vazia, sem dados, outro PC, não aparece, JSON errado.

Confira primeiro o mês e o caminho do HTML aberto. Veja também qual navegador e perfil você está usando. Se o Cartinhas informar que os dados estão só neste navegador, confira a conexão com o arquivo. Procure o arquivo anterior na pasta da instalação ou no local escolhido por você e faça uma cópia antes de reconectar.

<a id="reconectar"></a>

### O que fazer se aparecer “Voltar a guardar no arquivo” ou aviso de formato?

**Termos de busca** — não consegui gravar, só neste navegador, reconectar, selecionar arquivo, json inválido, sem permissão.

Em **Voltar a guardar no arquivo** (nas versões anteriores, **Reconectar**), escolha o arquivo correto e conceda a permissão. Um JSON ilegível ou de outro programa deve ser recusado. Preserve esse arquivo e procure o original ou uma cópia do Cartinhas. Enquanto a página disser que salvou no navegador, confira o arquivo antes de trocar de perfil, limpar dados do navegador ou levar o Cartinhas para outro computador.

<a id="conflito"></a>

### Dois navegadores mostraram dados diferentes. O que faço?

**Termos de busca** — conflito de arquivo, dois PCs, usar só os meus, foi alterado em outro navegador.

A página pode recarregar o arquivo quando volta ao foco. Se ele mudou, o Cartinhas tenta conciliar alterações de dias diferentes. Se o mesmo dia mudou nos dois lugares, a tela explica o conflito. Faça uma cópia, compare os dois estados e leia o aviso antes de clicar em **usar só os meus**, pois a escolha recupera a versão local guardada e pode substituir informações do arquivo. Prefira concluir a edição numa janela antes de editar o mesmo dia em outra.

<a id="backup"></a>

### Como fazer backup e mudar de computador?

**Termos de busca** — cópia de segurança, backup, salvar uma cópia, pendrive, trocar PC, exportar JSON.

Depois de conectar e gravar os dados, copie `cartinhas-dados.json` pelo Explorador do Windows para um local protegido. Na outra máquina, guarde a cópia numa pasta conhecida e conecte a ela. Para as férias, você também pode usar **Configurações e cópia → Salvar cópia do plano**. O JSON principal carrega o ponto e, nas edições que o suportam, as férias. A cópia específica de férias guarda o plano.

## Programação de férias nas edições que mostram a aba

<a id="iniciar-ferias"></a>

### Como começar meu plano de férias?

**Termos de busca** — programação de férias, admissão, calcular os ciclos, férias pela primeira vez.

Clique em **Férias** no cabeçalho. Para começar, informe a **Data de admissão** e clique em **Calcular os ciclos**. Em **Planejar**, escolha o **Ciclo de férias** no topo e clique em **Marcar período** para ir ao calendário. Em **Histórico**, confirme os períodos que vieram do SRP, acrescente férias já tiradas ou lance na tabela períodos aprovados. Em **Configurações e cópia**, confira **Sua jornada e o seu calendário**, incluindo repouso semanal, UF e feriados da lotação. Nessa mesma aba ficam os dados do Populis e a cópia do plano. Clique em **Ponto** para voltar ao banco de horas.

<a id="numeros-ciclo"></a>

### O que significam os números no cartão do ciclo de férias?

**Termos de busca** — direito, usufruído, vendido, aprovado, planejado, livre para planejar, zero dias, saldo do ciclo.

Em **Planejar**, veja o cartão ao lado do calendário. **Direito** é o total de dias do ciclo. **Usufruído** são os dias já tirados e registrados. **Vendido (abono)** são os dias informados como vendidos. **Aprovado** são os dias que você confirmou no Populis e registrou como aprovados. **Planejado** são os dias marcados no Cartinhas que ainda estão no plano. **Livre para planejar** indica quantos dias sobraram para escolher novas datas. Se estiver em zero, confira a lista **Períodos do ciclo** antes de procurar mais datas.

<a id="ciclos"></a>

### O que são período aquisitivo e concessivo?

**Termos de busca** — ciclo, ganhei férias, vence quando, período para tirar, aquisitivo no Populis.

**Aquisitivo** é o período em que você ganha o direito aos dias. **Concessivo** é a janela em que você deve tirar essas férias. O Cartinhas estima os ciclos a partir da admissão. Se o Populis informar outro início, vá a **Configurações e cópia** e abra **Confira com o Populis**. Se a data de admissão estiver errada, clique em **Corrigir a admissão** nessa mesma seção. Leia o comparativo na janela de confirmação quando já houver períodos registrados.

<a id="saldo-provisorio"></a>

### Por que meu saldo de férias aparece provisório?

**Termos de busca** — saldo provisório, direito presumido, 30 dias, abono não informado, não viável.

Em **Planejar**, abra **Saldo provisório** para ver o que falta. Confira **Direito neste ciclo** e **Dias vendidos (abono)** dentro de **Direito, abono e fracionamento**. Em **Histórico**, veja **Férias achadas no histórico**. Quando houver a opção de confirmar que você já conferiu os períodos, marque somente depois de verificar. A tela permite simular com as informações disponíveis.

<a id="historico"></a>

### Como confirmar férias antigas ou incluir um período que falta?

**Termos de busca** — férias achadas no histórico, usufruído, confirmar ciclo, férias antigas, relatório.

Em **Histórico**, encontre o cartão **Férias achadas no histórico**. Escolha **De qual ciclo são?** e confirme. A sugestão pela data pode divergir do ciclo real. Se já houver o mesmo período no plano, a tela pode oferecer **Marcar esse período como usufruído**. Se as datas coincidirem só em parte, confira as alternativas. Para registrar um período manualmente, clique em **Acrescentar férias já tiradas**, informe o primeiro dia, o último e o ciclo e confirme com **Acrescentar**.

<a id="periodos-sobrepostos"></a>

### O que fazer se o Cartinhas mostrar “Períodos sobrepostos”?

**Termos de busca** — férias duplicadas, período repetido, dias em comum, duas vezes, sobreposição, saldo provisório.

Abra **Histórico** e localize os ciclos e as datas citados no aviso. Dentro de um mesmo ciclo, os dias em comum contam uma vez. Se dois ciclos tiverem registros sobrepostos, os mesmos dias podem entrar nas duas contas e os saldos ficam provisórios. Confira no Populis qual registro vale. Na linha que precisar corrigir, use **Apagar** ou **Desfazer a confirmação**, conforme as opções que aparecem. Confira o aviso antes de confirmar.

<a id="calendario"></a>

### Como marcar datas, inclusive atravessando meses?

**Termos de busca** — primeiro dia, último dia, dezembro janeiro, marcar no mês, cancelar.

Em **Planejar**, clique em **Marcar período** para ir ao **Calendário**. Escolha o primeiro dia e depois o último. Use as setas para mudar de mês sem perder a primeira data. Para recomeçar, use **cancelar** ou **Esc**. Se aparecer um pedido de concordância para dividir as férias, procure **Concordo em dividir as férias deste ciclo** na seção **Direito, abono e fracionamento**. Quando as datas forem aceitas, o período aparece como **Planejado**. Fins de semana e feriados dentro do bloco contam como dias corridos.

<a id="dica"></a>

### O que significam as dicas e a melhor combinação?

**Termos de busca** — melhor combinação do ciclo, dicas mês a mês, dias úteis poupados, descanso seguido, marcar estas.

Em **Planejar**, abra **Dicas mês a mês e melhor combinação**, abaixo do calendário. As dicas comparam opções para o ciclo e a duração escolhidos. Em **O que pesa mais**, escolha entre **mais dias seguidos fora** e **mais dias úteis poupados por dia de férias**. Descanso seguido inclui folgas e feriados grudados nas bordas. Dias úteis poupados são os que seriam de trabalho dentro do período. **Melhor combinação do ciclo** tenta distribuir os dias restantes. Revise a proposta antes de clicar em **Marcar estas**.

<a id="fracionar"></a>

### Como dividir as férias em dois ou três períodos?

**Termos de busca** — fracionar, fracionamento, 14 5, 12 dias, saldo restante, não cabe.

Em **Planejar**, escolha o ciclo, abra **Direito, abono e fracionamento** e marque **Concordo em dividir as férias deste ciclo**. Na validação do Cartinhas, a divisão usa até três blocos, com um de pelo menos 14 dias, os demais de pelo menos 5 e **20 dias inteiros entre os blocos** (se um acaba em 13/01, o próximo pode começar a partir de 03/02). Com venda de dias confirmada em **Dias vendidos (abono)**, o máximo cai para **dois blocos**. Essas duas regras internas vêm do MANPES pelo cotejo do Copilot dos Correios e aparecem na tela como “a confirmar”. O restante tem de caber nas datas disponíveis. Para tirar todo o saldo de uma vez, escolha um único bloco, inclusive quando o seu direito é menor. Confira o motivo mostrado se uma opção for recusada.

<a id="aprovar"></a>

### O que muda quando clico em “Aprovado no Populis”?

**Termos de busca** — aprovado, confirmar férias, planejado, gestor, aprovação, soltar escala.

Em **Planejar**, abra o ciclo correto e encontre a linha em **Períodos do ciclo**. Depois de conferir a aprovação das datas pelo gestor, clique em **Aprovado no Populis**. O registro vai para **Histórico** como aprovado. Para aplicar as férias ao banco de horas, use a ação separada **Lançar na tabela** em **Histórico**.

<a id="avisos-basicos"></a>

### Onde vejo prazos de férias? Os 40 dias aparecem como quê?

**Termos de busca** — agendar férias, 40 dias, aviso de férias, prazo correndo, vencimento, excepcional.

Na aba de férias, a faixa fixa no topo mostra a contagem do ciclo, e os cartões do ciclo e a lista de períodos mostram os avisos de prazo do aquisitivo ou concessivo e de antecedência para períodos planejados ou aprovados. O Cartinhas usa a referência administrativa de 40 dias como aviso, não como aprovação. Sem tempo suficiente, confira com o gestor ou Gestão de Pessoas. O aviso de férias de 30 dias e a contagem para o Populis são assuntos separados.

<a id="lancar"></a>

### Como lançar férias aprovadas na tabela do ponto?

**Termos de busca** — lançar na tabela, aplicar férias, mês futuro, mexe no saldo, prévia.

Em **Histórico**, abra **Lançar na tabela** no período aprovado. Confira a prévia e o efeito por mês. Dias úteis com batidas ou correções vêm desmarcados por padrão. Mantenha a seleção só nos dias que quer lançar e clique em **Lançar**. A ação muda o tipo dos dias selecionados na tabela. Fins de semana e feriados não ganham outra marcação só por fazerem parte do período.

<a id="desfazer-lancamento"></a>

### Como desfazer ou resolver uma divergência com o SRP?

**Termos de busca** — desfazer o lançamento, conflito, dias mudaram, lançamento errado, reimportação.

Em **Histórico**, encontre o período lançado e clique em **Desfazer o lançamento**. Dias que continuam como ficaram no lançamento podem voltar ao tipo anterior. Se algum já mudou, confira a comparação. A tela oferece **Manter estes dias como estão agora** ou **Voltar o tipo ao de antes, mantendo as edições**. As batidas e os registros trazidos pelo SRP continuam sendo referência.

<a id="copia-ferias"></a>

### Como salvar ou restaurar só as férias?

**Termos de busca** — salvar cópia do plano, restaurar de uma cópia, cartinhas-ferias-copia.json, recuperar férias, perdi plano.

Em **Configurações e cópia**, use **Salvar cópia do plano** para gerar `cartinhas-ferias-copia.json`. Para recuperar, clique em **Restaurar de uma cópia** e selecione o arquivo. O mesmo botão também aparece na tela que pede a admissão, antes de abrir um plano. Compare origem e revisão quando o Cartinhas oferecer duas cópias. A cópia de férias contém os dados do plano.

## Opções de férias e e-mail para o chefe

<a id="abono-pecuniario"></a>

### O que é vender dias de férias?

**Termos de busca** — abono, abono pecuniário, vender férias, vender dez dias, dinheiro de férias, 1/3 dos dias.

É converter parte dos dias de descanso em pagamento. Exemplo: com 30 dias de direito, converter 10 deixa 20 dias para descansar. Na aba, **Dias vendidos (abono)** informa os dias ao cálculo do ciclo, e o painel **Opções e direitos** do ciclo anota se você pretende vender e quantos dias. Confira no canal oficial se pode solicitar e até quando. O abono pecuniário é diferente do abono de horas no ponto e do adicional constitucional de um terço.

<a id="contagem"></a>

### Onde está “Você tem N dias para marcar suas férias”?

**Termos de busca** — contagem permanente, aviso mensal, cinco dias, 10 dias, Populis marca sozinho, falta quanto.

É a faixa fixa no topo de **Programação de Férias**. Ela conta pelo **Prazo para escolher as férias** que você informa em **Configurações e cópia**, em **Datas do Populis, se você souber**. Sem essa data, mostra uma estimativa pelo prazo ordinário, com a frase “Pelo cenário estimado”. Abra **Entenda o prazo deste ciclo** para ver os detalhes. Os lembretes aparecem dentro do Cartinhas uma vez por mês e, nos últimos 30 dias, a cada 5 dias. Eles se atualizam na virada do dia e aparecem uma vez ao dia. Os cartões de urgência ficam abaixo da faixa e avisam quando o prazo passou, quando o saldo corre o risco de vencer ou quando a **Programação automática prevista** está chegando. Os avisos somem quando as férias do ciclo estão aprovadas, usufruídas ou vendidas.

<a id="email-chefe"></a>

### Onde fica “Preparar e-mail para o chefe”?

**Termos de busca** — email, e-mail, gestor, solicitação, mandar férias, ticar opções, como você quer marcar.

Clique em **Preparar e-mail para o chefe** abaixo da faixa. Em **Planejar**, você também pode usar **Preparar e-mail** na linha de um período para abrir a janela com aquele período já marcado. Na janela **Como você quer marcar suas férias?**, tique as opções e leia a explicação ao lado de cada uma. Se ainda estiver escolhendo as datas, gere um pedido de orientação sem selecionar períodos. **Gerar rascunho** monta o assunto e o texto, que você pode editar. Use **Copiar e-mail**, cole no seu e-mail, troque [Nome] pela sua assinatura, preencha o endereço do gestor e revise antes de enviar. Se mudar uma escolha depois de gerar, clique em **Gerar de novo** para atualizar o texto ou em **Manter o meu texto** se já fez o ajuste à mão. A aprovação das datas e o lançamento no ponto continuam em seus próprios passos.

<a id="decimo"></a>

### O que é receber o 13º nas férias?

**Termos de busca** — 13 salário, décimo terceiro, 50%, primeira parcela, antecipação, acerto.

É pedir para receber durante as férias uma parte do 13º que será considerada no acerto do ano. As condições específicas para os Correios, incluindo datas, percentual e cancelamento, estão a confirmar no instrumento aplicável. O painel **Opções e direitos** do ciclo e o e-mail para o chefe anotam a preferência e o período; o Cartinhas aceita o 13º nas férias em um só período por ano. O Cartinhas não consulta a folha nem confirma um pedido.

<a id="adiantar"></a>

### Qual a diferença entre adiantamento de férias, parcelas e adicional de um terço?

**Termos de busca** — adiantamento, devolver, cinco parcelas, um terço constitucional, dinheiro extra.

O adiantamento descrito no plano é um valor opcional com devolução por descontos posteriores, se a regra aplicável permitir. Parcelar divide a devolução em mais meses. O adicional de um terço é uma parcela associada à remuneração das férias, apresentada como informação. O painel **Opções e direitos** anota a escolha e as parcelas, de 1 a 5, com a explicação ao lado. Confirme regras e valores com Gestão de Pessoas.

<a id="sem-antecipacoes"></a>

### O que escolher se eu não quiser antecipar nada?

**Termos de busca** — não solicitar antecipações, não quero 13, não quero adiantamento, parcelas.

**Não solicitar antecipações**, no painel **Opções e direitos** e no e-mail para o chefe, marca de uma vez que você não quer o 13º junto das férias nem o adiantamento de férias, e limpa as parcelas. A escolha de vender dias continua como estava.

<a id="celular"></a>

### Posso sincronizar com o celular ou usar a VPS?

**Termos de busca** — celular, pwa, conta, matrícula, login, senha, nuvem, VPS.

O aplicativo com contas e VPS está suspenso no Plano Mestre. A edição para computador usa dados locais e, quando conectado, `cartinhas-dados.json`. As instruções deste manual são para a edição do computador.

## Referências do projeto

A edição está em [index.html](index.html), com instruções no [guia de instalação](instalacao/LEIA-ME.txt) e no [guia do atualizador](atualizacao/LEIA-ME.txt). Depois de revisar uma resposta, rode `node montar-ajuda.cjs` para atualizar o catálogo e monte novamente o HTML do instalador.
