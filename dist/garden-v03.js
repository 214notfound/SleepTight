// SleepTight v0.3 · Browser entry, icons, storage and garden views.
// art.js follows this file and supplies the shared flower artwork.
const edition = 'B';
const marks = {
  moon: 'M20.5 14.5A9 9 0 1 1 10 3.2a7.6 7.6 0 0 0 10.5 11.3ZM17 2v6M14 5h6',
  leaf: 'M4 20Q7 13 16 9M6 17C0 5 16 7 20 3Q22 22 6 17Z',
  sprout: 'M12 21V12Q2 12 3 5Q12 5 12 12Q12 3 21 3Q21 11 12 12M6 21h12',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
  auto: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 3v18M15 6v12m3-10v8',
  tune: 'M3 7h5m5 0h8M3 17h9m5 0h4M13 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  star: 'M11 3Q11 12 2 13Q11 14 11 22Q12 14 20 13Q12 12 11 3ZM19 2v6M16 5h6',
  right: 'M9 6l6 6-6 6',
  arrow: 'M3 12h17m-6-6 6 6-6 6',
  back: 'M20 12H4m6-6-6 6 6 6',
  plus: 'M5 12h14M12 5v14',
  pen: 'M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4',
  mic: 'M9 6a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6',
  check: 'M4 13l5 5L20 6',
  close: 'M5 5l14 14M5 19 19 5',
  note: 'M6 3h12q2 0 2 2v10l-6 6H6q-2 0-2-2V5q0-2 2-2ZM14 21v-6h6M8 8h8M8 12h4',
  heart: 'M12 21C6 16 2 13 2 8a5 5 0 0 1 10 0 5 5 0 0 1 10 0q0 5-10 13Z',
  play: 'M4 5v14l9-7ZM14 5l8 7-8 7',
};
function glyph(k) {
  return (
    '<svg class="mark" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="1.65"><path d="' +
    marks[k] +
    '"/></svg>'
  );
}

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const SLOTS = [
  ['20:00–20:30', 1200, 1230, ['铃兰', '小苍兰', '白郁金香', '杏色玫瑰', '晚霞鸢尾']],
  ['20:30–21:00', 1230, 1260, ['洋甘菊', '粉风铃', '紫罗兰', '粉芍药', '琥珀百合', '星尘鸢尾']],
  [
    '21:00–21:30',
    1260,
    1290,
    [
      '矢车菊',
      '虞美人',
      '雏菊',
      '铃兰',
      '樱花',
      '勿忘我',
      '鸢尾',
      '绣球',
      '波斯菊',
      '山茶',
      '向日葵',
      '金盏花',
      '薰衣草',
      '紫藤',
      '风信子',
      '郁金香',
      '白百合',
      '粉玫瑰',
      '芍药',
      '雪滴花',
      '蓝星花',
      '银莲花',
      '茉莉',
      '月光昙花',
      '银河玫瑰',
    ],
  ],
  ['21:30–22:00', 1290, 1320, ['蓝风铃', '粉波斯菊', '鼠尾草', '白茶花', '紫鸢尾', '暮星花']],
  ['22:00–22:30', 1320, 1350, ['小雏菊', '橙金盏', '蓝绣球', '白石竹', '琉璃花']],
  ['22:30–23:00', 1350, 1380, ['矢车菊', '粉郁金香', '香豌豆', '风信子', '星月百合']],
  ['23:00–23:30', 1380, 1410, ['洋甘菊', '白蔷薇', '紫铃兰', '夜星鸢尾']],
  ['23:30–00:00', 1410, 1440, ['紫罗兰', '蓝星花', '月见草', '月影莲']],
  ['00:00–01:00', 1440, 1500, ['勿忘我', '月见草', '夜来香', '星河昙花']],
  ['01:00–02:00', 1500, 1560, ['小野菊', '白茉莉', '晨露铃兰']],
  ['02:00–03:00', 1560, 1620, ['蓝星花', '雪滴花', '静海百合']],
  ['03:00–04:00', 1620, 1680, ['小雏菊', '蓝风铃', '破晓鸢尾']],
  ['04:00–05:00', 1680, 1740, ['金盏花', '白郁金香', '晨光玫瑰']],
];
const colors = [
  '#e6bd64',
  '#e7a4a8',
  '#f0e3c3',
  '#c2b3dd',
  '#83a6c7',
  '#c77f82',
  '#f4cf89',
  '#8996ce',
  '#db9970',
  '#f2cbc3',
];
const hash = (s) => [...s].reduce((a, v) => (a * 31 + v.charCodeAt(0)) >>> 0, 27);
function type(name, slot) {
  let h = hash(name),
    names = SLOTS[slot][3];
  let rare = name === names[names.length - 1] || (slot === 2 && name === names[names.length - 2]);
  let shape = /铃|风信|紫藤|鼠尾|薰衣/.test(name)
    ? 'bell'
    : /郁金|罂|虞美/.test(name)
      ? 'cup'
      : /玫瑰|芍|山茶|绣球/.test(name)
        ? 'rose'
        : /百合|昙花|鸢尾|莲/.test(name)
          ? 'star'
          : 'daisy';
  let color = /蓝|矢车|勿忘/.test(name)
    ? '#84a9d4'
    : /紫|鸢尾/.test(name)
      ? '#a99acb'
      : /白|雪|茉莉|铃兰|洋甘菊|昙花/.test(name)
        ? '#f7eedb'
        : /粉|樱|玫瑰|虞美/.test(name)
          ? '#e9a2a9'
          : /金|向日|月见/.test(name)
            ? '#e6bd64'
            : colors[h % colors.length];
  return { name, slot, rare, shape, color, h };
}
const all = SLOTS.flatMap((s, i) => s[3].map((n) => type(n, i)));
const storage = 'sleeptight-night-v3-' + edition;
let state;
try {
  state = JSON.parse(localStorage.getItem(storage));
} catch {}
const dateKey = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const today = () => dateKey(new Date());
const offsetDate = (n) => {
  let d = new Date();
  d.setDate(d.getDate() + n);
  return dateKey(d);
};
if (!state) {
  state = {
    flowers: [
      { name: '雏菊', slot: 2, date: offsetDate(-6) },
      { name: '矢车菊', slot: 2, date: offsetDate(-5) },
      { name: '粉风铃', slot: 1, date: offsetDate(-4) },
      { name: '洋甘菊', slot: 1, date: offsetDate(-3) },
      { name: '月光昙花', slot: 2, date: offsetDate(-2) },
      { name: '紫罗兰', slot: 7, date: offsetDate(-1) },
    ],
    session: null,
    theme: 'system',
    inbox: [],
    outbox: [],
    archives: [],
    gifts: [{ name: '月光昙花', slot: 2, qty: 1 }],
    selected: '21:08',
  };
}
const persist = () => {
  try {
    localStorage.setItem(storage, JSON.stringify(state));
  } catch (e) {
    console.warn('本地存储不可用', e);
  }
};
let page = 'garden',
  selectedSlot = 2,
  toastTimer,
  previewSeed = null;
function notify(msg) {
  $('#toast').textContent = msg;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2600);
}
function go(p) {
  if (state.night?.stage === 'asleep') p = 'tonight';
  document.body.dataset.page = p;
  if (!['tonight', 'garden', 'collection', 'bouquet', 'gifts'].includes(p)) p = 'garden';
  page = p;
  $$('.page').forEach((e) => e.classList.toggle('hidden', e.id !== p));
  $$('.nav').forEach((e) => e.classList.toggle('active', e.dataset.page === p));
  render();
  window.scrollTo(0, 0);
}
$$('button[data-page]').forEach((b) => (b.onclick = () => go(b.dataset.page)));
$$('[data-go]').forEach((b) => (b.onclick = () => go(b.dataset.go)));
$('.brand').onclick = (e) => {
  e.preventDefault();
  go('tonight');
};
const mq = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  let dark = state.theme === 'dark' || (state.theme === 'system' && mq.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('#theme').innerHTML =
    glyph(state.theme === 'system' ? 'auto' : dark ? 'moon' : 'sun') +
    '<span>' +
    { system: '跟随系统', light: '日间', dark: '夜间' }[state.theme] +
    '</span>';
  $('#sceneTime').textContent = dark ? '☾  心田 · 月夜' : '☀  心田 · 晨光';
}
$('#theme').onclick = () => {
  state.theme = {
    system: mq.matches ? 'light' : 'dark',
    light: mq.matches ? 'system' : 'dark',
    dark: mq.matches ? 'light' : 'system',
  }[state.theme];
  persist();
  applyTheme();
};
if (mq.addEventListener) mq.addEventListener('change', applyTheme);
else mq.addListener(applyTheme);
function timeSlot(t) {
  let [h, m] = t.split(':').map(Number);
  let min = h * 60 + m;
  if (min < 300) min += 1440;
  return SLOTS.findIndex((s) => min >= s[1] && min < s[2]);
}
function available(slot) {
  return all.filter((s) => s.slot === slot);
}
function esc(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
}
function modal(html) {
  $('#modalBody').innerHTML = html;
  if (!$('#modal').open) {
    if (typeof $('#modal').showModal === 'function') $('#modal').showModal();
    else $('#modal').setAttribute('open', '');
  }
}
$('#closeModal').onclick = () => $('#modal').close();
$('#modal').addEventListener('click', (e) => {
  if (e.target === $('#modal')) $('#modal').close();
});
function render() {
  applyTheme();
  $('#gardenDate').textContent = new Date().toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
  });
  $('#flowerCount').textContent = state.flowers.length;
  $('#mailDot').textContent = state.inbox.some((g) => !g.used) ? ' ·' : '';
  if (page === 'tonight' && typeof renderFlow === 'function') renderFlow();
  if (page === 'garden') {
    renderPanel();
    renderWeek();
  }
  if (page === 'collection') renderCollection();
  if (page === 'bouquet') renderBouquet();
  if (page === 'gifts') renderGifts();
  setTimeout(drawIcons, 0);
}
function renderPanel() {
  $('#sessionPanel').innerHTML =
    '<p class="eyebrow">我的花园</p><h2>一晚，一朵花</h2><p>每晚都有花开。按时休息、主动收尾，都有更大机会遇见珍稀花种。</p><div class="seed-preview">' +
    icon(state.flowers.at(-1)) +
    '</div><button class="primary" data-target="tonight">回到今晚</button><button class="secondary" data-target="gifts">种子信箱</button>';
}
function weekFlowers() {
  let d = new Date();
  let monday = new Date(d);
  monday.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  let days = Array.from({ length: 7 }, (_, i) => {
    let v = new Date(monday);
    v.setDate(v.getDate() + i);
    return dateKey(v);
  });
  return { days, flowers: state.flowers.filter((f) => days.includes(f.date)) };
}
function icon(f, extra = '') {
  return '<canvas data-flower="' + esc(f.name) + '" data-slot="' + f.slot + '" ' + extra + '></canvas>';
}
function renderWeek() {
  let w = weekFlowers();
  $('#weekStrip').innerHTML = w.days
    .map((d, i) => {
      let f = w.flowers.findLast((x) => x.date === d);
      return (
        '<div class="day ' +
        (d === today() ? 'today' : '') +
        '"><span class="weekday">周' +
        ['一', '二', '三', '四', '五', '六', '日'][i] +
        '</span>' +
        (f ? icon(f) : '<div class="day-empty">·</div>') +
        '<strong>' +
        (f ? esc(f.name) : '待开花') +
        '</strong></div>'
      );
    })
    .join('');
}
function renderCollection() {
  $('#slots').innerHTML = SLOTS.map(
    (s, i) =>
      '<button class="slot ' +
      (i === selectedSlot ? 'selected' : '') +
      '" data-slot="' +
      i +
      '">' +
      s[0] +
      '</button>',
  ).join('');
  $$('.slot').forEach(
    (b) =>
      (b.onclick = () => {
        selectedSlot = +b.dataset.slot;
        renderCollection();
        drawIcons();
      }),
  );
  $('#collectionHead').innerHTML =
    '<div><h2>' +
    SLOTS[selectedSlot][0] +
    ' 的种子</h2><p>' +
    available(selectedSlot).length +
    ' 种花 · 每晚都有机会遇见珍稀花种</p></div>';
  $('#seedGrid').innerHTML = available(selectedSlot)
    .map((f) => {
      let owned = state.flowers.some((x) => x.name === f.name && x.slot === f.slot);
      return (
        '<button class="seed-card ' +
        (f.rare ? 'rare' : '') +
        '" data-name="' +
        esc(f.name) +
        '">' +
        icon(f) +
        '<strong>' +
        esc(f.name) +
        '</strong><span class="' +
        (f.rare ? 'rare-label' : 'tiny') +
        '">' +
        (f.rare ? '✧ 珍稀' : '常见') +
        ' · ' +
        (owned ? '已收集' : '待遇见') +
        '</span></button>'
      );
    })
    .join('');
  $$('.seed-card').forEach(
    (b) =>
      (b.onclick = () => {
        let f = type(b.dataset.name, selectedSlot);
        modal(
          '<h2>' +
            esc(f.name) +
            '</h2><div class="seed-preview" style="height:190px">' +
            icon(f) +
            '</div><p>' +
            SLOTS[f.slot][0] +
            ' · ' +
            (f.rare
              ? '珍稀种子，按时休息或主动收尾能提高遇见的机会。'
              : '在这个时间段种下，就有机会收获。') +
            '</p><button class="primary" id="seeGarden">回到心田</button>',
        );
        $('#seeGarden').onclick = () => {
          $('#modal').close();
          go('garden');
        };
        drawIcons();
      }),
  );
}
function renderBouquet() {
  let w = weekFlowers();
  $('#bouquetNote').textContent =
    w.days[0] + ' — ' + w.days[6] + ' · ' + w.flowers.length + ' 次夜晚收获 · 花艺排布示意';
  $('#bouquetList').innerHTML = w.flowers.length
    ? w.flowers
        .map(
          (f) =>
            '<div class="list-item">' +
            icon(f) +
            '<div><strong>' +
            esc(f.name) +
            '</strong><small>' +
            f.date +
            ' · ' +
            SLOTS[f.slot][0] +
            '</small></div></div>',
        )
        .join('')
    : '<p>花束还在等待自己的花朵。</p>';
  $('#archive').innerHTML = state.archives.length
    ? '<h3>已珍藏</h3>' +
      state.archives.map((a) => '<p>' + a.week + ' · ' + a.count + ' 朵花</p>').join('')
    : '';
  drawBouquet(w.flowers);
}
$('#saveBouquet').onclick = () => {
  let w = weekFlowers();
  if (!w.flowers.length) {
    notify('花束还在慢慢长大。');
    return;
  }
  state.archives = state.archives.filter((a) => a.week !== w.days[0]);
  state.archives.push({ week: w.days[0], count: w.flowers.length, flowers: w.flowers });
  persist();
  render();
  notify('这一周的花束已珍藏。');
};
function renderGifts() {
  $('#giftList').innerHTML =
    state.gifts
      .filter((g) => g.qty > 0)
      .map(
        (g) =>
          '<div class="list-item">' +
          icon(g) +
          '<div><strong>' +
          esc(g.name) +
          ' <span class="rare-label">✧</span></strong><small>' +
          SLOTS[g.slot][0] +
          ' · ' +
          g.qty +
          ' 颗</small></div><button class="mini" data-send="' +
          state.gifts.indexOf(g) +
          '">赠送</button></div>',
      )
      .join('') || '<p>暂时没有可赠送的种子。</p>';
  $('#inbox').innerHTML =
    state.inbox
      .map(
        (g) =>
          '<div class="list-item">' +
          icon(g) +
          '<div><strong>' +
          esc(g.name) +
          '</strong><small>' +
          esc(g.from) +
          ' · ' +
          SLOTS[g.slot][0] +
          ' · ' +
          (g.used ? '已开花' : '等待同一时段种植') +
          '</small></div></div>',
      )
      .join('') || '<p>还没有收到好友的信。</p>';
  $('#outbox').innerHTML =
    state.outbox.map((g) => '<p>' + esc(g.name) + ' · 已赠予 ' + esc(g.to) + '</p>').join('') ||
    '<p>你的赠礼记录会显示在这里。</p>';
  $$('[data-send]').forEach(
    (b) =>
      (b.onclick = () => {
        let g = state.gifts[+b.dataset.send];
        modal(
          '<h2>寄出 ' +
            esc(g.name) +
            '</h2><p>好友需要在 ' +
            SLOTS[g.slot][0] +
            ' 种下它。原型仅记录本地赠送，不会真的向他人发消息。</p><label class="field" for="friend">好友昵称</label><input class="text-input" id="friend" placeholder="例如：小森" maxlength="30"><button class="primary" id="sendNow">寄出种子</button>',
        );
        $('#sendNow').onclick = () => {
          let to = $('#friend').value.trim();
          if (!to) {
            notify('先写下好友的昵称。');
            return;
          }
          g.qty--;
          state.outbox.push({ ...g, to });
          persist();
          $('#modal').close();
          render();
          notify('种子已记录寄出。');
        };
      }),
  );
}
$('#demoGift').onclick = () => {
  state.inbox.push({ name: '银河玫瑰', slot: 2, from: '小森（演示）', used: false });
  persist();
  render();
  notify('收到一颗珍稀种子，可在 21:00–21:30 种下。');
};
$('#inspect').onclick = () => {
  modal(
    '<h2>心田里的小花</h2><div style="max-height:55vh;overflow:auto">' +
      state.flowers
        .slice()
        .reverse()
        .map(
          (f) =>
            '<div class="list-item">' +
            icon(f) +
            '<div><strong>' +
            esc(f.name) +
            '</strong><small>' +
            f.date +
            ' · ' +
            SLOTS[f.slot][0] +
            (f.demo ? ' · 演示' : '') +
            '</small></div></div>',
        )
        .join('') +
      '</div>',
  );
  drawIcons();
};
// Botanical artwork drawn on canvas; separate seed records determine each blossom.
function context(canvas) {
  let rect = canvas.getBoundingClientRect(),
    w = rect.width,
    h = rect.height;
  if (!w || !h) return;
  let dpr = Math.min(2, devicePixelRatio || 1);
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  let c = canvas.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, w, h);
  return { c, w, h };
}
function ellipse(c, x, y, rx, ry, r, fill, stroke) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = 0.8;
    c.stroke();
  }
}
function petal(c, angle, len, breadth, color, outline) {
  c.save();
  c.rotate(angle);
  c.beginPath();
  c.moveTo(0, 3);
  c.bezierCurveTo(-breadth, -len * 0.3, -breadth * 1.05, -len * 0.94, 0, -len);
  c.bezierCurveTo(breadth * 1.05, -len * 0.94, breadth, -len * 0.3, 0, 3);
  c.fillStyle = color;
  c.fill();
  c.strokeStyle = outline;
  c.lineWidth = 0.8;
  c.stroke();
  c.restore();
}
function flower(c, x, y, size, f, growth = 1, sway = 0) {
  c.save();
  c.translate(x, y);
  c.scale(size / 100, size / 100);
  c.rotate(sway);
  let h = 66 * growth,
    bloom = Math.max(0.08, Math.min(1, (growth - 0.34) / 0.66));
  c.strokeStyle = '#405f42';
  c.lineWidth = 2.5;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(-7, -h * 0.5, 0, -h);
  c.stroke();
  for (let i = 0; i < 2; i++) {
    let yy = -h * (0.38 + i * 0.25),
      dir = i ? 1 : -1;
    c.beginPath();
    c.moveTo(-2, yy);
    c.quadraticCurveTo(dir * 12, yy - 20 * growth, dir * 28 * growth, yy - 14 * growth);
    c.quadraticCurveTo(dir * 15, yy + 3, -2, yy);
    c.fillStyle = i ? '#91a96a' : '#6d9660';
    c.fill();
    c.strokeStyle = '#526d45';
    c.lineWidth = 0.8;
    c.stroke();
    c.beginPath();
    c.moveTo(-2, yy);
    c.lineTo(dir * 20 * growth, yy - 10 * growth);
    c.stroke();
  }
  c.translate(0, -h);
  c.scale(bloom, bloom);
  let col = f.color,
    outline = f.rare ? '#b08a45' : '#736b59';
  if (f.rare) {
    let halo = c.createRadialGradient(0, 0, 3, 0, 0, 36);
    halo.addColorStop(0, '#fff2aa88');
    halo.addColorStop(1, '#fff2aa00');
    c.fillStyle = halo;
    c.fillRect(-38, -38, 76, 76);
  }
  if (f.shape === 'bell') {
    for (let i = 0; i < 4; i++) {
      let dx = (i % 2 ? 1 : -1) * (8 + i * 2),
        dy = -18 + i * 7;
      c.strokeStyle = '#5f7c4c';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(0, dy + 7);
      c.quadraticCurveTo(dx, dy - 6, dx, dy);
      c.stroke();
      c.beginPath();
      c.moveTo(dx - 4, dy);
      c.quadraticCurveTo(dx, dy - 8, dx + 4, dy);
      c.lineTo(dx + 8, dy + 11);
      c.quadraticCurveTo(dx, dy + 15, dx - 8, dy + 11);
      c.closePath();
      c.fillStyle = col;
      c.fill();
      c.strokeStyle = outline;
      c.lineWidth = 0.8;
      c.stroke();
    }
  } else if (f.shape === 'cup') {
    c.beginPath();
    c.moveTo(0, 8);
    c.bezierCurveTo(-18, 4, -21, -20, -17, -25);
    c.lineTo(-5, -18);
    c.lineTo(0, -28);
    c.lineTo(8, -19);
    c.lineTo(18, -24);
    c.bezierCurveTo(22, -5, 16, 8, 0, 8);
    c.fillStyle = col;
    c.fill();
    c.strokeStyle = outline;
    c.stroke();
    c.beginPath();
    c.moveTo(-5, -18);
    c.quadraticCurveTo(-12, -4, 0, 7);
    c.moveTo(8, -19);
    c.quadraticCurveTo(12, -4, 0, 7);
    c.stroke();
  } else if (f.shape === 'rose') {
    for (let layer = 0; layer < 3; layer++) {
      let n = 7 - layer;
      for (let i = 0; i < n; i++)
        petal(c, (Math.PI * 2 * i) / n + layer * 0.4, 24 - layer * 7, 11 - layer * 2, col, outline);
    }
    ellipse(c, 0, 0, 3, 3, 0, '#d8a667', outline);
  } else {
    let n = f.shape === 'star' ? 6 : 7 + (f.h % 4);
    for (let i = 0; i < n; i++)
      petal(
        c,
        (i * Math.PI * 2) / n,
        f.shape === 'star' ? 28 : 22,
        f.shape === 'star' ? 7 : 8,
        col,
        outline,
      );
    ellipse(c, 0, 0, f.shape === 'star' ? 5 : 7, f.shape === 'star' ? 5 : 7, 0, '#d9a34c', outline);
    for (let i = 0; i < 6; i++) {
      let a = (i * Math.PI) / 3;
      ellipse(c, Math.cos(a) * 3, Math.sin(a) * 3, 1, 1, 0, '#836439');
    }
  }
  if (f.rare) {
    for (let i = 0; i < 3; i++) {
      let a = i * 2.1 + 0.6;
      let sx = Math.cos(a) * 32,
        sy = Math.sin(a) * 32;
      c.fillStyle = '#e6c477';
      c.beginPath();
      c.moveTo(sx, sy - 4);
      c.lineTo(sx + 2, sy);
      c.lineTo(sx, sy + 4);
      c.lineTo(sx - 2, sy);
      c.closePath();
      c.fill();
    }
  }
  c.restore();
}
function drawIcons() {
  for (let canvas of $$('canvas[data-flower]')) {
    let ctx = context(canvas);
    if (!ctx) continue;
    let { c, w, h } = ctx,
      f = type(canvas.dataset.flower, +canvas.dataset.slot),
      g = canvas.dataset.growth === 'session' ? 0.28 : +(canvas.dataset.growth || 1);
    flower(c, w / 2, h * 0.86, Math.min(h * 0.9, w * 1.3), f, g, 0);
  }
}
function drawBouquet(fs) {
  let cv = $('#bouquetCanvas'),
    ctx = context(cv);
  if (!ctx) return;
  let { c, w, h } = ctx;
  let cx = w * 0.5,
    base = h * 0.76;
  if (!fs.length) return;
  let count = Math.min(fs.length, 21);
  for (let i = 0; i < count; i++) {
    let f = type(fs[i].name, fs[i].slot),
      a = (i / Math.max(count - 1, 1) - 0.5) * 1.4;
    let distance = Math.min(w * 0.25, h * 0.3);
    let x = cx + Math.sin(a) * distance * 1.05;
    let y = base - 20 - Math.cos(a) * distance * 0.48;
    c.strokeStyle = '#68815a';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(cx, base + 20);
    c.quadraticCurveTo(cx, y + 25, x, y);
    c.stroke();
    flower(c, x, y, Math.min(w * 0.32, h * 0.38), f, 1, a * 0.35);
  }
  c.beginPath();
  c.moveTo(cx - 38, base - 30);
  c.lineTo(cx - 12, base + 62);
  c.quadraticCurveTo(cx, base + 68, cx + 12, base + 62);
  c.lineTo(cx + 39, base - 30);
  c.closePath();
  c.fillStyle = '#dfc99f';
  c.fill();
  c.strokeStyle = '#a48c63';
  c.stroke();
  c.strokeStyle = '#c28c88';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(cx - 22, base + 10);
  c.lineTo(cx + 22, base + 10);
  c.stroke();
  c.beginPath();
  c.moveTo(cx, base + 10);
  c.bezierCurveTo(cx - 53, base - 15, cx - 38, base + 43, cx, base + 10);
  c.bezierCurveTo(cx + 53, base - 15, cx + 38, base + 43, cx, base + 10);
  c.stroke();
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastFrame = 0;
function animate(t) {
  if (t - lastFrame < 33 || document.hidden) {
    requestAnimationFrame(animate);
    return;
  }
  lastFrame = t;
  if (page === 'garden') {
    let ctx = context($('#gardenCanvas'));
    if (ctx) {
      let { c, w, h } = ctx;
      let dark = document.documentElement.dataset.theme === 'dark';
      let fs = state.flowers.slice(-40);
      let total = fs.length + (state.session ? 1 : 0);
      for (let i = 0; i < total; i++) {
        let data = fs[i] || state.session,
          f = type(data.name, data.slot),
          j = hash(data.name + data.date + i),
          x = 0.08 + (j % 883) / 1000,
          y = 0.81 + (((j >> 8) & 63) / 63) * 0.12,
          sz = Math.min(w * 0.12, h * 0.22) * (0.75 + (((j >> 15) & 15) / 15) * 0.54);
        if (i === fs.length) {
          x = 0.49;
          y = 0.87;
          sz = Math.min(w * 0.18, h * 0.32);
        }
        let g = i === fs.length ? Math.min(1, 0.18 + (elapsed(state.session) / 10800000) * 0.82) : 1;
        let sway = reduce ? 0 : Math.sin(t / 1600 + i * 1.4) * 0.07;
        c.globalAlpha = dark ? 0.84 : 1;
        flower(c, w * x, h * y, sz, f, g, sway);
        c.globalAlpha = 1;
      }
      if (dark) {
        for (let i = 0; i < 28; i++) {
          let x = (i * 137.3) % w,
            y = ((i * 73.4) % Math.max(20, h * 0.42)) + 16;
          ellipse(
            c,
            x,
            y,
            1.3,
            1.3,
            0,
            'rgba(255,240,177,' + (0.32 + 0.3 * Math.sin(t / 1900 + i)) + ')',
          );
        }
        ellipse(c, w * 0.82, h * 0.17, 15, 15, 0, '#f1e8bb');
        ellipse(c, w * 0.829, h * 0.158, 14, 14, 0, '#334b58');
      }
    }
  }
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
window.addEventListener('resize', () => {
  drawIcons();
  if (page === 'bouquet') drawBouquet(weekFlowers().flowers);
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    drawIcons();
  }
});
