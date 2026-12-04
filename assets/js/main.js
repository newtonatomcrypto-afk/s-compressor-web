/* S-COMPRESSOR — site scripts (vanilla, no dependencies) */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Mobile navigation ---------- */
  var burger = $('[data-burger]');
  var nav = $('[data-nav]');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Hero slider ---------- */
  var hero = $('[data-slider]');
  if (hero) {
    var slides = $$('.hero__slide', hero);
    var dotsWrap = $('.hero__dots', hero);
    var index = 0, timer = null, DELAY = 6000;

    function dotLabel(i) {
      var en = document.documentElement.lang === 'en';
      return (en ? 'Go to slide ' : 'ไปที่สไลด์ที่ ') + (i + 1);
    }
    slides.forEach(function (_, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', dotLabel(i));
      b.addEventListener('click', function () { go(i); restart(); });
      dotsWrap.appendChild(b);
    });
    document.addEventListener('langchange', function () {
      $$('button', dotsWrap).forEach(function (b, i) { b.setAttribute('aria-label', dotLabel(i)); });
    });
    var dots = $$('button', dotsWrap);

    function go(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle('is-active', n === index); });
      dots.forEach(function (d, n) { d.classList.toggle('is-active', n === index); });
    }
    function next() { go(index + 1); }
    function prev() { go(index - 1); }
    function restart() { clearInterval(timer); timer = setInterval(next, DELAY); }

    var nextBtn = $('[data-next]', hero);
    var prevBtn = $('[data-prev]', hero);
    if (nextBtn) nextBtn.addEventListener('click', function () { next(); restart(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restart(); });

    hero.addEventListener('mouseenter', function () { clearInterval(timer); });
    hero.addEventListener('mouseleave', restart);

    /* swipe */
    var x0 = null;
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) { dx < 0 ? next() : prev(); restart(); }
      x0 = null;
    });

    go(0);
    restart();
  }

  /* ---------- Reveal on scroll ---------- */
  var revealables = $$('.reveal');
  if (revealables.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });   // threshold 0: กล่องที่สูงกว่าจอก็ยังโผล่
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Counter animation (stats) ---------- */
  var counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, target = parseInt(el.getAttribute('data-count'), 10) || 0;
        var start = null, dur = 1200;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          // suffix is read each frame so a language switch mid-animation stays correct
          el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))) + (el.getAttribute('data-suffix') || '');
          if (p < 1) requestAnimationFrame(step);
          else el.setAttribute('data-counted', '1');
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Floating chat bubble ---------- */
  var chat = $('[data-chat]');
  if (chat) {
    var chatToggle = $('[data-chat-toggle]', chat);
    function setChat(open) {
      chat.classList.toggle('is-open', open);
      chatToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    chatToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setChat(!chat.classList.contains('is-open'));
    });
    document.addEventListener('click', function (e) {
      if (!chat.contains(e.target)) setChat(false);
    });
    // ปิดเมนูหลังเลือกช่องทางแล้ว
    $$('a', chat).forEach(function (a) {
      a.addEventListener('click', function () { setChat(false); });
    });
  }

  /* ---------- Back to top ---------- */
  var toTop = $('[data-totop]');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('is-on', window.scrollY > 500);
    }, { passive: true });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Filters (products / gallery) ----------
     แถวตัวกรอง : data-filters="#grid" data-filter-key="cat"
     รายการ     : data-cat="screw"                                        */
  var filterState = {};

  function applyFilters(sel) {
    var state = filterState[sel] || {};
    var keys = Object.keys(state);

    $$(sel + ' [data-cat]').forEach(function (it) {
      var show = keys.every(function (k) {
        var want = state[k];
        if (want === 'all') return true;
        var have = (it.getAttribute('data-' + k) || '').split(/\s+/);
        return have.indexOf(want) > -1;
      });
      it.style.display = show ? '' : 'none';
    });
  }

  $$('[data-filters]').forEach(function (bar) {
    var sel = bar.getAttribute('data-filters');
    var key = bar.getAttribute('data-filter-key') || 'cat';
    var on0 = $('button.is-active', bar);
    filterState[sel] = filterState[sel] || {};
    filterState[sel][key] = on0 ? on0.getAttribute('data-filter') : 'all';   // เริ่มที่ปุ่มที่ active อยู่

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      $$('button', bar).forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      filterState[sel][key] = btn.getAttribute('data-filter');
      applyFilters(sel);
    });
  });

  Object.keys(filterState).forEach(applyFilters);

  // ลิงก์จากหน้าอื่นที่ชี้เข้ามาในหมวดที่แท็บอื่นถืออยู่ เช่น products.html#parts
  (function () {
    var id = (window.location.hash || '').slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    var box = el && el.closest('[data-cat]');
    if (!box) return;
    $$('[data-filters]').forEach(function (bar) {
      var sel = bar.getAttribute('data-filters');
      var grid = $(sel);
      if (!grid || !grid.contains(box)) return;
      var want = box.getAttribute('data-cat');
      var btn = $('button[data-filter="' + want + '"]', bar);
      if (!btn) return;
      $$('button', bar).forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      filterState[sel][bar.getAttribute('data-filter-key') || 'cat'] = want;
      applyFilters(sel);
      el.scrollIntoView();
    });
  })();

  /* ---------- Lightbox ---------- */
  var lbox = $('[data-lightbox]');
  function closeLightbox() { if (lbox) lbox.classList.remove('is-open'); }
  if (lbox) {
    var lImg = $('img', lbox), lCap = $('.lbox__cap', lbox);
    $$('.gal figure').forEach(function (fig) {
      fig.addEventListener('click', function () {
        var img = $('img', fig), cap = $('figcaption', fig);
        lImg.src = img.getAttribute('src');
        lImg.alt = img.alt || '';
        lCap.textContent = cap ? cap.textContent : '';
        lCap.hidden = !lCap.textContent;
        lbox.classList.add('is-open');
      });
    });
    lbox.addEventListener('click', function (e) {
      if (e.target === lbox || e.target.closest('.lbox__close')) closeLightbox();
    });
  }

  /* ---------- Contact form (ส่งผ่าน Web3Forms) ---------- */
  var form = $('[data-contact-form]');
  if (form) {
    var KEY_TODO = 'PASTE-WEB3FORMS-ACCESS-KEY';
    var sendBtn = $('button[type="submit"]', form);

    var hideMsgs = function () {
      var o = $('.form__ok', form);
      if (o) o.classList.remove('is-on');
      $$('.form__err', form).forEach(function (el) { el.classList.remove('is-on'); });
    };
    var showMsg = function (kind) {
      var el = kind === 'ok' ? $('.form__ok', form) : $('[data-form-msg="' + kind + '"]', form);
      if (!el) return;
      el.classList.add('is-on');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    var setSending = function (on) {
      if (!sendBtn) return;
      if (on) sendBtn.classList.add('is-sending'); else sendBtn.classList.remove('is-sending');
      sendBtn.disabled = !!on;
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      hideMsgs();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var keyEl = form.querySelector('[name="access_key"]');
      var key = keyEl ? (keyEl.value || '').trim() : '';
      var url = form.getAttribute('data-endpoint');

      /* ยังไม่ได้ใส่ access key จริง -> ห้ามขึ้นข้อความขอบคุณหลอกลูกค้า */
      if (!url || !key || key === KEY_TODO || !window.fetch) { showMsg('offline'); return; }

      setSending(true);
      fetch(url, { method: 'POST', body: new FormData(form) })
        .then(function (r) { return r.json()['catch'](function () { return {}; }); })
        .then(function (d) {
          setSending(false);
          if (d && d.success) { showMsg('ok'); form.reset(); }
          else { showMsg('fail'); }
        })['catch'](function () { setSending(false); showMsg('fail'); });
    });
  }

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear() + 543; });
})();
