"use strict";

(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);
  const labels = {overall: "综合榜", part1: "Part 1", part2: "Part 2"};
  const providers = {
    google: "Google", anthropic: "Anthropic", openai: "OpenAI", qwen: "Qwen", meta: "Meta",
    minimax: "MiniMax", moonshot: "Moonshot", xai: "xAI", mistral: "Mistral", thinkingmachines: "Thinking Machines",
    tencent: "Tencent", alibaba: "Alibaba", zhipu: "Zhipu", deepseek: "DeepSeek", stepfun: "StepFun",
    xiaomi: "Xiaomi", nvidia: "NVIDIA", amazon: "Amazon", unknown: "未知厂商"
  };
  const vendor = key => Object.hasOwn(providers, key) ? providers[key] : key;
  const percent = value => value == null ? "—" : value.toFixed(1) + "%";
  const money = value => value == null ? "—" : "$" + value.toFixed(2);
  const dateTime = timestamp => new Date(timestamp).toLocaleString("sv-SE", {timeZone: "Asia/Shanghai"});
  const currentPart = () => Bench.parts.find(part => location.hash === "#" + part) || "overall";
  const binOf = score => Math.min(19, Math.floor(score / 5));
  const binLabel = i => i * 5 + "–" + (i + 1) * 5 + "%";
  const interval = 60000;
  let data = Bench.previous();
  let part = currentPart(), ranked = [], bin = null, expanded = null;
  let sort = "score", direction = "desc", busy = false, lastCheck = 0;

  function el(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text != null) item.textContent = text;
    return item;
  }

  function icon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", "#" + name);
    svg.append(use);
    return svg;
  }

  function modelName(m) {
    const label = el("span", "name", m.name);
    if (m.effort && !["default", "disabled"].includes(m.effort)) {
      label.append(" ", el("small", "", m.effort));
    }
    return label;
  }

  function chart() {
    const counts = Array(20).fill(0);
    for (const row of ranked) counts[binOf(row.score)]++;
    const max = Math.max(...counts);
    const hint = $("#chartHint");
    const reset = () => hint.textContent = bin == null ? "点击柱形筛选模型" : binLabel(bin) + " · 再次点击取消";
    reset();
    $("#bins").replaceChildren(...counts.map((count, i) => {
      const button = el("button");
      const title = binLabel(i) + " · " + count + " 个模型配置";
      button.setAttribute("aria-label", title);
      button.setAttribute("aria-pressed", i === bin);
      button.disabled = !count;
      const bar = el("span");
      bar.style.height = (100 * count / max) + "%";
      if (count) bar.append(el("b", "", count));
      button.append(bar);
      button.onmouseenter = button.onfocus = () => hint.textContent = title;
      button.onmouseleave = button.onblur = reset;
      button.onclick = () => {
        bin = bin === i ? null : i;
        for (const [j, b] of $("#bins").querySelectorAll("button").entries()) b.setAttribute("aria-pressed", j === bin);
        reset();
        table();
      };
      return button;
    }));
  }

  function overview() {
    for (const btn of all("[data-part]")) btn.setAttribute("aria-pressed", btn.dataset.part === part);
    $("#leaderLabel").textContent = labels[part] + "最高分";
    if (!data) return;
    ranked = data.models.map(m => ({...m, ...m.scores[part]})).sort((a, b) => b.score - a.score);
    ranked.forEach((m, i) => m.rank = i + 1);
    const n = ranked.length;
    const rounds = ranked[0].rollouts;
    const repeat = rounds && ranked.every(m => m.rollouts === rounds) ? " × " + rounds + " 轮" : "";
    $("#scope").textContent = " · " + data.questions + " 道题" + repeat + " · " + n + " 个模型配置";
    for (const p of ["part1", "part2"]) $('[data-part="' + p + '"] small').textContent = data[p] + " 题";
    $("#best").textContent = ranked[0].score.toFixed(1);
    $("#winnerName").replaceChildren(modelName(ranked[0]));
    $("#mean").textContent = percent(ranked.reduce((sum, m) => sum + m.score, 0) / n);
    $("#median").textContent = percent((ranked[Math.floor(n / 2)].score + ranked[Math.floor((n - 1) / 2)].score) / 2);
    const time = "原站生成于 " + dateTime(data.generated) + "（北京时间）";
    $("#generated").textContent = " · " + time;
    $("#version").textContent = time;
    const select = $("#provider"), prev = select.value;
    const keys = [...new Set(ranked.map(m => m.provider))].sort((a, b) => vendor(a).localeCompare(vendor(b)));
    select.replaceChildren(new Option("全部厂商", ""), ...keys.map(k => new Option(vendor(k), k)));
    if (keys.includes(prev)) select.value = prev;
    chart();
    table();
  }

  function details(m) {
    const tr = el("tr", "details"), td = el("td"), panel = el("div", "panel");
    td.colSpan = 8;
    const rounds = el("div");
    rounds.append(el("b", "", labels[part] + " · 各轮得分"), el("div", "", m.rounds.map(percent).join("  /  ") || "—"));
    const dist = el("div");
    dist.append(el("b", "", "作答分布 · 满分率 " + percent(m.perfect)));
    const counts = el("div", "counts");
    if (m.counts) m.counts.forEach((count, i) => counts.append(el("span", "", i + " 分 × " + count)));
    else counts.textContent = "—";
    dist.append(counts);
    const usage = el("div");
    usage.append(el("b", "", "全卷用量与预估费用"), el("div", "", (m.tokens?.toLocaleString("en-US") ?? "—") + " Token · " + money(m.cost)));
    const link = el("a", "", "原站答卷 ↗");
    link.href = Bench.origin + "/data/v1/models/" + encodeURIComponent(m.key);
    link.target = "_blank";
    link.rel = "noreferrer";
    panel.append(rounds, dist, usage, link);
    td.append(panel);
    tr.append(td);
    return tr;
  }

  function row(m) {
    const tr = el("tr", "model");
    const rank = el("td"), model = el("td"), score = el("td"), toggle = el("td");
    rank.append(el("span", "rank r" + m.rank, m.rank));
    const title = el("div", "title");
    const mark = el("span", "mark");
    mark.title = vendor(m.provider);
    if (["google", "anthropic", "openai"].includes(m.provider)) mark.append(icon(m.provider));
    else mark.textContent = vendor(m.provider)[0].toUpperCase();
    title.append(mark, modelName(m));
    model.append(title);
    const fill = el("span"), track = el("span", "track"), meter = el("div", "meter");
    fill.style.width = m.score + "%";
    track.append(fill);
    meter.append(track, el("b", "", percent(m.score)));
    score.append(meter);
    const range = m.rounds.length ? Math.min(...m.rounds).toFixed(1) + " – " + Math.max(...m.rounds).toFixed(1) : "—";
    const btn = el("button");
    btn.setAttribute("aria-label", m.name + " 跑分详情");
    btn.setAttribute("aria-expanded", m.key === expanded);
    btn.append(icon("expand"));
    toggle.append(btn);
    tr.append(rank, model, score, el("td", "range", range), el("td", "perfect", percent(m.perfect)),
      el("td", "tokens", m.tokens == null ? "—" : Math.round(m.tokens / 1000) + "k"), el("td", "cost", money(m.cost)), toggle);
    tr.onclick = () => {
      const close = expanded === m.key;
      $("#rows .details")?.remove();
      $('#rows button[aria-expanded="true"]')?.setAttribute("aria-expanded", "false");
      expanded = close ? null : m.key;
      if (!close) {
        btn.setAttribute("aria-expanded", "true");
        tr.after(details(m));
      }
    };
    return tr;
  }

  function table() {
    if (!data) return;
    const query = $("#query").value.trim().toLowerCase(), provider = $("#provider").value;
    const filtered = ranked.filter(m =>
      (!provider || m.provider === provider) && (bin == null || binOf(m.score) === bin) &&
      [m.name, vendor(m.provider), m.key, m.effort].join(" ").toLowerCase().includes(query)
    );
    filtered.sort((a, b) => {
      if (a[sort] == null || b[sort] == null) return Number(a[sort] == null) - Number(b[sort] == null);
      return (a[sort] - b[sort]) * (direction === "desc" ? -1 : 1);
    });
    $("#selection").hidden = !(query || provider || bin != null);
    $("#matches").textContent = (bin == null ? "" : binLabel(bin) + " · ") + filtered.length + " / " + ranked.length + " 个模型配置";
    const rows = document.createDocumentFragment();
    for (const m of filtered) {
      rows.append(row(m));
      if (m.key === expanded) rows.append(details(m));
    }
    $("#rows").replaceChildren(rows);
    $("#empty").hidden = !!filtered.length;
    $("#empty").textContent = "没有匹配的模型，请调整筛选条件。";
  }

  function order(key, dir) {
    sort = key;
    direction = dir;
    for (const btn of all("[data-sort]")) {
      btn.parentElement.setAttribute("aria-sort", btn.dataset.sort !== sort ? "none" : direction === "desc" ? "descending" : "ascending");
    }
    $("#order").value = sort + ":" + direction;
    table();
  }

  async function refresh() {
    if (busy) return;
    busy = true;
    const status = $("#status"), warning = $("#warning");
    $("#refresh").disabled = true;
    status.dataset.state = "loading";
    status.textContent = data ? "正在同步榜单" : "正在获取成绩";
    const notes = [];
    try {
      const next = await Bench.load();
      if (data && next.generated < data.generated) throw new Error("Outdated index");
      const changed = !data || data.generated !== next.generated || JSON.stringify(data.models) !== JSON.stringify(next.models);
      data = next;
      if (changed) overview();
      Bench.remember(data);
      status.dataset.state = data.mirror ? "stale" : "ok";
      status.textContent = (data.mirror ? "备用源 " : "已同步 ") + dateTime(data.checked).slice(-8);
      if (data.mirror) notes.push("原站暂不可用，当前显示项目 GitHub 备份，成绩可能稍有延迟。");
      if (!data.hasPrices) notes.push("暂时无法读取原站价格表，费用列已留空。");
    } catch {
      status.dataset.state = "stale";
      status.textContent = data ? "显示缓存" : "同步失败";
      if (data) notes.push("未获取到最新榜单，保留上次同步的成绩。上次同步于 " + dateTime(data.checked) + "（北京时间）。");
      else {
        notes.push("无法获取跑分，请检查网络连接后点击刷新。");
        $("#empty").textContent = "暂无可用数据，页面将自动重试。";
      }
    } finally {
      warning.textContent = notes.join(" ");
      warning.hidden = !notes.length;
      lastCheck = Date.now();
      $("#refresh").disabled = false;
      busy = false;
    }
  }

  $("#theme").onclick = () => {
    const d = document.documentElement.dataset;
    d.theme = d.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("analogic:theme", d.theme); } catch {}
  };
  $("#rules").onclick = () => $("dialog").showModal();
  $('footer a[href="#top"]').onclick = event => {
    event.preventDefault();
    window.scrollTo(0, 0);
  };
  $("#query").oninput = $("#provider").onchange = table;
  $("#clear").onclick = () => {
    $("#query").value = $("#provider").value = "";
    bin = null;
    chart();
    table();
  };
  for (const btn of all("[data-sort]")) btn.onclick = () => {
    const key = btn.dataset.sort;
    const dir = sort === key ? (direction === "desc" ? "asc" : "desc") : (["cost", "tokens"].includes(key) ? "asc" : "desc");
    order(key, dir);
  };
  $("#order").onchange = e => order(...e.target.value.split(":"));
  for (const btn of all("[data-part]")) btn.onclick = () => location.hash = btn.dataset.part;
  window.addEventListener("hashchange", () => {
    part = currentPart();
    bin = null;
    overview();
  });

  $("#refresh").onclick = refresh;
  window.addEventListener("online", refresh);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - lastCheck >= interval) refresh();
  });
  setInterval(() => { if (!document.hidden) refresh(); }, interval);
  overview();
  refresh();
})();
