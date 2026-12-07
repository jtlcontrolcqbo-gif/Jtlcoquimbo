(function(){'use strict';
const data=new Map((window.JTL_DEVOCIONALES||[]).map(e=>[e.dia,e]));
const pad=d=>String(d).padStart(2,'0');
function chileDate(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const get=t=>parts.find(p=>p.type===t).value;return `${get('year')}-${get('month')}-${get('day')}`;}
const today=chileDate();const max=today<'2026-12-01'?0:today>'2026-12-31'?31:Number(today.slice(-2));const isDecember=today.startsWith('2026-12-');
const available=d=>d<=max&&data.has(d);const last=[...data.keys()].filter(available).sort((a,b)=>b-a)[0];
const promo=document.getElementById('dev-promo-ref');if(promo){const img=document.getElementById('dev-promo-img');const desc=document.getElementById('dev-promo-text');const section=promo.closest('.jtl-dev-promo');if(last){const e=data.get(last);promo.textContent=`Día ${last} · ${e.ref}`;desc.textContent=e.titulo;img.src=img.src.replace(/dia-\d+-1\.webp/,'dia-'+pad(last)+'-1.webp');img.alt=`Día ${last}: ${e.titulo}`;if(!isDecember||last!==max)section.querySelector('.button').textContent='Ver devocionales →';}else{img.hidden=true;section.querySelector('.button').textContent='Ver calendario →';}}
const calendar=document.getElementById('dev-calendar');const article=document.getElementById('dev-content');if(!calendar||!article)return;
const elt=(tag,txt,cls)=>{const el=document.createElement(tag);if(txt)el.textContent=txt;if(cls)el.className=cls;return el;};
function render(){const match=location.hash.match(/^#dia-(\d{1,2})$/);const requested=match?Number(match[1]):last;const day=available(requested)?requested:last;calendar.replaceChildren();
for(let d=1;d<=31;d++){let b=elt('button',String(d));b.type='button';b.disabled=!available(d);b.setAttribute('aria-label',`Día ${d}${!data.has(d)?', pendiente':d>max?', aún no disponible':''}`);b.setAttribute('aria-pressed',String(d===day));if(isDecember&&d===max)b.setAttribute('aria-current','date');b.addEventListener('click',()=>{location.hash='dia-'+pad(d);if(match&&requested===d)render();});calendar.append(b);}
article.replaceChildren();if(!day){article.append(elt('h2','Pronto estarán disponibles los devocionales de diciembre.'));return;}
if(match&&!available(requested))article.append(elt('p','El día solicitado aún no está disponible. Mostramos el último devocional publicado.','jtl-dev-meta'));
const e=data.get(day);article.append(elt('p',`DÍA ${pad(day)} · DICIEMBRE 2026${isDecember&&day===max?' · HOY':''}`,'eyebrow'),elt('h2',e.titulo),elt('p',e.ref,'jtl-dev-meta'));
if(e.texto){article.append(elt('blockquote',e.texto));for(const [label,key] of [['Reflexión','reflexion'],['Desafío','desafio'],['Oración','oracion']])article.append(elt('h3',label),elt('p',e[key]));}else article.append(elt('p','Lee el devocional completo en las láminas originales.','jtl-dev-meta'));
const art=elt('div',null,'jtl-dev-art');e.imagenes.forEach((src,i)=>{const a=elt('a');a.href=src+'?v=3';a.target='_blank';a.rel='noopener';const img=elt('img');img.src=src+'?v=3';img.alt=`Día ${day} — ${i?'Reflexión, desafío y oración':'Texto bíblico'}`;img.loading='lazy';a.append(img,elt('span','Abrir imagen '+(i+1)));art.append(a);});article.append(art);
const actions=elt('div',null,'jtl-dev-actions');const share=elt('a','Compartir por WhatsApp','button dark');share.href='https://wa.me/?text='+encodeURIComponent(`Diciembre mes de Jesús · Día ${day}\n${e.titulo} · ${e.ref}\nhttps://jtlcoquimbo.cl/devocionales/#dia-${pad(day)}`);share.target='_blank';share.rel='noopener noreferrer';actions.append(share);for(let i=0;i<2;i++){let a=elt('a',`Descargar imagen ${i+1}`,'button outline');a.href=e.imagenes[i]+'?v=3';a.download=`JTL-devocional-dia-${pad(day)}-${i+1}.webp`;actions.append(a);}article.append(actions);
}
window.addEventListener('hashchange',render);render();
})();
