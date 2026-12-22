import '@fontsource-variable/eb-garamond';
import '@fontsource-variable/eb-garamond/wght-italic.css';
import '@fontsource-variable/inter';
import './style.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';
import { AV, SCALES } from './marks.js';
import { site } from './content.mjs';

gsap.registerPlugin(ScrollTrigger, SplitText, MorphSVGPlugin, DrawSVGPlugin);

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

/* ---------------- Smooth scroll ---------------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const lockScroll = (on) => {
  if (lenis) on ? lenis.stop() : lenis.start();
  html.classList.toggle('no-scroll', on);
};

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const target = $(a.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  lenis ? lenis.scrollTo(target, { offset: -80, duration: 1.4 }) : target.scrollIntoView({ behavior: 'smooth' });
});

/* ---------------- Logo morph ---------------- */
function bindLogoMorph() {
  $$('[data-logo]').forEach((logo) => {
    const path = $('.mark-path', logo);
    if (!path) return;
    const glyphs = $$('.wm-glyph', logo);
    const gold = '#c9a46b';
    let ripple;
    logo.addEventListener('mouseenter', () => {
      gsap.to(path, { morphSVG: SCALES, duration: 0.7, ease: 'power3.inOut', overwrite: true });
      if (!glyphs.length || reduced) return;
      // Letters ripple through one after another and pick up the gold of the mark.
      if (ripple) ripple.kill();
      ripple = gsap
        .timeline()
        .to(glyphs, { y: -7, scaleY: 1.12, fill: gold, duration: 0.22, ease: 'power2.out', stagger: 0.022 })
        .to(glyphs, { y: 0, scaleY: 1, duration: 0.6, ease: 'elastic.out(1, 0.45)', stagger: 0.022 }, 0.22);
    });
    logo.addEventListener('mouseleave', () => {
      gsap.to(path, { morphSVG: AV, duration: 0.7, ease: 'power3.inOut', overwrite: true });
      if (!glyphs.length) return;
      gsap.to(glyphs, {
        fill: getComputedStyle(logo).color,
        duration: 0.35,
        stagger: { each: 0.015, from: 'end' },
        onComplete: () => gsap.set(glyphs, { clearProps: 'fill' }),
      });
    });
  });
}

/* ---------------- Loader / page transitions ---------------- */
function runLoader() {
  return new Promise((resolve) => {
    const loader = $('[data-loader]');
    if (!html.classList.contains('first-visit') || !loader || reduced) {
      if (loader) loader.remove();
      return resolve();
    }
    sessionStorage.setItem('av-loaded', '1');
    lockScroll(true);
    const path = $('[data-loader-path]', loader);
    const count = { v: 0 };
    const counter = $('[data-loader-count]', loader);
    const tl = gsap.timeline({
      onComplete: () => {
        loader.remove();
        html.classList.remove('first-visit');
        lockScroll(false);
        resolve();
      },
    });
    tl.set(path, { drawSVG: '0%', fillOpacity: 0 })
      .to(count, { v: 100, duration: 2.4, ease: 'power2.inOut', onUpdate: () => (counter.textContent = Math.round(count.v)) }, 0)
      .to(path, { drawSVG: '100%', duration: 1.3, ease: 'power2.inOut' }, 0)
      .to(path, { fillOpacity: 1, duration: 0.5 }, 1.1)
      .to(path, { morphSVG: AV, duration: 0.9, ease: 'expo.inOut' }, 1.6)
      .from('.loader-name .wm-glyph', { autoAlpha: 0, y: 14, duration: 0.6, ease: 'expo.out', stagger: 0.035 }, 1.7)
      .to('.loader-inner', { scale: 0.9, autoAlpha: 0, duration: 0.5, ease: 'power2.in' }, 2.6)
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, 2.9);
  });
}

function curtainIn() {
  const curtain = $('[data-curtain]');
  if (!html.classList.contains('transitioning') || !curtain) return Promise.resolve();
  sessionStorage.removeItem('av-transition');
  return new Promise((resolve) => {
    gsap
      .timeline({ onComplete: () => { html.classList.remove('transitioning'); gsap.set(curtain, { clearProps: 'all' }); resolve(); } })
      .to('.curtain-mark .mark-path', { morphSVG: AV, duration: 0.5, ease: 'power2.inOut' }, 0)
      .to(curtain, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, 0.25);
  });
}

function bindPageLeave() {
  const curtain = $('[data-curtain]');
  if (!curtain || reduced) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (a.target === '_blank' || url.origin !== location.origin || a.hasAttribute('download')) return;
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    sessionStorage.setItem('av-transition', '1');
    const path = $('.curtain-mark .mark-path', curtain);
    gsap.set(path, { morphSVG: AV });
    gsap
      .timeline({ onComplete: () => (location.href = url.href) })
      .fromTo(curtain, { clipPath: 'inset(100% 0 0 0)', visibility: 'visible' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.7, ease: 'expo.inOut' })
      .to(path, { morphSVG: SCALES, duration: 0.5, ease: 'power2.inOut' }, 0.35);
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      gsap.set(curtain, { clearProps: 'all' });
      html.classList.remove('transitioning');
    }
  });
}

/* ---------------- Header ---------------- */
function bindHeader() {
  const header = $('[data-header]');
  if (!header) return;
  let last = 0;
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      header.classList.toggle('is-scrolled', y > 40);
      header.classList.toggle('is-hidden', y > 300 && y > last && !html.classList.contains('menu-open'));
      last = y;
    },
  });
  const progress = $('[data-progress]');
  if (progress) gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  const toggle = $('[data-menu-toggle]');
  const menu = $('[data-mobile-menu]');
  if (!toggle || !menu) return;
  const items = $$('li, .btn', menu);
  const tl = gsap
    .timeline({ paused: true })
    .set(menu, { visibility: 'visible' })
    .fromTo(menu, { clipPath: 'circle(0% at 100% 0%)' }, { clipPath: 'circle(150% at 100% 0%)', duration: 0.8, ease: 'expo.inOut' })
    .from(items, { y: 40, autoAlpha: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' }, 0.35);
  toggle.addEventListener('click', () => {
    const open = !html.classList.contains('menu-open');
    html.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    lockScroll(open);
    open ? tl.timeScale(1).play() : tl.timeScale(1.6).reverse();
  });
}

/* ---------------- Disclaimer ---------------- */
function disclaimer() {
  const modal = $('[data-disclaimer]');
  if (!modal || localStorage.getItem('av-disclaimer')) return;
  modal.hidden = false;
  lockScroll(true);
  gsap.fromTo(modal, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
  gsap.from('.disclaimer-card', { y: 40, scale: 0.97, autoAlpha: 0, duration: 0.7, ease: 'expo.out', delay: 0.1 });
  $('[data-disclaimer-agree]', modal).addEventListener('click', () => {
    localStorage.setItem('av-disclaimer', '1');
    gsap.to(modal, { autoAlpha: 0, duration: 0.4, onComplete: () => { modal.hidden = true; lockScroll(false); } });
  });
}

/* ---------------- Hero ---------------- */
function heroIntro() {
  const title = $('[data-hero-title]');
  if (!title) return;
  const split = SplitText.create(title, { type: 'words,chars', mask: 'words' });
  gsap.set('[data-hero-title], [data-hero-item], [data-hero-seal]', { visibility: 'visible' });
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from(split.chars, { yPercent: 110, duration: 1.1, stagger: 0.018 })
    .from('[data-hero-item]', { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 0.3)
    .from('[data-hero-arch]', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' }, 0.1)
    .from('[data-hero-arch] img', { scale: 1.4, duration: 1.8 }, 0.1)
    .from('[data-hero-seal]', { scale: 0, rotate: -90, duration: 1.2 }, 1);
  gsap.to('[data-hero-seal] svg', { rotate: 360, duration: 24, repeat: -1, ease: 'none' });

  const draw = $('[data-draw]');
  if (draw) {
    gsap.fromTo(draw, { drawSVG: '0%' }, { drawSVG: '100%', duration: 3, ease: 'power1.inOut', delay: 0.3 });
    gsap.to('.hero-watermark', { yPercent: 25, rotate: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
  gsap.to('[data-hero-arch] img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------------- Scroll animations ---------------- */
function headings() {
  $$('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.1,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }),
    });
  });
}

function reveals() {
  gsap.set('[data-reveal]', { y: 36, autoAlpha: 0 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08, ease: 'power3.out', overwrite: true }),
  });

  $$('[data-img-reveal]').forEach((wrap) => {
    const im = $('img', wrap);
    gsap
      .timeline({ scrollTrigger: { trigger: wrap, start: 'top 85%', once: true } })
      .from(wrap, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' })
      .from(im, { scale: 1.35, duration: 1.8, ease: 'expo.out' }, 0.1);
    gsap.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  $$('.page-hero-img').forEach((im) => {
    gsap.fromTo(im, { scale: 1.25 }, { scale: 1.05, duration: 2, ease: 'expo.out' });
    gsap.to(im, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: im.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  });

  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count;
    const plain = el.dataset.plain !== undefined;
    const obj = { v: plain ? end - 30 : 0 };
    el.textContent = obj.v;
    gsap.to(obj, {
      v: end,
      duration: 2,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => (el.textContent = Math.round(obj.v)),
    });
  });

  const line = $('[data-timeline-line]');
  if (line) gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-timeline]', start: 'top 70%', end: 'bottom 70%', scrub: true } });


  $$('.cta-watermark svg').forEach((svg) =>
    gsap.fromTo(svg, { rotate: -15 }, { rotate: 15, ease: 'none', scrollTrigger: { trigger: svg.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } })
  );
}

function marquee() {
  const track = $('[data-marquee]');
  if (!track) return;
  const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
  let dir = 1;
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      if (self.direction !== dir) dir = self.direction;
      const boost = gsap.utils.clamp(1, 6, Math.abs(self.getVelocity()) / 300);
      gsap.to(loop, { timeScale: dir * boost, duration: 0.2, overwrite: true });
      gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.2 });
    },
  });
}

function horizontalProcess() {
  const section = $('[data-hscroll]');
  const track = $('[data-hscroll-track]');
  if (!section || !track) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const dist = () => track.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(track).paddingLeft);
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + dist(), pin: '.process-pin', scrub: 0.8, invalidateOnRefresh: true },
    });
    gsap.fromTo('[data-hscroll-bar]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + dist(), scrub: true } });
    $$('.process-card', track).forEach((card) =>
      gsap.from(card, { autoAlpha: 0.25, scale: 0.92, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 95%', end: 'left 60%', scrub: true } })
    );
  });
}

function toc() {
  const links = $$('[data-toc] a');
  links.forEach((a) => {
    const sec = $(a.getAttribute('href'));
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 40%',
      end: 'bottom 40%',
      onToggle: (self) => self.isActive && links.forEach((l) => l.classList.toggle('is-active', l === a)),
    });
  });
}

/* ---------------- Interactions ---------------- */
function accordions() {
  $$('[data-accordion]').forEach((acc) => {
    const items = $$('.acc-item', acc);
    items.forEach((item) => {
      const body = $('.acc-body', item);
      if (item.classList.contains('is-open')) gsap.set(body, { height: 'auto' });
      $('.acc-head', item).addEventListener('click', () => {
        const open = !item.classList.contains('is-open');
        items.forEach((o) => {
          if (o !== item && o.classList.contains('is-open')) {
            o.classList.remove('is-open');
            $('.acc-head', o).setAttribute('aria-expanded', 'false');
            gsap.to($('.acc-body', o), { height: 0, duration: 0.5, ease: 'power3.inOut' });
          }
        });
        item.classList.toggle('is-open', open);
        $('.acc-head', item).setAttribute('aria-expanded', open);
        gsap.to(body, { height: open ? 'auto' : 0, duration: 0.6, ease: 'power3.inOut', onComplete: () => ScrollTrigger.refresh() });
        if (open && item.dataset.hoverIndex) swapImg(+item.dataset.hoverIndex);
      });
      if (item.dataset.hoverIndex && finePointer) item.addEventListener('mouseenter', () => swapImg(+item.dataset.hoverIndex));
    });
  });
}

function swapImg(i) {
  const imgs = $$('[data-hover-img] img');
  imgs.forEach((im, k) => {
    if (k === i && !im.classList.contains('is-active')) {
      im.classList.add('is-active');
      gsap.fromTo(im, { clipPath: 'inset(0 0 100% 0)', scale: 1.15 }, { clipPath: 'inset(0 0 0% 0)', scale: 1, duration: 0.9, ease: 'expo.out', zIndex: 2 });
    } else if (k !== i && im.classList.contains('is-active')) {
      im.classList.remove('is-active');
      gsap.set(im, { zIndex: 1 });
    }
  });
}

function magnetic() {
  if (!finePointer || reduced) return;
  $$('.magnetic').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.3);
      yTo((e.clientY - r.top - r.height / 2) * 0.4);
    });
    el.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
  });
}

function tilt() {
  if (!finePointer || reduced) return;
  $$('[data-tilt]').forEach((el) => {
    gsap.set(el, { transformPerspective: 900 });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3' });
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - 0.5) * 10);
      rx((0.5 - py) * 10);
      el.style.setProperty('--mx', px * 100 + '%');
      el.style.setProperty('--my', py * 100 + '%');
    });
    el.addEventListener('mouseleave', () => { rx(0); ry(0); });
  });
}

function cursor() {
  const c = $('[data-cursor]');
  if (!c || !finePointer || reduced) return c && c.remove();
  html.classList.add('has-cursor');
  // The dot replaces the system cursor, so it tracks the pointer with no lag.
  gsap.set(c, { autoAlpha: 0 });
  const xSet = gsap.quickSetter(c, 'x', 'px');
  const ySet = gsap.quickSetter(c, 'y', 'px');
  let shown = false;
  window.addEventListener('mousemove', (e) => {
    xSet(e.clientX);
    ySet(e.clientY);
    if (!shown) { shown = true; gsap.to(c, { autoAlpha: 1, duration: 0.2 }); }
  }, { passive: true });
  document.addEventListener('mouseover', (e) => {
    const t = e.target.closest('a, button, [data-tilt], input, select, textarea, label');
    c.classList.toggle('is-link', !!t && !t.closest('.insight-card, .practice-card, .feature-insight, .blog-card, .blog-pop-link'));
    c.classList.toggle('is-view', !!e.target.closest('.insight-card, .practice-card, .feature-insight, .blog-card, .blog-pop-link'));
  });
  document.addEventListener('mouseleave', () => gsap.to(c, { autoAlpha: 0 }));
  document.addEventListener('mouseenter', () => gsap.to(c, { autoAlpha: 1 }));
}

// Uses the same LinkedIn URL as the rest of the site (src/content.mjs → site.linkedin).
const linkedinLink = () => `<a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`;

function forms() {
  $$('[data-enquiry]').forEach((form) => {
    const status = $('[data-form-status]', form);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        status.textContent = 'Please complete the required fields.';
        gsap.fromTo(form, { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
        return;
      }
      const btn = $('button[type="submit"]', form);
      btn.disabled = true;
      if (form.action && form.getAttribute('action')) {
        try {
          const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
          if (!res.ok) throw new Error();
          status.textContent = 'Thank you. Your enquiry has been received and will be read personally.';
          form.reset();
        } catch {
          status.innerHTML = `Something went wrong. Please try again or reach out on ${linkedinLink()}.`;
        }
      } else {
        status.innerHTML = `Thank you. Online enquiries are being set up; in the meantime, please reach out via ${linkedinLink()}.`;
      }
      btn.disabled = false;
      gsap.from(status, { y: 10, autoAlpha: 0, duration: 0.5 });
    });
  });
}

/* ---------------- Blogs: Instagram grid ---------------- */
// Each card shows a fixed window of Instagram's caption-free embed (header + image),
// scaled to the card's width, so every card is the same size.
const EMBED_W = 326;
function fitEmbeds() {
  const fit = () => $$('.blog-embed').forEach((el) => el.style.setProperty('--s', el.clientWidth / EMBED_W));
  fit();
  new ResizeObserver(fit).observe(document.body);
}

function blogs() {
  const grid = $('[data-blog-grid]');
  if (!grid) return;
  const cards = $$('[data-blog-card]', grid);
  const pop = $('[data-blog-pop]');
  const popCard = $('[data-blog-pop-card]', pop);
  const frame = $('[data-blog-pop-frame]', pop);
  const link = $('[data-blog-pop-link]', pop);
  fitEmbeds();

  // Click (or Enter) brings a card to the front; clicking the popped card opens Instagram.
  let from = null;
  const open = (card) => {
    from = card;
    $('[data-blog-pop-n]', pop).textContent = $('.blog-n', card).textContent;
    $('[data-blog-pop-kind]', pop).textContent = $('.blog-kind', card).textContent;
    link.href = card.dataset.url;
    frame.src = card.dataset.embed;
    pop.hidden = false;
    lockScroll(true);
    const s = $('.blog-embed', popCard);
    s.style.setProperty('--s', s.clientWidth / EMBED_W);
    card.classList.add('is-source');
    if (reduced) return link.focus();
    const a = card.getBoundingClientRect();
    const b = popCard.getBoundingClientRect();
    gsap.timeline({ onComplete: () => link.focus() })
      .fromTo('.blog-pop-shade', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0)
      .fromTo(popCard,
        { x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2), scale: a.width / b.width },
        { x: 0, y: 0, scale: 1, duration: 0.75, ease: 'back.out(1.25)' }, 0)
      .fromTo('.blog-pop-close', { autoAlpha: 0, rotate: -90 }, { autoAlpha: 1, rotate: 0, duration: 0.5 }, 0.3)
      .fromTo('.blog-pop-cta', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.45);
  };
  const close = () => {
    if (pop.hidden) return;
    const card = from;
    const done = () => {
      pop.hidden = true;
      frame.removeAttribute('src');
      card.classList.remove('is-source');
      gsap.set([popCard, '.blog-pop-shade'], { clearProps: 'all' });
      lockScroll(false);
      card.focus({ preventScroll: true });
    };
    if (reduced) return done();
    const a = card.getBoundingClientRect();
    const b = popCard.getBoundingClientRect();
    gsap.timeline({ onComplete: done })
      .to('.blog-pop-close', { autoAlpha: 0, duration: 0.2 }, 0)
      .to(popCard, { x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2), scale: a.width / b.width, duration: 0.5, ease: 'power3.inOut' }, 0)
      .to('.blog-pop-shade', { autoAlpha: 0, duration: 0.4 }, 0.1);
  };
  cards.forEach((card) => {
    card.addEventListener('click', () => open(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card); }
    });
  });
  $$('[data-blog-close]', pop).forEach((el) => el.addEventListener('click', close));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close());
  link.addEventListener('click', () => setTimeout(close, 300));

  // Filter chips: cards leave, the rest slide in sideways.
  const visible = () => cards.filter((c) => c.style.display !== 'none');
  $$('[data-blog-filter]').forEach((chip) =>
    chip.addEventListener('click', () => {
      if (chip.classList.contains('is-on')) return;
      $$('[data-blog-filter]').forEach((c) => { c.classList.toggle('is-on', c === chip); c.setAttribute('aria-pressed', c === chip); });
      const k = chip.dataset.blogFilter;
      const apply = () => {
        cards.forEach((c) => (c.style.display = k === 'all' || c.dataset.kind === k ? '' : 'none'));
        if (!reduced) gsap.fromTo(visible(), { x: 70, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, stagger: 0.05, ease: 'expo.out', clearProps: 'transform' });
        ScrollTrigger.refresh();
      };
      if (reduced) return apply();
      gsap.to(visible(), { x: -50, autoAlpha: 0, duration: 0.28, stagger: 0.02, ease: 'power2.in', onComplete: apply });
    })
  );

  // Entrance: each row slides in from the right, card after card.
  if (!reduced) {
    gsap.set(cards, { x: 110, autoAlpha: 0 });
    ScrollTrigger.batch(cards, {
      start: 'top 92%',
      once: true,
      onEnter: (els) => gsap.to(els, { x: 0, autoAlpha: 1, duration: 1, stagger: 0.08, ease: 'expo.out', clearProps: 'transform' }),
    });
  }
}

/* ---------------- Boot ---------------- */
async function boot() {
  bindLogoMorph();
  bindPageLeave();
  bindHeader();
  accordions();
  forms();
  cursor();
  magnetic();
  tilt();
  blogs();

  if (reduced) {
    $$('[data-loader]').forEach((l) => l.remove());
    html.classList.remove('first-visit', 'transitioning');
    disclaimer();
    return;
  }

  await document.fonts.ready;
  headings();
  reveals();
  marquee();
  horizontalProcess();
  toc();

  await Promise.all([runLoader(), curtainIn()]);
  // Header name writes itself in, letter by letter.
  gsap.from('.site-header .wm-glyph', { autoAlpha: 0, y: 12, duration: 0.7, ease: 'expo.out', stagger: 0.03, delay: 0.1 });
  heroIntro();
  disclaimer();
  ScrollTrigger.refresh();
}

boot();
