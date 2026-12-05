/* JTL Coquimbo · movimiento progresivo, sin dependencias externas. */
(() => {
  const header = document.querySelector('body > header');
  const main = document.querySelector('main');
  if (!header || !main) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const progress = document.createElement('div');
  progress.className = 'jtl-scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.append(document.createElement('span'));
  header.append(progress);
  const top = document.createElement('button');
  top.type = 'button';
  top.className = 'jtl-back-top';
  top.setAttribute('aria-label', 'Volver al inicio de la página');
  top.innerHTML = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';
  top.hidden = true;
  document.body.append(top);
  document.body.classList.add('jtl-motion-ready');
  // La portada móvil existente utiliza el body como contenedor de desplazamiento.
  const scroller = () => getComputedStyle(document.body).overflowY === 'auto' && document.body.scrollHeight > document.body.clientHeight
    ? document.body : document.scrollingElement;
  let pending = false;
  function update() {
    pending = false;
    const root = scroller();
    if (!root) return;
    const y = Math.max(0, root.scrollTop);
    const max = Math.max(0, root.scrollHeight - root.clientHeight);
    progress.firstElementChild.style.transform = `scaleX(${max ? Math.min(1, y / max) : 0})`;
    header.classList.toggle('jtl-header-scrolled', y > 12);
    if (y <= 450 && document.activeElement === top) return;
    top.hidden = y <= 450;
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', schedule, { passive:true });
  document.body.addEventListener('scroll', schedule, { passive:true });
  window.addEventListener('resize', schedule, { passive:true });
  window.addEventListener('load', schedule, { once:true });
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(main);
  top.addEventListener('blur', schedule);
  top.addEventListener('click', () => {
    const root = scroller();
    if (root) root.scrollTo({ top:0, behavior:reduced.matches ? 'instant' : 'smooth' });
    const heading = main.querySelector('h1');
    if (heading) { if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex','-1'); heading.focus({preventScroll:true}); }
  });
  update();
  // Animar bloques breves y tarjetas, no secciones completas ni reproductores.
  if (!('IntersectionObserver' in window) || reduced.matches) return;
  const targets = new Set();
  main.querySelectorAll(':scope > section:not(.home-cover):not(.page-intro)').forEach(section => {
    if (section.classList.contains('agenda-category')) {
      section.querySelectorAll('.agenda-category-heading, .section > h2, .section > .eyebrow, .section > img').forEach(x => targets.add(x));
    } else if (section.classList.contains('journey')) {
      section.querySelectorAll('.journey-step').forEach(x => targets.add(x));
    } else {
      Array.from(section.children).filter(x => x.matches('h2, .eyebrow, .lead, .service-note, .family-copy, .pastors-photo, .visit-address, .giving-bank, .giving-steps, .questions, details, img') || (section.matches('.family,.annual,.visit,.pastors-section,.faq') && x.matches('div'))).forEach(x => targets.add(x));
    }
  });
  main.querySelectorAll('.group-grid > .group-card, .life-grid > figure, .message-photo, .jtl-christmas-feature').forEach(x => targets.add(x));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      observer.unobserve(el);
      if (reduced.matches || el.matches(':focus-within') || el.closest('[hidden]')) return;
      el.classList.add('jtl-enter');
      el.addEventListener('animationend', () => el.classList.remove('jtl-enter'), {once:true});
    });
  }, {threshold:0.03, rootMargin:'0px 0px -16px 0px'});
  targets.forEach(el => {
    // No repetir las entradas ni ocultar el contenido visible al cargar.
    if (el.getBoundingClientRect().top < window.innerHeight - 16 && !el.closest('details:not([open])')) return;
    if (el.classList.contains('group-card')) {
      const index = Array.from(el.parentElement.children).indexOf(el);
      el.style.setProperty('--jtl-delay', `${Math.min(index,3)*65}ms`);
    }
    observer.observe(el);
  });
  reduced.addEventListener?.('change', e => { if(e.matches) { observer.disconnect(); document.querySelectorAll('.jtl-enter').forEach(el=>el.classList.remove('jtl-enter')); } });
})();
