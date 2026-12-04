/* 萬磨石磨腸粉｜ONE MORE RICE ROLL — main.js（原生 JavaScript，無框架） */
(function () {
  'use strict';

  /* ---------- 美味實拍：38 張（對應 assets/photos/photos.json） ---------- */
  var GALLERY = [
    { file: 'assets/photos/shrimp.webp', thumb: 'assets/photos/shrimp-thumb.webp', name: '職人手剝脆彈大蝦', popular: true, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/pork-egg.webp', thumb: 'assets/photos/pork-egg-thumb.webp', name: '鮮肉雞蛋', popular: true, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/surf-turf-beef.webp', thumb: 'assets/photos/surf-turf-beef-thumb.webp', name: '海陸雙享（牛五花＋大蝦）', popular: true, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/garlic-chicken.webp', thumb: 'assets/photos/garlic-chicken-thumb.webp', name: '台式蒜香嫩雞', popular: true, category: '招牌腸粉', w: 720, h: 526 },
    { file: 'assets/photos/beef.webp', thumb: 'assets/photos/beef-thumb.webp', name: '嚴選鮮嫩牛五花', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/pork-collar.webp', thumb: 'assets/photos/pork-collar-thumb.webp', name: '嚴選霜降梅花豬', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/veggie-egg.webp', thumb: 'assets/photos/veggie-egg-thumb.webp', name: '田園時蔬滑蛋（無肉）', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/loofah-pork.webp', thumb: 'assets/photos/loofah-pork-thumb.webp', name: '清甜絲瓜鮮肉', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/loofah-whitebait.webp', thumb: 'assets/photos/loofah-whitebait-thumb.webp', name: '清甜絲瓜吻仔魚', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/loofah-shrimp.webp', thumb: 'assets/photos/loofah-shrimp-thumb.webp', name: '絲瓜蝦仁', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/surf-turf-chicken.webp', thumb: 'assets/photos/surf-turf-chicken-thumb.webp', name: '海陸雙享（嫩雞＋大蝦）', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/surf-turf-pork.webp', thumb: 'assets/photos/surf-turf-pork-thumb.webp', name: '海陸雙享（梅花豬＋大蝦）', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/loofah-chicken.webp', thumb: 'assets/photos/loofah-chicken-thumb.webp', name: '絲瓜嫩雞', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/shrimp-burst.webp', thumb: 'assets/photos/shrimp-burst-thumb.webp', name: '痛風蝦爆', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/beef-max.webp', thumb: 'assets/photos/beef-max-thumb.webp', name: '爆量超牛', popular: false, category: '招牌腸粉', w: 720, h: 480 },
    { file: 'assets/photos/braised-pork-rice.webp', thumb: 'assets/photos/braised-pork-rice-thumb.webp', name: '銷魂古早味滷肉飯', popular: false, category: '小菜與湯品', w: 720, h: 480 },
    { file: 'assets/photos/mala-liangpi.webp', thumb: 'assets/photos/mala-liangpi-thumb.webp', name: '川香麻辣涼皮', popular: true, category: '小菜與湯品', w: 720, h: 720 },
    { file: 'assets/photos/sesame-liangpi.webp', thumb: 'assets/photos/sesame-liangpi-thumb.webp', name: '香濃麻醬涼皮', popular: true, category: '小菜與湯品', w: 720, h: 720 },
    { file: 'assets/photos/rice-combo.webp', thumb: 'assets/photos/rice-combo-thumb.webp', name: '銷魂滷肉飯獨享餐', popular: true, category: '小菜與湯品', w: 720, h: 393 },
    { file: 'assets/photos/braised-egg.webp', thumb: 'assets/photos/braised-egg-thumb.webp', name: '老滷蛋', popular: true, category: '小菜與湯品', w: 720, h: 540 },
    { file: 'assets/photos/napa-cabbage.webp', thumb: 'assets/photos/napa-cabbage-thumb.webp', name: '古早味白菜滷', popular: true, category: '小菜與湯品', w: 720, h: 480 },
    { file: 'assets/photos/black-fungus.webp', thumb: 'assets/photos/black-fungus-thumb.webp', name: '蒜香醋溜黑木耳', popular: false, category: '小菜與湯品', w: 720, h: 720 },
    { file: 'assets/photos/kimchi.webp', thumb: 'assets/photos/kimchi-thumb.webp', name: '爆汁爽脆韓式泡菜', popular: false, category: '小菜與湯品', w: 720, h: 720 },
    { file: 'assets/photos/duck-blood.webp', thumb: 'assets/photos/duck-blood-thumb.webp', name: '川香麻辣鴨血', popular: true, category: '小菜與湯品', w: 720, h: 720 },
    { file: 'assets/photos/smoked-claw.webp', thumb: 'assets/photos/smoked-claw-thumb.webp', name: '煙燻去骨鳳爪', popular: true, category: '小菜與湯品', w: 720, h: 720 },
    { file: 'assets/photos/pork-ear.webp', thumb: 'assets/photos/pork-ear-thumb.webp', name: '薄切香滷豬耳絲', popular: false, category: '小菜與湯品', w: 720, h: 720 },
    { file: 'assets/photos/fishball-soup.webp', thumb: 'assets/photos/fishball-soup-thumb.webp', name: '鮮味魚丸湯', popular: true, category: '小菜與湯品', w: 720, h: 480 },
    { file: 'assets/photos/meatball-soup.webp', thumb: 'assets/photos/meatball-soup-thumb.webp', name: '醇香貢丸湯', popular: false, category: '小菜與湯品', w: 720, h: 480 },
    { file: 'assets/photos/garlic-chili-sauce.webp', thumb: 'assets/photos/garlic-chili-sauce-thumb.webp', name: '秘製香蒜辣椒醬', popular: true, category: '秘製醬料', w: 720, h: 480 },
    { file: 'assets/photos/chili-oil.webp', thumb: 'assets/photos/chili-oil-thumb.webp', name: '川味油潑辣子', popular: true, category: '秘製醬料', w: 720, h: 480 },
    { file: 'assets/photos/soy-milk.webp', thumb: 'assets/photos/soy-milk-thumb.webp', name: '無糖研磨豆漿', popular: false, category: '飲料', w: 720, h: 720 },
    { file: 'assets/photos/soy-milk-sweet.webp', thumb: 'assets/photos/soy-milk-sweet-thumb.webp', name: '微甜研磨豆漿', popular: false, category: '飲料', w: 720, h: 720 },
    { file: 'assets/photos/mineral-water.webp', thumb: 'assets/photos/mineral-water-thumb.webp', name: '礦泉水', popular: false, category: '飲料', w: 720, h: 720 },
    { file: 'assets/photos/cola.webp', thumb: 'assets/photos/cola-thumb.webp', name: '可口可樂', popular: false, category: '飲料', w: 720, h: 720 },
    { file: 'assets/photos/perl-tea.webp', thumb: 'assets/photos/perl-tea-thumb.webp', name: '波爾茶', popular: false, category: '飲料', w: 720, h: 720 },
    { file: 'assets/photos/apple-soda.webp', thumb: 'assets/photos/apple-soda-thumb.webp', name: '蘋果西打', popular: false, category: '飲料', w: 720, h: 720 },
    { file: 'assets/photos/oolong-tea.webp', thumb: 'assets/photos/oolong-tea-thumb.webp', name: '青心烏龍茶', popular: false, category: '飲料', w: 720, h: 720 },
    { file: 'assets/photos/black-tea.webp', thumb: 'assets/photos/black-tea-thumb.webp', name: '英式紅茶', popular: false, category: '飲料', w: 720, h: 720 }
  ];

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Header：捲動樣式 + 手機漢堡選單 ---------- */
  var header = $('#siteHeader');
  var toggle = $('#navToggle');
  var nav = $('#siteNav');

  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 767) setMenu(false); });

  /* 導覽目前所在區塊（頁首導覽 + 手機底部固定列） */
  var navLinks = $$('a[href^="#"]', nav).concat($$('#mobileBar a'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + en.target.id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'menu', 'gallery', 'stores'].forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------- 菜單分類頁籤（role=tab，方向鍵切換） ---------- */
  var tabs = $$('#menuTabs [role="tab"]');
  var panel = $('#menuPanel');
  var groups = $$('.menu-group', panel);

  function selectTab(tab, focus, instant) {
    var filter = tab.getAttribute('data-filter');
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    groups.forEach(function (g) { g.hidden = filter !== 'all' && g.getAttribute('data-cat') !== filter; });
    if (focus) tab.focus();
    /* 只在頁籤列內水平捲動，不牽動整頁捲動位置 */
    var bar = tab.parentNode;
    var target = tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2;
    /* instant：避免頁籤列的平滑捲動中斷整頁錨點捲動 */
    if (instant || !bar.scrollTo) bar.scrollLeft = target;
    else bar.scrollTo({ left: target, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var idx = null;
      if (e.key === 'ArrowRight') idx = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') idx = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') idx = 0;
      else if (e.key === 'End') idx = tabs.length - 1;
      if (idx !== null) { e.preventDefault(); selectTab(tabs[idx], true); }
    });
  });

  /* ---------- 主餐怎麼搭？：顯示價 = 表列價(data-base) + 主食加價 + 湯底加價 ----------
     只套用在 [data-base]（主餐、人氣加法）；其他分類 HTML 不帶 data-base，價格固定。 */
  var priceForm = $('#priceForm');
  var basisStarch = $('#basisStarch');
  var basisBroth = $('#basisBroth');
  var priced = $$('[data-base]', panel);

  function updatePrices() {
    var s = $('input[name="starch"]:checked', priceForm);
    var b = $('input[name="broth"]:checked', priceForm);
    var extra = Number(s.getAttribute('data-add')) + Number(b.getAttribute('data-add'));
    priced.forEach(function (el) {
      el.textContent = '$' + (Number(el.getAttribute('data-base')) + extra);
    });
    basisStarch.textContent = s.getAttribute('data-label');
    basisBroth.textContent = b.getAttribute('data-label');
  }
  priceForm.addEventListener('change', updatePrices);
  updatePrices();

  /* 「查看湯腸粉價格」：湯底切到川香麻辣老湯、分類切到主餐，再由錨點捲到 #menu */
  var upgradeCta = $('#upgradeCta');
  if (upgradeCta) {
    upgradeCta.addEventListener('click', function () {
      $('input[name="broth"][value="mala"]', priceForm).checked = true;
      updatePrices();
      selectTab($('#tab-main'), false, true);
    });
  }

  /* ---------- 商品照片：渲染 + 篩選 ---------- */
  var grid = $('#galleryGrid');
  GALLERY.forEach(function (p) {
    var fig = document.createElement('figure');
    fig.className = 'g-item';
    fig.setAttribute('data-category', p.category);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'g-thumb';
    btn.setAttribute('data-lightbox', 'gallery');
    btn.setAttribute('data-src', p.file);
    btn.setAttribute('data-caption', p.name);
    btn.setAttribute('aria-label', '放大查看 ' + p.name);

    var img = document.createElement('img');
    img.src = p.thumb;
    img.alt = p.name;
    img.width = p.w;
    img.height = p.h;
    img.loading = 'lazy';
    img.decoding = 'async';
    btn.appendChild(img);

    var cap = document.createElement('figcaption');
    cap.className = 'g-cap';
    var nm = document.createElement('span');
    nm.textContent = p.name;
    cap.appendChild(nm);
    if (p.popular) {
      var b = document.createElement('span');
      b.className = 'pop';
      b.textContent = '人氣';
      cap.appendChild(b);
    }
    fig.appendChild(btn);
    fig.appendChild(cap);
    grid.appendChild(fig);
  });

  var chips = $$('#galleryFilters .chip');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-gfilter');
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      $$('.g-item', grid).forEach(function (it) {
        it.hidden = f !== 'all' && it.getAttribute('data-category') !== f;
      });
    });
  });

  /* ---------- Lightbox（相簿、菜單縮圖、門市地圖共用） ---------- */
  var lb = $('#lightbox');
  var lbImg = $('#lbImg');
  var lbCap = $('#lbCaption');
  var btnPrev = $('.lb-prev', lb);
  var btnNext = $('.lb-next', lb);
  var btnClose = $('.lb-close', lb);
  var list = [];
  var index = 0;
  var lastFocus = null;

  function isShown(el) { return el.offsetParent !== null; }

  function render() {
    var item = list[index];
    lbImg.src = item.getAttribute('data-src');
    lbImg.alt = item.getAttribute('data-caption');
    lbCap.textContent = item.getAttribute('data-caption') + (list.length > 1 ? '（' + (index + 1) + ' / ' + list.length + '）' : '');
    var multi = list.length > 1;
    btnPrev.hidden = !multi;
    btnNext.hidden = !multi;
  }
  function openLb(trigger) {
    var group = trigger.getAttribute('data-lightbox');
    list = $$('[data-lightbox="' + group + '"]').filter(isShown);
    index = Math.max(0, list.indexOf(trigger));
    lastFocus = trigger;
    render();
    lb.hidden = false;
    document.body.classList.add('is-locked');
    btnClose.focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.classList.remove('is-locked');
    lbImg.src = 'data:,';
    if (lastFocus) lastFocus.focus();
  }
  function step(d) {
    if (list.length < 2) return;
    index = (index + d + list.length) % list.length;
    render();
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lightbox]');
    if (t) { e.preventDefault(); openLb(t); }
  });
  $$('[data-lb-close]', lb).forEach(function (el) { el.addEventListener('click', closeLb); });
  btnPrev.addEventListener('click', function () { step(-1); });
  btnNext.addEventListener('click', function () { step(1); });

  lb.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.preventDefault(); closeLb(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    else if (e.key === 'Tab') {
      var f = [btnClose, btnPrev, btnNext].filter(function (b) { return !b.hidden; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* 手機左右滑動 */
  var touchX = null, touchY = null;
  lb.addEventListener('touchstart', function (e) {
    touchX = e.changedTouches[0].clientX; touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    touchX = touchY = null;
  }, { passive: true });

  /* ---------- 捲動淡入 ---------- */
  var reveals = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }
})();
