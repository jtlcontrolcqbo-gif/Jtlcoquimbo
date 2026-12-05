/* Catálogo compartido; sin solicitudes externas hasta que el visitante decida reproducir. */
(() => {
  const script = document.currentScript;
  const base = new URL('.', script.src);
  const all = (Array.isArray(window.JTL_VIDEOS) ? window.JTL_VIDEOS : []).filter(v => v && typeof v.titulo === 'string' && v.titulo.trim() && ['mensajes','conecta'].includes(v.seccion) && /^\d{4}-\d{2}-\d{2}$/.test(v.fecha || '') && valid(v)).sort((a,b) => b.fecha.localeCompare(a.fecha));
  function url(value, localOnly=false) { try { if(typeof value!=='string'||!value.trim()) return null; const u=new URL(value,base); if(localOnly) return u.href.startsWith(base.href) ? u.href : null; return u.protocol==='https:' ? u.href : null; }catch{return null;} }
  function valid(v) { return v.tipo==='youtube' ? /^[A-Za-z0-9_-]{11}$/.test(v.id||'') : v.tipo==='mp4' ? !!url(v.archivo,true) : v.tipo==='enlace' ? !!url(v.url) : false; }
  function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;}
  function card(v) {
    const a=node('article','group-card jtl-media-card');
    const screen=node('div','jtl-media-screen');
    const cover=url(v.portada,true);
    if(cover){const img=node('img');img.src=cover;img.alt='';img.loading='lazy';screen.append(img);}
    if(v.tipo==='enlace') { const link=node('a','jtl-media-play','▶ Ver video');link.href=url(v.url);link.target='_blank';link.rel='noopener noreferrer';screen.append(link); }
    else {
      const play=node('button','jtl-media-play','▶ Reproducir');play.type='button';play.setAttribute('aria-label','Reproducir '+v.titulo);screen.append(play);
      play.addEventListener('click',()=>{
        let player;
        if(v.tipo==='youtube'){player=node('iframe');player.src='https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1';player.title=v.titulo;player.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';player.allowFullscreen=true;player.referrerPolicy='strict-origin-when-cross-origin';}
        else {player=node('video');player.src=url(v.archivo,true);player.controls=true;player.playsInline=true;player.autoplay=true;}
        screen.replaceChildren(player);player.focus();
      },{once:true});
    }
    a.append(screen,node('p','card-number',v.fecha.split('-').reverse().join('/')),node('h3','',v.titulo));
    if(v.descripcion)a.append(node('p','',String(v.descripcion)));
    if(v.tipo==='youtube'){const link=node('a','jtl-media-fallback','Ver en YouTube');link.href='https://www.youtube.com/watch?v='+v.id;link.target='_blank';link.rel='noopener noreferrer';a.append(link);}
    return a;
  }
  document.querySelectorAll('[data-media]').forEach(s=>{const key=s.dataset.media;const items=all.filter(v=>v.seccion===(key==='inicio'?'mensajes':key)).slice(0,key==='inicio'?3:100);if(!items.length)return;const grid=s.querySelector('[data-media-grid]');if(!grid)return;items.forEach(v=>grid.append(card(v)));s.querySelector('.media-empty')?.setAttribute('hidden','');s.hidden=false;});
})();
