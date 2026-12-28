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
  const diet = { filter: 'all', tags: [], sort: 'pick', open: false, dish: null, top: 0 };
  const FILTERS = { all: [T('全部', 'All'), () => true], combo: GOOD.combo, protein: GOOD.protein, veg: GOOD.veg, improve: [T('待改进', 'To improve'), (d) => d.health <= 75] };
  const SORTS = { pick: [T('精选在前', 'Picks first'), null], cook: [T('厨艺分最高在前', 'Best cooking score'), (a, b) => b.score - a.score], protein: [T('蛋白质最高在前', 'Most protein'), (a, b) => b.protein_g - a.protein_g], kcal: [T('热量最低在前', 'Fewest calories'), (a, b) => a.kcal - b.kcal] };
  const goodOf = (d) => Object.keys(GOOD).filter((k) => GOOD[k][1](d));
  const tagsOf = (d) => [...goodOf(d).map((v) => `good:${v}`), ...d.issues.map((v) => `issue:${v}`), `slot:${d.slot}`, ...d.protein.map((v) => `protein:${v}`), ...(d.cuisine === 'other' ? [] : [`cuisine:${d.cuisine}`])];

  const face = (value, max, label, [good, ok]) => {
    const level = value >= good ? 0 : value >= ok ? 1 : 2;
    return el('div', `ap-face lv${level}`, el('span', '', ['😋', '🙂', '😕'][level]), el('b', '', max === 100 ? String(value) : value.toFixed(1)), el('span', 'ap-muted', `${label} · ${P([['不错', 'good'], ['一般', 'fair'], ['要改进', 'needs work']][level])}`));
  };
  const photo = (d) => { const img = el('img'); img.src = d.img; img.alt = T(d.zh, d.en); img.loading = 'lazy'; return img; };
  // 列表里只放小图、菜名和热量，细节点开再看
  const card = (d, open) => button('ap-card', null, open, photo(d), el('span', 'ap-dish', T(d.zh, d.en)), el('span', 'ap-muted ap-num', T(`${d.kcal} 千卡 · 蛋白质 ${d.protein_g} g`, `${d.kcal} kcal · ${d.protein_g} g protein`)));
  function viewDish(d, back) {
    const weak = Object.entries(d.dims).filter(([, v]) => v <= 4).map(([k]) => T(`${WEAK[k]}弱`, `weak ${WEAK[k]}`));
    const cell = (v, unit, name) => el('div', '', el('b', '', String(v)), el('small', '', ` ${unit}`), el('div', 'ap-muted', name));
    return [button('ap-link ap-back', null, back, T('‹ 返回', '‹ Back')),
      el('article', 'ap-panel ap-detail', photo(d), el('h4', '', T(d.zh, d.en)),
        el('div', 'ap-badges', ...goodOf(d).map((k) => el('span', 'ap-badge good', GOOD[k][0])), ...weak.map((t) => el('span', 'ap-badge warn', t)), ...d.issues.map((t) => el('span', 'ap-badge warn', tagName('issue', t))), el('span', 'ap-badge', tagName('slot', d.slot))),
        el('div', 'ap-facts ap-num', cell(d.kcal, T('千卡', 'kcal'), T('热量', 'Calories')), cell(d.protein_g, 'g', T('蛋白质', 'Protein')), cell(d.fat_g, 'g', T('脂肪', 'Fat')), cell(d.carb_g, 'g', T('碳水', 'Carbs'))),
        el('div', 'ap-faces', face(d.health, 100, T('健康分', 'Health'), [80, 60]), face(d.score, 10, T('厨艺分', 'Cooking'), [7, 5])),
        ...Object.entries(d.dims).map(([k, v]) => hbar(DIM[k], v, 10, v)),
        el('div', 'ap-next', el('b', '', T('下次试试', 'Next time')), el('div', '', T(d.tip_zh, d.tip_en))))];
  }
  function viewDiet(redraw) {
    if (diet.dish) return viewDish(diet.dish, () => { diet.dish = null; redraw(diet.top); });
    const set = (patch) => { Object.assign(diet, patch); redraw(true); };
    const list = data.dishes.filter((d) => FILTERS[diet.filter][1](d) && diet.tags.every((t) => tagsOf(d).includes(t)));
    if (SORTS[diet.sort][1]) list.sort(SORTS[diet.sort][1]);
    const count = {};
    for (const d of list) for (const t of tagsOf(d)) count[t] = (count[t] || 0) + 1;
    const chips = el('div', 'ap-toolbar ap-filters', ...Object.entries(FILTERS).map(([k, [name]]) => button('ap-chip', diet.filter === k, () => set({ filter: k, tags: [] }), name)));
    const tagBox = el('details', 'ap-tags', el('summary', '', el('b', '', T('按标签筛选', 'Filter by tag')), el('span', 'ap-muted', T(' · 可多选，同时满足', ' · pick several to narrow down'))));
    tagBox.open = diet.open;
    tagBox.ontoggle = () => { diet.open = tagBox.open; };
    for (const [kind, [title]] of Object.entries(TAG)) {
      const ids = Object.keys(count).filter((t) => t.startsWith(`${kind}:`)).sort((a, b) => count[b] - count[a]);
      if (!ids.length) continue;
      tagBox.append(el('div', 'ap-muted', title), el('div', 'ap-toolbar', ...ids.map((id) => {
        const on = diet.tags.includes(id);
        return button(`ap-chip ap-tag ${kind === 'good' ? 'good' : ''}`, on, () => set({ tags: on ? diet.tags.filter((x) => x !== id) : [...diet.tags, id] }), `${tagName(kind, id.slice(kind.length + 1))} `, el('small', '', String(count[id])));
      })));
    }
    if (diet.tags.length) tagBox.append(button('ap-link', null, () => set({ tags: [] }), T('清除标签', 'Clear tags')));
    const select = el('select', '', ...Object.entries(SORTS).map(([k, [name]]) => new Option(name, k, false, diet.sort === k)));
    select.onchange = () => set({ sort: select.value });
    return [chips, tagBox, el('div', 'ap-toolbar', el('label', 'ap-muted', `${T('排序', 'Sort')} `, select), el('span', 'ap-muted ap-count', T(`${list.length} 道菜`, `${list.length} dishes`))),
      list.length ? el('div', 'ap-grid', ...list.map((d) => card(d, () => { diet.dish = d; diet.top = screen.scrollTop; redraw(0); }))) : el('p', 'ap-muted', T('没有同时符合的菜，少选一个标签试试。', 'Nothing matches. Try another filter.'))];
  }

  // ---------- 营养趋势 ----------
  let span = 30;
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
    const days = data.trend.days.slice(-span);
    const status = { ok: [T('达标', 'On track'), 'good'], high: [T('偏高', 'High'), 'bad'], low: [T('偏低', 'Low'), 'warn'] };
    return [
      el('div', 'ap-toolbar', ...[14, 30].map((n) => button('ap-chip', span === n, () => { span = n; redraw(true); }, T(`最近 ${n} 天`, `Last ${n} days`)))),
      panel(T('这周吃得怎么样', 'This week'), T('近 7 天日均 / 目标', '7-day daily average / goal'), ...data.trend.score.map((s) => el('div', 'ap-score',
        el('span', '', METRIC[s.key][0]), el('span', 'ap-num', `${s.value} / ${s.goal} ${METRIC[s.key][1]}`), el('span', `ap-badge ${status[s.status][1]}`, status[s.status][0])))),
      panel(T('下周可以这样调整', 'Ideas for next week'), null, ...data.trend.todo.map((x, i) => {
        const v = x[zh ? 'zh' : 'en'];
        return el('div', 'ap-todo', el('b', '', `${i + 1}. ${v[0]}`), zh ? el('div', 'ap-muted', v[1]) : null, el('div', 'ap-tip', `→ ${v.at(-1)}`));
      })),
      el('div', 'ap-legend ap-muted', el('span', 'k-real', T('实拍', 'Photographed')), el('span', 'k-fill', T('漏拍补全', 'Filled in')), el('span', 'k-goal', T('目标', 'Goal'))),
      chart('kcal', days), chart('protein_g', days),
      el('p', 'ap-muted', T('蛋白质目标会随训记里的训练量自动上调。', 'The protein target rises with the training volume logged in Xunji.')),
    ];
  }

  // ---------- 厨艺 ----------
  let group = 0;
  function viewCooking(redraw) {
    const low = data.dims.reduce((a, b) => (b.value < a.value ? b : a));
    const g = data.ingredients[group];
    const max = Math.max(...g.items.map((i) => i.eaten));
    const CUISINE = TAG.cuisine[1];
    return [
      panel(T('我的厨艺', 'My cooking'), T(`评了 ${data.rated} 道`, `${data.rated} dishes scored`),
        el('div', 'ap-big', el('b', '', String(data.average)), el('span', 'ap-muted', T(' / 10 分。5 分是普通家常，7 分是用心且好看', ' / 10. 5 is everyday cooking, 7 is careful and good-looking'))),
        el('div', 'ap-cols ap-weeks', ...data.weeks.map((w) => { const c = el('span', 'ap-col', el('small', '', String(w.score)), el('i')); c.lastChild.style.height = `${w.score * 9}%`; return c; })),
        el('div', 'ap-axis', el('span', '', data.weeks[0].d), el('span', '', data.weeks.at(-1).d)),
        ...data.dims.map((d) => hbar(DIM[d.key], d.value, 10, d.value, undefined, d.key === low.key ? 'low' : '')),
        el('p', 'ap-tip', T(`先练「${DIM[low.key]}」`, `Work on ${DIM[low.key].toLowerCase()} first`)),
        el('p', 'ap-muted', T('做得最多：', 'Cooked most: ') + data.repeats.map((r) => `${P([r.zh, r.en])} ×${r.n}`).join(T('、', ', ')))),
      panel(T('常吃的食材', 'Ingredients'), T('深色部分是自己做的', 'dark = home-cooked'),
        el('div', 'ap-toolbar', ...data.ingredients.map((x, i) => button('ap-chip', i === group, () => { group = i; redraw(true); }, P([x.zh, x.en])))),
        ...g.items.map((i) => hbar(P([i.zh, i.en]), i.eaten, max, `${i.eaten} · ${i.cooked}`, i.cooked))),
      panel(T('自己做的菜系', 'Cuisines I cook'), null, ...data.cuisines.map((c) => hbar(P(CUISINE[c.key] || [c.key, c.key]), c.n, data.cuisines[0].n, T(`${c.n} 餐`, `${c.n}`)))),
      panel(T('下一道可以试试', 'Try next'), T('最近很少或还没做过', 'rarely or never made'), el('div', 'ap-ideas', ...data.ideas.map((x) => {
        const [name, why, dish, skill] = x[zh ? 'zh' : 'en'];
        return el('div', 'ap-idea', el('b', '', name), el('div', 'ap-muted', why), el('div', '', dish), el('div', 'ap-tip', T(`练：${skill}`, `Skill: ${skill}`)));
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
