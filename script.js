'use strict';

/* ================= Data ================= */
const C = {
  obsidian: ['Obsidian', '#24272B'], cobalt: ['Cobalt', '#1673E6'], chalk: ['Chalk', '#D9DADD'],
  sage: ['Sage', '#8A9A86'], sand: ['Sand', '#C3AD8C'], clay: ['Clay', '#B9694F']
};
const item = (id, name, category, price, art, colors, description) => ({ id, name, category, price, art, colors, description });
/* Array order is the "Featured" order */
const PRODUCTS = [
  item('halo', 'Halo Over-Ear', 'Audio', 12999, 'headphones', ['cobalt', 'obsidian', 'chalk'], 'Active noise cancelling, soft memory-foam cushions and up to 40 hours of battery. Charges over USB-C.'),
  item('pebble', 'Pebble Earbuds', 'Audio', 4999, 'earbuds', ['chalk', 'obsidian', 'sage'], 'Compact true wireless earbuds with a pocketable case and 28 hours of total playback.'),
  item('tote', 'Commute Backpack 18L', 'Bags', 5499, 'backpack', ['obsidian', 'sand', 'sage'], 'Water-resistant shell, a padded 15-inch laptop sleeve and a hidden back pocket.'),
  item('lamp', 'Arc Desk Lamp', 'Desk', 3499, 'lamp', ['obsidian', 'chalk', 'clay'], 'Dimmable LED with three colour temperatures and a weighted base.'),
  item('boom', 'Puck Speaker', 'Audio', 3999, 'speaker', ['obsidian', 'cobalt', 'clay'], 'A small speaker with a full sound, splash resistance and 12 hours of play.'),
  item('mat', 'Felt Desk Mat', 'Desk', 1499, 'mat', ['chalk', 'obsidian', 'sage'], 'A 90 × 40 cm felt surface with a non-slip base for keyboard and mouse.'),
  item('keys', 'Low-Profile Keyboard', 'Desk', 6999, 'keyboard', ['chalk', 'obsidian'], 'Wireless 75% mechanical keyboard that pairs with up to three devices.'),
  item('sling', 'Everyday Sling', 'Bags', 2299, 'sling', ['sand', 'obsidian', 'cobalt'], 'Room for a phone, wallet, earbuds and a power bank, worn close to the body.'),
  item('pouch', 'Tech Pouch', 'Bags', 1299, 'pouch', ['sage', 'obsidian', 'sand'], 'Elastic loops and mesh pockets keep cables and chargers in order.'),
  item('charger', '65W GaN Charger', 'Accessories', 2499, 'charger', ['chalk', 'obsidian'], 'Two USB-C ports and one USB-A port in a compact block.'),
  item('bottle', 'Steel Bottle 750ml', 'Accessories', 999, 'bottle', ['cobalt', 'obsidian', 'clay'], 'Double-walled stainless steel that keeps drinks cold for a day.'),
  item('wallet', 'Slim Card Wallet', 'Accessories', 899, 'wallet', ['clay', 'obsidian', 'sand'], 'Holds up to eight cards and folded notes in a slim profile.')
];
const CATEGORIES = ['All', 'Audio', 'Desk', 'Bags', 'Accessories'];
const PROMOS = { SAVE10: 0.10 };

/* ================= Product artwork (generated SVG, never breaks) ================= */
const Art = (() => {
  const r = (x, y, w, h, rx, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
  const c = (x, y, rad, f, e = '') => `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${e}/>`;
  const line = (d, col, w) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shade = 'rgba(0,0,0,.22)', lite = 'rgba(255,255,255,.35)';
  const shapes = {
    headphones: k => line('M120 230C120 40 360 40 360 230', k, 30) + r(80, 210, 90, 160, 44, k) + r(310, 210, 90, 160, 44, k) + r(150, 225, 34, 130, 17, shade) + r(296, 225, 34, 130, 17, shade),
    earbuds: k => r(120, 230, 240, 150, 70, k) + line('M130 290H350', shade, 4) + c(185, 145, 45, k) + r(190, 155, 28, 80, 14, k) + c(295, 145, 45, k) + r(262, 155, 28, 80, 14, k) + c(240, 330, 6, lite),
    backpack: k => line('M190 110C190 45 290 45 290 110', k, 18) + r(120, 100, 240, 300, 80, k) + r(150, 250, 180, 120, 30, shade) + line('M175 275H305', lite, 5) + line('M160 170Q240 135 320 170', shade, 6),
    lamp: k => r(130, 370, 180, 24, 12, k) + line('M220 372L170 220L285 120', k, 16) + c(170, 220, 15, k) + `<path d="M255 95L345 130L305 205Z" fill="${k}"/>` + `<path d="M347 134L405 330H250L307 205Z" fill="rgba(255,204,92,.28)"/>`,
    speaker: k => r(110, 130, 260, 240, 70, k) + c(240, 250, 78, shade) + c(240, 250, 42, lite) + line('M200 160H280', lite, 8),
    mat: k => `<path d="M95 165H385L440 345H40Z" fill="${k}"/>` + `<path d="M40 345H440V357H40Z" fill="${shade}"/>` + `<path d="M140 230H300L315 300H122Z" fill="${lite}"/>` + r(340, 250, 40, 55, 20, shade),
    keyboard: k => { let keys = ''; for (let y = 0; y < 4; y++) for (let x = 0; x < 10; x++) keys += r(78 + x * 33, 180 + y * 33, 27, 27, 6, x === 9 && y === 2 ? '#1673E6' : lite); return r(60, 162, 360, 168, 20, k) + keys + r(175, 312, 130, 9, 4, lite); },
    sling: k => line('M70 90Q190 120 150 240M410 90Q350 130 340 240', k, 16) + r(90, 220, 300, 150, 70, k) + line('M135 265H345', lite, 5) + r(160, 295, 160, 50, 22, shade),
    pouch: k => r(90, 160, 300, 190, 40, k) + line('M110 205H370', shade, 8) + r(345, 196, 16, 50, 8, lite) + r(200, 270, 80, 30, 8, shade),
    charger: k => r(205, 80, 18, 70, 5, '#9AA0A8') + r(257, 80, 18, 70, 5, '#9AA0A8') + r(140, 140, 200, 240, 44, k) + [180, 230, 280].map(x => r(x, 325, 26, 12, 6, shade)).join('') + c(240, 230, 22, lite),
    bottle: k => r(205, 55, 70, 55, 12, '#3A3F45') + r(170, 100, 140, 310, 48, k) + r(190, 130, 18, 240, 9, lite) + line('M185 190H295', shade, 4),
    wallet: k => r(150, 120, 190, 100, 14, '#1673E6', 'transform="rotate(-9 240 170)"') + r(160, 140, 190, 100, 14, '#C9CCD1') + r(105, 180, 270, 180, 28, k) + line('M125 215H355', lite, 3) + c(330, 290, 12, shade)
  };
  const cache = {};
  return (shape, colorKey) => cache[shape + colorKey] || (cache[shape + colorKey] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" width="480" height="480"><rect width="480" height="480" fill="#F4F5F7"/><ellipse cx="240" cy="418" rx="150" ry="13" fill="rgba(17,19,21,.08)"/>${shapes[shape](C[colorKey][1])}</svg>`));
})();

/* ================= Helpers ================= */
const $ = s => document.querySelector(s);
const inr = n => '₹' + n.toLocaleString('en-IN');
const byId = id => PRODUCTS.find(p => p.id === id);
let toastTimer;
function toast(text) {
  const t = $('#toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
}
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => {
  if (e.target === d || e.target.closest('[data-close]')) d.close();
}));

/* ================= Cart (state + storage) ================= */
const Cart = (() => {
  const KEY = 'nova-cart-v1', MAX = 10;
  let state = { lines: [], promo: '' };
  const valid = l => l && byId(l.id) && byId(l.id).colors.includes(l.color) && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= MAX;
  const load = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      state = { lines: Array.isArray(s?.lines) ? s.lines.filter(valid) : [], promo: PROMOS.hasOwnProperty(s?.promo) ? s.promo : '' };
    } catch { state = { lines: [], promo: '' }; }
  };
  const listeners = [];
  const emit = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked: cart lasts for this visit */ }
    listeners.forEach(fn => fn());
  };
  const find = (id, color) => state.lines.find(l => l.id === id && l.color === color);
  load();
  window.addEventListener('storage', e => { if (e.key === KEY) { load(); listeners.forEach(fn => fn()); } });
  return {
    MAX,
    onChange: fn => listeners.push(fn),
    get lines() { return state.lines; },
    get promo() { return state.promo; },
    add(id, color) {
      const l = find(id, color);
      if (l && l.qty >= MAX) return false;
      if (l) l.qty++; else state.lines.push({ id, color, qty: 1 });
      emit();
      return true;
    },
    change(id, color, delta) {
      const l = find(id, color);
      if (l) { l.qty = Math.min(MAX, Math.max(1, l.qty + delta)); emit(); }
    },
    remove(id, color) { state.lines = state.lines.filter(l => l !== find(id, color)); emit(); },
    applyPromo(code) {
      const ok = PROMOS.hasOwnProperty(code);
      state.promo = ok ? code : '';
      emit();
      return ok;
    },
    clear() { state = { lines: [], promo: '' }; emit(); },
    totals() {
      const count = state.lines.reduce((n, l) => n + l.qty, 0);
      const subtotal = state.lines.reduce((n, l) => n + l.qty * byId(l.id).price, 0);
      const discount = Math.round(subtotal * (PROMOS[state.promo] || 0));
      return { count, subtotal, discount, total: subtotal - discount };
    }
  };
})();

function addToCart(id, color) {
  toast(Cart.add(id, color) ? `${byId(id).name} added to cart` : `Limit of ${Cart.MAX} per colour reached`);
}

/* ================= Catalog ================= */
const Catalog = (() => {
  const view = { category: 'All', sort: 'featured', query: '' };
  const grid = $('#grid'), tabs = $('#tabs'), search = $('#search');
  tabs.innerHTML = CATEGORIES.map(c => `<button class="tab" data-tab="${c}">${c}</button>`).join('');

  function render() {
    const words = view.query.toLowerCase().split(/\s+/).filter(Boolean);
    const list = PRODUCTS.filter(p => (view.category === 'All' || p.category === view.category) &&
      words.every(w => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(w)));
    if (view.sort !== 'featured') list.sort((a, b) => view.sort === 'asc' ? a.price - b.price : b.price - a.price);
    grid.innerHTML = list.map(p => `<article class="card">
      <button class="thumb" data-view="${p.id}" aria-label="Quick view ${p.name}"><img src="${Art(p.art, p.colors[0])}" alt="${p.name}" width="480" height="480"></button>
      <h3>${p.name}</h3><p>${p.category}, ${p.colors.length} colours</p>
      <div class="row"><span class="price">${inr(p.price)}</span><button class="btn ghost" data-view="${p.id}" aria-label="Choose options for ${p.name}">Choose</button></div>
    </article>`).join('');
    $('#empty').hidden = list.length > 0;
    $('#count').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
    tabs.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-pressed', t.dataset.tab === view.category));
  }

  tabs.addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]');
    if (tab) { view.category = tab.dataset.tab; render(); }
  });
  $('#sort').addEventListener('change', e => { view.sort = e.target.value; render(); });
  search.addEventListener('input', () => {
    view.query = search.value;
    view.category = 'All';
    render();
    if (view.query && $('#shop').getBoundingClientRect().top > 200) $('#shop').scrollIntoView();
  });
  document.querySelectorAll('[data-cat]').forEach(a => a.addEventListener('click', () => {
    view.category = a.dataset.cat;
    view.query = search.value = '';
    render();
  }));
  $('#reset').addEventListener('click', () => {
    view.category = 'All';
    view.query = search.value = '';
    render();
  });
  render();
})();

/* ================= Quick view ================= */
const QuickView = (() => {
  const dialog = $('#quick');
  let product, color;
  function paint() {
    $('#qvImg').src = Art(product.art, color);
    $('#qvImg').alt = `${product.name} in ${C[color][0]}`;
    $('#qvColor').textContent = C[color][0];
    $('#swatches').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.color === color));
  }
  function open(id) {
    product = byId(id);
    color = product.colors[0];
    $('#qvTitle').textContent = product.name;
    $('#qvPrice').textContent = inr(product.price);
    $('#qvDesc').textContent = product.description;
    $('#swatches').innerHTML = product.colors.map(k => `<button type="button" class="swatch" data-color="${k}" style="background:${C[k][1]}" aria-label="${C[k][0]}"></button>`).join('');
    paint();
    dialog.showModal();
  }
  $('#swatches').addEventListener('click', e => {
    const b = e.target.closest('[data-color]');
    if (b) { color = b.dataset.color; paint(); }
  });
  $('#qvAdd').addEventListener('click', () => { dialog.close(); addToCart(product.id, color); });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-view]');
    if (b) open(b.dataset.view);
  });
})();

/* ================= Cart drawer and checkout ================= */
const Drawer = (() => {
  const drawer = $('#drawer'), lines = $('#lines'), confirmBox = $('#confirm');

  function render() {
    const t = Cart.totals();
    $('#badge').textContent = t.count;
    lines.innerHTML = Cart.lines.map(l => {
      const p = byId(l.id);
      const btn = (act, label, text, off = false) => `<button data-act="${act}" data-id="${l.id}" data-color="${l.color}" aria-label="${label} ${p.name}" ${off ? 'disabled' : ''}>${text}</button>`;
      return `<li class="line"><img src="${Art(p.art, l.color)}" alt="" width="72" height="72">
        <div><strong>${p.name}</strong><small>${C[l.color][0]}, ${inr(p.price)}</small><br>
        <div class="qty">${btn('dec', 'Decrease quantity of', '−', l.qty <= 1)}<span>${l.qty}</span>${btn('inc', 'Increase quantity of', '+', l.qty >= Cart.MAX)}</div></div>
        <div class="line-end">${inr(p.price * l.qty)}${btn('remove', 'Remove', 'Remove').replace('<button', '<button class="remove"')}</div></li>`;
    }).join('');
    const empty = !Cart.lines.length;
    lines.hidden = $('#summary').hidden = empty;
    $('#cartEmpty').hidden = !empty;
    $('#subtotal').textContent = inr(t.subtotal);
    $('#discount').textContent = '−' + inr(t.discount);
    $('#discountRow').hidden = !t.discount;
    $('#total').textContent = inr(t.total);
    $('#promoMsg').textContent = Cart.promo ? `${Cart.promo} applied: 10% off` : '';
  }

  lines.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const { act, id, color } = b.dataset;
    if (act === 'remove') Cart.remove(id, color);
    else Cart.change(id, color, act === 'inc' ? 1 : -1);
    /* the list is redrawn, so put keyboard focus back */
    const again = lines.querySelector(`[data-act="${act}"][data-id="${id}"][data-color="${color}"]:not(:disabled)`);
    (again || drawer.querySelector('[data-close]')).focus();
  });
  $('#promoForm').addEventListener('submit', e => {
    e.preventDefault();
    const code = $('#promo').value.trim().toUpperCase();
    if (Cart.applyPromo(code)) $('#promo').value = '';
    else $('#promoMsg').textContent = code ? `"${code}" is not a valid code. Try SAVE10.` : 'Enter a promo code.';
  });
  $('#cartBtn').addEventListener('click', () => drawer.showModal());

  $('#checkout').addEventListener('click', () => {
    const t = Cart.totals();
    if (!t.count) return;
    $('#confirmBody').innerHTML = `<h2 id="confirmTitle">Confirm demo order</h2>
      <p>This is a demonstration. No payment is taken and nothing will be shipped.</p>
      <dl><div><dt>Items</dt><dd>${t.count}</dd></div><div><dt>Discount</dt><dd>${inr(t.discount)}</dd></div><div class="total"><dt>Total</dt><dd>${inr(t.total)}</dd></div></dl>
      <button class="btn primary full" id="place">Place demo order</button>`;
    $('#place').addEventListener('click', () => {
      Cart.clear();
      $('#confirmBody').innerHTML = `<h2 id="confirmTitle">Demo order complete</h2><p>Your cart has been cleared. No money was charged and no order was sent.</p><button class="btn primary full" data-close>Keep browsing</button>`;
    });
    drawer.close();
    confirmBox.showModal();
  });

  Cart.onChange(render);
  render();
})();

$('#heroImg').src = Art('headphones', 'cobalt');
$('#heroPrice').textContent = inr(byId('halo').price);
$('#year').textContent = new Date().getFullYear();
