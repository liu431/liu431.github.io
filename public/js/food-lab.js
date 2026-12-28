// 饮食文章里的应用演示：照着「照片管家」的饮食界面做的可点击版本，换成浅色和两列小图。数据来自 /data/food-lab.json
(async () => {
  const root = document.querySelector('[data-food="app"]');
  if (!root) return;
  const data = await (await fetch('/data/food-lab.json')).json();
  const zh = document.documentElement.lang.startsWith('zh');
  const T = (a, b) => (zh ? a : b);
  const P = (pair) => pair[zh ? 0 : 1];

  // 亮点按同一份数据推出来：搭配和比例都 8 分以上、一餐蛋白质 30 g 以上、蔬菜 150 g 以上、颜色 8 分以上
  const GOOD = {
    combo: [T('搭配好', 'Well balanced'), (d) => d.dims.variety >= 8 && d.dims.balance >= 8],
    protein: [T('高蛋白', 'High protein'), (d) => d.protein_g >= 30],
    veg: [T('蔬菜足', 'Plenty of veg'), (d) => d.veg_g >= 150],
    color: [T('颜色漂亮', 'Colorful'), (d) => d.dims.color >= 8],
  };
  const TAG = {
    good: [T('亮点', 'Highlights'), {}],
    slot: [T('哪一餐', 'Meal'), { breakfast: [ '早餐', 'Breakfast'], lunch: ['午餐', 'Lunch'], dinner: ['晚餐', 'Dinner'] }],
    protein: [T('蛋白质', 'Protein'), { red_meat: ['猪牛羊', 'Red meat'], poultry: ['鸡鸭', 'Poultry'], fish: ['鱼', 'Fish'], shellfish: ['虾蟹贝', 'Shellfish'], egg: ['蛋', 'Egg'], soy: ['豆制品', 'Soy'] }],
    cuisine: [T('菜系', 'Cuisine'), { chinese: ['中餐', 'Chinese'], western: ['西式简餐', 'Western'] }],
    issue: [T('可以改进', 'To improve'), { 油炸: 'Fried', 汉堡: 'Burger', 快餐: 'Fast food', 有加工肉: 'Processed meat', 热量高: 'High calorie', 蔬菜少: 'Low veg', 蛋白质少: 'Low protein', 脂肪占比高: 'High fat share', 主食占比高: 'High carb share' }],
  };
  const tagName = (kind, v) => (kind === 'good' ? GOOD[v][0] : kind === 'issue' ? T(v, TAG.issue[1][v] || v) : TAG[kind][1][v] ? P(TAG[kind][1][v]) : v);
  const DIM = { looks: T('摆盘', 'Plating'), color: T('颜色', 'Color'), variety: T('食材搭配', 'Pairing'), balance: T('营养比例', 'Balance'), technique: T('火候刀工', 'Technique') };
  const WEAK = { looks: T('摆盘', 'plating'), color: T('颜色', 'color'), variety: T('搭配', 'pairing'), balance: T('比例', 'balance'), technique: T('火候', 'technique') };
  const METRIC = { kcal: [T('热量', 'Calories'), T('千卡', 'kcal')], protein_g: [T('蛋白质', 'Protein'), 'g'], veg_g: [T('蔬菜', 'Vegetables'), 'g'], fiber_g: [T('膳食纤维', 'Fiber'), 'g'], omega3_mg: ['Omega-3', 'mg'], fat_g: [T('脂肪', 'Fat'), 'g'], carb_g: [T('碳水', 'Carbs'), 'g'] };

  const el = (tag, cls, ...kids) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    n.append(...kids.filter((k) => k !== null && k !== undefined && k !== false));
    return n;
  };
  const button = (cls, on, onclick, ...kids) => {
    const b = el('button', cls, ...kids);
    b.type = 'button';
    if (on !== null) b.setAttribute('aria-pressed', on);
    b.onclick = onclick;
    return b;
  };
  const panel = (title, note, ...kids) => el('section', 'ap-panel', el('div', 'ap-head', el('h4', '', title), note ? el('span', 'ap-muted', note) : null), ...kids);
  const hbar = (label, value, max, text, inner, cls) => {
    const track = el('span', 'ap-track');
    const fill = el('i'); fill.style.width = `${(value / max) * 100}%`; track.append(fill);
    if (inner !== undefined) { const b = el('b'); b.style.width = `${(inner / max) * 100}%`; track.append(b); }
    return el('div', `ap-row ${cls || ''}`, el('span', '', label), track, el('span', 'ap-num', String(text)));
  };

  // ---------- 饮食与热量 ----------
  const diet = { filter: 'all', sort: 'pick', dish: null, top: 0 };
  const FILTERS = { all: [T('全部', 'All'), () => true], combo: GOOD.combo, protein: GOOD.protein, veg: GOOD.veg, improve: [T('待改进', 'To improve'), (d) => d.health <= 75] };
  const SORTS = { pick: [T('精选在前', 'Picks first'), null], cook: [T('厨艺分最高在前', 'Best cooking score'), (a, b) => b.score - a.score], protein: [T('蛋白质最高在前', 'Most protein'), (a, b) => b.protein_g - a.protein_g], kcal: [T('热量最低在前', 'Fewest calories'), (a, b) => a.kcal - b.kcal] };
  const goodOf = (d) => Object.keys(GOOD).filter((k) => GOOD[k][1](d));

  const LEVEL = { health: [80, 60], score: [7, 5] };
  const levelOf = (value, [good, ok]) => (value >= good ? 0 : value >= ok ? 1 : 2);
  const pill = (label, value, level) => el('span', `ap-pill lv${level}`, `${label} `, el('b', '', value));
  const face = (value, max, label, range) => {
    const level = levelOf(value, range);
    return el('div', `ap-face lv${level}`, el('span', '', ['😋', '🙂', '😕'][level]), el('b', '', max === 100 ? String(value) : value.toFixed(1)), el('span', 'ap-muted', `${label} · ${P([['不错', 'good'], ['一般', 'fair'], ['要改进', 'needs work']][level])}`));
  };
  const photo = (d) => { const img = el('img'); img.src = d.img; img.alt = T(d.zh, d.en); img.loading = 'lazy'; return img; };
  // 列表里放小图、菜名、热量和两个分数，细节点开再看
  const card = (d, open) => button('ap-card', null, open, photo(d), el('span', 'ap-dish', T(d.zh, d.en)), el('span', 'ap-muted ap-num', T(`${d.kcal} 千卡 · 蛋白质 ${d.protein_g} g`, `${d.kcal} kcal · ${d.protein_g} g protein`)),
    el('span', 'ap-pills ap-num', pill(T('健康', 'Health'), String(d.health), levelOf(d.health, LEVEL.health)), pill(T('厨艺', 'Cooking'), d.score.toFixed(1), levelOf(d.score, LEVEL.score))));
  function viewDish(d, back) {
    const weak = Object.entries(d.dims).filter(([, v]) => v <= 4).map(([k]) => T(`${WEAK[k]}弱`, `weak ${WEAK[k]}`));
    const cell = (v, unit, name) => el('div', '', el('b', '', String(v)), el('small', '', ` ${unit}`), el('div', 'ap-muted', name));
    return [button('ap-link ap-back', null, back, T('‹ 返回', '‹ Back')),
      el('article', 'ap-panel ap-detail', photo(d), el('h4', '', T(d.zh, d.en)),
        el('div', 'ap-badges', ...goodOf(d).map((k) => el('span', 'ap-badge good', GOOD[k][0])), ...weak.map((t) => el('span', 'ap-badge warn', t)), ...d.issues.map((t) => el('span', 'ap-badge warn', tagName('issue', t))), el('span', 'ap-badge', tagName('slot', d.slot))),
        el('div', 'ap-facts ap-num', cell(d.kcal, T('千卡', 'kcal'), T('热量', 'Calories')), cell(d.protein_g, 'g', T('蛋白质', 'Protein')), cell(d.fat_g, 'g', T('脂肪', 'Fat')), cell(d.carb_g, 'g', T('碳水', 'Carbs'))),
        el('div', 'ap-faces', face(d.health, 100, T('健康分', 'Health'), LEVEL.health), face(d.score, 10, T('厨艺分', 'Cooking'), LEVEL.score)),
        ...Object.entries(d.dims).map(([k, v]) => hbar(DIM[k], v, 10, v)),
        el('div', 'ap-next', el('b', '', T('下次试试', 'Next time')), el('div', '', T(d.tip_zh, d.tip_en))))];
  }
  function viewDiet(redraw) {
    if (diet.dish) return viewDish(diet.dish, () => { diet.dish = null; redraw(diet.top); });
    const set = (patch) => { Object.assign(diet, patch); redraw(true); };
    const list = data.dishes.filter((d) => FILTERS[diet.filter][1](d));
    if (SORTS[diet.sort][1]) list.sort(SORTS[diet.sort][1]);
    const chips = el('div', 'ap-toolbar ap-filters', ...Object.entries(FILTERS).map(([k, [name]]) => button('ap-chip', diet.filter === k, () => set({ filter: k }), name)));
    const select = el('select', '', ...Object.entries(SORTS).map(([k, [name]]) => new Option(name, k, false, diet.sort === k)));
    select.onchange = () => set({ sort: select.value });
    return [chips, el('div', 'ap-toolbar', el('label', 'ap-muted', `${T('排序', 'Sort')} `, select), el('span', 'ap-muted ap-count', T(`${list.length} 道菜 · 点图看详情`, `${list.length} · tap for details`))),
      list.length ? el('div', 'ap-grid', ...list.map((d) => card(d, () => { diet.dish = d; diet.top = screen.scrollTop; redraw(0); }))) : el('p', 'ap-muted', T('没有符合的菜。', 'Nothing matches.'))];
  }

  // ---------- 营养趋势 ----------
  function chart(key, days) {
    const goal = data.trend.goal[key];
    const max = Math.max(goal, ...days.map((d) => d[key][0] + d[key][1])) * 1.08;
    const [name, unit] = METRIC[key];
    const out = el('div', 'ap-muted ap-num', T('点柱子看某一天', 'Tap a bar to see that day'));
    const cols = el('div', 'ap-cols', ...days.map((d) => {
      const [real, fill] = d[key];
      const a = el('i'); a.style.height = `${(real / max) * 100}%`;
      const b = el('b'); b.style.height = `${(fill / max) * 100}%`;
      const col = button('ap-col', null, () => { out.textContent = `${d.d} · ${real + fill} ${unit}${fill ? T(`（其中补全 ${fill}）`, ` (${fill} filled in)`) : ''}`; }, b, a);
      col.setAttribute('aria-label', `${d.d} ${real + fill} ${unit}`);
      return col;
    }));
    const line = el('span', 'ap-goal'); line.style.bottom = `${(goal / max) * 100}%`;
    cols.append(line);
    return panel(name, T(`目标 ${goal} ${unit}`, `Goal ${goal} ${unit}`), cols, el('div', 'ap-axis', el('span', '', days[0].d), el('span', '', days.at(-1).d)), out);
  }
  function viewTrends(redraw) {
    const days = data.trend.days;
    const tr = data.trend.training;
    const goal = data.trend.goal.protein_g;
    const status = { ok: [T('达标', 'On track'), 'good'], high: [T('偏高', 'High'), 'bad'], low: [T('偏低', 'Low'), 'warn'] };
    return [
      panel(T('这周吃得怎么样', 'This week'), T('近 7 天日均 / 目标', '7-day daily average / goal'), ...data.trend.score.map((s) => el('div', 'ap-score',
        el('span', '', METRIC[s.key][0]), el('span', 'ap-num', `${s.value} / ${s.goal} ${METRIC[s.key][1]}`), el('span', `ap-badge ${status[s.status][1]}`, status[s.status][0])))),
      panel(T('练过的日子吃得对吗', 'Eating right on training days?'), T('最近 30 天', 'Last 30 days'),
        el('div', 'ap-muted', T(`日均蛋白质，目标 ${goal} g`, `Average daily protein, goal ${goal} g`)),
        ...[[T('训练日', 'Training'), tr.train], [T('休息日', 'Rest'), tr.rest]].map(([name, x]) => hbar(name, x.protein_g, goal, `${x.protein_g} g`, undefined, x === tr.train ? 'low' : '')),
        el('div', 'ap-score wide', el('span', '', T('训练日达标', 'Training days on goal')), el('span', 'ap-num', T(`${tr.train.hit} / ${tr.train.days} 天`, `${tr.train.hit} / ${tr.train.days} days`)), el('span', 'ap-badge warn', T('偏少', 'Low'))),
        el('div', 'ap-score wide', el('span', '', T('练完 3 小时内吃够', 'Enough within 3 h after')), el('span', 'ap-num', T(`${tr.after.hit} / ${tr.after.total} 次`, `${tr.after.hit} / ${tr.after.total} times`)), el('span', 'ap-badge warn', T('偏少', 'Low'))),
        el('div', 'ap-tip', `→ ${tr[zh ? 'zh' : 'en']}`)),
      panel(T('下周可以这样调整', 'Ideas for next week'), null, ...data.trend.todo.slice(0, 2).map((x, i) => {
        const v = x[zh ? 'zh' : 'en'];
        return el('div', 'ap-todo', el('b', '', `${i + 1}. ${v[0]}`), zh ? el('div', 'ap-muted', v[1]) : null, el('div', 'ap-tip', `→ ${v.at(-1)}`));
      })),
      el('div', 'ap-legend ap-muted', el('span', 'k-real', T('实拍', 'Photographed')), el('span', 'k-fill', T('漏拍补全', 'Filled in')), el('span', 'k-goal', T('目标', 'Goal'))),
      chart('kcal', days), chart('protein_g', days),
    ];
  }

  // ---------- 厨艺 ----------
  function viewCooking(redraw) {
    const low = data.dims.reduce((a, b) => (b.value < a.value ? b : a));
    return [
      panel(T('我的厨艺', 'My cooking'), T(`评了 ${data.rated} 道`, `${data.rated} dishes scored`),
        el('div', 'ap-big', el('b', '', String(data.average)), el('span', 'ap-muted', T(' / 10 分', ' / 10'))),
        el('div', 'ap-cols ap-weeks', ...data.weeks.map((w) => { const c = el('span', 'ap-col', el('small', '', String(w.score)), el('i')); c.lastChild.style.height = `${w.score * 9}%`; return c; })),
        el('div', 'ap-axis', el('span', '', data.weeks[0].d), el('span', '', data.weeks.at(-1).d)),
        ...data.dims.map((d) => hbar(DIM[d.key], d.value, 10, d.value, undefined, d.key === low.key ? 'low' : '')),
        el('p', 'ap-tip', T(`先练「${DIM[low.key]}」`, `Work on ${DIM[low.key].toLowerCase()} first`))),
      panel(T('下周试试', 'Try next week'), null, el('p', 'ap-muted', data.need[zh ? 'zh' : 'en']), el('div', 'ap-ideas', ...data.recipes.map((x) => {
        const [name, why, source] = x[zh ? 'zh' : 'en'];
        const a = el('a', 'ap-idea', el('span', 'ap-icon', x.icon), el('span', '', el('b', '', name), el('span', 'ap-muted', why), el('span', 'ap-watch', `▶ YouTube · ${source}`)));
        a.href = x.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        return a;
      }))),
    ];
  }

  // ---------- 外壳 ----------
  const TABS = [[T('饮食与热量', 'Meals'), viewDiet], [T('营养趋势', 'Trends'), viewTrends], [T('厨艺', 'Cooking'), viewCooking]];
  let tab = 0;
  const nav = el('div', 'ap-tabs');
  const screen = el('div', 'ap-screen');
  screen.tabIndex = 0;
  function draw(keep) {
    const top = screen.scrollTop;
    nav.replaceChildren(...TABS.map(([name], i) => { const b = button('', null, () => { tab = i; diet.dish = null; draw(); }, name); b.setAttribute('aria-selected', i === tab); b.setAttribute('role', 'tab'); return b; }));
    screen.replaceChildren(...TABS[tab][1](draw).filter(Boolean));
    screen.scrollTop = keep === true ? top : keep || 0;
  }
  nav.setAttribute('role', 'tablist');
  root.replaceChildren(el('div', 'ap-title', el('b', '', T('🍱 AI 营养管家', '🍱 AI Nutrition Agent'))), nav, screen);
  draw();
})();
