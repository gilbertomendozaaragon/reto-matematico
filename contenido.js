'use strict';
const areaName={A:'Álgebra',G:'Geometría y trigonometría'};
function readSheets(sheets) {
  const items = [], keys=new Set();
  for(const sheet of sheets){
    let group, q;
    for(const raw of sheet.trim().split('\n')){
      const line=raw.trim();
      if(!line || line.startsWith('//')) continue;
      if(line.startsWith('# ')){
        const [area,topic,prompt]=line.slice(2).split('|');
        if(!areaName[area] || !topic || !prompt) throw Error('Sección incompleta: '+line);
        group={area,topic,prompt};
      } else if(line.startsWith('- ')) q.steps.push(line.slice(2));
      else if(line.startsWith('! ')) q.note=line.slice(2);
      else {
        const [n,expr,...opts]=line.split('|');
        const index='ABCDE'.indexOf(opts.pop()),id=group.area+n;
        if(keys.has(id) || !/^[1-9]\d*$/.test(n) || opts.length!==4 || new Set(opts).size!==4 || index<0 || !expr || opts.some(x=>!x)) throw Error('Revisa el registro '+id);
        if(expr.startsWith('@')&&!FIGURAS[expr.slice(1)]) throw Error('Falta la figura '+id);
        keys.add(id);
        q={...group,id,n,expr,opts,index,steps:[]};
        items.push(q);
      }
    }
  }
  for(const item of items) if(!item.steps.length)throw Error('Falta el procedimiento '+item.id);
  return items;
}
const bank=readSheets(HOJAS);
const byId=Object.fromEntries(bank.map(q=>[q.id,q]));
const esc = t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");

// Subconjunto de TeX para las hojas. Genera MathML nativo sin hacer solicitudes externas.
function formula(tex){
 let i=0;
 const token=()=>tex[i];
 const group=inner=>`<mrow>${inner}</mrow>`;
 function expect(c) { if(tex[i++]!==c) throw Error('Falta '+c+' en '+tex); }
 function sequence(stop){
   let s='';
   while(i<tex.length && token()!==stop) {
     if(token()===' '){i++; continue}
     let a=atom();
     while(token()==='^'||token()==='_'){
       const tag=tex[i++]==='^'?'msup':'msub';
       a=`<${tag}>${a}${atom()}</${tag}>`;
     }
     s+=a;
   }
   if(stop)expect(stop);
   return group(s);
 }
 function atom(){
   const c=tex[i++];
   if(c==='{')return sequence('}');
   if(c==='('||c==='['){
     const end=c==='('?')':']';
     return group(`<mo>${c}</mo>${sequence(end)}<mo>${end}</mo>`);
   }
   if(c==='\\'){
     if(token()==='{'){
       i++;
       const sub=sequence('\\'); expect('}');
       return group('<mo>{</mo>'+sub+'<mo>}</mo>');
     }
     if(token()===','){i++;return '<mspace width="0.20em"/>'}
     const cmd=(tex.slice(i).match(/^[a-zA-Z]+/)||[''])[0];i+=cmd.length;
     if(cmd==='frac')return `<mfrac>${atom()}${atom()}</mfrac>`;
     if(cmd==='sqrt'){
       if(token()==='['){
         i++;const idx=sequence(']');
         return `<mroot>${atom()}${idx}</mroot>`;
       }
       return `<msqrt>${atom()}</msqrt>`;
     }
     if(cmd==='mathrm'){expect('{');const start=i;while(i<tex.length&&token()!=='}')i++;const word=tex.slice(start,i);expect('}');return `<mtext>${esc(word)}</mtext>`}
     if(['log','sin','cos','tan','arccos'].includes(cmd)) return `<mi mathvariant="normal">${cmd==='sin'?'sen':cmd}</mi>`;
     throw Error('Comando desconocido en '+tex);
   }
   if(/[0-9]/.test(c)) {
     const num=tex.slice(i-1).match(/^[0-9]+(?:\.[0-9]+)?/)[0];
     i+=num.length-1;
     return '<mn>'+num+'</mn>';
   }
   if(/[A-Za-zαπ]/.test(c))return '<mi>'+c+'</mi>';
   if(')]}'.includes(c)||!c)throw Error('Revisa las llaves de '+tex);
   return '<mo>'+esc(c==='-'?'−':c==='·'?'⋅':c)+'</mo>';
 }
 const result=sequence();
 return `<math xmlns="http://www.w3.org/1998/Math/MathML" display="inline">${result}</math>`;
}
function prose(s) {
 const parts=s.split('$');
 if(parts.length%2===0) throw Error('Falta un delimitador en '+s);
 return parts.map((part,i)=>i%2?`<span class="inline-math">${formula(part)}</span>`:esc(part)).join('');
}
function bodyOf(q){
 if(q.expr.startsWith('@'))return diagram(q.expr.slice(1));
 return `<div class="equations ${q.expr.includes(';')?'system':''}">${q.expr.split(';').map(formula).join('')}</div>`;
}
function answerOf(q,k){
 return k===4?'Ninguna coincide':formula(q.opts[k]);
}
