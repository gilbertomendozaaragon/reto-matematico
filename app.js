'use strict';
const paths={
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1-1.5 2.4M12 17h.01',
 book:'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14',
 bars:'M4 19v-6m8 6V5m8 14V9',
 plus:'M5 12h14M12 5v14',
 cup:'M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2v1c0 4 1 6 5 6M18 5h4v1c0 4-1 6-5 6m-5 3v2q0 3-5 4h10q-5-1-5-4',
 stack:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 shuffle:'M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2q3 0 5-3m4-6q2-3 5-3h2m-3-3 3 3-3 3',
 bookmark:'M6 21V4q0-1 1-1h10q1 0 1 1v17l-6-4z',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 check:'m5 12 4 4 10-10',
 good:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8 12l3 3 5-6',
 bad:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9l6 6m-6 0 6-6',
 pending:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 next:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',forward:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 cross:'M6 6l12 12M6 18 18 6',down:'m6 9 6 6 6-6',
 bulb:'M8 17c0-5-3-4-3-9a7 7 0 0 1 14 0c0 5-3 4-3 9zM9 21h6',
 zoom:'M17 17l5 5M9.75 2a7.75 7.75 0 1 0 0 15.5 7.75 7.75 0 1 0 0-15.5M6.5 9.75H13M9.75 6.5V13',
 repeat:'M3 10a9 9 0 1 1 1 7M3 4v6h6',
 save:'M6.5 18a5.5 5.5 0 0 1-1-10.9A7 7 0 0 1 19 9a4.5 4.5 0 0 1-1.5 9M9 15l3 3 6-7',
 target:'M22 12a10 10 0 1 1-10-10M18 12a6 6 0 1 1-6-6m0 6 6-6m0 0V3l3-2v3h3l-3 3Z',
};
function icon(name,size=19){
 return `<svg class="ico ${name}" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="${name==='bars'?2.8:1.9}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
const $=s=>document.querySelector(s);
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const root=$('#workspace'),modal=$('#modal');
const key='reto-matematico:practica:v1';
const allIds=bank.map(q=>q.id);
const pageSize=15;
let canSave=true,showSteps=false,page=0;
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function mix(a,avoid){
 let b;
 do {
   b=a.slice();
   for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]}
 }while(b.length>1&&avoid&&b.every((x,k)=>avoid[k]===x));
 return b;
}
function fresh(ids=allIds,options={},previous){
 const orders={};
 for(const id of ids)orders[id]=mix([0,1,2,3],previous?.orders[id]||[0,1,2,3]);
 return {ids,orders,pos:0,choices:{},scores:{},marked:{},options};
}
function restore(){
 try{
   const state=JSON.parse(localStorage.getItem(key));
   if(!state?.ids?.length || new Set(state.ids).size!==state.ids.length || !state.ids[state.pos])return fresh();
   for(const id of state.ids){
     if(!byId[id] || [...state.orders[id]].sort().join('')!=='0123')return fresh();
     if(has(state.choices,id)&&(!Number.isInteger(state.choices[id])||state.choices[id]<0||state.choices[id]>(byId[id].index===4?4:3)))return fresh();
     if(has(state.scores,id)&&(!has(state.choices,id)||state.scores[id]!==state.choices[id]))return fresh();
   }
   return state;
 }catch{return fresh()}
}
let s=restore();
page=Math.floor(s.pos/pageSize);
function save(){
 try{localStorage.setItem(key,JSON.stringify(s))}catch{canSave=false}
 $('#warning').textContent=canSave?'':'El navegador bloqueó el guardado. Puedes practicar mientras mantengas abierta esta pestaña.';
}
function count(n,one,many=one+'s'){return n+' '+(n===1?one:many)}
function status(id){return !has(s.scores,id)?'pending':s.scores[id]===byId[id].index?'good':'bad'}
function stats(ids=s.ids){
 const total=ids.length, good=ids.filter(id=>status(id)==='good').length,bad=ids.filter(id=>status(id)==='bad').length;
 const done=good+bad,left=total-done,perc=total?Math.round(100*done/total):0;
 return {good,bad,total,done,left,perc,accuracy:done?Math.round(100*good/done):null};
}
const isResults=()=>location.hash==='#resultados';
const active=()=>byId[s.ids[s.pos]];
const notify=t=>$('#live').textContent=t;
const marked=()=>s.ids.filter(id=>s.marked[id]);
const labels={pending:'Pendientes',good:'Aciertos',bad:'Errores'};
function summary(){
 const st=stats();
 return `<section class="panel progress" aria-label="Tu progreso">
 <div class="between"><h2>Tu progreso</h2><strong class="percent">${st.perc}%</strong></div>
 <progress aria-label="Ejercicios calificados" max="${st.total}" value="${st.done}"></progress>
 <div class="counts">${['good','bad','pending'].map((type,i)=>`<div class="${type}"><b>${icon(type,18)}${[st.good,st.bad,st.left][i]}</b><span>${labels[type]}</span></div>`).join('')}</div>
 </section>`;
}
function dots(ids,compact=false){
 return ids.map(id=>{
   const i=s.ids.indexOf(id),q=byId[id],st=status(id),isMarked=!!s.marked[id];
   const desc=`Ejercicio ${i+1}, ${areaName[q.area]} ${q.n}, ${q.topic}. ${{pending:'Pendiente',good:'Correcto',bad:'Incorrecto'}[st]}${isMarked?', marcado':''}`;
   return `<button class="number ${st} ${isMarked?'starred':''}" title="${esc(desc)}" aria-label="${esc(desc)}" ${i===s.pos?'aria-current="step"':''} data-action="go" data-pos="${i}">${i+1}${isMarked?icon('bookmark',10):''}</button>`;
 }).join('');
}
function navigatorPanel(){
 const start=page*pageSize,last=Math.min(start+pageSize,s.ids.length),many=s.ids.length>pageSize;
 return `<section class="panel navigator" aria-label="Navegación entre ejercicios">
 <div class="between"><h2>Ejercicios</h2><button class="link" data-action="map">${icon('grid',15)}Ver todos</button></div>
 <div class="numbergrid">${dots(s.ids.slice(start,last),true)}</div>
 ${many?`<div class="pager"><button aria-label="Página anterior" data-action="page-" ${page===0?'disabled':''}>${icon('prev',18)}</button>
 <span>${start+1}–${last} de ${s.ids.length}</span>
 <button aria-label="Página siguiente" data-action="page+" ${last===s.ids.length?'disabled':''}>${icon('next',18)}</button></div>`:''}
 </section>`;
}
function aside(){
 return `<aside>${summary()}${navigatorPanel()}${canSave?`<span class="saved">${icon('save',17)}Avance guardado en este navegador</span>`:''}</aside>`;
}
function gradeView(q,order){
 const ok=status(q.id)==='good',letter='ABCDE'[order.indexOf(q.index)];
 return `<div class="response ${ok?'good':'bad'}">
 <div class="between feedback">
   <div>${icon(ok?'good':'bad',22)}<div><strong>${ok?'¡Respuesta correcta!':'Respuesta incorrecta'}</strong>
   <span>${ok?'':`La opción correcta es la ${letter}.`}</span></div></div>
   <button data-action="steps" class="stepsbtn" aria-controls="solution" aria-expanded="${showSteps}">${icon('bulb',17)}${showSteps?'Ocultar':'Ver'} procedimiento${icon('down',16)}</button>
 </div>
 <div id="solution" ${showSteps?'':'hidden'}>
   <h3>Procedimiento paso a paso</h3>
   <ol>${q.steps.map(t=>`<li>${prose(t)}</li>`).join('')}</ol>
   ${q.note?`<p class="note">${prose(q.note)}</p>`:''}
 </div>
 </div>`;
}
function practice(){
 const q=active(),id=q.id,st=stats(),i=s.pos,isMarked=s.marked[id],graded=has(s.scores,id),chosen=s.choices[id],figure=q.expr.startsWith('@');
 const order=s.orders[id].slice();
 if(q.index===4)order.push(4);
 const isLast=i===s.ids.length-1;
 const label=`${q.area==='A'?'Álgebra':'Geometría'}${(i+1)!==Number(q.n)?' · N.º '+q.n:''}`;
 const answerBtns=order.map((v,j)=>{
   const sel=chosen===v,correct=graded&&v===q.index,wrong=graded&&!correct&&sel;
   const key='ABCDE'[j];
   return `<button data-action="select" data-choice="${v}" class="option ${v===4?'noneof':''} ${correct?'good':wrong?'bad':sel?'chosen':''}" aria-pressed="${sel}" ${graded?'disabled':''}>
   <span class="letter">${key}</span><span class="value">${answerOf(q,v)}</span>
   ${correct||wrong?icon(correct?'good':'bad',19)+`<span class="sr">${correct?'Correcta':'Incorrecta'}</span>`:''}</button>`;
 }).join('');
 return `<div class="layout">
 <section class="panel question" aria-labelledby="q-title">
 <div class="between q-top">
   <div class="tagline"><span class="tag ${q.area}">${label}</span><span class="topic">${esc(q.topic)}</span></div>
   <button class="mark ${isMarked?'flag':''}" data-action="mark" aria-pressed="${!!isMarked}" aria-label="${isMarked?'Quitar marca':'Marcar para repasar'}">${icon('bookmark',18)}<span>${isMarked?'Marcado':'Marcar'}</span></button>
 </div>
 <div class="between q-number">
 <h2 id="q-title" tabindex="-1">Ejercicio ${i+1} <span>de ${s.ids.length}</span></h2>
 <button class="link mobile" data-action="map">${icon('grid',16)}Ver todos</button>
 </div>
 <p class="prompt">${esc(q.prompt)}${figure&&+q.n>=4?'<span class="rounding"> Elige la opción más cercana.</span>':''}</p>
 <div class="board ${figure?'figure':''}"><div class="expression">${bodyOf(q)}</div>
 <button class="zoom iconbtn" data-action="zoom" title="Ampliar ejercicio" aria-label="Ampliar ejercicio">${icon('zoom',18)}</button></div>
 <div class="choices ${figure?"figopts":""}" role="group" aria-label="Opciones de respuesta">${answerBtns}</div>
 ${graded?gradeView(q,order):''}
 <div class="controls">
 <button class="navbtn" data-action="prev" ${!i?'disabled':''}>${icon('back',18)}Anterior</button>
 ${!graded?`<button data-action="grade" class="mainbtn grade" ${chosen==null?'disabled':''}>${icon('good',19)}Calificar respuesta</button>`:''}
 ${st.left===0?`<button data-action="results" class="mainbtn">${icon('bars',18)}Ver resultados</button>`:''}
 ${st.left>0||!isLast?`<button class="${graded&&st.left>0?'mainbtn':'navbtn'}" data-action="next">${isLast&&st.left>0?(st.left===1&&!graded?'Resultados':'Ir a pendiente'):'Siguiente'}${icon('forward',18)}</button>`:''}
 </div>
 </section>
 ${aside()}
 </div>`;
}

function topics(ids){
 const groups=new Map();
 for(const id of ids){
   const {topic}=byId[id];
   if(!groups.has(topic))groups.set(topic,[]);
   groups.get(topic).push(id);
 }
 return [...groups];
}
function results(){
 const st=stats();
 const groupCards=topics(s.ids).map(([topic,ids])=>{
   const a=stats(ids);
   return `<button class="rowtopic" data-action="go" data-pos="${s.ids.indexOf(ids.find(id=>status(id)==='bad')||ids.find(id=>status(id)==='pending')||ids[0])}">
   <span>${esc(topic)}<small>${a.done} de ${a.total} calificados</small></span>
   <span>${a.done?count(a.good,'acierto'):'Sin iniciar'} ${icon('next',15)}</span></button>`;
 }).join('');
 const block=(title,ids,action)=>ids.length?`<div class="review">
 <div class="between"><h3>${title} (${ids.length})</h3><button data-action="${action}" class="link">${icon('repeat',16)}Practicar</button></div>
 <div class="numbergrid">${dots(ids)}</div></div>`:'';
 return `<div class="layout results">
 <section class="panel report">
 <div class="reporthead"><div class="ring" style="--arc:${st.accuracy||0}%">${st.done?st.accuracy+'%':'—'}</div>
 <div><h2>${st.done?(st.left?'Resultados parciales':'¡Práctica terminada!'):'Comienza a practicar'}</h2>
 <p>${st.done?`Acertaste ${st.good} de ${st.done} ${st.done===1?'ejercicio calificado':'ejercicios calificados'}.`:'Califica tu primera respuesta para ver tu porcentaje de aciertos.'}</p></div></div>
 <div class="reportbuttons"><button data-action="${st.left?'resume':'new'}" class="mainbtn">${st.left?'Continuar práctica':'Nueva práctica'} ${icon('forward',18)}</button>
 <button class="btn" data-action="restart">${icon('repeat',16)}Repetir práctica</button></div>
 ${block('Errores',s.ids.filter(id=>status(id)==='bad'),'retry')}
 ${block('Marcados',marked(),'marks')}
 <div class="bytopic"><h3>Resultados por tema</h3>${groupCards}</div>
 </section>${aside()}</div>`;
}
function render(){
 const viewing=isResults();
 document.querySelectorAll('[data-tab]').forEach(a=>{
   if(a.dataset.tab===(viewing?'resultados':'practica'))a.setAttribute('aria-current','page');
   else a.removeAttribute('aria-current');
 });
 const area=active().area,single=s.ids.every(id=>byId[id].area===area);
 const group=topics(s.ids);
 $('#heading').textContent=viewing?'Mis resultados':single?areaName[area]:'Álgebra y geometría';
 $('#meta').innerHTML=`<span>${icon('stack',17)}${count(s.ids.length,'ejercicio')}</span><span>${icon('list',17)}${count(group.length,'tema')}</span><span>${icon('shuffle',17)}Opciones mezcladas</span>`;
 root.innerHTML=viewing?results():practice();
 fitMath();
}
function fitMath(){
 const options=$('.choices');
 if(options){
  options.classList.remove('stacked');
  for(const v of options.querySelectorAll('.value'))v.style.fontSize='';
  if([...options.querySelectorAll('.value')].some(v=>v.scrollWidth>v.clientWidth+1))options.classList.add('stacked');
 }
 document.querySelectorAll('.board .expression,.value,.inline-math').forEach(el=>{
   if(!el.clientWidth||el.querySelector('svg'))return;
   el.style.fontSize='';
   if(el._untouched)el.innerHTML=el._untouched;
   if(el.scrollWidth<=el.clientWidth+1)return;
   const isInline=el.classList.contains('inline-math');
   const base=parseFloat(getComputedStyle(el).fontSize);
   let goal=(el.clientWidth-5)*base/el.scrollWidth;
   if(goal<(isInline?15.8:15)){
     const math=el.querySelector('math'), row=math?.firstElementChild;
     if(!row)return;
     const nodes=[...row.children];
     let cut=0,best=1e6;
     nodes.forEach((n,i)=>{
       if(!i)return;
       const sign=n.localName==='mo'&&['=','+','−','≈',','].includes(n.textContent);
       const factors=n.localName==='mrow'&&n.textContent.startsWith('(')&&nodes[i-1].localName==='mrow';
       if(!sign&&!factors)return;
       const offset=Math.abs(n.getBoundingClientRect().left-math.getBoundingClientRect().left-math.getBoundingClientRect().width/2);
       const score=offset+(n.textContent==='='?0:25);
       if(score<best){best=score;cut=i+(n.textContent===','?1:0)}
     });
     if(cut){
       el._untouched=el.innerHTML;
       const next=math.cloneNode(false),second=row.cloneNode(false);
       for(const n of nodes.slice(cut))second.append(n);
       next.append(second);
       if(isInline)math.after(document.createElement('br'),next);
       else if(el.classList.contains('value'))math.after(document.createElement('br'),next);
       else math.after(next);
       goal=(el.clientWidth-5)*base/el.scrollWidth;
     }
   }
   let px=Math.max(12, Math.min(base,goal));
   for(let step=0;step<5;step++){
     el.style.fontSize=px+'px';
     if(el.scrollWidth<=el.clientWidth+1||px<=12)break;
     px=Math.max(12,px-0.5);
   }
 });
}
function go(i) {
 if(i<0||i>=s.ids.length)return;
 s.pos=i;page=Math.floor(i/pageSize);showSteps=false;save();
 if(isResults())history.replaceState(null,'','#practica');
 if(modal.open)modal.close();
 render();
 const title=$('#q-title');title.focus({preventScroll:true});
 if(root.getBoundingClientRect().top<0||innerWidth<720)root.scrollIntoView({block:'start'});
}
function popup(title,body,mode=''){
 modal.className=mode;
 modal.innerHTML=`<div class="dialogtop between"><h2 id="dialogTitle">${esc(title)}</h2><button class="iconbtn" aria-label="Cerrar" data-action="close">${icon('cross',23)}</button></div><div class="dialogbody">${body}</div>`;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function mapDialog(){
 const groups=topics(s.ids).map(([topic,ids])=>`<section><h3>${esc(topic)} <small>${byId[ids[0]].area==='A'?'Álgebra':'Geometría'}</small></h3><div class="numbergrid">${dots(ids)}</div></section>`).join('');
 popup('Todos los ejercicios',`<p>Los números indican la posición en esta práctica.</p>
 ${marked().length?`<section><h3>${icon('bookmark',15)} Marcados</h3><div class="numbergrid">${dots(marked())}</div></section>`:''}
 ${groups}`,'map');
}
function openSetup(){
 popup('Nueva práctica',`<form id="config">
 <label for="area">Materia</label>
 <select id="area"><option value="">Todo el banco (${bank.length})</option>
 ${Object.entries(areaName).map(([key,value])=>`<option value="${key}">${value} (${bank.filter(q=>q.area===key).length})</option>`).join('')}</select>
 <label for="topic">Tema</label><select id="topic"></select>
 <label for="amount">Número de ejercicios</label><select id="amount"></select>
 <label class="checkbox"><input type="checkbox" id="random">Mezclar también los ejercicios</label>
 <small>Las opciones de respuesta se mezclan en cada práctica. Si eliges una parte del banco, se seleccionarán ejercicios al azar.</small>
 <p class="notice">${stats().done||Object.keys(s.choices).length||marked().length?'Al comenzar se reemplazará tu práctica actual, incluidos los resultados y las marcas.':''}</p>
 <div class="dialogactions"><button class="btn" type="button" data-action="close">Cancelar</button><button type="submit" class="mainbtn">Comenzar ${icon('forward',17)}</button></div>
 </form>`);
 updateSetup(true);
}
function pool(){
 return bank.filter(q=>(!$('#area').value||q.area===$('#area').value)&&(!$('#topic').value||q.topic===$('#topic').value)).map(q=>q.id);
}
function updateSetup(reset){
 if(reset){
   const ids=bank.filter(q=>!$('#area').value||q.area===$('#area').value).map(q=>q.id);
   $('#topic').innerHTML='<option value="">Todos los temas</option>'+topics(ids).map(([name,group])=>`<option value="${esc(name)}">${esc(name)} (${group.length})</option>`).join('');
 }
 const n=pool().length;
 $('#amount').innerHTML=`<option value="${n}">Todos (${n})</option>`+[5,10,15,20,30,50].filter(x=>x<n).map(x=>`<option value="${x}">${x} ejercicios</option>`).join('');
}
function start(ids,opts={}){
 if(!ids.length)return;
 s=fresh(ids,opts,s);
 go(0);scrollTo(0,0);notify('Práctica iniciada con '+count(ids.length,'ejercicio'));
}
function again(type){
 const ids=type==='retry'?s.ids.filter(id=>status(id)==='bad'):type==='marks'?marked():s.ids;
 const title=type==='retry'?'Repasar errores':type==='marks'?'Repasar marcados':'Repetir práctica';
 popup(title,`<p>Se iniciará una práctica con ${count(ids.length,'ejercicio')} y las opciones se volverán a mezclar. Se reemplazarán el avance y las marcas actuales.</p>
 <div class="dialogactions"><button class="btn" data-action="close">Cancelar</button><button class="mainbtn" id="confirm">Comenzar</button></div>`);
 $('#confirm').onclick=()=>start(ids);
}
function zoom(){
 const q=active();
 popup('Ejercicio '+(s.pos+1),`<p>${esc(q.prompt)}</p><div class="big">${bodyOf(q)}</div>`,'enlarge');
}
function help(){
 popup('Cómo practicar',`<div class="instructions">
 <h3>1. Resuelve y califica</h3><p>Elige una opción y pulsa <b>Calificar respuesta</b>. Puedes cambiar tu selección hasta que la califiques. Cada ejercicio cuenta una sola vez.</p>
 <h3>2. Revisa la solución</h3><p>Al calificar, abre <b>Ver procedimiento</b> para revisar cada paso. Usa la lupa para ampliar una fórmula o figura. Los dibujos son esquemáticos. Usa las medidas indicadas y la calculadora en grados.</p>
 <h3>3. Organiza el repaso</h3><p>Usa <b>Marcar</b> y <b>Ver todos</b> para volver a un ejercicio. En <b>Resultados</b> puedes repetir los errores o los marcados. El porcentaje de aciertos solo considera las respuestas calificadas.</p>
 <h3>Tu avance</h3><p>Se guarda en este navegador. Una nueva práctica sustituye a la anterior. Usa <b>Nueva práctica</b> para elegir materia, tema y cantidad de ejercicios.</p>
 <p>También puedes usar las teclas A, B, C y D para elegir, Intro para calificar y las flechas para moverte.</p></div>`);
}


function choose(n){
 const id=active().id;
 if(has(s.scores,id))return;
 s.choices[id]=n;save();
 document.querySelectorAll('.option').forEach(b=>{
   const chosen=Number(b.dataset.choice)===n;
   b.classList.toggle('chosen',chosen);
   b.setAttribute('aria-pressed',chosen);
 });
 $('[data-action="grade"]').disabled=false;
}
function grade(){
 const q=active(),id=q.id;
 if(has(s.scores,id)||!has(s.choices,id))return;
 s.scores[id]=s.choices[id];save();render();
 const feedback=$('.feedback'),b=$('[data-action="steps"]');
 b.focus({preventScroll:true});
 notify((status(id)==='good'?'Respuesta correcta. ':'Respuesta incorrecta. ')+feedback.innerText);
 if($('.controls').getBoundingClientRect().bottom>innerHeight-8)$('.controls').scrollIntoView({block:'end'});
}
function next(){
 if(s.pos<s.ids.length-1)return go(s.pos+1);
 const todo=s.ids.findIndex(id=>status(id)==='pending');
 if(todo===-1||todo===s.pos)location.hash='#resultados';
 else go(todo);
}
document.addEventListener('click',event=>{
 const target=event.target.closest('[data-action]');
 if(!target||target.disabled)return;
 const act=target.dataset.action,q=active();
 switch(act){
   case 'select':choose(Number(target.dataset.choice));break;
   case 'grade':grade();break;
   case 'mark':{
     const val=!s.marked[q.id];s.marked[q.id]=val;save();
     target.setAttribute('aria-pressed',val);target.setAttribute('aria-label',val?'Quitar marca':'Marcar para repasar');
     target.classList.toggle('flag',val);
     target.querySelector('span').textContent=val?'Marcado':'Marcar';
     $('.navigator').outerHTML=navigatorPanel();
     notify(val?'Ejercicio marcado':'Marca eliminada');break;
   }
   case 'go':go(Number(target.dataset.pos));break;
   case 'resume':go(s.ids.findIndex(id=>status(id)==='pending'));break;
   case 'prev':go(s.pos-1);break;
   case 'next':next();break;
   case 'results':location.hash='#resultados';break;
   case 'page-':case 'page+':{
     page+=act==='page+'?1:-1;
     $('.navigator').outerHTML=navigatorPanel();notify($('.pager span').textContent);break;
   }
   case 'steps':{
     showSteps=!showSteps;
     const view=$('.response'),order=s.orders[q.id].slice();
     if(q.index===4)order.push(4);
     view.outerHTML=gradeView(q,order);fitMath();
     $('[data-action="steps"]').focus({preventScroll:true});
     if(showSteps&&$('#solution').getBoundingClientRect().bottom>innerHeight)$('.response').scrollIntoView({block:'start'});
     break;
   }
   case 'map':mapDialog();break;
   case 'new':openSetup();break;
   case 'help':help();break;
   case 'zoom':zoom();break;
   case 'retry':case 'restart':case 'marks':again(act);break;
   case 'close':modal.close();break;
 }
});
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
});
modal.addEventListener('change',e=>{if(['area','topic'].includes(e.target.id))updateSetup(e.target.id==='area')});
modal.addEventListener('submit',e=>{
 if(e.target.id!=='config')return;
 e.preventDefault();
 const ids=pool(), limit=+$('#amount').value;
 let selected=limit===ids.length?ids:mix(ids).slice(0,limit).sort((a,b)=>ids.indexOf(a)-ids.indexOf(b));
 if($('#random').checked)selected=mix(selected,selected);
 start(selected);
});
document.addEventListener('keydown',e=>{
 if(modal.open||isResults()||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();if(e.key==='ArrowLeft')go(s.pos-1);else next();
 } else if(/^[abcde]$/i.test(e.key)){
   const b=document.querySelectorAll('.option')['ABCDE'.indexOf(e.key.toUpperCase())];if(b&&!b.disabled){e.preventDefault();b.click();$('[data-action="grade"]').focus({preventScroll:true})}
 } else if(e.key==='Enter'&&e.target.matches('.option,body,#q-title')){e.preventDefault();grade()}
});
window.addEventListener('resize',()=>requestAnimationFrame(fitMath));
window.addEventListener('hashchange',()=>{render();scrollTo(0,0)});
window.addEventListener('pageshow',()=>fitMath());
save();render();document.fonts.ready.then(fitMath);

