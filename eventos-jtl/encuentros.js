(()=>{
 const script=document.currentScript;
 if(document.getElementById('jtl-encuentros'))return;
 const base=script.src.slice(0,script.src.lastIndexOf('/')+1);
 const preview=script.hasAttribute('data-demo');
 const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Santiago'}).format(new Date());
 const items=[
 ['2026-12-27','cierre-2026','Cierre 2026','Domingo 27 de diciembre','10:00 y 12:00','Terminemos el año en familia, dando gracias a Dios por su fidelidad.'],
 ['2027-01-03','proclama-2027','Proclama Profética 2027','Domingo 3 de enero','10:00 y 12:00','Visionar · Habacuc 2:2–3. Comencemos el año buscando juntos la dirección de Dios.'],
 ['2027-01-08','gracias','Noche de Acción de Gracias y Testimonios','Viernes 8 de enero','19:30','Ven con tu familia a escuchar y compartir lo que Dios ha hecho entre nosotros.']];
 const host=document.createElement('div');host.id='jtl-encuentros';
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{display:block;margin:36px auto;width:min(1120px,92%);font:16px/1.5 system-ui,sans-serif;color:#081c3a}
 h2{font-size:clamp(26px,4vw,40px);letter-spacing:-.04em;margin:0 0 18px}
 article{display:grid;grid-template-columns:60% 1fr;align-items:center;background:#071b38;color:white;border-radius:20px;overflow:hidden;margin-bottom:20px}
 picture,img,video{display:block;width:100%;height:auto}video{background:#030e29}
 div{padding:clamp(18px,2.5vw,34px)}b{color:#ffdb96;font-size:15px}
 h3{font-size:clamp(22px,2.3vw,32px);line-height:1.12;letter-spacing:-.03em;margin:12px 0}
 p{margin:10px 0}a{color:white;text-underline-offset:4px}
 @media(max-width:800px){article{display:block}video{max-height:75vh}div{padding:22px}}
 </style><section aria-label="Próximos encuentros"><h2>Nos encontramos en JTL Coquimbo</h2></section>`;
 const section=root.querySelector('section');
 for(const [date,id,title,when,time,copy] of items){
 if(!preview&&date<day())continue;
 const card=document.createElement('article');card.dataset.date=date;
 const url=base+id;
 const video=url+(matchMedia('(max-width: 680px)').matches?'-movil':'');
 const media=id==='gracias'?`<video controls playsinline preload="none" aria-label="Invitación a la Noche de Acción de Gracias y Testimonios" src="${video}.mp4" poster="${video}.webp"></video>`:`<picture><source media="(max-width:680px)" srcset="${url}-movil.webp"><img src="${url}.webp" alt="${title}"></picture>`;
 card.innerHTML=`${media}<div><b>${when} · ${time} h</b><h3>${title}</h3><p>${copy}</p><a href="https://www.google.com/maps/search/?api=1&query=Porvenir+Alto+42+Coquimbo+Chile" target="_blank" rel="noopener">Porvenir Alto 42, Coquimbo ↗</a></div>`;
 section.append(card);
 }
 if(!section.querySelector('article'))return;
 const anchor=document.querySelector('.home-cover,.page-intro');
 if(anchor)anchor.after(host);else (document.querySelector('main')||document.body).prepend(host);
 if(!preview){const timer=setInterval(()=>{
 section.querySelectorAll('article').forEach(el=>{if(el.dataset.date<day())el.remove()});
 if(!section.querySelector('article')){host.remove();clearInterval(timer)}
 },60000)}
})();
