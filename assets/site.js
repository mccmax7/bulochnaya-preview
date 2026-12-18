(() => {
  document.documentElement.classList.add('js');

  // sticky header shadow
  const header = document.querySelector('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // mobile menu
  const burger = document.querySelector('.burger');
  const nav = document.getElementById('main-nav');
  burger?.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
  });

  // close phone dropdown on outside click / Esc
  const dd = document.querySelector('.phones-dd');
  document.addEventListener('click', e => { if (dd && !dd.contains(e.target)) dd.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && dd) dd.open = false; });

  // lightbox
  const box = document.querySelector('[data-lightbox]');
  if (box) {
    const img = box.querySelector('img'), cap = box.querySelector('.lightbox__cap');
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-zoom]');
      if (!t) return;
      img.src = t.dataset.zoom; img.alt = t.dataset.cap || ''; cap.textContent = t.dataset.cap || '';
      box.showModal();
    });
    box.addEventListener('click', e => { if (e.target === box || e.target.closest('.lightbox__close')) box.close(); });
  }

  // reveal on scroll
  const els = document.querySelectorAll('.cat-card, .product, .branch, .city-story, .benefits li, .format, .steps li, .pillars li');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  // forms (only rendered when an endpoint is configured)
  document.querySelectorAll('[data-form]').forEach(form => form.addEventListener('submit', async e => {
    e.preventDefault();
    const st = form.querySelector('.form__status');
    try {
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!r.ok) throw 0;
      form.reset(); st.textContent = st.dataset.ok;
    } catch { st.textContent = st.dataset.err; }
  }));
})();
