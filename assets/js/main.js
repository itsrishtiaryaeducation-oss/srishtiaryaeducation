/* ============ SITE CONFIG — edit these values only ============ */
const CONFIG = {
  whatsapp: '919999999999',          // WhatsApp number with country code, no + or spaces
  phoneDisplay: '+91 9473471995',
  email: 'aryasrishtieducationpvtltd@gmail.com',
  address: 'Corporate Office address —  Ramnath Prasad, Bagha, ward no-24, PO Suhird Nagar, Begusarai Bihar-851218',
  website: 'www.srishtiaryaeducation.com',
  newsletterEndpoint: ''             // optional: Formspree / Google Apps Script / your API URL (POST JSON)
};
/* ================================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const safe = fn => { try { return fn(); } catch (e) { return null; } };

document.addEventListener('DOMContentLoaded', () => {
  // fill config values
  $$('[data-cfg]').forEach(el => {
    const k = el.dataset.cfg;
    if (k === 'phone') { el.textContent = CONFIG.phoneDisplay; if (el.tagName === 'A') el.href = 'tel:+' + CONFIG.whatsapp; }
    if (k === 'phone-btn') el.href = 'tel:+' + CONFIG.whatsapp;
    if (k === 'email') { el.textContent = CONFIG.email; if (el.tagName === 'A') el.href = 'mailto:' + CONFIG.email; }
    if (k === 'address') el.textContent = CONFIG.address;
    if (k === 'website') el.textContent = CONFIG.website;
    if (k === 'wa') el.href = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(el.dataset.msg || 'Hello SRISHTIARYA Education, I would like to know more.');
  });
  $$('#year').forEach(e => e.textContent = new Date().getFullYear());

  // nav
  const nav = $('#nav'), prog = $('#progress'), totop = $('#totop');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav && nav.classList.toggle('scrolled', y > 30);
    prog && (prog.style.width = (h > 0 ? y / h * 100 : 0) + '%');
    totop && totop.classList.toggle('show', y > 700);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const drawer = $('#drawer-wrap');
  $('#burger')?.addEventListener('click', () => drawer.classList.add('open'));
  $$('[data-close]').forEach(b => b.addEventListener('click', () => drawer.classList.remove('open')));
  addEventListener('keydown', e => { if (e.key === 'Escape') drawer.classList.remove('open'); });

  // reveal
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  // counters
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, suf = el.dataset.suffix || '', dur = 1600, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / dur, 1), v = Math.round(to * (1 - Math.pow(1 - p, 4))); el.textContent = v + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  // 3D tilt on glass cards (desktop only)
  if (matchMedia('(hover:hover) and (min-width:1024px)').matches) {
    $$('.tilt').forEach(c => {
      c.addEventListener('mousemove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.setProperty('--ry', (x * 8) + 'deg'); c.style.setProperty('--rx', (-y * 8) + 'deg');
      });
      c.addEventListener('mouseleave', () => { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
    });
    // parallax blobs
    addEventListener('mousemove', e => {
      const x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
      $$('[data-par]').forEach(el => el.style.transform = `translate(${x * +el.dataset.par}px,${y * +el.dataset.par}px)`);
    });
  }

  // FAQ
  $$('.faq button').forEach(b => b.addEventListener('click', () => {
    const f = b.closest('.faq'), was = f.classList.contains('open');
    $$('.faq').forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); }); if (!was) { f.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  }));

  // Hero slider
  const slider = $('.slider');
  if (slider) {
    const slides = $$('.slide', slider), dots = $$('.dot', slider), thumbs = $$('.thumb', slider), bar = $('.sbar', slider), cnt = $('#slide-count');
    let i = 0, timer, paused = false; const DUR = 6500;
    const go = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('active', k === i));
      dots.forEach((d, k) => d.classList.toggle('active', k === i));
      thumbs.forEach((d, k) => d.classList.toggle('active', k === i));
      if (cnt) cnt.textContent = String(i + 1).padStart(2, '0');
      if (bar) { bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run'); }
      clearTimeout(timer); timer = setTimeout(() => !paused ? go(i + 1) : go(i), DUR);
    };
    $('#prev')?.addEventListener('click', () => go(i - 1));
    $('#next')?.addEventListener('click', () => go(i + 1));
    dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
    thumbs.forEach((d, k) => d.addEventListener('click', () => go(k)));
    slider.addEventListener('mouseenter', () => { paused = true; bar?.style.setProperty('animation-play-state', 'paused'); });
    slider.addEventListener('mouseleave', () => { paused = false; bar?.style.setProperty('animation-play-state', 'running'); });
    let sx = 0;
    slider.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    slider.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1)); });
    addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); });
    go(0);
  }

  // WhatsApp tooltip
  const tip = $('#wa-tip');
  if (tip) { setTimeout(() => tip.classList.add('show'), 3500); setTimeout(() => tip.classList.remove('show'), 10000); }

  // Contact form -> WhatsApp (and email fallback)
  const cf = $('#contact-form');
  if (cf) {
    const build = () => {
      const d = Object.fromEntries(new FormData(cf));
      return `*New enquiry — SRISHTIARYA Education*\n\n*Name:* ${d.name}\n*Phone:* ${d.phone}\n*Email:* ${d.email || '-'}\n*I am a:* ${d.role}\n*Interested in:* ${d.topic}\n\n*Message:*\n${d.message}`;
    };
    cf.addEventListener('submit', e => {
      e.preventDefault(); if (!cf.checkValidity()) return cf.reportValidity();
      window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(build()), '_blank');
      $('#form-ok')?.classList.remove('hidden'); cf.reset();
    });
    $('#send-mail')?.addEventListener('click', () => {
      if (!cf.checkValidity()) return cf.reportValidity();
      location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Website enquiry — SRISHTIARYA Education')}&body=${encodeURIComponent(build().replace(/\*/g, ''))}`;
    });
  }

  // Newsletter (footer, every page)
  $$('.newsletter').forEach(f => f.addEventListener('submit', async e => {
    e.preventDefault();
    const email = f.querySelector('input[type=email]').value.trim(), msg = f.parentElement.querySelector('.nl-msg');
    if (!email) return;
    let ok = true;
    if (CONFIG.newsletterEndpoint) {
      try { const r = await fetch(CONFIG.newsletterEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email, source: location.pathname }) }); ok = r.ok; } catch (_) { ok = false; }
    } else {
      safe(() => { const l = JSON.parse(localStorage.getItem('sa_news') || '[]'); l.push({ email, at: new Date().toISOString() }); localStorage.setItem('sa_news', JSON.stringify(l)); });
    }
    msg.textContent = ok ? '✓ Thank you! You are subscribed to SRISHTIARYA updates.' : 'Something went wrong. Please try again or WhatsApp us.';
    msg.className = 'nl-msg mt-3 text-sm font-semibold ' + (ok ? 'text-emerald-700' : 'text-red-600');
    if (ok) f.reset();
  }));
});




// No inspect website code, please


/* Website Basic Protection */

// (function () {
//     "use strict";

//     // Disable right click
//     document.addEventListener("contextmenu", function (e) {
//         e.preventDefault();
//     });

//     // Disable text selection (optional)
//     document.addEventListener("selectstart", function (e) {
//         e.preventDefault();
//     });

//     // Disable common inspect shortcuts
//     document.addEventListener("keydown", function (e) {
//         const key = e.key.toUpperCase();

//         if (
//             e.key === "F12" ||
//             (e.ctrlKey && e.shiftKey &&
//                 ["I", "J", "C"].includes(key)) ||
//             (e.ctrlKey && key === "U") ||
//             (e.ctrlKey && key === "S")
//         ) {
//             e.preventDefault();
//             e.stopPropagation();
//         }
//     }, true);

// })();
