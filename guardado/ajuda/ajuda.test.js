/* Casos de teste da Ajuda, recortados de testes/auditoria.test.js na versão 2.8.0 (07/12/2026).
   Não rodam sozinhos: usam abre(), caso(), clica() e os outros auxiliares daquele arquivo. Para a Ajuda voltar,
   cole este conteúdo de volta antes da linha "// ---------- SAÍDA ----------". */

// ---------- AUXILIARES ----------
function abreAjudaTeste(p){
  const panel=p.d.getElementById('ajudaPainel');
  panel.showModal=()=>{panel.open=true};
  panel.close=()=>{panel.open=false;panel.dispatchEvent(new p.w.Event('close'))};
  p.d.getElementById('btnAjuda').click();
  return panel;
}
const buscaAjudaTeste=(p,t)=>{const input=p.d.getElementById('ajudaBusca');input.value=t;input.dispatchEvent(new p.w.Event('input',{bubbles:true}));return p.T('ajudaResultados')};
const perguntaAjuda=(p,q)=>{buscaAjudaTeste(p,q);const r=p.d.getElementById('ajudaResultados');
  /* a resposta direta vem como ficha (h3); várias opções vêm como lista de títulos para escolher */
  return {tipo:r.dataset.tipo,titulos:[...r.querySelectorAll('h3,.ajuda-topicos button')].map(h=>h.textContent),status:p.T('ajudaStatus')}};
const rapidasAjuda=p=>[...p.d.querySelectorAll('#ajudaResultados .ajuda-rapidas button')].map(b=>b.textContent);
const clicaRapida=(p,t)=>{const b=[...p.d.querySelectorAll('#ajudaResultados .ajuda-rapidas button')].find(x=>x.textContent===t);if(!b)throw new Error('sem a ação '+t);b.click()};
const fichaAjuda=p=>{const a=p.d.querySelector('#ajudaResultados article.ajuda-ficha');if(!a)return null;
  return {id:a.dataset.id,titulo:a.querySelector('h3').textContent,passos:[...a.querySelectorAll('.ajuda-passos li')].map(x=>x.textContent),
    resultado:(a.querySelector('.ajuda-resultado')||{textContent:''}).textContent,cuidado:(a.querySelector('.ajuda-cuidado')||{textContent:''}).textContent,
    escolhas:[...a.querySelectorAll('.ajuda-escolhas button')].map(b=>b.textContent),ciclo:(a.querySelector('.ajuda-ciclo')||{textContent:''}).textContent,
    fonte:[...a.querySelectorAll('.ajuda-fonte p')].map(x=>x.textContent).join(' / '),links:[...a.querySelectorAll('.ajuda-fonte a')].map(x=>x.href),
    atalhos:[...a.querySelectorAll('.ajuda-atalhos button')].map(b=>b.textContent),tag:a.querySelector('.ajuda-assunto').textContent}};
const escolhe=(p,rotulo)=>{const b=[...p.d.querySelectorAll('#ajudaResultados .ajuda-escolhas button')].find(x=>x.textContent===rotulo);if(!b)throw new Error('sem a escolha '+rotulo);b.click()};
// ---------- BUSCA DA AJUDA (repasse do Codex de 04/12/2026): resposta direta, opções ou "não encontrei" ----------
// ---------- MODAL DA AJUDA: FILTRO, AÇÕES RÁPIDAS E VERIFICADORES SOMENTE LEITURA (04/12/2026) ----------
// ---------- CENTRAL DA AJUDA (07/12/2026): Como usar e Normas, passos, escolhas, atalhos que só navegam ----------

// ---------- CASOS ----------
caso('Ajuda','Busca local aceita variação de acento, desambigua abono e trata termos desconhecidos',()=>{const p=abre();const panel=abreAjudaTeste(p);
  const foco=p.d.activeElement===p.d.getElementById('ajudaBusca');
  const sumiu=buscaAjudaTeste(p,'MEU SALDO SUMIU!').includes('Meu saldo ou meus meses sumiram');
  const abono=buscaAjudaTeste(p,'abono');
  const ambigua=abono.includes('Como preencher o abono de um dia?')&&abono.includes('O que é vender dias de férias?');
  const desconhecida=buscaAjudaTeste(p,'xyzabcknn')===''&&p.T('ajudaStatus').includes('Não encontrei uma orientação do Cartinhas');
  panel.close();
  const voltou=p.d.activeElement===p.d.getElementById('btnAjuda');
  return {ok:foco&&sumiu&&ambigua&&desconhecida&&voltou,obs:'foco '+foco+' · saldo '+sumiu+' · abono '+ambigua+' · nenhum resultado '+desconhecida+' · retorno '+voltou}});

caso('Ajuda','O atalho de importação funciona também a partir de Férias',()=>{const p=abre();p.d.getElementById('btnFerias').click();abreAjudaTeste(p);
  const ferias=p.T('ajudaResultados').includes('Posso começar férias numa data?');
  buscaAjudaTeste(p,'importar espelho');p.d.querySelector('#ajudaResultados [data-id="importar-pdf"]')?.click();
  const b=[...p.d.querySelectorAll('#ajudaResultados button')].find(x=>x.textContent==='Ir para a importação');b?.click();
  const alvo=p.d.activeElement===p.d.getElementById('importar');
  return {ok:ferias&&!!b&&alvo&&p.d.getElementById('secFerias').hidden,obs:'sugestões de férias '+ferias+' · atalho '+!!b+' · foco na importação '+alvo}});

caso('Ajuda','Erro de digitação: "gráfco" acha a ajuda do Saldo por dia, "atualisar" acha a de atualizar, e a tela avisa que usou uma palavra parecida',()=>{const p=abre();const panel=abreAjudaTeste(p);
  const g=perguntaAjuda(p,'gráfco'),a=perguntaAjuda(p,'atualisar'),certo=perguntaAjuda(p,'gráfico');panel.close();
  const grafico=g.titulos.length>=1&&g.titulos.length<=3&&/gráfico/.test(g.titulos[0])&&/palavra parecida/.test(g.status);
  const atualizar=a.titulos[0]==='Como atualizar sem perder meus dados?'&&/palavra parecida/.test(a.status);
  const semAviso=/gráfico/.test(certo.titulos[0]||'')&&!/parecida/.test(certo.status);
  return {ok:grafico&&atualizar&&semAviso,obs:`"gráfco": ${g.tipo}, ${g.titulos.join(' | ')} · "atualisar": ${a.titulos[0]} · grafia certa não mostra o aviso: ${semAviso}`}});
caso('Ajuda','"abono" é ambíguo: oferece o abono de horas e a venda de dias nas duas primeiras opções, em Ponto e em Férias, e a área aberta só muda a ordem',()=>{const p=abre();let panel=abreAjudaTeste(p);
  const ponto=perguntaAjuda(p,'abono');panel.close();p.w.cartinhasTeste.fer.abre();panel=abreAjudaTeste(p);const ferias=perguntaAjuda(p,'abono'),errado=perguntaAjuda(p,'abnoo');panel.close();
  const dois=r=>r.tipo==='opcoes'&&r.titulos.length<=3&&r.titulos.slice(0,2).includes(ABONO_DIA)&&r.titulos.slice(0,2).includes(VENDER);
  const ok=dois(ponto)&&dois(ferias)&&ponto.titulos[0]===ABONO_DIA&&ferias.titulos[0]===VENDER&&dois(errado);
  return {ok,obs:`em Ponto: ${ponto.titulos.join(' | ')} · em Férias: ${ferias.titulos.join(' | ')} · "abnoo" também oferece as duas: ${dois(errado)}`}});
caso('Ajuda','"como salvar" e "guardar meu ponto" mostram direto a resposta do arquivo de dados',()=>{const p=abre();const panel=abreAjudaTeste(p);
  const a=perguntaAjuda(p,'como salvar'),b=perguntaAjuda(p,'guardar meu ponto');panel.close();
  const ok=[a,b].every(r=>r.tipo==='direta'&&r.titulos.length===1&&r.titulos[0]===ARQ_DADOS&&/Passo a passo do Cartinhas/.test(r.status));
  return {ok,obs:`"como salvar": ${a.tipo}, ${a.titulos.join(' | ')} · "guardar meu ponto": ${b.tipo}, ${b.titulos.join(' | ')}`}});
caso('Ajuda','Pergunta clara de Ponto responde direto também com a área de Férias aberta: "meu ponto ficou laranja"',()=>{const p=abre();p.w.cartinhasTeste.fer.abre();const panel=abreAjudaTeste(p);
  const r=perguntaAjuda(p,'meu ponto ficou laranja');panel.close();
  return {ok:r.tipo==='direta'&&r.titulos.length===1&&r.titulos[0]==='Por que meu ponto ficou laranja?',obs:`com Férias aberta: ${r.tipo}, ${r.titulos.join(' | ')}`}});
caso('Ajuda','Frase do dia a dia: e-mail para o chefe, esquecer de bater o ponto, não conseguir importar o PDF e perder os dados acham a resposta certa',()=>{const p=abre();const panel=abreAjudaTeste(p);
  const e=perguntaAjuda(p,'quero mandar um e-mail pro chefe sobre férias'),b=perguntaAjuda(p,'esqueci de bater o ponto'),i=perguntaAjuda(p,'nao consigo importar o pdf'),d=perguntaAjuda(p,'perdi meus dados');panel.close();
  const email=e.tipo==='direta'&&e.titulos[0]==='Onde fica “Preparar e-mail para o chefe”?',bater=b.titulos.includes('Como corrigir uma batida ou digitar minhas horas?');
  const importar=i.titulos[0]==='Como importar meu espelho de ponto?',dados=d.tipo==='direta'&&/sumiram/.test(d.titulos[0]||'');
  return {ok:email&&bater&&importar&&dados,obs:`e-mail para o chefe: ${email} · bater o ponto: ${bater} (${b.titulos.length} opções) · importar o PDF: ${importar} · perdi meus dados: ${dados}`}});
caso('Ajuda','Pergunta fora do manual: a Ajuda diz que não encontrou, não mostra resposta e deixa os assuntos à mão',()=>{const p=abre();const panel=abreAjudaTeste(p);
  const fora=['como aciono o seguro do carro?','qual o telefone do rh','receita de bolo','meu carro velho'].map(q=>[q,perguntaAjuda(p,q)]);
  const modos=p.d.querySelectorAll('#ajudaModos button').length;panel.close();
  const ok=fora.every(([,r])=>r.tipo==='nenhuma'&&!r.titulos.length&&/^Não encontrei uma orientação do Cartinhas para isso/.test(r.status))&&modos===2;
  return {ok,obs:fora.map(([q,r])=>`"${q}": ${r.tipo}`).join(' · ')+` · entradas Como usar e Normas: ${modos}`}});
caso('Ajuda','Palavra genérica sozinha não vira resposta direta: "ponto" e "férias" oferecem no máximo três opções',()=>{const p=abre();const panel=abreAjudaTeste(p);
  const a=perguntaAjuda(p,'ponto'),b=perguntaAjuda(p,'férias');panel.close();
  const ok=[a,b].every(r=>r.tipo==='opcoes'&&r.titulos.length>=2&&r.titulos.length<=3&&/mais de um assunto/.test(r.status));
  return {ok,obs:`"ponto": ${a.tipo}, ${a.titulos.length} opções · "férias": ${b.tipo}, ${b.titulos.length} opções`}});

caso('Ajuda','Perguntar pela versão ("qual versão estou usando") leva à resposta que diz onde o número aparece',()=>{const p=abre();const panel=abreAjudaTeste(p);
  const r=perguntaAjuda(p,'qual versão estou usando'),s=perguntaAjuda(p,'saber se atualizou');panel.close();
  const alvo='Como vejo qual versão do Cartinhas estou usando?';
  return {ok:r.titulos[0]===alvo&&s.titulos.includes(alvo),obs:`"qual versão estou usando": ${r.tipo}, ${r.titulos.join(' | ')} · "saber se atualizou": ${s.titulos.join(' | ')}`}});

caso('Ajuda','Campo vazio mostra quatro ações rápidas da área aberta e as entradas Como usar e Normas; em Como usar, a área aberta fica destacada; o campo pergunta o que a pessoa quer fazer ou entender',()=>{const p=abre();let panel=abreAjudaTeste(p);
  const modos=[...p.d.querySelectorAll('#ajudaModos button')].map(b=>b.textContent).join('|'),escondidos=p.d.getElementById('ajudaGrupos').hidden;
  const ponto=rapidasAjuda(p);p.d.querySelector('#ajudaModos [data-modo=uso]').click();
  const destaque=[...p.d.querySelectorAll('#ajudaGrupos button.atual')].map(b=>b.textContent).join(),pressionado=p.d.querySelectorAll('#ajudaGrupos button[aria-pressed=true]').length;
  const rotulo=p.d.querySelector('label[for=ajudaBusca]').firstChild.textContent.trim(),dica=p.d.getElementById('ajudaBusca').placeholder;panel.close();
  p.w.cartinhasTeste.fer.abre();panel=abreAjudaTeste(p);const ferias=rapidasAjuda(p);p.d.querySelector('#ajudaModos [data-modo=uso]').click();const destaqueF=[...p.d.querySelectorAll('#ajudaGrupos button.atual')].map(b=>b.textContent).join();panel.close();
  const ok=ponto.join('|')==='Entender meu saldo / gráfico|Por que meu ponto ficou laranja?|Falta uma batida ou hora errada|Importar espelho do SRP'
    &&ferias.join('|')==='Posso começar férias numa data?|Como dividir dias ou vender abono?|Preparar e-mail para o chefe|Entender prazos e números das férias'
    &&destaque==='Ponto'&&destaqueF==='Férias'&&pressionado===1&&rotulo==='O que você quer fazer ou entender?'&&/marcar cinco dias/.test(dica)&&modos==='Como usar o Cartinhas|Normas dos Correios'&&escondidos;
  return {ok,obs:`entradas: ${modos} · áreas escondidas no início: ${escondidos} · Ponto: ${ponto.join(' | ')} · Férias: ${ferias.join(' | ')} · destaque ${destaque}/${destaqueF} · campo: "${rotulo}" (${dica})`}});
caso('Ajuda','Ação rápida de cartões mostra as respostas com o assunto à vista e o atalho; "Voltar" devolve as ações rápidas',()=>{const p=abre();const panel=abreAjudaTeste(p);
  clicaRapida(p,'Falta uma batida ou hora errada');const tit=[...p.d.querySelectorAll('#ajudaResultados h3')].map(h=>h.textContent),tags=[...p.d.querySelectorAll('#ajudaResultados .ajuda-assunto')].map(x=>x.textContent);
  clicaRapida.bind(null);p.d.querySelector('#ajudaResultados .ajuda-voltar').click();const volta=rapidasAjuda(p).length===4;
  clicaRapida(p,'Importar espelho do SRP');const at=[...p.d.querySelectorAll('#ajudaResultados button')].some(b=>b.textContent==='Ir para a importação');panel.close();
  const ok=tit.join('|')==='O que significa batida ímpar ou hora inválida?|Como corrigir uma batida ou digitar minhas horas?'&&tags.every(t=>t==='Como usar · Ponto')&&volta&&at;
  return {ok,obs:`cartões: ${tit.join(' | ')} · assunto: ${tags.join(', ')} · voltar: ${volta} · atalho de importação: ${at}`}});
caso('Ajuda','Verificador A (dia de início) usa a regra em uso: com o padrão, quinta e segunda podem; com segunda a quarta escolhida, quinta não pode; véspera de feriado não pode e indica a próxima data livre',()=>{const p=abre('2026-12-04');p.w.cartinhasTeste.fer.abre();let panel=abreAjudaTeste(p);
  clicaRapida(p,'Posso começar férias numa data?');const dia=wd=>{[...p.d.querySelectorAll('.ajuda-semana button')].find(b=>+b.dataset.wd===wd).click();return p.T('ajVRes')};
  const data=d=>{const i=p.d.getElementById('ajVData');i.value=d;i.dispatchEvent(new p.w.Event('change'));return p.T('ajVRes')};
  const qui=dia(4),seg=dia(1),natal=data('2026-12-24');panel.close();
  comPlano(p);const sel=p.d.getElementById('fLeitura');sel.value='estrita';sel.dispatchEvent(new p.w.Event('change',{bubbles:true}));
  panel=abreAjudaTeste(p);clicaRapida(p,'Posso começar férias numa data?');const quiEst=dia(4);panel.close();
  const ok=/^Na próxima quinta, 10\/12\/2026: Sim\./.test(qui)&&/^Na próxima segunda, 07\/12\/2026: Sim\./.test(seg)
    &&/^Não\. Proibido pela CLT .*feriado de 25\/12\/2026.*Próxima data livre: segunda-feira, 28\/12\/2026/.test(natal)&&/^Na próxima quinta, 10\/12\/2026: Não\. Restrição da tabela de férias dos Correios/.test(quiEst);
  return {ok,obs:`quinta: ${qui.slice(0,60)}… · segunda: ${seg.slice(0,60)}… · 24/12: ${natal.slice(0,60)}… ${(/Próxima data livre: [^.]+/.exec(natal)||[''])[0]} · quinta com segunda a quarta escolhida: ${quiEst.slice(0,70)}…`}});
caso('Ajuda','Verificador B (divisão) mostra as combinações que fecham: 30 sem venda → 30, 15 + 15, 14 + 11 + 5; com 10 dias vendidos → 20, 15 + 5, 14 + 6; 18 dias → só de uma vez',()=>{const p=abre();p.w.cartinhasTeste.fer.abre();const panel=abreAjudaTeste(p);
  clicaRapida(p,'Como dividir dias ou vender abono?');const sel=(id,v)=>{const s=p.d.getElementById(id);s.value=v;s.dispatchEvent(new p.w.Event('change'))};
  const lis=()=>[...p.d.querySelectorAll('#ajVBRes li')].map(x=>x.textContent).join(' ; ');
  const sem=lis();sel('ajVVende','sim');const com=lis(),notaCom=p.T('ajVBRes');sel('ajVVende','nao');sel('ajVDir','18');const dezoito=lis();panel.close();
  const ok=sem==='30 dias de uma vez ; 15 + 15 ; 14 + 11 + 5'&&com==='20 dias de uma vez ; 15 + 5 ; 14 + 6'&&dezoito==='18 dias de uma vez'&&/20 dias inteiros/.test(notaCom)&&/no máximo 2 blocos/.test(notaCom);
  return {ok,obs:`30 sem venda: ${sem} · 30 vendendo 10: ${com} · 18: ${dezoito} · lembra o intervalo e o máximo com venda: ${/20 dias inteiros/.test(notaCom)&&/no máximo 2 blocos/.test(notaCom)}`}});
caso('Ajuda','Critérios de aceite da busca: quinta → dia de início com o verificador; laranja → direta; "gráfco … tô devendo" → gráfico; abono → Ponto e Férias; e-mail ao chefe → direta; seguro do carro → "Não encontrei"',()=>{const p=abre();const panel=abreAjudaTeste(p);
  const r1=perguntaAjuda(p,'posso iniciar as ferias numa quinta feira?'),bot=[...p.d.querySelectorAll('#ajudaResultados button')].find(b=>b.textContent==='Testar uma data agora');
  bot&&bot.click();const abriuA=!!p.d.getElementById('ajVData');
  const r2=perguntaAjuda(p,'meu ponto ficou laranja'),r3=perguntaAjuda(p,'o gráfco mostra que tô devendo'),r4=perguntaAjuda(p,'abono');
  const tags4=[...p.d.querySelectorAll('#ajudaResultados .ajuda-topicos button')].map(x=>x.dataset.id);
  const r5=perguntaAjuda(p,'quero mandar um e-mail pro chefe sobre férias'),r6=perguntaAjuda(p,'como aciono o seguro do carro?'),modos=p.d.querySelectorAll('#ajudaModos button').length;panel.close();
  const ok=r1.titulos[0]==='Em que dia da semana posso começar as férias?'&&abriuA&&r2.tipo==='direta'&&r2.titulos[0]==='Por que meu ponto ficou laranja?'
    &&/gráfico|saldo, créditos/.test(r3.titulos[0]||'')&&r4.tipo==='opcoes'&&tags4.includes('abono-ponto')&&tags4.includes('abono-pecuniario')
    &&r5.tipo==='direta'&&/e-mail para o chefe/.test(r5.titulos[0]||'')&&r6.tipo==='nenhuma'&&/^Não encontrei uma orientação do Cartinhas para isso/.test(r6.status)&&modos===2;
  return {ok,obs:`1: ${r1.titulos[0]} (verificador A ${abriuA}) · 2: ${r2.tipo} · 3: ${r3.titulos[0]} · 4: ${r4.tipo} [${tags4.join(', ')}] · 5: ${r5.tipo} · 6: ${r6.tipo}, "${r6.status.slice(0,45)}…"`}});
caso('Ajuda','Sem resposta exata, a frase que cita um assunto mostra os tópicos dele (Ponto com as ações rápidas, Dados com as perguntas); frase fora de tudo diz que não encontrou',()=>{const p=abre();const panel=abreAjudaTeste(p);
  const a=perguntaAjuda(p,'meu carro ponto'),ra=rapidasAjuda(p).length,b=perguntaAjuda(p,'dados desaparceram'),tb=p.d.querySelectorAll('#ajudaResultados .ajuda-topicos button').length,c=perguntaAjuda(p,'receita de bolo');panel.close();
  const ok=a.tipo==='assunto'&&/sobre Ponto, veja as tarefas/.test(a.status)&&ra===4&&b.tipo==='assunto'&&/sobre Dados, veja as tarefas/.test(b.status)&&tb>=5&&c.tipo==='nenhuma';
  return {ok,obs:`"meu carro ponto": ${a.tipo}, ${ra} ações · "dados desaparceram": ${b.tipo}, ${tb} tópicos · "receita de bolo": ${c.tipo}`}});
caso('Ajuda','Nada dentro da Ajuda grava: abrir, filtrar, usar os dois verificadores e os assuntos deixa o navegador, os meses e o plano de férias como estavam, e não agenda gravação no arquivo',()=>{const p=abre('2026-12-04');comPlano(p);p.importa(L(3,11,'08:00 12:00 13:00 17:00'));
  const antes=retratoDados(p);let gravou=0;const ls=p.w.localStorage.setItem.bind(p.w.localStorage);p.w.localStorage.setItem=(k,v)=>{gravou++;return ls(k,v)};
  const panel=abreAjudaTeste(p);clicaRapida(p,'Posso começar férias numa data?');for(const wd of [1,4,5,0])[...p.d.querySelectorAll('.ajuda-semana button')].find(b=>+b.dataset.wd===wd).click();
  const i=p.d.getElementById('ajVData');i.value='2026-12-24';i.dispatchEvent(new p.w.Event('change'));p.d.querySelector('.ajuda-voltar').click();
  clicaRapida(p,'Como dividir dias ou vender abono?');for(const [id,v] of [['ajVDir','24'],['ajVVende','sim'],['ajVDir','30']]){const s=p.d.getElementById(id);s.value=v;s.dispatchEvent(new p.w.Event('change'))}
  for(const q of ['abono','quinta','meu carro ponto','xyz'])buscaAjudaTeste(p,q);for(const b of p.d.querySelectorAll('#ajudaGrupos button'))b.click();panel.close();
  const igual=retratoDados(p)===antes;return {ok:igual&&gravou===0,obs:`dados iguais: ${igual} · gravações no navegador durante a Ajuda: ${gravou}`}});

caso('Ajuda — central','"posso tirar 5 dias de férias?" sem intenção clara oferece "Como marcar no calendário" e "O que a regra permite"; cada escolha abre a ficha certa, com passos ou com fonte e vigência',()=>{
  const p=abre();const panel=abreAjudaTeste(p);const r=perguntaAjuda(p,'posso tirar 5 dias de férias?'),f=fichaAjuda(p);
  escolhe(p,'Como marcar no calendário');const cal=fichaAjuda(p),foco=p.d.activeElement===p.d.querySelector('#ajudaResultados h3');
  p.d.querySelector('#ajudaResultados .ajuda-voltar').click();const volta=fichaAjuda(p);escolhe(p,'O que a regra permite');const nor=fichaAjuda(p);panel.close();
  const ok=r.tipo==='escolha'&&f.escolhas.join('|')==='Como marcar no calendário|O que a regra permite'&&cal.id==='calendario'&&cal.passos.length===4&&/Quantidade de dias/.test(cal.passos[1])
    &&/melhores datas da lista/.test(cal.passos[2])&&/Marcar estes dias/.test(cal.passos[3])&&/Planejado/.test(cal.resultado)&&foco&&volta&&volta.id==='cinco-dias'&&nor.id==='norma-fracionar'&&/art\. 134, § 1º/.test(nor.fonte)
    &&/11\/11\/2017/.test(nor.fonte)&&nor.links.every(l=>l.startsWith('https://www.planalto.gov.br/'))&&nor.tag==='Norma · Férias';
  return {ok,obs:`tipo ${r.tipo} · escolhas: ${f.escolhas.join(' | ')} · calendário: ${cal.passos.length} passos, foco no título ${foco} · voltar à escolha: ${volta&&volta.id} · regra: ${nor.id}, ${nor.fonte.slice(0,80)}…`}});
caso('Ajuda — central','Com intenção clara vai direto: "Como marco cinco dias no Cartinhas?" dá os cliques; "a lei deixa tirar 5 dias?" dá a norma; em Normas dos Correios, "posso tirar 5 dias" já é a regra',()=>{
  const p=abre();const panel=abreAjudaTeste(p);
  const a=perguntaAjuda(p,'Como marco cinco dias no Cartinhas?'),fa=fichaAjuda(p),b=perguntaAjuda(p,'a lei deixa tirar 5 dias de férias?'),fb=fichaAjuda(p);
  p.d.querySelector('#ajudaModos [data-modo=norma]').click();const c=perguntaAjuda(p,'posso tirar 5 dias de férias?'),fc=fichaAjuda(p);
  p.d.querySelector('#ajudaModos [data-modo=uso]').click();const d=perguntaAjuda(p,'posso tirar 5 dias de férias?'),fd=fichaAjuda(p);panel.close();
  const ok=a.tipo==='direta'&&fa.id==='calendario'&&fa.passos.length===4&&b.tipo==='direta'&&fb.id==='norma-fracionar'&&c.tipo==='direta'&&fc.id==='norma-fracionar'&&d.tipo==='direta'&&fd.id==='calendario';
  return {ok,obs:`cinco dias no Cartinhas: ${a.tipo} ${fa.id} · a lei deixa: ${b.tipo} ${fb.id} · em Normas: ${fc.id} · em Como usar: ${fd.id}`}});
caso('Ajuda — central','"Os 12 dias estão marcados, como tirar?" mostra os números das férias (direito informado, livre, períodos com datas) e oferece conferir, corrigir o direito ou apagar um período; apagar mostra o cuidado e os cliques',()=>{
  const p=abre('2026-12-07');p.importa(faltasSRP(24));comPlano(p);p.w.cartinhasTeste.fer.abre();const panel=abreAjudaTeste(p);
  const r=perguntaAjuda(p,'Os 12 dias estão marcados, como tirar?'),f=fichaAjuda(p);escolhe(p,'Quero apagar um período que tem datas');const ap=fichaAjuda(p);
  p.d.querySelector('#ajudaResultados .ajuda-voltar').click();escolhe(p,'Quero entender o número do direito');const di=fichaAjuda(p);panel.close();
  const ok=r.tipo==='escolha'&&/Direito 12 dias \(calculado: 24 faltas\)/.test(f.ciclo)&&/Planejado 0/.test(f.ciclo)&&/Livre para planejar 12/.test(f.ciclo)&&/Períodos com datas: nenhum/.test(f.ciclo)
    &&f.escolhas.length===3&&ap.id==='apagar-periodo'&&/Antes:/.test(ap.cuidado)&&ap.passos.some(x=>/Confirmar: apagar/.test(x))&&/Períodos com datas: nenhum/.test(ap.ciclo)
    &&di.id==='corrigir-direito'&&di.passos.some(x=>/faltas de dia inteiro/.test(x));
  return {ok,obs:`${r.tipo} · período aquisitivo: ${f.ciclo} · escolhas: ${f.escolhas.join(' | ')} · apagar: ${ap.passos.length} passos, cuidado ${!!ap.cuidado} · direito: ${di.passos.length} passos`}});
caso('Ajuda — central','Normas dos Correios lista as regras por área; toda norma tem fonte e vigência; regra interna sem item conferido aparece como "a confirmar"; a lei que ainda não vigora diz isso',()=>{
  const p=abre();const panel=abreAjudaTeste(p);p.d.querySelector('#ajudaModos [data-modo=norma]').click();
  const lista=[...p.d.querySelectorAll('#ajudaResultados .ajuda-topicos button')].map(b=>b.dataset.id),sub=[...p.d.querySelectorAll('#ajudaResultados .ajuda-sub')].map(h=>h.textContent);
  const fichas=lista.map(id=>{p.d.querySelector(`#ajudaResultados [data-id="${id}"]`)?.click();const f=fichaAjuda(p);p.d.querySelector('#ajudaResultados .ajuda-voltar').click();return f});panel.close();
  const todas=fichas.every(f=>f&&/Fonte:/.test(f.fonte)&&/Vigência:/.test(f.fonte)&&f.tag.startsWith('Norma'));
  const interna=fichas.filter(f=>/interna/i.test(f.fonte+f.titulo)||f.id==='norma-banco-horas').every(f=>/a confirmar/i.test(p.w.cartinhasTeste.ajuda.ficha(f.id).resposta+f.fonte));
  const pat=fichas.find(f=>f.id==='norma-paternidade');
  const ok=lista.length>=10&&sub.join()==='Ponto,Férias'&&todas&&interna&&!!pat&&/Ainda não está em vigor/.test(pat.fonte)&&/01\/01\/2027/.test(pat.fonte);
  return {ok,obs:`${lista.length} normas em ${sub.join(' e ')} · todas com fonte e vigência: ${todas} · internas "a confirmar": ${interna} · licença-paternidade: ${pat&&pat.fonte.slice(-110)}`}});
caso('Ajuda — central','Teclado: o campo recebe o foco ao abrir; entradas e escolhas são botões com estado; escolher leva o foco ao título; Voltar devolve; Esc volta ao botão Ajuda; um atalho leva o foco ao controle da tela',()=>{
  const p=abre('2026-12-07');comPlano(p);p.w.cartinhasTeste.fer.abre();const panel=abreAjudaTeste(p);
  const campo=p.d.activeElement===p.d.getElementById('ajudaBusca'),botoes=[...p.d.querySelectorAll('#ajudaModos button')].every(b=>b.type==='button'&&b.hasAttribute('aria-pressed'));
  const uso=p.d.querySelector('#ajudaModos [data-modo=uso]');uso.click();const pressionado=uso.getAttribute('aria-pressed')==='true',areas=!p.d.getElementById('ajudaGrupos').hidden;
  p.d.querySelector('#ajudaResultados [data-id="calendario"]').click();const titulo=p.d.activeElement&&p.d.activeElement.tagName==='H3';
  p.d.querySelector('#ajudaResultados .ajuda-voltar').click();const voltou=!!p.d.querySelector('#ajudaResultados [data-id="calendario"]');
  panel.close();const esc=p.d.activeElement===p.d.getElementById('btnAjuda');
  abreAjudaTeste(p);perguntaAjuda(p,'Como marco cinco dias no Cartinhas?');[...p.d.querySelectorAll('#ajudaResultados .ajuda-atalhos button')].find(b=>b.textContent==='Abrir o calendário').click();
  const cal=!!p.d.activeElement?.closest?.('#fMesCard')&&!panel.open;
  const ok=campo&&botoes&&pressionado&&areas&&titulo&&voltou&&esc&&cal&&panel.getAttribute('aria-labelledby')==='ajudaTitulo'&&p.d.getElementById('ajudaStatus').getAttribute('aria-live')==='polite';
  return {ok,obs:`foco no campo ${campo} · botões com aria-pressed ${botoes} · Como usar pressionado ${pressionado}, áreas à vista ${areas} · foco no título ${titulo} · voltar ${voltou} · Esc ao botão ${esc} · atalho no calendário ${cal}`}});
caso('Ajuda — central','Fora do escopo: a Ajuda diz com honestidade que não tem orientação, sem inventar resposta; pedido que o Cartinhas não atende (senha do SRP, PLR, mandar PDF ao RH) cai em "O que o Cartinhas não faz?"',()=>{
  const p=abre();const panel=abreAjudaTeste(p);
  const fora=['como aciono o seguro do carro?','qual o telefone do RH','receita de bolo','meu carro velho'].map(q=>[q,perguntaAjuda(p,q)]);
  const limites=['esqueci a senha do srp','quanto vou receber de PLR?','como mando o pdf pro rh','como troco minha senha'].map(q=>[q,perguntaAjuda(p,q),fichaAjuda(p)]);panel.close();
  const ok=fora.every(([,r])=>r.tipo==='nenhuma'&&!r.titulos.length&&/Não encontrei uma orientação do Cartinhas para isso/.test(r.status)&&/canal oficial/.test(r.status))
    &&limites.every(([,r,f])=>r.tipo==='direta'&&f&&f.id==='limites');
  return {ok,obs:fora.map(([q,r])=>`"${q}": ${r.tipo}`).join(' · ')+' · '+limites.map(([q,r,f])=>`"${q}": ${f&&f.id}`).join(' · ')}});
caso('Ajuda — central','Atalhos só navegam: todos os atalhos das fichas abrem a tela ou levam o foco a um controle, fecham a Ajuda e não mudam o navegador, os meses nem o plano de férias',()=>{
  const p=abre('2026-12-07');comPlano(p);p.importa(L(3,11,'08:00 12:00 13:00 17:00'));p.d.getElementById('btnPonto').click();p.d.getElementById('btnFerias').click();p.d.getElementById('btnPonto').click();
  const antes=retratoDados(p);let gravou=0;const ls=p.w.localStorage.setItem.bind(p.w.localStorage);p.w.localStorage.setItem=(k,v)=>{gravou++;return ls(k,v)};
  const mapa=p.w.cartinhasTeste.ajuda.atalhos,AT=p.w.cartinhasTeste.ajuda.AT,feitos=new Set(),falhas=[];
  for(const [id,ks] of Object.entries(mapa)){const item=p.w.cartinhasTeste.ajuda.ficha(id);if(!item){falhas.push(id+': sem ficha');continue}
    for(const k of ks){if(AT[k].fica||feitos.has(k))continue;feitos.add(k);
      const panel=abreAjudaTeste(p);perguntaAjuda(p,item.pergunta);const b=[...p.d.querySelectorAll('#ajudaResultados .ajuda-atalhos button')].find(x=>x.textContent===AT[k].rotulo);
      if(!b){falhas.push(id+': sem o botão '+AT[k].rotulo);panel.close();continue}
      b.click();const a=p.d.activeElement;if(panel.open||!a||a===p.d.body||a===p.d.getElementById('btnAjuda'))falhas.push(k+': foco em '+(a&&(a.id||a.tagName)))}}
  p.w.localStorage.setItem=ls;const igual=retratoDados(p)===antes;
  return {ok:igual&&gravou===0&&!falhas.length&&feitos.size>=20,obs:`${feitos.size} atalhos conferidos · dados iguais: ${igual} · gravações: ${gravou}${falhas.length?' · falhas: '+falhas.join('; '):''}`}});
caso('Ajuda — central','O catálogo embutido nasce do manual: as 56 perguntas da 2.3.1 continuam, as fichas de escolha apontam para fichas que existem e o manual ao lado da página tem as mesmas fichas',()=>{
  const p=abre();const cat=JSON.parse(p.d.getElementById('ajudaCatalogo').textContent),ids=new Set(cat.map(x=>x.id));
  const antigas='usar-ajuda instalar atualizar versao-programa falta-botao sem-internet desinstalar importar-pdf colar-texto sem-data outro-titular reimportar trocar-mes grafico-dia editar-batidas batida-faltando feriado-ponto abono-ponto afastamento-laranja apagar saldo credito intervalo dia-fora previsao hora-saida calculo-almoco conferir-srp conectar comparar-arquivo sumiram reconectar conflito backup iniciar-ferias numeros-ciclo ciclos saldo-provisorio historico periodos-sobrepostos calendario iniciar-ferias-dia dica fracionar aprovar avisos-basicos lancar desfazer-lancamento copia-ferias abono-pecuniario contagem email-chefe decimo adiantar sem-antecipacoes celular'.split(' ');
  const faltam=antigas.filter(id=>!ids.has(id)),escolhas=cat.flatMap(x=>(x.escolhas||[]).map(e=>e[1])).filter(id=>!ids.has(id));
  const arq=require('path').join(require('path').dirname(require('path').resolve(ARQ)),'MANUAL-CARTINHAS.md');let manual='sem manual ao lado',bate=true;
  if(fs.existsSync(arq)){const m=(fs.readFileSync(arq,'utf8').match(/^<a id="[\w-]+"><\/a>/gm)||[]).map(x=>x.slice(7,-6));const secoes=new Set(m.filter(id=>ids.has(id)));manual=m.length+' fichas no manual';bate=secoes.size===ids.size}
  return {ok:antigas.length===56&&!faltam.length&&!escolhas.length&&bate&&cat.length>=70,obs:`${cat.length} fichas no catálogo (${cat.filter(x=>x.tipo==='norma').length} normas) · antigas que faltam: ${faltam.join(', ')||'nenhuma'} · escolhas quebradas: ${escolhas.length} · ${manual}, iguais: ${bate}`}});

