// 饮食文章里的可交互面板：菜品筛选、厨艺评分、常吃食材。数据来自 /data/food-lab.json
(async () => {
  const roots = document.querySelectorAll('[data-food]');
  if (!roots.length) return;
  const data = await (await fetch('/data/food-lab.json')).json();
  const zh = document.documentElement.lang.startsWith('zh');
  const T = (a, b) => (zh ? a : b);
  const PROTEIN = { red_meat: T('猪牛羊', 'Red meat'), poultry: T('鸡鸭', 'Poultry'), fish: T('鱼', 'Fish'), shellfish: T('虾贝', 'Shellfish'), egg: T('蛋', 'Egg'), soy: T('豆制品', 'Soy') };
  const SLOT = { breakfast: T('早餐', 'Breakfast'), lunch: T('午餐', 'Lunch'), dinner: T('晚餐', 'Dinner') };
  const DIM = { looks: T('摆盘', 'Plating'), color: T('颜色', 'Color'), variety: T('食材搭配', 'Pairing'), balance: T('营养比例', 'Balance'), technique: T('火候刀工', 'Technique') };

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const bar = (label, value, max, text, inner) => {
    const row = el('div', 'fl-row');
    const track = el('span', 'fl-track');
    const fill = el('i'); fill.style.width = `${(value / max) * 100}%`; track.append(fill);
    if (inner !== undefined) { const b = el('b'); b.style.width = `${(inner / max) * 100}%`; track.append(b); }
    row.append(el('span', 'fl-label', label), track, el('span', 'fl-num', text));
    return row;
  };
  const chips = (options, current, pick) => {
    const box = el('div', 'chips fl-chips');
    for (const [key, label] of options) {
      const b = el('button', key === current ? 'on' : '', label);
      b.type = 'button'; b.setAttribute('aria-pressed', key === current);
      b.onclick = () => pick(key);
      box.append(b);
    }
    return box;
  };

  function dishes(root) {
    const PAGE = 12;
    const state = { protein: '', slot: '', sort: 'pick', shown: PAGE, open: null };
    const match = (d, protein, slot) => (!protein || d.protein.includes(protein)) && (!slot || d.slot === slot);
    // 每个选项后的数字 = 保持另一行筛选时能看到几道
    const options = (map, count) => [['', T('全部', 'All')], ...Object.entries(map).map(([k, v]) => [k, `${v} ${count(k)}`]).filter(([k]) => count(k) || k === state.protein || k === state.slot)];
    const set = (patch) => { Object.assign(state, { shown: PAGE, open: null }, patch); draw(); };

    function detail(d) {
      const box = el('div', 'fl-detail');
      box.append(el('p', 'fl-facts', T(`约 ${d.kcal} 千卡 · 蛋白质 ${d.protein_g} g · 蔬菜 ${d.veg_g} g`, `About ${d.kcal} kcal · protein ${d.protein_g} g · veg ${d.veg_g} g`)));
      for (const [k, v] of Object.entries(d.dims)) box.append(bar(DIM[k], v, 10, v));
      box.append(el('p', 'fl-tip', T(`下次可以试试：${d.tip_zh}`, `Next time: ${d.tip_en}`)));
      return box;
    }
    function draw() {
      const list = data.dishes.filter((d) => match(d, state.protein, state.slot));
      if (state.sort !== 'pick') list.sort((a, b) => b[state.sort] - a[state.sort]);
      const grid = el('div', 'fl-grid');
      for (const d of list.slice(0, state.shown)) {
        const open = state.open === d.img;
        const card = el('button', open ? 'fl-card on' : 'fl-card');
        card.type = 'button'; card.setAttribute('aria-expanded', open);
        const img = el('img'); img.src = d.img; img.alt = T(d.zh, d.en); img.loading = 'lazy';
        card.append(img, el('span', 'fl-name', T(d.zh, d.en)), el('span', 'fl-meta', T(`${d.kcal} 千卡 · 蛋白质 ${d.protein_g} g`, `${d.kcal} kcal · ${d.protein_g} g protein`)));
        card.onclick = () => { state.open = open ? null : d.img; draw(); };
        grid.append(card);
        if (open) grid.append(detail(d));
      }
      const sort = chips([['pick', T('精选', 'Picks')], ['score', T('厨艺分', 'Cooking score')], ['protein_g', T('蛋白质', 'Protein')]], state.sort, (k) => set({ sort: k }));
      sort.prepend(el('span', 'fl-hint', T('排序', 'Sort')));
      const parts = [
        chips(options(PROTEIN, (k) => data.dishes.filter((d) => match(d, k, state.slot)).length), state.protein, (k) => set({ protein: k })),
        chips(options(SLOT, (k) => data.dishes.filter((d) => match(d, state.protein, k)).length), state.slot, (k) => set({ slot: k })),
        sort,
        el('p', 'fl-hint', T(`精选 ${list.length} 道，点一道看营养和厨艺评分`, `${list.length} picks. Tap one for nutrition and cooking scores`)),
        grid,
      ];
      if (list.length > state.shown) {
        const more = el('button', 'btn ghost fl-more', T('显示更多', 'Show more'));
        more.type = 'button';
        more.onclick = () => { state.shown += PAGE; draw(); };
        parts.push(more);
      }
      root.replaceChildren(...parts);
    }
    draw();
  }

  function cooking(root) {
    const low = data.dims.reduce((a, b) => (b.value < a.value ? b : a));
    const head = el('p', 'fl-facts', T(`近 ${data.days} 天给 ${data.rated} 道菜打过分，平均 ${data.average} / 10`, `${data.rated} dishes scored in the last ${data.days} days, average ${data.average} / 10`));
    const rows = data.dims.map((d) => { const r = bar(DIM[d.key], d.value, 10, d.value); if (d === low) r.classList.add('low'); return r; });
    root.replaceChildren(head, ...rows, el('p', 'fl-hint', T(`下一步重点练：${DIM[low.key]}`, `Working on next: ${DIM[low.key].toLowerCase()}`)));
  }

  function ingredients(root) {
    let on = 0;
    const draw = () => {
      const g = data.ingredients[on];
      const max = Math.max(...g.items.map((i) => i.eaten));
      root.replaceChildren(
        chips(data.ingredients.map((x, i) => [i, T(x.zh, x.en)]), on, (i) => { on = i; draw(); }),
        el('p', 'fl-hint', T(`近 ${data.days} 天吃过几次，深色部分是自己做的`, `Times eaten in the last ${data.days} days; the dark part is home-cooked`)),
        ...g.items.map((i) => bar(T(i.zh, i.en), i.eaten, max, `${i.eaten} · ${i.cooked}`, i.cooked)),
      );
    };
    draw();
  }

  const views = { dishes, cooking, ingredients };
  for (const r of roots) views[r.dataset.food](r);
})();
