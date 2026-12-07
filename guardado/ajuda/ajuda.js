/* O catálogo é gerado do Manual do Cartinhas e incluído no próprio HTML. */
const ajudaRaiz=$('ajudaPainel'),ajudaBusca=$('ajudaBusca');
/* palavras que não dizem o assunto: artigos, pronomes, verbos de apoio e o jeito de falar ("tá", "pra", "cadê") */
const ajudaParar=new Set(('a ao aos as cartinhas com como consigo da das de do dos e ela ele esta estou eu faco fazer ficou gostaria isso me meu meus minha minhas na nao nas no nos o os para por porque posso pra preciso pro qual que queria quero se sobre tem tenho um uma voce '
  +'aqui ai ainda agora la ja so tambem entao quando onde cada tudo nada algo coisa vez vezes ta to tava vc voces ne eh mas ou nem ate essa esse esses essas este estes aquele aquela dele dela deles seu sua seus suas num numa nuns pelo pela pelos pelas tinha ter tendo foi fui era ser sao sou vai vou ir quer querer sem mesmo muito muita pouco mais menos bem assim uns umas cade dizendo fala falando diz dizer aparece aparecendo tipo meio ficar fica quem pode dar deu').split(' '));
/* poucos sinônimos do dia a dia, tirados de perguntas que ficavam sem resposta */
const ajudaSinonimos={salvar:['guardar','gravar'],guardar:['salvar','gravar'],gravar:['salvar','guardar'],chefe:['gestor'],gestor:['chefe'],
  email:['mail'],mail:['email'],mandar:['enviar'],enviar:['mandar'],pc:['computador'],computador:['pc'],bater:['batida'],bati:['batida'],tiro:['tirar'],tirei:['tirar'],sumiu:['sumir'],iniciar:['começar'],comecar:['iniciar'],dividir:['fracionar'],peco:['pedir'],pedi:['pedir'],desmarcar:['apagar'],eliminar:['apagar'],excluir:['apagar']};
/* raiz simples: sem o plural, sem a terminação de verbo e sem a vogal final, para "apaguei" achar "apagar",
   "aprovou" achar "aprovado" e "batidas erradas" achar "batida errada". "Feriado" fica de fora, para não virar "férias". */
const raizAjuda=p=>{if(/^feriados?$/.test(p))return 'feriado';let r=p;
  if(r.length>4&&/[rsz]es$/.test(r))r=r.slice(0,-2);else if(r.length>3&&r.endsWith('s'))r=r.slice(0,-1);
  const m=/^(.{3,}?)(ando|endo|indo|aram|eram|iram|ados|adas|idos|idas|ado|ada|ido|ida|ei|ou|ar|er|ir|am)$/.exec(r);if(m)r=m[1];
  if(r.length>4&&/[aoe]$/.test(r))r=r.slice(0,-1);
  return r.replace(/gu$/,'g').replace(/qu$/,'c')};
const textoAjuda=s=>s.replace(/\b1\s*\/\s*3\b/g,' um terço ').replace(/\b13o\b/gi,'13').replace(/[ºª°]/g,' ').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const partesAjuda=s=>[...new Set(textoAjuda(s).split(' ').filter(p=>p&&!ajudaParar.has(p)))];
const raizesAjuda=s=>new Set(partesAjuda(s).map(raizAjuda));
const ajudaCatalogo=JSON.parse($('ajudaCatalogo').textContent).map(item=>({
  ...item,
  chaves:[item.pergunta,...item.termos].map(textoAjuda),
  palavras:raizesAjuda([item.pergunta,...item.termos].join(' ')),
  titulo:raizesAjuda(item.pergunta)
}));
/* palavra rara no manual pesa mais que palavra que aparece em muitas perguntas ("ponto", "férias") */
const ajudaFreq=new Map();for(const it of ajudaCatalogo)for(const p of it.palavras)ajudaFreq.set(p,(ajudaFreq.get(p)||0)+1);
const ajudaPeso=p=>1+Math.log(ajudaCatalogo.length/ajudaFreq.get(p)),ajudaPesoMax=1+Math.log(ajudaCatalogo.length);
/* grafia parecida: uma letra a mais, a menos, duas vizinhas invertidas ou, em palavra de 5 letras ou mais, uma trocada */
function quaseIgual(a,b){const la=a.length,lb=b.length;if(a===b||Math.abs(la-lb)>1)return false;
  let i=0;while(i<la&&i<lb&&a[i]===b[i])i++;
  if(la===lb)return (la>=5&&a.slice(i+1)===b.slice(i+1))||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
  return la>lb?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1)}
/* devolve {tipo:'direta'|'opcoes'|'nenhuma',itens,aproximada}. A área aberta (Ponto ou Férias) só desempata. */
function buscaAjuda(entrada,area,modo){
  const consulta=textoAjuda(entrada),partes=partesAjuda(entrada),nada={tipo:'nenhuma',itens:[],aproximada:false};
  if(!partes.length)return nada;
  /* cada palavra da pergunta vale pelo que existe no manual: ela mesma, um sinônimo (0,7) ou, só quando ela não
     existe no manual e tem 4 letras ou mais, uma palavra de grafia parecida (0,6). Sem nada disso, conta contra. */
  const alvos=partes.map(p=>{const r=raizAjuda(p),cand=[];
    if(ajudaFreq.has(r))cand.push([r,1,false]);
    for(const s of (ajudaSinonimos[p]||[]).map(raizAjuda))if(ajudaFreq.has(s))cand.push([s,.7,false]);
    if(!cand.length&&p.length>=4&&r.length>=4&&!/\d/.test(p))for(const w of ajudaFreq.keys())if(w.length>=4&&quaseIgual(r,w))cand.push([w,.6,true]);
    return {cand,peso:cand.length?Math.max(...cand.map(([c,f])=>f*ajudaPeso(c))):ajudaPesoMax}});
  const total=alvos.reduce((s,a)=>s+a.peso,0),n=alvos.length;
  /* a pergunta reescrita com as palavras corrigidas, para a frase exata também valer depois de um erro de digitação */
  const corrigida=alvos.some(a=>a.cand.length&&a.cand[0][2])?alvos.map((a,i)=>a.cand.length&&a.cand[0][2]?a.cand[0][0]:raizAjuda(partes[i])).join(' '):'';
  const intencao=modo||intencaoAjuda(entrada);
  const lista=ajudaCatalogo.filter(item=>!modo||item.tipo===modo).map(item=>{let pontos=0,cru=0,aprox=false;
    for(const a of alvos){let m=0,ap=false,q='';for(const [c,f,x] of a.cand)if(item.palavras.has(c)&&f*ajudaPeso(c)>m){m=f*ajudaPeso(c);ap=x;q=c}
      if(!m)continue;cru+=m;pontos+=m*(item.titulo.has(q)?1.15:1);if(ap)aprox=true}
    const exato=item.chaves.includes(consulta)||(!!corrigida&&item.chaves.some(ch=>[...raizesAjuda(ch)].join(' ')===corrigida));
    const expressao=!exato&&item.chaves.some(chave=>chave.includes(consulta)||consulta.includes(chave)&&chave.includes(' '));
    /* a área aberta só desempata; a intenção clara (uso ou norma) favorece fichas desse tipo */
    const nota=(pontos+(exato?3*ajudaPesoMax:expressao?ajudaPesoMax:0))*(item.grupo===area?1.03:1)*(intencao&&!item.escolhas&&item.tipo===intencao?1.25:1),cobre=cru/total;
    /* evidência para responder: a frase exata; ou as palavras certas somarem metade do peso da pergunta (três quartos,
       em pergunta de até duas palavras); ou 40% do peso, quando a pergunta contém um termo inteiro do manual.
       Palavra que o manual não tem conta contra: é ela que faz a Ajuda calar numa pergunta de outro assunto. */
    const serve=exato||(n<=2?cobre>=.75:cobre>=.5)||(expressao&&cobre>=.4);
    return {item,nota,exato,aprox,serve}}).filter(x=>x.serve&&x.nota>0).sort((a,b)=>b.nota-a.nota);
  if(!lista.length)return nada;
  /* ficha que pergunta o sentido ("posso tirar cinco dias?"): com a intenção clara e um só destino desse tipo, vai direto */
  if(intencao&&lista[0].item.escolhas){const alvos=lista[0].item.escolhas.map(([,id])=>ajudaCatalogo.find(x=>x.id===id)).filter(x=>x&&x.tipo===intencao);
    if(alvos.length===1)return {tipo:'direta',itens:alvos,aproximada:lista[0].aprox}}
  const [a,b]=lista,direta=!b||(a.exato&&!b.exato)||(!b.exato&&a.nota>=1.4*b.nota);
  const itens=direta?[a]:lista.filter(x=>x.nota>=.5*a.nota).slice(0,3);
  return {tipo:direta?'direta':'opcoes',itens:itens.map(x=>x.item),aproximada:itens.some(x=>x.aprox)}}
/* Intenção da pergunta: "uso" (como fazer no Cartinhas), "norma" (o que a regra diz) ou "" (não dá para saber).
   "posso" e "pode" sozinhos não decidem: "posso tirar cinco dias?" serve para os dois sentidos. */
const intencaoAjuda=s=>{const t=textoAjuda(s);
  const norma=/\b(regras?|leis?|clt|normas?|manpes|permitid[oa]s?|permite|legal|legalmente|proibid[oa]s?|vedad[oa]s?|obrigatori[oa]s?|artigo|tenho direito|direito a)\b/.test(t);
  const uso=/\b(como (eu )?(marco|marcar|faco|fazer|tiro|apago|apagar|desmarco|coloco|lanco|escolho|abro|vejo|importo|corrijo|mudo|troco|seleciono|uso)|onde|clico|clicar|botao|tela|aba|no cartinhas|pelo cartinhas)\b/.test(t);
  return norma&&!uso?'norma':uso&&!norma?'uso':''};
/* Atalhos das fichas: só abrem a tela, abrem uma seção recolhida ou levam o foco ao controle. Nada aqui grava:
   qualquer mudança acontece depois, pelos controles usuais do Cartinhas. "fica" abre um verificador dentro da Ajuda. */
const focaEl=el=>{if(!el)return false;if(!el.matches('button,input,select,textarea,summary,a[href],[tabindex]'))el.setAttribute('tabindex','-1');
  el.focus({preventScroll:true});el.scrollIntoView?.({block:'center'});return true};
const vaiPonto=alvo=>()=>{if(modoFerias)fechaFerias();focaEl(typeof alvo==='function'?alvo():$(alvo))};
const cicloVisivel=()=>document.querySelector('#fPainel-planejar [data-ciclo]:not([hidden])');
const vaiFerias=(aba,alvo)=>()=>{if(!modoFerias)abreFerias();if(!(ferias&&ferias.admissao)){focaEl($('fAdm')||$('btnFerias'));return}
  abreAbaFerias(aba);if(!alvo||!focaEl(alvo()))$('fAba-'+aba)?.focus()};
const abreSecao=(det,campo)=>()=>{const c=cicloVisivel(),d=c&&c.querySelector(`details[data-fdet^="${det}"]`);if(!d)return null;d.open=true;return d.querySelector(campo)||d.querySelector('summary')};
const AT={
  importar:{rotulo:'Ir para a importação',faz:()=>{if(modoFerias)fechaFerias();mostraImportacao()}},
  tabela:{rotulo:'Ir para a tabela do mês',faz:vaiPonto(()=>document.querySelector('#tb input.t,#tb input'))},
  abono:{rotulo:'Ir para a coluna Abono',faz:vaiPonto(()=>document.querySelector('#tb input.ab'))},
  tipo:{rotulo:'Ir para a coluna Tipo',faz:vaiPonto(()=>document.querySelector('#tb select'))},
  saldo:{rotulo:'Mostrar o saldo do mês',faz:vaiPonto('readBox')},
  grafico:{rotulo:'Ir para Saldo por dia',faz:vaiPonto(()=>document.querySelector('#bars button[aria-pressed=true]')||document.querySelector('#bars button'))},
  mes:{rotulo:'Ir para a lista Mês',faz:vaiPonto('mesSel')},
  calc:{rotulo:'Ir para o Cálculo do dia',faz:vaiPonto('cE1')},
  prev:{rotulo:'Mostrar Até o fim do mês',faz:vaiPonto('prev')},
  arquivo:{rotulo:'Mostrar o aviso de gravação',faz:vaiPonto(()=>$('nuvem').querySelector('button')||$('nuvem'))},
  versao:{rotulo:'Mostrar a versão no rodapé',faz:vaiPonto('versaoTxt')},
  ferias:{rotulo:'Abrir Férias',faz:()=>{if(!modoFerias)abreFerias();focaEl($('fAdm')||$('fFoco')||$('btnFerias'))}},
  digita:{rotulo:'Ir para Quantidade de dias',faz:vaiFerias('planejar',()=>$('fDigIni'))},
  ouro:{rotulo:'Ir para a Dica de Ouro',faz:vaiFerias('planejar',()=>$('fOuroCalc')||$('fOuro'))},
  calendario:{rotulo:'Abrir o calendário',faz:vaiFerias('planejar',()=>{mostraCalendario();return document.activeElement.closest?.('#fMesCard')?document.activeElement:null})},
  numeros:{rotulo:'Mostrar os números das férias',faz:vaiFerias('planejar',()=>cicloVisivel()?.querySelector('.fnums'))},
  periodos:{rotulo:'Mostrar Períodos de férias',faz:vaiFerias('planejar',()=>[...(cicloVisivel()?.querySelectorAll('h4')||[])].find(h=>h.textContent==='Períodos de férias'))},
  direito:{rotulo:'Abrir Direito, abono e fracionamento',faz:vaiFerias('planejar',abreSecao('direito-','select[data-fc=direito]'))},
  vende:{rotulo:'Abrir Dias vendidos (abono)',faz:vaiFerias('planejar',abreSecao('direito-','select[data-fc=abono]'))},
  concorda:{rotulo:'Abrir a concordância para dividir',faz:vaiFerias('planejar',abreSecao('direito-','input[data-fc=concorda]'))},
  provisorio:{rotulo:'Abrir Saldo provisório',faz:vaiFerias('planejar',abreSecao('saldo-','summary'))},
  dicas:{rotulo:'Abrir as dicas',faz:vaiFerias('planejar',()=>{const d=document.querySelector('details[data-fdet=dicas]');if(!d)return null;d.open=true;return d.querySelector('summary')})},
  historico:{rotulo:'Abrir Histórico',faz:vaiFerias('historico')},
  config:{rotulo:'Abrir Configurações e cópia',faz:vaiFerias('config')},
  email:{rotulo:'Abrir o e-mail para o chefe',faz:()=>{if(!modoFerias)abreFerias();if(ferias&&ferias.admissao)abreEmail();else focaEl($('fAdm')||$('btnFerias'))}},
  verifA:{rotulo:'Testar uma data agora',fica:'A'},
  verifB:{rotulo:'Simular a divisão',fica:'B'},
  verifBV:{rotulo:'Simular a divisão com venda',fica:'B'},
};
const ajudaAtalhos={
  'versao-programa':['versao'],'importar-pdf':['importar'],'colar-texto':['importar'],'sem-data':['importar'],'reimportar':['importar'],
  'trocar-mes':['mes'],'grafico-dia':['grafico'],'editar-batidas':['tabela'],'batida-faltando':['tabela'],'feriado-ponto':['tipo'],'abono-ponto':['abono'],
  'afastamento-laranja':['tabela'],'saldo':['saldo'],'credito':['saldo'],'conferir-srp':['saldo'],'previsao':['prev'],'hora-saida':['calc'],'calculo-almoco':['calc'],
  'conectar':['arquivo'],'reconectar':['arquivo'],'sumiram':['arquivo','mes'],
  'iniciar-ferias':['ferias'],'numeros-ciclo':['numeros'],'tirar-dias-marcados':['numeros'],'corrigir-direito':['direito'],'saldo-provisorio':['provisorio'],
  'ciclos':['config'],'historico':['historico'],'periodos-sobrepostos':['historico'],'calendario':['digita','calendario'],'apagar-periodo':['periodos'],
  'iniciar-ferias-dia':['verifA','config'],'dica':['dicas'],'fracionar':['verifB','concorda'],'aprovar':['periodos'],'avisos-basicos':['numeros'],
  'lancar':['historico'],'desfazer-lancamento':['historico'],'copia-ferias':['config'],'abono-pecuniario':['verifBV','vende'],'contagem':['config'],
  'melhores-datas':['digita'],'dica-de-ouro':['ouro'],'email-chefe':['email'],'norma-inicio':['verifA'],'norma-fracionar':['verifB'],'norma-abono':['verifBV'],'norma-direito-faltas':['direito'],'norma-concessivo':['numeros'],
};
/* ações rápidas: aparecem com o campo vazio, conforme a área aberta */
const ajudaRapidas={
  'Férias':[{t:'Posso começar férias numa data?',v:'A'},{t:'Como dividir dias ou vender abono?',v:'B'},
    {t:'Preparar e-mail para o chefe',ids:['email-chefe']},{t:'Entender prazos e números das férias',ids:['numeros-ciclo','contagem']}],
  'Ponto':[{t:'Entender meu saldo / gráfico',ids:['grafico-dia','saldo']},{t:'Por que meu ponto ficou laranja?',ids:['afastamento-laranja']},
    {t:'Falta uma batida ou hora errada',ids:['batida-faltando','editar-batidas']},{t:'Importar espelho do SRP',ids:['importar-pdf']}]
};
/* palavras que dizem o assunto: sem resposta, a Ajuda mostra as tarefas dele junto com o aviso honesto */
const ajudaAssuntos={ferias:'Férias',feria:'Férias',populis:'Férias',ponto:'Ponto',pdf:'Ponto',srp:'Ponto',espelho:'Ponto',dados:'Dados',json:'Dados',instalacao:'Instalação',instalar:'Instalação'};
const assuntoDaFrase=s=>{for(const p of textoAjuda(s).split(' '))if(ajudaAssuntos[p])return ajudaAssuntos[p];return ''};
const AREAS_AJUDA=['Ponto','Férias','Dados','Instalação'];
const ajudaGrupoNomes=[...AREAS_AJUDA,'Todas'];
let ajudaModo='',ajudaGrupo='',ajudaFoco=null,ajudaVista=null,ajudaFocarTitulo=false;
for(const grupo of ajudaGrupoNomes){
  const b=document.createElement('button');
  b.type='button';b.dataset.grupo=grupo;b.textContent=grupo;b.setAttribute('aria-pressed','false');
  $('ajudaGrupos').append(b);
}
const areaAjuda=()=>modoFerias?'Férias':'Ponto';
const cartaoPorId=id=>ajudaCatalogo.find(item=>item.id===id);
/* números do ciclo em foco, só para leitura: as mesmas funções que o cartão do ciclo usa */
function resumoCicloAjuda(){
  try{if(!ferias||!ferias.admissao)return 'Para ver os números das suas férias, abra Férias e informe a data de admissão.';
    const cs=ciclosAgora(),c=fCicloFoco(cs);if(!c)return '';
    const d=dadosCiclo(c,false),s=fSaldo(c,d,null,todayISO),pers=(d.periodos||[]).slice().sort((a,b)=>a.ini<b.ini?-1:1);
    const lista=pers.length?pers.map(p=>`${br(p.ini)} a ${br(p.fim)} (${ESTADO_TXT[p.estado]||p.estado})`).join('; '):'nenhum';
    return `Agora, no ${nomeCiclo(c)}: Direito ${s.direito} dias (calculado: ${s.faltas} ${s.faltas===1?'falta':'faltas'}) · Planejado ${s.planejado} · Aprovado ${s.aprovado} · Usufruído ${s.usufruido} · Livre para planejar ${s.livre}. Períodos com datas: ${lista}.`}
  catch(e){return ''}}
const AJUDA_CICLO=new Set(['numeros-ciclo','tirar-dias-marcados','corrigir-direito','apagar-periodo']);
/* abrir uma ficha guarda de onde a pessoa veio: a pergunta digitada ou a lista, para o Voltar devolver */
function abreFicha(id){const q=ajudaBusca.value.trim();ajudaVista={tipo:'cartoes',titulo:'',ids:[id],volta:q?{tipo:'busca',texto:q}:ajudaVista};ajudaBusca.value='';ajudaFocarTitulo=true;mostraAjuda()}
function cartaoAjuda(item){
  const card=document.createElement('article'),tag=document.createElement('span'),h=document.createElement('h3');
  card.className='ajuda-ficha';card.dataset.id=item.id;
  tag.className='ajuda-assunto';tag.textContent=(item.tipo==='norma'?'Norma · ':'Como usar · ')+item.grupo;
  h.textContent=item.pergunta;h.tabIndex=-1;card.append(tag,h);
  const p=(cls,txt,rot)=>{const e=document.createElement('p');e.className=cls;if(rot){const b=document.createElement('b');b.textContent=rot+' ';e.append(b)}e.append(txt);card.append(e);return e};
  if(item.cuidado)p('ajuda-cuidado',item.cuidado,'Antes:');
  if(item.passos){const ol=document.createElement('ol');ol.className='ajuda-passos';for(const s of item.passos){const li=document.createElement('li');li.textContent=s;ol.append(li)}card.append(ol)}
  if(item.resultado)p('ajuda-resultado',item.resultado,'Resultado esperado:');
  if(item.resposta){if(item.passos){const det=document.createElement('details'),sum=document.createElement('summary'),q=document.createElement('p');
      det.className='ajuda-mais';sum.textContent='Mais detalhes';q.textContent=item.resposta;det.append(sum,q);card.append(det)}
    else p('ajuda-texto',item.resposta)}
  if(AJUDA_CICLO.has(item.id)){const t=resumoCicloAjuda();if(t)p('ajuda-ciclo',t)}
  if(item.escolhas){const box=document.createElement('div');box.className='ajuda-escolhas';box.setAttribute('role','group');box.setAttribute('aria-label','Escolha o que você quer');
    for(const [rot,alvo] of item.escolhas){const b=document.createElement('button');b.type='button';b.textContent=rot;b.dataset.escolha=alvo;b.addEventListener('click',()=>abreFicha(alvo));box.append(b)}
    card.append(box)}
  if(item.fonte){const f=document.createElement('div');f.className='ajuda-fonte';
    for(const fo of item.fonte){const e=document.createElement('p');const b=document.createElement('b');b.textContent='Fonte: ';e.append(b,fo.texto);
      if(fo.url){const a=document.createElement('a');a.href=fo.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='abrir o texto oficial';e.append(' · ',a)}f.append(e)}
    if(item.vigencia){const e=document.createElement('p');const b=document.createElement('b');b.textContent='Vigência: ';e.append(b,item.vigencia);f.append(e)}
    card.append(f)}
  const ats=(ajudaAtalhos[item.id]||[]).map(k=>AT[k]).filter(Boolean);
  if(ats.length){const box=document.createElement('div');box.className='ajuda-atalhos';
    for(const at of ats){const b=document.createElement('button');b.type='button';b.textContent=at.rotulo;
      b.addEventListener('click',()=>{if(at.fica){ajudaVista={tipo:'verif',qual:at.fica,volta:ajudaVista};ajudaBusca.value='';mostraAjuda();focaVerificador()}else{ajudaFoco=at.faz;ajudaRaiz.close()}});
      box.append(b)}card.append(box)}
  return card}
function botoesRapidos(area){
  const box=document.createElement('div');box.className='ajuda-rapidas';
  for(const a of ajudaRapidas[area]||[]){const b=document.createElement('button');b.type='button';b.textContent=a.t;
    b.addEventListener('click',()=>{ajudaVista=a.v?{tipo:'verif',qual:a.v}:{tipo:'cartoes',titulo:a.t,ids:a.ids};ajudaBusca.value='';ajudaFocarTitulo=!a.v;mostraAjuda();if(a.v)focaVerificador()});
    box.append(b)}
  return box}
function listaTitulos(itens){
  const box=document.createElement('div');box.className='ajuda-topicos';
  for(const item of itens){const b=document.createElement('button');b.type='button';b.textContent=item.pergunta;b.dataset.id=item.id;
    b.addEventListener('click',()=>abreFicha(item.id));box.append(b)}
  return box}
const topicosDoAssunto=grupo=>listaTitulos(ajudaCatalogo.filter(x=>x.grupo===grupo&&x.tipo==='uso'));
function voltarAjuda(){const b=document.createElement('button');b.type='button';b.className='ajuda-voltar';
  const v=ajudaVista&&ajudaVista.volta;b.textContent=v?'← Voltar':ajudaModo==='uso'?'← Como usar o Cartinhas':ajudaModo==='norma'?'← Normas dos Correios':'← Início da Ajuda';
  b.addEventListener('click',()=>{if(v&&v.tipo==='busca'){ajudaVista=null;ajudaBusca.value=v.texto}else ajudaVista=v||null;mostraAjuda();ajudaBusca.focus()});return b}

/* ---- Verificador A: a regra do dia de início, a mesma do calendário de férias (fInicio0), com a configuração da pessoa ---- */
function verificaInicio(d){
  if(!dataOk(d))return {ok:null,txt:'Escolha uma data.'};
  const ctx=fContexto(),r=fInicio0(d,ctx),dia=NOMES_DIA[fWd(d)];
  if(d<=todayISO)return {ok:false,txt:`${br(d)} já passou. Escolha uma data a partir de amanhã.`};
  if(r.ok)return {ok:true,txt:`Sim. ${cap(dia)}, ${br(d)}, pode ser o início das férias com o seu calendário atual.`};
  let prox=null;for(let i=0,x=fSoma(d,1);i<90;i++,x=fSoma(x,1))if(fInicio0(x,ctx).ok){prox=x;break}
  return {ok:false,txt:`Não. ${r.msg}`+(prox?` Próxima data livre: ${NOMES_DIA[fWd(prox)]}, ${br(prox)}.`:'')}}
const proximoDiaDaSemana=wd=>{let x=fSoma(todayISO,1);for(let i=0;i<7&&fWd(x)!==wd;i++)x=fSoma(x,1);return x};
function verificadorA(){
  const P=fParam(),regra=P.leituraInicio==='clt'?'segunda a quinta, pela CLT e pelo MANPES':'segunda a quarta, a leitura mais restrita que você escolheu';
  const s=document.createElement('section');s.className='ajuda-verif';s.setAttribute('aria-labelledby','ajVA');
  s.innerHTML=`<h3 id="ajVA">Posso começar férias nesta data?</h3>
<p class="msg">Confere só a regra do dia de início, com o seu calendário de férias (regra em uso: ${esc(regra)}). Não marca nada.</p>
<label for="ajVData">Data de início<input type="date" id="ajVData" min="${fSoma(todayISO,1)}"></label>
<div class="ajuda-semana" role="group" aria-label="Ou escolha o dia da semana">${[1,2,3,4,5,6,0].map(w=>`<button type="button" data-wd="${w}">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'][w]}</button>`).join('')}</div>
<p class="ajuda-res" id="ajVRes" aria-live="polite"></p>`;
  const res=s.querySelector('#ajVRes'),mostra=(d,prefixo)=>{const r=verificaInicio(d);res.className='ajuda-res'+(r.ok===true?' sim':r.ok===false?' nao':'');
    res.textContent=(prefixo||'')+r.txt;
    if(r.ok===false&&d>todayISO){const b=document.createElement('button');b.type='button';b.textContent='Conferir o calendário em Configurações e cópia';
      b.addEventListener('click',()=>{ajudaFoco=()=>{if(!modoFerias)abreFerias();if(ferias&&ferias.admissao)abreAbaFerias('config',true);else ($('fAdm')||$('btnFerias')).focus()};ajudaRaiz.close()});
      res.append(' ',b)}};
  s.querySelector('#ajVData').addEventListener('change',e=>mostra(e.target.value));
  s.querySelector('.ajuda-semana').addEventListener('click',e=>{const b=e.target.closest('button[data-wd]');if(!b)return;
    const d=proximoDiaDaSemana(+b.dataset.wd);s.querySelector('#ajVData').value=d;
    mostra(d,`Na próxima ${NOMES_DIA[fWd(d)].split('-')[0]}, ${br(d)}: `)});
  return s}

/* ---- Verificador B: as divisões que fecham, com as regras de fracionamento (fCombinacao) ---- */
function divisoesFerias(direito,vende){
  const P=FERIAS_PARAM,vend=vende?Math.floor(direito*P.abonoFracao+1e-9):0,total=direito-vend;
  const max=vende?Math.min(P.maxPeriodos,P.maxPeriodosComAbono||P.maxPeriodos):P.maxPeriodos,ops=[[total]];
  if(fPodeFracionar(total)){
    const dois=[[total-P.minDemais,P.minDemais],[Math.max(P.minMaior,Math.ceil(total/2)),total-Math.max(P.minMaior,Math.ceil(total/2))]];
    if(max>=3&&total>=P.minMaior+2*P.minDemais){ops.push(dois[1]);ops.push([P.minMaior,total-P.minMaior-P.minDemais,P.minDemais].sort((a,b)=>b-a))}
    else for(const o of dois)if(!ops.some(x=>x.join()===o.join()))ops.push(o)}
  return {vend,total,max,ops:ops.filter(o=>o.length===1||fCombinacao(o,true,max).ok)}}
function verificadorB(){
  const P=FERIAS_PARAM,s=document.createElement('section');s.className='ajuda-verif';s.setAttribute('aria-labelledby','ajVB');
  s.innerHTML=`<h3 id="ajVB">Como posso dividir meus dias de férias?</h3>
<p class="msg">Simulação com as regras de fracionamento. Não marca nada: as datas você escolhe no calendário da aba Férias.</p>
<div class="ajuda-campos"><label for="ajVDir">Dias de direito<select id="ajVDir">${[30,24,18,12].map(v=>`<option value="${v}">${v} dias</option>`).join('')}</select></label>
<label for="ajVVende">Vai vender dias (abono)?<select id="ajVVende"><option value="nao">Não</option><option value="sim">Sim</option></select></label></div>
<div class="ajuda-res" id="ajVBRes" aria-live="polite"></div>`;
  const conta=()=>{const dir=+s.querySelector('#ajVDir').value,vende=s.querySelector('#ajVVende').value==='sim',r=divisoesFerias(dir,vende);
    s.querySelector('#ajVVende').options[1].textContent=`Sim, ${Math.floor(dir*P.abonoFracao+1e-9)} dias`;
    const lis=r.ops.map(o=>`<li><b>${o.length===1?o[0]+' dias de uma vez':o.join(' + ')}</b></li>`).join('');
    const notas=[];
    if(r.vend)notas.push(`Vendendo ${r.vend} dias (um terço do direito), sobram ${r.total} para tirar.`);
    if(r.ops.length>1){notas.push('Para dividir, é preciso a sua concordância (CLT, art. 134 §1º): um bloco de pelo menos '+P.minMaior+' dias e os outros de pelo menos '+P.minDemais+'.');
      if(P.intervaloMinDias)notas.push(`Entre um bloco e outro, ${P.intervaloMinDias} dias inteiros (MANPES, a confirmar).`);
      notas.push(vende?`Com venda de dias, no máximo ${r.max} blocos (MANPES, a confirmar).`:`No máximo ${r.max} blocos.`)}
    else notas.push(`Com ${r.total} dias, só de uma vez: dividir exige pelo menos ${P.minMaior+P.minDemais} (${P.minMaior} + ${P.minDemais}).`);
    s.querySelector('#ajVBRes').innerHTML=`<p>Combinações que fecham:</p><ul>${lis}</ul>${notas.map(n=>`<p class="msg">${esc(n)}</p>`).join('')}`};
  s.querySelector('#ajVDir').addEventListener('change',conta);s.querySelector('#ajVVende').addEventListener('change',conta);conta();
  return s}
function focaVerificador(){const c=$('ajudaResultados').querySelector('.ajuda-verif input,.ajuda-verif select');if(c)c.focus()}

const AJUDA_FORA='Não encontrei uma orientação do Cartinhas para isso. A Ajuda cobre o uso do Cartinhas (Ponto, Férias, Dados e Instalação) e as normas de férias e do ponto. Para outros assuntos, procure o canal oficial.';
function mostraAjuda(){
  const entrada=ajudaBusca.value.trim(),area=areaAjuda(),cont=$('ajudaResultados');cont.replaceChildren();
  let status='',tipo='rapidas';
  if(entrada){
    const achado=buscaAjuda(entrada,area,ajudaModo);tipo=achado.tipo;
    if(achado.tipo==='nenhuma'){const assunto=assuntoDaFrase(entrada);
      if(assunto){tipo='assunto';status=`${AJUDA_FORA} Se a dúvida for sobre ${assunto}, veja as tarefas:`;
        cont.append(ajudaRapidas[assunto]?botoesRapidos(assunto):topicosDoAssunto(assunto))}
      else status=AJUDA_FORA}
    else if(achado.tipo==='direta'){const it=achado.itens[0];
      status=(it.escolhas?'Sua pergunta tem mais de um sentido. Escolha o que você quer.':it.tipo==='norma'?'Norma, com fonte e vigência.':'Passo a passo do Cartinhas.')+(achado.aproximada?' Usei uma palavra parecida com a que você digitou.':'');
      if(it.escolhas)tipo='escolha';cont.append(cartaoAjuda(it))}
    else{status='Encontrei mais de um assunto. Abra o que responde à sua dúvida.'+(achado.aproximada?' Usei uma palavra parecida com a que você digitou.':'');
      for(const [t,nome] of [['uso','Como usar o Cartinhas'],['norma','Normas dos Correios']]){const its=achado.itens.filter(x=>x.tipo===t);if(!its.length)continue;
        if(achado.itens.some(x=>x.tipo!==t)){const h=document.createElement('h4');h.className='ajuda-sub';h.textContent=nome;cont.append(h)}
        cont.append(listaTitulos(its))}}
    ajudaVista=null}
  else if(ajudaVista&&ajudaVista.tipo==='verif'){tipo='verificador';cont.append(voltarAjuda(),ajudaVista.qual==='A'?verificadorA():verificadorB())}
  else if(ajudaVista&&ajudaVista.tipo==='cartoes'){tipo='lista';status=ajudaVista.titulo;cont.append(voltarAjuda());
    for(const id of ajudaVista.ids){const item=cartaoPorId(id);if(item)cont.append(cartaoAjuda(item))}
    if(ajudaVista.ids.length===1&&cartaoPorId(ajudaVista.ids[0])?.escolhas)tipo='escolha'}
  else if(ajudaModo==='uso'){const g=ajudaGrupo||area;tipo='lista';status=g==='Todas'?'Todas as tarefas e explicações':'Como usar o Cartinhas · '+g;
    cont.append(listaTitulos(ajudaCatalogo.filter(x=>x.tipo==='uso'&&(g==='Todas'||x.grupo===g))))}
  else if(ajudaModo==='norma'){tipo='lista';status='Normas dos Correios: lei, item e vigência. Regra interna sem item conferido aparece como “a confirmar”.';
    for(const g of AREAS_AJUDA){const its=ajudaCatalogo.filter(x=>x.tipo==='norma'&&x.grupo===g);if(!its.length)continue;
      const h=document.createElement('h4');h.className='ajuda-sub';h.textContent=g;cont.append(h,listaTitulos(its))}}
  else{status='Ações rápidas de '+area;cont.append(botoesRapidos(area))}
  for(const b of $('ajudaModos').children)b.setAttribute('aria-pressed',String(b.dataset.modo===ajudaModo));
  $('ajudaGrupos').hidden=ajudaModo!=='uso'||!!entrada||!!ajudaVista;
  for(const b of $('ajudaGrupos').children){b.setAttribute('aria-pressed',String(b.dataset.grupo===(ajudaGrupo||area)));b.classList.toggle('atual',b.dataset.grupo===area)}
  $('ajudaStatus').textContent=status;cont.dataset.tipo=tipo;
  if(ajudaFocarTitulo){ajudaFocarTitulo=false;const h=cont.querySelector('h3');if(h)h.focus()}}
$('btnAjuda').addEventListener('click',()=>{
  ajudaModo='';ajudaGrupo='';ajudaVista=null;ajudaBusca.value='';ajudaFoco=null;mostraAjuda();
  ajudaRaiz.showModal();ajudaBusca.focus();
});
ajudaBusca.addEventListener('input',()=>{ajudaVista=null;mostraAjuda()});
$('ajudaModos').addEventListener('click',e=>{
  const b=e.target.closest('button[data-modo]');if(!b)return;
  ajudaModo=ajudaModo===b.dataset.modo?'':b.dataset.modo;ajudaGrupo='';ajudaVista=null;mostraAjuda();
});
$('ajudaGrupos').addEventListener('click',e=>{
  const b=e.target.closest('button[data-grupo]');
  if(b){ajudaGrupo=b.dataset.grupo;ajudaVista=null;ajudaBusca.value='';mostraAjuda()}
});
ajudaRaiz.addEventListener('close',()=>{
  const f=ajudaFoco;ajudaFoco=null;
  if(f)f();else $('btnAjuda').focus();
});


