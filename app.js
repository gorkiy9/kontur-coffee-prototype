/* Контур.Кофе — интерактивный прототип (vanilla JS) */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ Icons
     Пути взяты из компонентов Icons/24 (UI Kit). Размеры 20 и 16 — то же
     изображение в масштабе, как в наборах Icons/20 и Icons/16. */
  const ICONS = {
    person: [2.4876, 3.75, '<path d="M0.750114 15.75C2.07552 13.5392 4.98039 12.0262 9.51239 12.0262C14.0444 12.0262 16.9493 13.5392 18.2747 15.75M13.1124 4.35C13.1124 6.33823 11.5006 7.95 9.51239 7.95C7.52416 7.95 5.91239 6.33823 5.91239 4.35C5.91239 2.36177 7.52416 0.75 9.51239 0.75C11.5006 0.75 13.1124 2.36177 13.1124 4.35Z" stroke-width="1.5" stroke-linecap="round" stroke="currentColor"/>'],
    plus: [5.25, 5.25, '<path d="M6.75 0.75L6.75 12.75M12.75 6.75L0.75 6.75" stroke-width="1.5" stroke-linecap="round" stroke="currentColor"/>'],
    minus: [5.25, 11.25, '<path d="M12.75 0.75L0.75 0.75" stroke-width="1.5" stroke-linecap="round" stroke="currentColor"/>'],
    clock: [2.25, 2.25, '<path d="M12.8878 12.7115C13.2808 12.8425 13.7055 12.6301 13.8365 12.2372C13.9675 11.8442 13.7551 11.4195 13.3622 11.2885L13.125 12L12.8878 12.7115ZM9.75 10.875H9C9 11.1978 9.20657 11.4844 9.51283 11.5865L9.75 10.875ZM10.5 6.17087C10.5 5.75666 10.1642 5.42087 9.75 5.42087C9.33579 5.42087 9 5.75666 9 6.17087H9.75H10.5ZM13.125 12L13.3622 11.2885L9.98717 10.1635L9.75 10.875L9.51283 11.5865L12.8878 12.7115L13.125 12ZM9.75 10.875H10.5V6.17087H9.75H9V10.875H9.75ZM18.75 9.75H18C18 14.3063 14.3063 18 9.75 18V18.75V19.5C15.1348 19.5 19.5 15.1348 19.5 9.75H18.75ZM9.75 18.75V18C5.19365 18 1.5 14.3063 1.5 9.75H0.75H0C0 15.1348 4.36522 19.5 9.75 19.5V18.75ZM0.75 9.75H1.5C1.5 5.19365 5.19365 1.5 9.75 1.5V0.75V0C4.36522 0 0 4.36522 0 9.75H0.75ZM9.75 0.75V1.5C14.3063 1.5 18 5.19365 18 9.75H18.75H19.5C19.5 4.36522 15.1348 0 9.75 0V0.75Z" fill="currentColor"/>'],
    'chevron-left': [4.25, 7.75, '<path d="M0.75 7.75L7.75 0.75L14.75 7.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>', -90],
    'chevron-right': [4.25, 7.75, '<path d="M0.75 7.75L7.75 0.75L14.75 7.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>', 90],
    checkmark: [6.45, 7.65, '<path d="M10.35 0.75L3.19048 7.95L0.75 5.49572" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>'],
    trash: [3.25, 2.25, '<path d="M0.75 3.92647H16.75M5.75 0.75H11.75M12.25 18.75H5.25C4.14543 18.75 3.25 17.8019 3.25 16.6324L2.7934 5.02937C2.76973 4.42783 3.22392 3.92647 3.79253 3.92647H13.7075C14.2761 3.92647 14.7303 4.42783 14.7066 5.02937L14.25 16.6324C14.25 17.8019 13.3546 18.75 12.25 18.75Z" stroke-width="1.5" stroke-linecap="round" stroke="currentColor"/>'],
    card: [1.65, 4.35, '<path d="M1.34954 4.94985H19.3495M3.15 0.75H17.5496C18.8751 0.75 19.9496 1.82368 19.9496 3.14913L19.9499 12.151C19.9499 13.4765 18.8754 14.55 17.5499 14.55L3.15023 14.5498C1.82479 14.5498 0.750295 13.4753 0.750257 12.1499L0.75 3.15007C0.749962 1.82456 1.82449 0.75 3.15 0.75Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>'],
    cash: [1.65, 5.25, '<path d="M4.35 4.35V8.55M16.35 4.35V8.55M2.55 12.75H18.15C19.1441 12.75 19.95 11.9441 19.95 10.95V2.55C19.95 1.55589 19.1441 0.75 18.15 0.75H2.55C1.55589 0.75 0.75 1.55589 0.75 2.55V10.95C0.75 11.9441 1.55589 12.75 2.55 12.75ZM12.75 6.75C12.75 8.07548 11.6755 9.15 10.35 9.15C9.02452 9.15 7.95 8.07548 7.95 6.75C7.95 5.42452 9.02452 4.35 10.35 4.35C11.6755 4.35 12.75 5.42452 12.75 6.75Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>'],
    xmark: [5.25, 5.25, '<path d="M12.75 0.750003L0.75 12.75M12.75 12.75L0.750001 0.75" stroke-width="1.5" stroke-linecap="round" stroke="currentColor"/>'],
  };
  const icon = (name, size = 24) => {
    const [tx, ty, body, rot] = ICONS[name];
    const r = rot ? ` rotate(${rot} 12 12)` : '';
    return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true"><g transform="${r}"><g transform="translate(${tx} ${ty})">${body}</g></g></svg>`;
  };

  /* ------------------------------------------------------------------ Data */
  const img = (slug, kind) => `assets/img/${slug}-${kind}.jpg`;
  const NUT = (caf, kcal, p, f, c) => ({ caf, kcal, p, f, c });
  const MENU = {
    seasonal: [
      { id: 'cherry-mocha', name: 'Вишнёвый мокко', price: 340, vol: 400, coffee: true, milk: true, nut: NUT(150, 290, 8.1, 9.4, 38) },
      { id: 'cherry-bumble', name: 'Вишнёвый бамбл', price: 290, vol: 300, coffee: true, milk: false, nut: NUT(130, 120, 0.4, 0.2, 28) },
      { id: 'almond-raf', name: 'Миндальный раф', price: 290, vol: 400, coffee: true, milk: true, nut: NUT(130, 310, 7.2, 18, 26) },
    ],
    coffee: [
      { id: 'filter', name: 'Фильтр', price: 120, vol: 200, coffee: true, milk: true, nut: NUT(180, 4, 0.3, 0.1, 0.4) },
      { id: 'americano', name: 'Американо', price: 120, vol: 200, coffee: true, milk: true, nut: NUT(258, 8, 0.3, 0.3, 0.9) },
      { id: 'cappuccino', name: 'Капучино', price: 150, vol: 300, coffee: true, milk: true, nut: NUT(130, 110, 6.1, 5.8, 8.4) },
      { id: 'flatwhite', name: 'Флэт Уайт', price: 180, vol: 300, coffee: true, milk: true, nut: NUT(260, 120, 6.4, 6.2, 8.9) },
      { id: 'latte', name: 'Латте', price: 200, vol: 400, coffee: true, milk: true, nut: NUT(130, 190, 10, 9.6, 14) },
      { id: 'raf', name: 'Раф', price: 260, vol: 400, coffee: true, milk: true, nut: NUT(130, 330, 6.8, 22, 25) },
      { id: 'mokkachino', name: 'Моккачино', price: 320, vol: 400, coffee: true, milk: true, nut: NUT(150, 270, 8.6, 9.8, 35) },
    ],
    noncoffee: [
      { id: 'mango-tea', name: 'Чай манго-бергамот', price: 220, vol: 400, coffee: false, milk: false, nut: NUT(40, 90, 0.2, 0.1, 22) },
      { id: 'matcha-tonic', name: 'Тоник матча-лаванда', price: 280, vol: 400, coffee: false, milk: false, nut: NUT(60, 110, 0.6, 0.2, 26) },
      { id: 'peach-smoothie', name: 'Персиковый смузи', price: 310, vol: 400, coffee: false, milk: false, nut: NUT(0, 210, 2.4, 0.8, 48) },
      { id: 'icetea-buckthorn', name: 'Айс-ти облепиха-манго', price: 250, vol: 400, coffee: false, milk: false, nut: NUT(20, 130, 0.4, 0.3, 31) },
    ],
    food: [
      { id: 'croissant', name: 'Круассан классический', price: 80, food: true, nut: NUT(0, 230, 4.6, 12, 26) },
      { id: 'almond-croissant', name: 'Миндальный круассан', price: 160, food: true, nut: NUT(0, 410, 8.8, 24, 40) },
      { id: 'ham-croissant', name: 'Круассан с ветчиной и сыром', price: 220, food: true, nut: NUT(0, 380, 15, 22, 28) },
      { id: 'cinnabon', name: 'Синнабон', price: 150, food: true, nut: NUT(0, 420, 6.2, 16, 62) },
      { id: 'cheesecake', name: 'Чизкейк Нью-Йорк', price: 260, food: true, nut: NUT(0, 360, 6.5, 24, 30) },
      { id: 'tiramisu', name: 'Тирамису', price: 280, food: true, nut: NUT(20, 340, 6.1, 21, 31) },
      { id: 'carrot-cake', name: 'Морковный торт', price: 240, food: true, nut: NUT(0, 390, 4.4, 20, 47) },
      { id: 'brownie', name: 'Брауни', price: 170, food: true, nut: NUT(10, 370, 4.9, 21, 42) },
      { id: 'syrniki', name: 'Сырники со сметаной', price: 240, food: true, nut: NUT(0, 420, 21, 22, 34) },
      { id: 'salmon-sandwich', name: 'Сэндвич с лососем', price: 120, food: true, nut: NUT(0, 310, 16, 13, 30) },
    ],
  };
  const TABS = [['seasonal', 'Сезонное'], ['coffee', 'Кофе'], ['noncoffee', 'Не кофе'], ['food', 'Еда']];
  const ALL = Object.values(MENU).flat();
  const byId = (id) => ALL.find((x) => x.id === id);
  const UPSELL = ['croissant', 'cinnabon', 'syrniki', 'salmon-sandwich', 'brownie', 'almond-croissant'];

  const MILKS = [
    ['cow', 'Коровье', 0], ['lactose', 'Безлактозное', 85], ['hazel', 'Фундучное', 85],
    ['coco', 'Кокосовое', 85], ['oat', 'Овсяное', 85], ['banana', 'Банановое', 85],
  ];
  const SUGARS = [['white', 'Белый'], ['cane', 'Тростниковый'], ['sweetener', 'Сахарозаменитель']];
  const CAFS = [['caf', 'С кофеином'], ['decaf', 'Декаф']];
  const EXTRA_SHOT = 80;
  const EXTRA_VOLUME = 40;

  const STATUSES = [
    { label: 'Свободно', orders: 0, wait: 4 },
    { label: 'Очередь', orders: 5, wait: 8 },
    { label: 'Аншлаг', orders: 14, wait: 15 },
  ];

  const state = {
    tab: 'coffee',
    status: 0,
    cart: [], // {key, id, qty, vol, shots, milk, sugar, takeaway}
    payment: 'card',
    openRow: null,
    order: null, // {no, items, total, payment, wait} — оплаченный заказ (макеты 858–860)
  };
  let orderSeq = 28;

  /* ------------------------------------------------------------------ Helpers */
  const $ = (s, r = document) => r.querySelector(s);
  const rub = (n) => `${n} ₽`;
  const plural = (n, a, b, c) => {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return a;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return b;
    return c;
  };
  const fmtNum = (n) => String(Math.round(n * 10) / 10).replace('.', ',');

  /* Motion — те же кривые, что в styles.css */
  const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const EASE_DRAWER = 'cubic-bezier(0.32, 0.72, 0, 1)';
  const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => reduceMQ.matches;

  const unitPrice = (it) => {
    const p = byId(it.id);
    if (p.food) return p.price;
    let s = p.price;
    if (it.vol !== p.vol) s += EXTRA_VOLUME;
    if (p.coffee) s += Math.max(0, it.shots - 1) * EXTRA_SHOT;
    const milk = MILKS.find((m) => m[0] === it.milk);
    if (p.milk && milk) s += milk[2];
    return s;
  };
  const cartTotal = () => state.cart.reduce((s, it) => s + unitPrice(it) * it.qty, 0);
  const cartKey = (it) => [it.id, it.vol, it.shots, it.decaf, it.milk, it.sugar, it.sugarType, it.takeaway].join('|');

  const modsText = (it) => {
    const p = byId(it.id);
    if (p.food) return '';
    const parts = [];
    if (p.milk && it.milk !== 'cow') parts.push(`молоко ${MILKS.find((m) => m[0] === it.milk)[1].toLowerCase()}`);
    if (p.coffee && it.decaf) parts.push('декаф');
    if (p.coffee && it.shots > 1) parts.push(`эспрессо x${it.shots}`);
    if (it.sugar) {
      const name = it.sugarType === 'cane' ? 'тростниковый сахар' : it.sugarType === 'sweetener' ? 'сахарозаменитель' : 'сахар';
      parts.push(it.sugar > 1 ? `${name} x${it.sugar}` : name);
    }
    return parts.length ? `+ ${parts.join(', ')}` : '';
  };

  function addToCart(item) {
    const key = cartKey(item);
    const found = state.cart.find((x) => x.key === key);
    if (found) found.qty += item.qty || 1;
    else state.cart.push({ ...item, qty: item.qty || 1, key });
  }
  const defaultItem = (p) => (p.food
    ? { id: p.id, takeaway: true }
    : { id: p.id, vol: p.vol, shots: 1, decaf: false, milk: 'cow', sugar: 0, sugarType: 'white', takeaway: true });

  /* ------------------------------------------------------------------ Navigation */
  const screens = { home: $('#home'), product: $('#product'), cart: $('#cart') };
  const stack = ['home'];
  const PAGE_BG = { home: '#f6f6f6', product: '#222222', cart: '#f6f6f6' }; // gray/100, background/dark

  /* В мобильном режиме (.native) активный экран прокручивается документом —
     так контент уходит под статус-бар и панель браузера с системным blur.
     На время перехода экран становится фиксированным слоем, а его прокрутка
     переносится во внутренний .scroll, чтобы картинка не прыгала. */
  const isNative = () => document.documentElement.classList.contains('native');
  function makeBackground(s) {
    if (!s.classList.contains('is-current')) return;
    const y = isNative() ? window.scrollY : null;
    s.classList.remove('is-current');
    const sc = s.querySelector(':scope > .scroll');
    if (sc && y !== null) sc.scrollTop = y;
  }
  function makeCurrent(s, name) {
    const sc = s.querySelector(':scope > .scroll');
    const y = sc ? sc.scrollTop : 0;
    s.classList.add('is-current');
    setPageBg(name);
    // деталка: прокручиваем на запас над экраном, чтобы фото было и за статус-баром
    if (isNative()) window.scrollTo(0, name === 'product' ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--over')) || 0 : y);
  }
  function setPageBg(name) {
    document.documentElement.style.setProperty('--page-bg', PAGE_BG[name]);
    document.documentElement.classList.toggle('no-scroll', name === 'product');
    // на главной статус-бар в цвет белой шапки (fill/vibrant/primary)
    // на деталке без цвета темы: панели браузера прозрачные, под ними фото
    setThemeColor(name === 'home' ? '#ffffff' : name === 'product' ? null : PAGE_BG[name]);
  }
  function setThemeColor(color) {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!color) { if (meta) meta.remove(); return; }
    if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.appendChild(meta); }
    meta.content = color;
  }
  const currentScroll = (name) => {
    const s = screens[name];
    if (isNative() && s.classList.contains('is-current')) return window.scrollY;
    const sc = s.querySelector(':scope > .scroll');
    return sc ? sc.scrollTop : 0;
  };
  const setCurrentScroll = (name, y) => {
    const s = screens[name];
    if (isNative() && s.classList.contains('is-current')) { window.scrollTo(0, y); return; }
    const sc = s.querySelector(':scope > .scroll');
    if (sc) sc.scrollTop = y;
  };

  // display: none сбрасывает прокрутку — запоминаем её и возвращаем
  function park(s) {
    if (s.hidden) return;
    const sc = s.querySelector(':scope > .scroll');
    if (sc) s.dataset.scroll = sc.scrollTop;
    s.hidden = true;
  }
  function unpark(s) {
    s.hidden = false;
    const sc = s.querySelector(':scope > .scroll');
    if (sc && s.dataset.scroll) { sc.scrollTop = +s.dataset.scroll; delete s.dataset.scroll; }
  }

  let navToken = 0;
  const overPx = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--over')) || 0;
  function setBgAbs(s, top) { s.classList.add('is-bg-abs'); s.style.setProperty('--bg-top', top + 'px'); }
  function clearBgAbs(s) { s.classList.remove('is-bg-abs'); s.style.removeProperty('--bg-top'); }

  // главная → деталка на телефоне
  /* Safari 26 перекрашивает статус-бар только после прокрутки или смены
     раскладки у верхнего края, и изменение короче ~150 мс не замечает.
     Сдвигаем страницу и фото деталки на 1px на 150 мс — он берёт цвет заново. */
  function resampleBars(screen) {
    const over = overPx();
    const img = screen.querySelector('.p-hero img');
    window.scrollTo(0, over - 1);
    if (img) img.style.marginTop = '1px';
    setTimeout(() => {
      window.scrollTo(0, over);
      if (img) img.style.marginTop = '';
    }, 150);
  }
  function pushProductNative(token, from, to) {
    makeBackground(from);                // прокрутка главной уходит во внутренний .scroll
    to.hidden = false;
    to.style.zIndex = stack.length + 1;
    to.classList.add('is-offscreen', 'is-sliding', 'is-current');
    setPageBg('product');                // запас --over над страницей
    const over = overPx();
    setBgAbs(from, over);
    window.scrollTo(0, over);
    to.getBoundingClientRect();
    requestAnimationFrame(() => {
      to.classList.remove('is-offscreen');
      from.classList.add('is-under');
      resampleBars(to);   // сразу снять белую заливку главной
    });
    stack.push('product');
    setTimeout(() => {
      if (token !== navToken) return;
      to.classList.remove('is-sliding');
      stack.slice(0, -1).forEach((n) => { clearBgAbs(screens[n]); park(screens[n]); });
      resampleBars(to);   // и после въезда — иначе полоса держится до первого изменения
    }, 440);
  }
  // деталка → главная на телефоне
  function popProductNative(token, from, toN) {
    const to = screens[toN];
    unpark(to);
    setBgAbs(to, window.scrollY);
    from.classList.add('is-sliding');
    from.getBoundingClientRect();
    from.classList.add('is-offscreen');
    to.classList.remove('is-under');
    // цвет панелей — сразу, а запас --over убираем только после анимации
    document.documentElement.style.setProperty('--page-bg', PAGE_BG[toN]);
    setThemeColor(toN === 'home' ? '#ffffff' : PAGE_BG[toN]);
    setTimeout(() => {
      from.hidden = true;
      from.classList.remove('is-offscreen', 'is-sliding', 'is-current');
      clearBgAbs(to);
      if (token === navToken) makeCurrent(to, toN);
    }, 440);
  }

  function push(name) {
    const token = ++navToken;
    if (isNative() && name === 'product' && stack[stack.length - 1] === 'home') {
      // фото сначала декодируем, иначе экран въезжает пустым и фото проявляется потом
      const img = screens.product.querySelector('.p-hero img');
      const ready = img && img.decode ? img.decode().catch(() => {}) : Promise.resolve();
      Promise.race([ready, new Promise((r) => setTimeout(r, 250))]).then(() => {
        if (token === navToken) pushProductNative(token, screens.home, screens.product);
      });
      return;
    }
    const from = screens[stack[stack.length - 1]];
    const to = screens[name];
    makeBackground(from);
    to.hidden = false;
    to.classList.add('is-offscreen');
    to.style.zIndex = stack.length + 1;
    to.getBoundingClientRect();
    setPageBg(name);
    requestAnimationFrame(() => {
      to.classList.remove('is-offscreen');
      from.classList.add('is-under');
    });
    stack.push(name);
    setTimeout(() => {
      if (token !== navToken) return;
      // экраны под текущим убираются из отрисовки целиком (display: none):
      // иначе Safari видит фиксированный слой во весь экран и заливает
      // его цветом статус-бар и панель с адресной строкой
      stack.slice(0, -1).forEach((n) => park(screens[n]));
      makeCurrent(to, name);
    }, 440);
  }
  function pop(toName) {
    if (stack.length < 2) return; // повторное «Назад» во время анимации
    const token = ++navToken;
    const fromName = stack.pop();
    const from = screens[fromName];
    if (isNative() && fromName === 'product' && stack.length === 1 && screens.product.classList.contains('is-current')) {
      popProductNative(token, from, stack[0]);
      return;
    }
    makeBackground(from);
    while (toName && stack.length > 1 && stack[stack.length - 1] !== toName) {
      const mid = screens[stack.pop()];
      mid.hidden = true; mid.classList.remove('is-under');
    }
    const toN = stack[stack.length - 1];
    const to = screens[toN];
    unpark(to);
    from.classList.add('is-offscreen');
    to.classList.remove('is-under');
    setPageBg(toN);
    setTimeout(() => {
      from.hidden = true; from.classList.remove('is-offscreen');
      if (token === navToken) makeCurrent(to, toN);
    }, 440);
  }

  /* ================================================================== HOME */
  function renderHome() {
    const featured = byId('latte');
    screens.home.innerHTML = `
      <div class="home-bar" id="homeBar" aria-hidden="true"></div>
      <header class="home-header" id="homeHeader">
        <div class="home-header__controls">
          <div>
            <div class="sign" role="img" aria-label="Контур Кофе"></div>
            <p class="subtitle t-body-r-14">2 этаж, до 22:00</p>
          </div>
          <button class="glass-btn pressable" aria-label="Профиль">${icon('person')}</button>
        </div>
        <div id="orderSlot"></div>
      </header>
      <div class="scroll" id="homeScroll">
        <div class="hero">
          <img class="hero__img" src="${img('latte', 'hero')}" alt="" data-open="latte">
          <div class="hero__controls">
            <div class="hero__title">
              <span class="t-body-m-24">${featured.name}</span>
              <span class="t-body-r-14">${featured.vol} мл</span>
            </div>
            <button class="price-btn pressable t-btn-m-l" data-quick="latte" aria-label="Добавить латте в заказ">${icon('plus')}<span>${rub(featured.price)}</span></button>
          </div>
        </div>
        <nav class="tabs" id="tabs" role="tablist">
          ${TABS.map(([k, l]) => `<button class="tab t-btn-r-l" role="tab" data-tab="${k}" aria-selected="${k === state.tab}">${l}</button>`).join('')}
        </nav>
        <div class="grid" id="grid"></div>
      </div>
      <div class="dock" id="dock"></div>`;
    renderGrid();
    renderDock();
    renderOrderBanner();

    const scroll = $('#homeScroll');
    const header = $('#homeHeader');
    const bar = $('#homeBar');
    const tabs = $('#tabs');
    const heroControls = $('.hero__controls');
    const onScroll = () => {
      const y = currentScroll('home');
      // подписи hero гаснут, подходя к шапке, чтобы не просвечивать под градиентом
      const gap = heroControls.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
      heroControls.style.opacity = Math.max(0, Math.min(1, gap / 48)).toFixed(3);
      // табы прилипли к шапке → белый фон шапки продлевается под них
      const stuck = y > 0 && tabs.getBoundingClientRect().top <= header.getBoundingClientRect().bottom + 0.5;
      bar.classList.toggle('is-stuck', stuck);
    };
    scroll.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', () => { if (isNative()) onScroll(); }, { passive: true });
  }

  function renderGrid() {
    const grid = $('#grid');
    grid.innerHTML = MENU[state.tab].map((p, i) => `
      <button class="card pressable" data-open="${p.id}" style="animation-delay:${Math.min(i, 6) * 35}ms">
        <div class="card__img"><img src="${img(p.id, 'card')}" alt="" loading="lazy"></div>
        <div class="card__body t-body-r-16">
          <span class="name">${p.name}</span>
          <span class="price">${p.price}₽</span>
        </div>
      </button>`).join('');
  }

  /* Плашка заказа в шапке (858). isNew — плашка проявляется после возврата на главную */
  function renderOrderBanner(isNew = false) {
    const o = state.order;
    screens.home.classList.toggle('has-order', !!o);
    $('#orderSlot').innerHTML = o ? `
      <button class="order-banner ${isNew ? 'is-new' : ''}" data-open-order aria-label="Заказ №${o.no}, готовится, ${o.wait} мин">
        <span class="order-banner__no t-body-m-16">Заказ №${o.no}</span>
        <span class="order-banner__timer t-btn-r-s">Готовится ${icon('clock', 16)}${o.wait} мин</span>
        ${icon('chevron-right')}
      </button>` : '';
  }

  /* Отмена: плашка гаснет, шапка сжимается, контент мягко поднимается (FLIP) */
  function removeOrderBanner() {
    const banner = $('.order-banner');
    const done = () => {
      state.order = null;
      renderOrderBanner();
      if (reduced()) return;
      $('#homeScroll').animate([{ transform: 'translateY(48px)' }, { transform: 'none' }], { duration: 420, easing: EASE_DRAWER });
    };
    if (!banner || reduced()) { done(); return; }
    banner.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.97)' }], { duration: 160, easing: EASE_OUT, fill: 'forwards' })
      .finished.then(done);
  }

  /* Док обновляется по месту, а не перерисовкой: иначе входные анимации
     (@starting-style) проигрывались бы у всех миниатюр при каждом добавлении.
     Изменение ширины плавно доводится (dock — маленький абсолютный слой). */
  function renderDock({ pulse = 0 } = {}) {
    const dock = $('#dock');
    if (!dock) return;
    const st = STATUSES[state.status];
    const has = state.cart.length > 0;
    const before = dock.offsetWidth;
    const orders = `${st.orders} ${plural(st.orders, 'заказ', 'заказа', 'заказов')}`;

    let status = dock.querySelector('.dock__status');
    if (!status) {
      dock.innerHTML = `<button class="dock__status" data-cycle-status><span class="status t-body-m-16"></span><span class="dock__orders t-body-r-12"></span></button>`;
      status = dock.querySelector('.dock__status');
    }
    status.setAttribute('aria-label', `Загрузка кофейни: ${st.label}, ${orders}`);
    const label = status.querySelector('.status');
    label.dataset.s = state.status;
    roll(label, st.label);
    roll(status.querySelector('.dock__orders'), orders);

    let cart = dock.querySelector('.dock__cart');
    let items = dock.querySelector('.dock__items');
    if (has && !cart) {
      dock.insertAdjacentHTML('beforeend', `
        <button class="dock__cart pressable" data-go-cart aria-label="Открыть заказ">
          <span class="dock__timer t-btn-r-s">${icon('clock', 16)}<span class="dock__wait"></span></span><span class="dock__total t-btn-r-l"></span>
        </button>
        <button class="dock__items" data-go-cart aria-label="Открыть заказ" tabindex="-1"></button>`);
      cart = dock.querySelector('.dock__cart');
      items = dock.querySelector('.dock__items');
    } else if (!has && cart) {
      cart.remove(); items.remove(); cart = null;
    }
    dock.classList.toggle('has-cart', has);

    if (cart) {
      roll(cart.querySelector('.dock__wait'), `${st.wait} мин`);
      roll(cart.querySelector('.dock__total'), `${cartTotal()}₽`);
      const want = [...new Set(state.cart.map((x) => x.id))].slice(-3).reverse();
      const have = new Map([...items.children].map((el) => [el.dataset.id, el]));
      have.forEach((el, id) => { if (!want.includes(id)) el.remove(); });
      want.forEach((id, i) => {
        let el = have.get(id);
        if (!el) {
          el = document.createElement('span');
          el.className = 'dock__item'; el.dataset.id = id;
          el.innerHTML = `<img src="${img(id, 'card')}" alt="">`;
        }
        el.style.zIndex = want.length - i;
        if (items.children[i] !== el) items.insertBefore(el, items.children[i] || null);
      });
    }

    if (reduced()) return;
    const after = dock.offsetWidth;
    if (before && after !== before) {
      dock.classList.add('is-resizing');
      dock.animate([{ width: `${before}px` }, { width: `${after}px` }], { duration: 380, easing: EASE_DRAWER })
        .finished.finally(() => dock.classList.remove('is-resizing'));
    }
    if (pulse && has) {
      // отклик на добавление: док коротко «вдыхает»
      cart.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }],
        { duration: 360, delay: pulse === 'late' ? 380 : 0, easing: EASE_OUT });
    }
  }

  screens.home.addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab],[data-open],[data-quick],[data-go-cart],[data-cycle-status],[data-open-order]');
    if (!t) return;
    if (t.dataset.tab) {
      if (t.dataset.tab === state.tab) return;
      state.tab = t.dataset.tab;
      document.querySelectorAll('.tab').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === state.tab));
      const tabs = $('#tabs');
      const stickAt = $('.hero').offsetHeight - $('#homeHeader').offsetHeight;
      if (currentScroll('home') > stickAt) setCurrentScroll('home', stickAt);
      renderGrid();
    } else if (t.dataset.open) {
      const p = byId(t.dataset.open);
      if (p.food) { addToCart(defaultItem(p)); renderDock({ pulse: 1 }); return; }
      openProduct(p);
    } else if (t.dataset.quick) {
      addToCart(defaultItem(byId(t.dataset.quick)));
      renderDock({ pulse: 1 });
    } else if ('openOrder' in t.dataset) {
      openSheet('order');
    } else if ('goCart' in t.dataset) {
      openCart();
    } else if ('cycleStatus' in t.dataset) {
      state.status = (state.status + 1) % STATUSES.length;
      renderDock();
    }
  });

  /* ================================================================== PRODUCT */
  let draft = null;
  let picking = null; // 'vol' | 'milk' | null

  function openProduct(p) {
    draft = defaultItem(p);
    picking = null;
    renderProduct();
    push('product');
  }

  function optionDefs(p) {
    const defs = [{ key: 'vol', title: 'Объем' }];
    if (p.coffee) defs.push({ key: 'shots', title: 'Эспрессо' });
    if (p.milk) defs.push({ key: 'milk', title: 'Молоко' });
    defs.push({ key: 'sugar', title: 'Cахар' });
    return defs;
  }

  function optionInner(def) {
    if (def.key === 'vol') {
      return `<div class="opt__head"><span class="t-btn-r-s">${def.title}</span></div>
        <div class="opt__pick"><span class="val t-btn-m-m" data-roll="vol">${draft.vol} мл</span></div>`;
    }
    if (def.key === 'shots') {
      return `<div class="opt__head"><span class="t-btn-r-s">${def.title}</span><span class="t-body-r-12" data-roll="shots-sub">${draft.decaf ? 'декаф' : 'с кофеином'}</span></div>
        <div class="opt__pick">
          <span class="opt__step" data-step="shots:-1" role="button" aria-label="Меньше эспрессо">${icon('minus')}</span>
          <span class="val t-btn-m-m" data-roll="shots">${draft.shots}</span>
          <span class="opt__step" data-step="shots:1" role="button" aria-label="Больше эспрессо">${icon('plus')}</span>
        </div>`;
    }
    if (def.key === 'milk') {
      const m = MILKS.find((x) => x[0] === draft.milk);
      return `<div class="opt__head"><span class="t-btn-r-s">${def.title}</span><span class="t-body-r-12" data-roll="milk-sub">${m[1].toLowerCase()}</span></div>
        <div class="opt__pick"><span class="val t-btn-m-m" data-roll="milk">${m[2]}₽</span></div>`;
    }
    // sugar
    const sugarName = SUGARS.find((x) => x[0] === draft.sugarType)[1].toLowerCase();
    return `<div class="opt__head"><span class="t-btn-r-s">${def.title}</span><span class="t-body-r-12" data-roll="sugar-sub">${sugarName}</span></div>
      <div class="opt__pick">${draft.sugar
        ? `<span class="opt__step" data-step="sugar:-1" role="button" aria-label="Меньше сахара">${icon('minus')}</span>
           <span class="val t-btn-m-m" data-roll="sugar">${draft.sugar}</span>
           <span class="opt__step" data-step="sugar:1" role="button" aria-label="Больше сахара">${icon('plus')}</span>`
        : `<span class="opt__step" data-step="sugar:1" role="button" aria-label="Добавить сахар">${icon('plus')}</span>`}</div>`;
  }

  function renderProduct() {
    const p = byId(draft.id);
    const n = p.nut;
    screens.product.innerHTML = `
      <div class="p-hero"><img src="${img(p.id, 'hero')}" alt="" data-close-picker></div>
      <header class="p-header">
        <div class="p-controls">
          <button class="glass-btn glass-btn--dark pressable" data-back aria-label="Назад">${icon('chevron-left')}</button>
          <span class="t-header-m-20">${p.name}</span>
        </div>
        <div class="nutrition">
          <div><span class="t-body-m-12">${n.caf} мг</span><span class="t-body-r-12">кофеин</span></div>
          <div><span class="t-body-m-12">${n.kcal} ккал</span><span class="t-body-r-12">энергия</span></div>
          <div><span class="t-body-m-12">${fmtNum(n.p)} г</span><span class="t-body-r-12">белки</span></div>
          <div><span class="t-body-m-12">${fmtNum(n.f)} г</span><span class="t-body-r-12">жиры</span></div>
          <div><span class="t-body-m-12">${fmtNum(n.c)} г</span><span class="t-body-r-12">углеводы</span></div>
        </div>
      </header>
      <div class="choices" id="choices"></div>
      <div class="options" id="options">
        ${optionDefs(p).map((d) => `<div class="opt glass pressable" data-opt="${d.key}" role="button" tabindex="0">${optionInner(d)}</div>`).join('')}
      </div>
      <div class="p-mode glass">
        <span class="p-mode__thumb" aria-hidden="true"></span>
        <button class="t-btn-m-s" data-mode="1" aria-pressed="${draft.takeaway}">С собой</button>
        <button class="t-btn-m-s" data-mode="0" aria-pressed="${!draft.takeaway}">На месте</button>
      </div>
      <div class="p-add glass">
        <button class="pressable t-btn-m-l" data-add>${icon('plus')}<span id="pPrice">${rub(unitPrice(draft))}</span></button>
      </div>`;
    screens.product.classList.remove('is-picking');
    // подложка встаёт на место без анимации, как только у переключателя есть размер
    roll($('#pPrice'), rub(unitPrice(draft)), null);
    modeRO.disconnect();
    modeRO.observe(screens.product.querySelector('.p-mode'));
  }

  // Переключатель «с собой / на месте»: подложка под выбранной кнопкой
  function syncModeThumb(animate) {
    const box = screens.product.querySelector('.p-mode');
    const thumb = box && box.querySelector('.p-mode__thumb');
    const btn = box && box.querySelector('[aria-pressed="true"]');
    if (!thumb || !btn || !btn.offsetWidth) return;
    if (!animate) thumb.style.transition = 'none';
    thumb.style.width = btn.offsetWidth + 'px';
    thumb.style.transform = `translateX(${btn.offsetLeft}px)`;
    if (!animate) { thumb.offsetWidth; thumb.style.transition = ''; }
  }
  const modeRO = new ResizeObserver(() => syncModeThumb(false));

  /* Барабан: цифры и подписи меняются прокруткой, как цена в деталке.
     Если изменились только числа, они крутятся по разрядам: у каждой цифры
     колонка 0–9, сдвиг на d×10% показывает цифру d; разряды выровнены по
     правому краю, поэтому при смене разрядности новые колонки стартуют с нуля.
     Если поменялся текст, старая подпись уезжает вверх, новая въезжает снизу.
     Элемент помнит показанный текст в data-text. */
  const NUM = /\d(?:[\d,.  ]|\s(?=\d))*/g;
  const ROLL_MS = 520;
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const COL = `<span class="roll" aria-hidden="true"><span class="roll__col">${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>`;
  const shapeOf = (s) => s.replace(/\d/g, '0');
  const skelOf = (s) => s.replace(NUM, '#');

  // барабан — flex, text-align на него не действует: переносим выравнивание
  function alignLike(el) {
    if (el.classList.contains('is-rolling')) return;
    const ta = getComputedStyle(el).textAlign;
    el.style.justifyContent = ta === 'center' ? 'center' : (ta === 'right' || ta === 'end') ? 'flex-end' : '';
  }

  function setCols(el, digits) {
    const cols = [...el.querySelectorAll('.roll__col')];
    cols.forEach((c, i) => {
      c.style.transitionDelay = `${Math.min(cols.length - 1 - i, 3) * 30}ms`; // старшие разряды чуть позже
      c.style.transform = `translateY(${-digits[i] * 10}%)`;
    });
  }

  function roll(el, text, from = el && el.dataset.text, animate = true) {
    if (!el) return;
    text = String(text);
    el.dataset.text = text;
    const gen = (el._rollGen || 0) + 1;
    el._rollGen = gen;
    const digits = text.replace(/\D/g, '').split('').map(Number);

    // колонки уже стоят под этот формат — просто доводим (прерываемо, без рывка)
    if (el.classList.contains('is-rolling') && el.dataset.shape === shapeOf(text)) {
      el.querySelector('.sr-only').textContent = text;
      setCols(el, digits);
      return;
    }
    if (!animate || from == null || from === text || reduced()) {
      el.classList.remove('is-rolling', 'is-swapping');
      el.textContent = text;
      return;
    }

    if (skelOf(from) === skelOf(text)) {
      const fromNums = from.match(NUM) || [];
      const plain = (s) => (s ? `<span aria-hidden="true">${esc(s)}</span>` : '');
      const start = [];
      let html = '', last = 0, k = 0;
      text.replace(NUM, (num, idx) => {
        html += plain(text.slice(last, idx));
        const fd = (fromNums[k++] || '').replace(/\D/g, '');
        const off = num.replace(/\D/g, '').length - fd.length;
        let di = 0;
        for (const ch of num) {
          if (/\d/.test(ch)) { html += COL; start.push(+(fd[di - off] || 0)); di++; } else html += plain(ch);
        }
        last = idx + num.length;
        return num;
      });
      html += plain(text.slice(last));
      el.classList.remove('is-swapping');
      alignLike(el);
      el.classList.add('is-rolling');
      el.dataset.shape = shapeOf(text);
      el.innerHTML = `<span class="sr-only">${esc(text)}</span>${html}`;
      const cols = [...el.querySelectorAll('.roll__col')];
      cols.forEach((c, i) => { c.style.transition = 'none'; c.style.transform = `translateY(${-start[i] * 10}%)`; });
      el.offsetWidth;
      cols.forEach((c) => { c.style.transition = ''; });
      setCols(el, digits);
      return;
    }

    // текст сменился целиком: подписи меняются местами по вертикали,
    // ширина доезжает от старой к новой, чтобы соседи не прыгали
    const w0 = el.getBoundingClientRect().width;
    el.classList.remove('is-rolling');
    el.classList.add('is-swapping');
    el.innerHTML = `<span class="swap-out" aria-hidden="true">${esc(from)}</span><span class="swap-in">${esc(text)}</span>`;
    const out = el.firstChild, inn = el.lastChild;
    const opts = { duration: ROLL_MS, easing: EASE_DRAWER };
    out.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-100%)', opacity: 0 }], { ...opts, fill: 'forwards' });
    inn.animate([{ transform: 'translateY(100%)', opacity: 0 }, { transform: 'none', opacity: 1 }], opts);
    const w1 = inn.getBoundingClientRect().width;
    if (Math.abs(w1 - w0) > 0.5 && getComputedStyle(el).flexGrow === '0') {
      el.animate([{ width: `${w0}px` }, { width: `${w1}px` }], opts);
    }
    setTimeout(() => {
      if (el._rollGen !== gen) return;
      el.classList.remove('is-swapping');
      el.textContent = text;
    }, ROLL_MS);
  }

  // Для блоков, которые перерисовываются целиком: запоминаем подписи [data-roll]
  // до перерисовки и прокручиваем к новым после
  const snapRolls = (root) => {
    const m = new Map();
    root.querySelectorAll('[data-roll]').forEach((el) => m.set(el.dataset.roll, el.dataset.text ?? el.textContent));
    return m;
  };
  const playRolls = (root, m) => root.querySelectorAll('[data-roll]').forEach((el) => roll(el, el.textContent, m.get(el.dataset.roll)));

  function updateProduct() {
    const p = byId(draft.id);
    const opts = $('#options');
    const before = snapRolls(opts);
    optionDefs(p).forEach((d) => {
      const el = screens.product.querySelector(`[data-opt="${d.key}"]`);
      el.innerHTML = optionInner(d);
      el.classList.toggle('is-active', picking === d.key);
    });
    playRolls(opts, before);
    roll($('#pPrice'), rub(unitPrice(draft)));
    screens.product.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === '1' ? draft.takeaway : !draft.takeaway)));
    syncModeThumb(true);
  }

  function renderChoices() {
    const box = $('#choices');
    const p = byId(draft.id);
    let items = [];
    if (picking === 'vol') {
      items = [p.vol, p.vol + 100].map((v) => ({ val: v, head: `<span class="t-body-r-12">${v} мл</span>`, sel: draft.vol === v }));
    } else if (picking === 'milk') {
      items = MILKS.map(([k, l, pr]) => ({ val: k, head: `<span class="t-body-r-12">${l}</span><span class="t-body-r-12">${pr ? `+ ${pr} ₽` : '0 ₽'}</span>`, sel: draft.milk === k }));
    } else if (picking === 'sugar') {
      items = SUGARS.map(([k, l]) => ({ val: k, head: `<span class="t-body-r-12">${l}</span>`, sel: draft.sugarType === k }));
    } else if (picking === 'shots') {
      items = CAFS.map(([k, l]) => ({ val: k, head: `<span class="t-body-r-12">${l}</span>`, sel: draft.decaf === (k === 'decaf') }));
    }
    // то же подменю уже открыто — меняем только выбор, без повторного появления
    if (box.dataset.for === picking && box.children.length === items.length) {
      items.forEach((it, i) => {
        const b = box.children[i];
        b.classList.toggle('is-selected', it.sel);
        b.classList.toggle('glass', !it.sel);
        b.setAttribute('aria-pressed', String(it.sel));
        b.querySelector('.choice__pick').innerHTML = icon(it.sel ? 'checkmark' : 'plus', 20);
      });
      return;
    }
    box.dataset.for = picking;
    box.innerHTML = items.map((it, i) => `
      <button class="choice ${it.sel ? 'is-selected' : 'glass'}" data-choice="${it.val}" style="animation-delay:${i * 40}ms" aria-pressed="${it.sel}">
        <span class="choice__head">${it.head}</span>
        <span class="choice__pick">${icon(it.sel ? 'checkmark' : 'plus', 20)}</span>
      </button>`).join('');
  }

  function setPicking(key) {
    const box = $('#choices');
    const row = $('#options');
    const was = picking;
    picking = key;
    if (key && !was) {
      // в режиме выбора ряд не прокручивается сам: текущую прокрутку переводим
      // в transform без анимации, чтобы ряд не дёрнулся
      const sl = row.scrollLeft;
      row.style.transition = 'none';
      row.style.transform = `translateX(${-sl}px)`;
      screens.product.classList.add('is-picking');
      row.offsetWidth;
      row.style.transition = '';
    } else if (!key && was) {
      // обратно: сдвиг, сколько возможно, переводим в прокрутку и доезжаем остаток
      const cur = currentDx(row);
      screens.product.classList.remove('is-picking');
      const max = row.scrollWidth - row.clientWidth;
      const sl = Math.max(0, Math.min(max, -cur));
      row.style.transition = 'none';
      row.scrollLeft = sl;
      row.style.transform = `translateX(${cur + sl}px)`;
      row.offsetWidth;
      row.style.transition = '';
    }
    if (key) {
      box.classList.remove('is-closing');
      box.classList.add('is-open');
      renderChoices();
    } else {
      box.classList.remove('is-open');
      box.classList.add('is-closing');
      setTimeout(() => { if (!picking) { box.innerHTML = ''; box.dataset.for = ''; box.classList.remove('is-closing'); } }, 200);
    }
    updateProduct();
    centerOption(key);
  }

  function currentDx(row) {
    const t = getComputedStyle(row).transform;
    return t && t !== 'none' ? new DOMMatrix(t).m41 : 0;
  }

  // сдвиг ряда, при котором карточка стоит по центру экрана (ряд без прокрутки)
  function centeredDx(el) {
    const row = $('#options');
    const box = screens.product.getBoundingClientRect();
    const rowLeft = (row.offsetParent ? row.offsetParent.getBoundingClientRect().left : 0) + row.offsetLeft;
    return (box.left + box.width / 2) - (rowLeft + el.offsetLeft + el.offsetWidth / 2);
  }

  // Активный компонент встаёт по центру над подменю: карусель сдвигается
  // transform'ом (прокруткой крайние карточки до центра не доехать)
  function centerOption(key) {
    const row = $('#options');
    if (!key) { row.style.transform = ''; return; }
    row.style.transform = `translateX(${centeredDx(screens.product.querySelector(`[data-opt="${key}"]`))}px)`;
  }

  /* Свайп по ряду в режиме выбора переключает компонент: ряд идёт за пальцем
     1:1, за крайними карточками — с сопротивлением; после отпускания встаёт
     ближайшая к центру карточка с учётом скорости броска */
  let swipe = null;
  let swallowClick = false;
  screens.product.addEventListener('pointerdown', (e) => {
    const row = e.target.closest('#options');
    if (!row || !picking || swipe) return;
    swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, base: currentDx(row), dragging: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
  });
  screens.product.addEventListener('pointermove', (e) => {
    if (!swipe || e.pointerId !== swipe.id) return;
    const row = $('#options');
    const dx = e.clientX - swipe.x;
    if (!swipe.dragging) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - swipe.y)) return;
      swipe.dragging = true;
      row.style.transition = 'none';
      try { row.setPointerCapture(e.pointerId); } catch (_) {}
    }
    const dt = e.timeStamp - swipe.lastT;
    if (dt > 0) swipe.v = (e.clientX - swipe.lastX) / dt;
    swipe.lastX = e.clientX; swipe.lastT = e.timeStamp;
    const opts = [...row.querySelectorAll('[data-opt]')];
    const hi = centeredDx(opts[0]), lo = centeredDx(opts[opts.length - 1]);
    let pos = swipe.base + dx;
    if (pos > hi) pos = hi + (pos - hi) / 3;
    if (pos < lo) pos = lo + (pos - lo) / 3;
    row.style.transform = `translateX(${pos}px)`;
  });
  const endSwipe = (e) => {
    if (!swipe || e.pointerId !== swipe.id) return;
    const s = swipe; swipe = null;
    if (!s.dragging) return;
    const row = $('#options');
    row.style.transition = '';
    swallowClick = true;
    setTimeout(() => { swallowClick = false; }, 0);
    // куда ряд доехал бы по инерции — к той карточке и встаём
    // но не дальше, чем палец реально протащил (минимум — на одну карточку)
    const opts = [...row.querySelectorAll('[data-opt]')];
    const cur = opts.findIndex((el) => el.dataset.opt === picking);
    const target = currentDx(row) + s.v * 160;
    let best = cur, bestD = Infinity;
    opts.forEach((el, i) => {
      const d = Math.abs(centeredDx(el) - target);
      if (d < bestD) { bestD = d; best = i; }
    });
    const step = opts[0].offsetWidth + 8;
    const reach = Math.max(1, Math.round(Math.abs(s.lastX - s.x) / step));
    best = Math.max(cur - reach, Math.min(cur + reach, best));
    if (best === cur) centerOption(picking); else setPicking(opts[best].dataset.opt);
  };
  screens.product.addEventListener('pointerup', endSwipe);
  screens.product.addEventListener('pointercancel', endSwipe);
  screens.product.addEventListener('click', (e) => {
    if (swallowClick) { e.stopPropagation(); e.preventDefault(); swallowClick = false; }
  }, true);

  screens.product.addEventListener('click', (e) => {
    const t = e.target.closest('[data-step],[data-opt],[data-choice],[data-back],[data-mode],[data-add],[data-close-picker]');
    if (!t) return;
    if (t.dataset.step) {
      const [k, d] = t.dataset.step.split(':');
      const min = k === 'shots' ? 1 : 0;
      draft[k] = Math.max(min, Math.min(4, draft[k] + Number(d)));
      updateProduct();
    } else if (t.dataset.choice) {
      const v = t.dataset.choice;
      if (picking === 'vol') draft.vol = Number(v);
      else if (picking === 'milk') draft.milk = v;
      else if (picking === 'sugar') { draft.sugarType = v; if (!draft.sugar) draft.sugar = 1; }
      else if (picking === 'shots') draft.decaf = v === 'decaf';
      renderChoices();
      updateProduct();
    } else if (t.dataset.opt) {
      const k = t.dataset.opt;
      setPicking(picking === k ? null : k);
    } else if ('back' in t.dataset) {
      pop();
    } else if (t.dataset.mode) {
      draft.takeaway = t.dataset.mode === '1';
      updateProduct();
    } else if ('add' in t.dataset) {
      addToCart({ ...draft });
      renderDock({ pulse: 'late' });
      pop();
    } else if ('closePicker' in t.dataset && picking) {
      setPicking(null);
    }
  });
  screens.product.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-opt]')) { e.preventDefault(); e.target.click(); }
    if (e.key === 'Escape' && picking) setPicking(null);
  });

  /* ================================================================== CART */
  function openCart() {
    state.openRow = null;
    renderCart();
    push('cart');
  }

  const PAY = {
    card: { icon: 'card', label: 'МИР 4312' },
    id: { icon: 'person', label: 'Личный ID' },
    cash: { icon: 'cash', label: 'Наличные' },
  };

  const nutritionSum = (items) => items.reduce((a, it) => {
    const n = byId(it.id).nut;
    a.caf += n.caf * it.qty; a.kcal += n.kcal * it.qty; a.p += n.p * it.qty; a.f += n.f * it.qty; a.c += n.c * it.qty;
    return a;
  }, { caf: 0, kcal: 0, p: 0, f: 0, c: 0 });

  const nutritionHTML = (items) => {
    const sum = nutritionSum(items);
    return `
      <div class="c-nutrition nutrition">
        <div><span class="t-body-m-12" data-roll="caf">${Math.round(sum.caf)} мг</span><span class="t-body-r-12">кофеин</span></div>
        <div><span class="t-body-m-12" data-roll="kcal">${Math.round(sum.kcal)} ккал</span><span class="t-body-r-12">энергия</span></div>
        <div><span class="t-body-m-12" data-roll="p">${fmtNum(sum.p)} г</span><span class="t-body-r-12">белки</span></div>
        <div><span class="t-body-m-12" data-roll="f">${fmtNum(sum.f)} г</span><span class="t-body-r-12">жиры</span></div>
        <div><span class="t-body-m-12" data-roll="c">${fmtNum(sum.c)} г</span><span class="t-body-r-12">углеводы</span></div>
      </div>`;
  };

  /* Строка заказа. readonly — в оплаченном заказе (860): без переключателя
     «с собой / на месте», количество только показывается */
  function rowHTML(it, { readonly = false, isNew = false } = {}) {
    const p = byId(it.id);
    const open = !readonly && state.openRow === it.key;
    const mode = it.takeaway ? 'с собой' : 'на месте';
    return `
      <div class="order-row ${open ? 'is-open' : ''} ${isNew ? 'is-new' : ''}" ${readonly ? '' : `data-row="${it.key}"`}>
        ${readonly ? '' : `
        <div class="action-bar" aria-hidden="${!open}" data-takeaway="${it.takeaway ? 1 : 0}">
          <span class="action-bar__thumb" aria-hidden="true"></span>
          <button data-set-mode="1" aria-pressed="${it.takeaway}">С собой</button>
          <button data-set-mode="0" aria-pressed="${!it.takeaway}">На месте</button>
        </div>`}
        <div class="order-item">
          <div class="order-item__img"><img src="${img(p.id, 'card')}" alt=""></div>
          <div class="order-item__body">
            <div class="order-item__head">
              <div>
                <div class="order-item__headline">
                  <span class="t-body-r-14">${p.food ? '1 шт' : `${it.vol} мл`}</span>
                  ${readonly
                    ? `<span class="mode-toggle t-body-r-14">${mode}</span>`
                    : `<button class="mode-toggle t-body-r-14" data-toggle-row aria-expanded="${open}"><span data-roll="mode:${it.key}">${mode}</span>${icon(open ? 'xmark' : 'chevron-right', 16)}</button>`}
                </div>
                <p class="t-body-r-16">${p.name}</p>
              </div>
              ${modsText(it) ? `<p class="order-item__mods t-body-r-12">${modsText(it)}</p>` : ''}
            </div>
            <div class="order-item__bottom">
              <span class="price t-body-r-18" data-roll="price:${it.key}">${rub(unitPrice(it) * it.qty)}</span>
              ${readonly ? `
              <div class="stepper is-static" aria-label="${it.qty} шт">
                <span class="round-btn" aria-hidden="true">${icon('minus')}</span>
                <span class="count t-btn-r-m">${it.qty}</span>
                <span class="round-btn" aria-hidden="true">${icon('plus')}</span>
              </div>` : `
              <div class="stepper">
                <button class="round-btn pressable" data-qty="-1" aria-label="Убрать одну">${icon('minus')}</button>
                <span class="count t-btn-r-m" data-roll="count:${it.key}">${it.qty}</span>
                <button class="round-btn pressable" data-qty="1" aria-label="Добавить ещё">${icon('plus')}</button>
              </div>`}
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderCart(newKeys = []) {
    const st = STATUSES[state.status];
    const pay = PAY[state.payment];

    screens.cart.innerHTML = `
      <div class="scroll" id="cartScroll">
        <div class="c-body">
          <div class="c-group">
            <div class="order-list">
              ${state.cart.map((it) => rowHTML(it, { isNew: newKeys.includes(it.key) })).join('')}
            </div>
            ${nutritionHTML(state.cart)}
          </div>
          <div class="c-group">
            <p class="t-body-m-18">Попробуйте ещё</p>
            <div class="upsell">
              ${UPSELL.map((id) => { const p = byId(id); return `
                <div class="mini">
                  <div class="mini__img"><img src="${img(id, 'card')}" alt="" loading="lazy"></div>
                  <div class="mini__body">
                    <p class="t-body-r-14">${p.name}</p>
                    <div class="mini__row">
                      <span class="price t-body-r-14">${p.price}₽</span>
                      <button class="mini__add" data-upsell="${id}" aria-label="Добавить ${p.name}">${icon('plus', 20)}</button>
                    </div>
                  </div>
                </div>`; }).join('')}
            </div>
          </div>
        </div>
      </div>
      <header class="c-header">
        <div class="c-controls">
          <button class="glass-btn pressable" data-back aria-label="Назад">${icon('chevron-left')}</button>
          <span class="t-header-m-20">Ваш заказ</span>
          <button class="glass-btn trash pressable" data-clear aria-label="Очистить заказ">${icon('trash')}</button>
        </div>
        <div class="c-status">
          <span class="status t-body-m-16" data-s="${state.status}" data-roll="status">${st.label}</span>
          <span class="timer t-btn-r-s">время ожидания ${icon('clock', 16)} <span data-roll="wait">${st.wait} мин</span></span>
        </div>
      </header>
      <footer class="checkout">
        <div class="checkout__row">
          <button class="pay-menu pressable" data-open-pay>
            <span class="pay-menu__detail t-btn-r-s">Способ оплаты ${icon('chevron-right', 16)}</span>
            <span class="pay-menu__method t-btn-r-s">${icon(pay.icon, 20)}<span data-roll="pay">${pay.label}</span></span>
          </button>
          <div class="total">
            <span class="t-body-r-16">Итого</span>
            <span class="t-body-m-24" data-roll="total">${rub(cartTotal())}</span>
          </div>
        </div>
        <button class="primary-btn pressable t-btn-m-l" data-pay><span data-roll="pay-btn">${state.payment === 'cash' ? 'Заказать' : 'Оплатить'}</span></button>
      </footer>`;
  }

  function refreshCart(newKeys) {
    const top = currentScroll('cart');
    const up = screens.cart.querySelector('.upsell');
    const left = up ? up.scrollLeft : 0;
    const before = snapRolls(screens.cart);
    const oldImgs = new Map([...screens.cart.querySelectorAll('[data-row]')].map((r) => [r.dataset.row, r.querySelector('.order-item__img img')]));
    renderCart(newKeys);
    // карусель «Попробуйте ещё» не меняется — возвращаем прежние узлы,
    // иначе картинки (loading="lazy") грузятся заново и карточки мерцают
    if (up) screens.cart.querySelector('.upsell').replaceWith(up);
    screens.cart.querySelectorAll('[data-row]').forEach((r) => {
      const was = oldImgs.get(r.dataset.row);
      if (was) r.querySelector('.order-item__img img').replaceWith(was);
    });
    playRolls(screens.cart, before);
    setCurrentScroll('cart', top);
    if (up) up.scrollLeft = left;
    renderDock();
  }

  screens.cart.addEventListener('click', (e) => {
    const t = e.target.closest('[data-qty],[data-toggle-row],[data-set-mode],[data-upsell],[data-back],[data-clear],[data-open-pay],[data-pay]');
    if (!t) { if (state.openRow) { setOpenRow(null); } return; }
    const row = t.closest('[data-row]');
    const item = row && state.cart.find((x) => x.key === row.dataset.row);
    if (t.dataset.qty) {
      item.qty += Number(t.dataset.qty);
      if (item.qty <= 0) {
        state.cart = state.cart.filter((x) => x !== item);
        if (!state.cart.length) { renderDock(); pop('home'); return; }
        collapseRow(row).then(() => refreshCart());
        return;
      }
      refreshCart();
    } else if ('toggleRow' in t.dataset) {
      setOpenRow(state.openRow === item.key ? null : item.key);
    } else if (t.dataset.setMode) {
      item.takeaway = t.dataset.setMode === '1';
      const merged = state.cart.find((x) => x !== item && x.key === cartKey(item));
      if (merged) { merged.qty += item.qty; state.cart = state.cart.filter((x) => x !== item); } else item.key = cartKey(item);
      row.querySelectorAll('[data-set-mode]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.setMode === '1') === item.takeaway)));
      row.querySelector('.action-bar').dataset.takeaway = item.takeaway ? '1' : '0';
      roll(row.querySelector('[data-toggle-row] [data-roll]'), item.takeaway ? 'с собой' : 'на месте');
      state.openRow = null;
      // сначала видно, как подложка переехала, потом строка закрывается
      setTimeout(() => { row.classList.remove('is-open'); setTimeout(refreshCart, 260); }, 240);
    } else if (t.dataset.upsell) {
      const keys = state.cart.map((x) => x.key);
      addToCart(defaultItem(byId(t.dataset.upsell)));
      refreshCart(state.cart.map((x) => x.key).filter((k) => !keys.includes(k)));
    } else if ('back' in t.dataset) {
      pop();
    } else if ('clear' in t.dataset) {
      state.cart = [];
      renderDock();
      pop('home');
    } else if ('openPay' in t.dataset) {
      openSheet('pay');
    } else if ('pay' in t.dataset) {
      placeOrder();
    }
  });

  /* Строка уходит: гаснет и схлопывается по высоте (как аккордеон), затем перерисовка */
  function collapseRow(row) {
    if (reduced()) return Promise.resolve();
    const h = row.offsetHeight;
    row.style.overflow = 'hidden';
    return row.animate([
      { height: `${h}px`, opacity: 1 },
      { height: '0px', opacity: 0, borderBottomWidth: '0px' },
    ], { duration: 260, easing: EASE_OUT, fill: 'forwards' }).finished;
  }

  /* Оплата → заказ №N (858): корзина очищается, на главной в шапке появляется плашка */
  function placeOrder() {
    const st = STATUSES[state.status];
    state.order = {
      no: orderSeq++,
      items: state.cart.map((x) => ({ ...x })),
      total: cartTotal(),
      payment: state.payment,
      wait: st.wait,
    };
    state.cart = [];
    renderDock();
    renderOrderBanner(true);
    pop('home');
  }

  function setOpenRow(key) {
    state.openRow = key;
    screens.cart.querySelectorAll('[data-row]').forEach((r) => {
      const open = r.dataset.row === key;
      r.classList.toggle('is-open', open);
      r.querySelector('.action-bar').setAttribute('aria-hidden', String(!open));
      const tg = r.querySelector('[data-toggle-row]');
      tg.setAttribute('aria-expanded', String(open));
      tg.querySelector('svg').outerHTML = icon(open ? 'xmark' : 'chevron-right', 16);
    });
  }

  /* ================================================================== SHEET */
  const overlay = $('#overlay');
  const sheet = $('#sheet');

  function renderPaySheet() {
    sheet.innerHTML = `
      <div class="sheet__controls">
        <button class="sheet__close pressable" data-close-sheet aria-label="Закрыть">${icon('xmark')}</button>
        <span class="t-header-m-20">Способ оплаты</span>
      </div>
      <div class="pay-list">
        ${Object.entries(PAY).map(([k, v]) => `
          <button class="pay-row" data-pay-method="${k}" aria-pressed="${state.payment === k}">
            <span class="pay-row__content">${icon(v.icon)}<span class="t-btn-r-m">${v.label}</span></span>
            <span class="check">${state.payment === k ? icon('checkmark') : ''}</span>
          </button>`).join('')}
      </div>
      <button class="primary-btn pressable t-btn-m-l" data-add-method>Добавить способ оплаты</button>`;
  }

  /* Детали оплаченного заказа (860) */
  function renderOrderSheet() {
    const o = state.order;
    const pay = PAY[o.payment];
    sheet.innerHTML = `
      <div class="os-head">
        <button class="sheet__close pressable" data-close-sheet aria-label="Закрыть">${icon('xmark')}</button>
        <div class="os-title">
          <span class="t-header-m-20">Заказ №${o.no}</span>
          <span class="os-timer t-btn-r-s">Готовится ${icon('clock', 16)}${o.wait} мин</span>
        </div>
      </div>
      <div class="os-body">
        <div class="c-group">
          <div class="order-list">${o.items.map((it) => rowHTML(it, { readonly: true })).join('')}</div>
          ${nutritionHTML(o.items)}
        </div>
      </div>
      <footer class="os-checkout">
        <div class="checkout__row">
          <div class="pay-menu">
            <span class="pay-menu__detail t-btn-r-s">Способ оплаты</span>
            <span class="pay-menu__method t-btn-r-s">${icon(pay.icon, 20)}${pay.label}</span>
          </div>
          <div class="total">
            <span class="t-body-r-16">Оплачено</span>
            <span class="t-body-m-24">${rub(o.total)}</span>
          </div>
        </div>
        <button class="cancel-btn pressable t-btn-m-l" data-cancel-order>Отменить</button>
      </footer>`;
  }

  let sheetKind = null;
  let sheetTimer = 0;
  // Safari 26 сам не пересчитывает заливку статус-бара — толкаем прокруткой на 1px
  function nudgeBars() {
    if (!isNative()) return;
    const y = window.scrollY;
    window.scrollTo(0, y - 1);
    setTimeout(() => window.scrollTo(0, y), 150);
  }
  // Safari 26 помнит элемент, который был fixed у верхнего края, и красит статус-бар
  // его цветом, даже если потом сменить ему position. Поэтому на время шторки шапка
  // подменяется копией, которая никогда не была fixed (absolute на месте прокрутки),
  // а оригинал прячется. Тогда верхний fixed-слой один — затемнение.
  let standins = [];
  function swapHeaders(on) {
    if (on) {
      document.querySelectorAll('.is-current .home-header, .is-current .home-bar, .is-current .c-header').forEach((h) => {
        const c = h.cloneNode(true);
        c.removeAttribute('id'); c.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
        c.classList.add('is-standin'); c.setAttribute('aria-hidden', 'true'); c.inert = true;
        h.after(c); h.classList.add('is-swapped'); standins.push([h, c]);
      });
    } else {
      standins.forEach(([h, c]) => { h.classList.remove('is-swapped'); c.remove(); });
      standins = [];
    }
  }
  function openSheet(kind) {
    clearTimeout(sheetTimer);
    sheetKind = kind;
    if (kind === 'order') renderOrderSheet(); else renderPaySheet();
    sheet.classList.toggle('sheet--order', kind === 'order');
    sheet.setAttribute('aria-label', kind === 'order' ? `Заказ №${state.order.no}` : 'Способ оплаты');
    // в нативном режиме слой и шторка — прямо в body, как портал Radix
    const host = isNative() ? document.body : $('#app');
    if (overlay.parentNode !== host) { host.appendChild(overlay); host.appendChild(sheet); }
    if (isNative()) {
      // шапка и затемнение встают на текущую прокрутку (absolute, не fixed)
      document.documentElement.style.setProperty('--lock-y', `${window.scrollY}px`);
      document.body.dataset.scrollLocked = '';
      swapHeaders(true);
    }
    // статус-бар берёт цвет затемнения: theme-color снят
    setThemeColor(null);
    overlay.classList.remove('is-hiding');
    overlay.hidden = false; sheet.hidden = false;
    sheet.classList.remove('is-hiding');
    sheet.getBoundingClientRect();
    requestAnimationFrame(() => { overlay.classList.add('is-visible'); sheet.classList.add('is-visible'); });
    sheet.querySelector('[data-close-sheet]').focus({ preventScroll: true });
  }
  function closeSheet() {
    overlay.classList.remove('is-visible');
    overlay.classList.add('is-hiding');
    sheet.classList.add('is-hiding');
    sheet.classList.remove('is-visible');
    // запас, блокировку прокрутки и цвета страницы возвращаем, когда затемнение погасло
    sheetTimer = setTimeout(() => {
      overlay.hidden = true; sheet.hidden = true; sheetKind = null;
      delete document.body.dataset.scrollLocked;
      swapHeaders(false);
      setPageBg(stack[stack.length - 1]);
      nudgeBars();
    }, 300);
  }
  overlay.addEventListener('click', closeSheet);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) closeSheet(); });
  sheet.addEventListener('click', (e) => {
    const t = e.target.closest('[data-close-sheet],[data-pay-method],[data-cancel-order]');
    if (!t) return;
    if (t.dataset.payMethod) {
      state.payment = t.dataset.payMethod;
      renderPaySheet();
      refreshCart();
      setTimeout(closeSheet, 180);
    } else if ('cancelOrder' in t.dataset) {
      closeSheet();
      setTimeout(removeOrderBanner, 240);
    } else closeSheet();
    // [data-add-method]: сценарий добавления карты в макете отсутствует
  });

  /* ------------------------------------------------------------------ Boot */
  // На десктопе рамка телефона 375×812 масштабируется под высоту окна
  const device = $('#app');
  const mobileMQ = matchMedia('(max-width: 500px), (max-height: 760px) and (pointer: coarse)');
  const fit = () => {
    const native = mobileMQ.matches;
    if (native !== isNative()) {
      const name = stack[stack.length - 1];
      const cur = screens[name];
      const y = currentScroll(name);
      cur.classList.remove('is-current');
      document.documentElement.classList.toggle('native', native);
      cur.classList.add('is-current');
      setCurrentScroll(name, y);
    }
    if (native) { device.style.scale = ''; return; }
    device.style.scale = String(Math.min(1, (innerHeight - 48) / 812, (innerWidth - 48) / 375));
  };
  screens.home.classList.add('is-current');
  renderHome();
  setPageBg('home');
  addEventListener('resize', fit);
  fit();
})();
