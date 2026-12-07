(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  gsap.registerPlugin(ScrollTrigger);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);

  /* smooth scroll */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); const el = id === '#top' ? document.body : document.querySelector(id);
    if (!el) return; e.preventDefault();
    const y = id === '#top' ? 0 : el.getBoundingClientRect().top + scrollY - 10;
    lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: 'smooth' });
  }));

  /* progress bar */
  gsap.to('#progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  /* count-ups (run even when reduced) */
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', o = { v: 0 };
    const fmt = v => v.toLocaleString('en-IN') + suf;
    if (reduce) return;
    el.textContent = fmt(0);
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 2.2, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(Math.round(o.v)); } }) });
  });

  if (reduce) return;

  /* ---------- hero ---------- */
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.ab-hero .eyebrow', { opacity: 0, y: 14, duration: .8 }, .1)
    .from('.ab-h1 .ln > span', { yPercent: 115, duration: 1.4, stagger: .12 }, .15)
    .from('.ab-hero-foot > *', { opacity: 0, y: 24, duration: 1, stagger: .1 }, .7)
    .from('.deco .d', { scale: 0, opacity: 0, duration: 1.2, stagger: .1, ease: 'back.out(1.6)' }, .5);

  // idle float, each shape on its own rhythm
  document.querySelectorAll('.deco .d').forEach((d, i) => {
    gsap.to(d, { y: i % 2 ? 18 : -18, x: i % 2 ? -10 : 10, rotation: i % 2 ? 6 : -6, duration: 3.2 + i * .7, ease: 'sine.inOut', repeat: -1, yoyo: true });
  });
  // scroll parallax: wrapper layer so it doesn't fight the idle float
  document.querySelectorAll('.deco .d').forEach(d => {
    const depth = +d.dataset.depth || 30;
    gsap.to(d, { yPercent: depth * 2, ease: 'none', scrollTrigger: { trigger: '.ab-hero', start: 'top top', end: 'bottom top', scrub: true } });
  });
  // mouse parallax on desktop
  if (fine) {
    const hero = document.querySelector('.ab-hero');
    const setters = [...document.querySelectorAll('.deco .d')].map(d => ({ d, depth: +d.dataset.depth || 30, x: gsap.quickTo(d, 'xPercent', { duration: 1.2, ease: 'power3' }) }));
    hero.addEventListener('mousemove', e => {
      const nx = e.clientX / innerWidth - .5;
      setters.forEach(s => s.x(nx * s.depth));
    });
  }
  gsap.to('.ab-h1', { yPercent: -10, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.ab-hero', start: 'top top', end: 'bottom 20%', scrub: true } });

  /* ---------- framed image ---------- */
  gsap.from('#frame', { clipPath: 'inset(8% 6% 8% 6% round 28px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '#frame', start: 'top 92%' } });
  gsap.fromTo('#frame img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '#frame', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('#frame .tag', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#frame', start: 'top 60%' } });
  gsap.to('#frame .tag', { y: -26, ease: 'none', scrollTrigger: { trigger: '#frame', start: 'top bottom', end: 'bottom top', scrub: 1 } });

  /* ---------- marquee (scroll-velocity aware) ---------- */
  document.querySelectorAll('.mq .row').forEach((row, i) => {
    const track = row.querySelector('.track');
    track.innerHTML += track.innerHTML; // duplicate for seamless loop
    const half = track.scrollWidth / 2;
    const dir = i % 2 ? 1 : -1;
    gsap.set(track, { x: dir === -1 ? 0 : -half });
    const t = gsap.to(track, { x: dir === -1 ? -half : 0, duration: 38 + i * 6, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ trigger: '.mq', start: 'top bottom', end: 'bottom top', onUpdate: s => {
      const v = Math.min(Math.abs(s.getVelocity()) / 400, 5);
      gsap.to(t, { timeScale: 1 + v, duration: .3, overwrite: true });
      gsap.to(t, { timeScale: 1, duration: 1.2, delay: .3 });
    } });
  });

  /* ---------- stats ---------- */
  document.querySelectorAll('.ab-stats > div').forEach((d, i) => {
    gsap.fromTo(d, { '--l': 0 }, { '--l': 1, duration: 1.4, ease: 'expo.out', delay: i * .08, scrollTrigger: { trigger: '.ab-stats', start: 'top 85%' } });
    gsap.from(d.children, { opacity: 0, y: 24, duration: 1, stagger: .08, delay: i * .08, ease: 'power3.out', scrollTrigger: { trigger: '.ab-stats', start: 'top 85%' } });
  });

  /* ---------- story: word-by-word scrub ---------- */
  gsap.from('.ab-story-l > *', { opacity: 0, y: 30, duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.ab-story', start: 'top 80%' } });
  document.querySelectorAll('.scrub').forEach(p => {
    p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span class="w">${w} </span>`).join('');
    gsap.to(p.querySelectorAll('.w'), { opacity: 1, ease: 'none', stagger: .1, scrollTrigger: { trigger: p, start: 'top 82%', end: 'bottom 55%', scrub: true } });
  });

  /* ---------- trio ---------- */
  document.querySelectorAll('.t').forEach((t, i) => {
    gsap.to(t.querySelector('.im'), { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: t, start: 'top 88%' } });
    gsap.fromTo(t.querySelector('img'), { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from(t.querySelector('figcaption'), { opacity: 0, y: 12, duration: .9, delay: .3, scrollTrigger: { trigger: t, start: 'top 88%' } });
    gsap.to(t, { y: (i - 1) * -40, ease: 'none', scrollTrigger: { trigger: '.trio', start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- stacking cards ---------- */
  gsap.from('.stack-head > *', { opacity: 0, y: 30, duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.stack-head', start: 'top 85%' } });
  const cards = [...document.querySelectorAll('.card')];
  cards.forEach((c, i) => {
    gsap.from(c.querySelectorAll('small,h3,p'), { opacity: 0, y: 30, duration: 1, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 85%' } });
    const next = cards[i + 1];
    if (next) gsap.to(c, { scale: .94, ease: 'none', scrollTrigger: { trigger: next, start: 'top 75%', end: 'top 20%', scrub: true } });
  });

  /* ---------- leadership ---------- */
  gsap.from('.lead-head > *', { opacity: 0, y: 30, duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.lead-head', start: 'top 85%' } });
  document.querySelectorAll('.p').forEach(p => {
    gsap.to(p.querySelector('.ph'), { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 88%' } });
    gsap.fromTo(p.querySelector('img'), { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from(p.querySelectorAll('b,span'), { opacity: 0, y: 14, duration: .9, stagger: .08, delay: .3, scrollTrigger: { trigger: p, start: 'top 88%' } });
  });

  /* ---------- factories ---------- */
  gsap.from('.fac > .eyebrow, .fac > .h2', { opacity: 0, y: 30, duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.fac', start: 'top 80%' } });
  document.querySelectorAll('.fac-list li').forEach(li => {
    gsap.from(li.querySelector('.nm'), { yPercent: 110, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: li, start: 'top 92%' } });
    gsap.from([li.querySelector('.n'), li.querySelector('.st')], { opacity: 0, duration: 1, delay: .2, scrollTrigger: { trigger: li, start: 'top 92%' } });
    gsap.to(li.querySelector('.nm'), { x: 24, ease: 'none', scrollTrigger: { trigger: li, start: 'top bottom', end: 'bottom top', scrub: true } });
  });


  /* ---------- client experiences ---------- */
  gsap.from('.vx-head > *', { opacity: 0, y: 30, duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.vx-head', start: 'top 85%' } });
  gsap.from('.vx-panel', { clipPath: 'inset(6% 4% 6% 4% round 28px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.vx-panel', start: 'top 90%' } });
  document.querySelectorAll('.vc').forEach((c, i) => {
    gsap.from(c, { opacity: 0, y: 70, rotation: i % 2 ? 2 : -2, duration: 1.2, delay: (i % 2) * .12, ease: 'power4.out', scrollTrigger: { trigger: c, start: 'top 90%' } });
    const av = c.querySelector('.av');
    if (av) gsap.from(av, { scale: 0, duration: .9, delay: .25, ease: 'back.out(1.8)', scrollTrigger: { trigger: c, start: 'top 90%' } });
    const qm = c.querySelector('.qm');
    if (qm) gsap.from(qm, { opacity: 0, scale: .4, rotation: -12, duration: 1, delay: .3, ease: 'back.out(1.6)', scrollTrigger: { trigger: c, start: 'top 90%' } });
    // gentle drift at different speeds
    gsap.to(c, { y: (i % 2 ? -1 : 1) * 24, ease: 'none', scrollTrigger: { trigger: '.vx-panel', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  });

  /* ---------- contact ---------- */
  gsap.from('.cta h2', { opacity: 0, y: 50, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: '.cta', start: 'top 75%' } });
  gsap.from('.cols3 > div', { opacity: 0, y: 24, duration: 1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.cols3', start: 'top 92%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
