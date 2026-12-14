"use strict";

const Bench = (() => {
  const origin = "https://razavi-bench.tokenzhang.com";
  const indexPath = "/data/direct_qa/index.json";
  const mirror = "https://raw.githubusercontent.com/Arcadia-1/razavi-bench/main/docs";
  const parts = ["overall", "part1", "part2"];
  const cacheKey = "analogic:razavi-bench:v1";

  async function read(url, type) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(url, {cache: "no-cache", signal: controller.signal});
      if (!response.ok) throw new Error("HTTP " + response.status);
      return await response[type]();
    } finally {
      clearTimeout(timer);
    }
  }

  // The upstream price sheet is JS. Read only its literal tables, never execute it.
  function pricing(text) {
    const prices = text.match(/\bPRICE\s*=\s*\{([^{}]*)\}/)?.[1];
    const excluded = text.match(/\bNO_API_COST\s*=\s*\{([^{}]*)\}/)?.[1];
    if (!prices || excluded == null) throw new Error("Unknown price format");
    const rates = new Map();
    for (const match of prices.matchAll(/["']?([\w.-]+)["']?\s*:\s*\[([^\]]+)\]/g)) {
      const values = match[2].split(",").map(n => Number(n.trim() || NaN));
      if (values.length === 3 && values.every(n => Number.isFinite(n) && n >= 0)) {
        rates.set(match[1], values);
      }
    }
    if (!rates.size) throw new Error("Missing prices");
    const skip = new Set(Array.from(excluded.matchAll(/["']?([\w.-]+)["']?\s*:\s*(?:true|1)/g), m => m[1]));
    return (key, usage) => {
      if (skip.has(key) || !usage) return null;
      // Same precedence as the leaderboard: exact key, then first matching prefix.
      const rate = rates.get(key) || rates.get([...rates.keys()].find(prefix => key.startsWith(prefix)));
      if (!rate) return null;
      const {input_tokens: input, output_tokens: output, cached_input_tokens: cached = 0} = usage;
      if (![input, output, cached].every(Number.isFinite) || cached > input) return null;
      const usd = ((input - cached) * rate[0] + output * rate[1] + cached * rate[2]) / 1e6;
      return Math.round(usd * 100) / 100;
    };
  }

  function section(summary, part) {
    const active = summary.scores?.[part]?.active;
    const score = active?.score_percent ??
      (Number.isFinite(active?.mean_score_0_to_4) ? active.mean_score_0_to_4 * 25 : null);
    if (!Number.isFinite(score) || score < 0 || score > 100) throw new Error("Invalid score");
    const rounds = part === "overall" ? summary.by_rollout : summary.by_rollout_part?.[part];
    const distribution = active.score_distribution;
    const correct = active.correct_count ?? distribution?.[4];
    return {
      score,
      perfect: active.response_count > 0 && Number.isFinite(correct) ? correct / active.response_count * 100 : null,
      rounds: Object.values(rounds || {}).map(r => r.score_percent).filter(Number.isFinite),
      counts: distribution ? [0, 1, 2, 3, 4].map(n => distribution[n] ?? 0) : null
    };
  }

  function parseIndex(data, estimate) {
    const meta = data.benchmark;
    const generated = Date.parse(data.generated_at);
    if (!Array.isArray(data.models) || !data.models.length || !Number.isFinite(generated) ||
        ![meta?.question_count, meta?.part1_count, meta?.part2_count].every(n => Number.isInteger(n) && n > 0)) {
      throw new Error("Invalid benchmark index");
    }
    const models = data.models.map(m => {
      const {model_key: key, display_name: name, summary} = m;
      if (!key || !name || typeof key !== "string" || typeof name !== "string") throw new Error("Invalid model");
      const usage = summary.tokens?.totals ?? summary.tokens?.known_totals;
      const tokens = Number.isFinite(usage?.total_tokens) ? usage.total_tokens : null;
      const scores = Object.fromEntries(parts.map(part => [part, section(summary, part)]));
      return {
        key, name, provider: m.provider || "unknown", effort: m.thinking_effort || "",
        scores, tokens, cost: estimate ? estimate(key, usage) : null, rollouts: summary.rollout_count
      };
    });
    return {
      generated, models, questions: meta.question_count, part1: meta.part1_count, part2: meta.part2_count,
      hasPrices: !!estimate
    };
  }

  async function load() {
    const prices = read(origin + "/assets/pricing.js", "text").then(pricing).catch(() => null);
    for (const source of [origin, mirror]) {
      try {
        const index = await read(source + indexPath, "json");
        const result = parseIndex(index, await prices);
        return {...result, mirror: source === mirror, checked: Date.now()};
      } catch (err) {
        if (source === mirror) throw err;
      }
    }
  }

  function remember(data) {
    try { localStorage.setItem(cacheKey, JSON.stringify(data)); } catch { /* Storage is optional. */ }
  }

  function previous() {
    try {
      const data = JSON.parse(localStorage.getItem(cacheKey));
      if (Number.isFinite(data?.checked) && Number.isFinite(data.generated) && data.models?.length &&
          data.models.every(m => parts.every(p => Number.isFinite(m.scores[p].score)))) return data;
    } catch { /* Ignore unreadable or disabled storage. */ }
    return null;
  }

  return {load, previous, remember, origin, parts};
})();
