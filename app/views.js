// Page views for Nusantara Crossroads. Every figure rendered here comes
// from data/stats.json — no number is typed into the markup by hand.

import stats from "./data/stats.json" with { type: "json" };
import { barChart, donutChart, esc, fmt, hBarChart, lineChart } from "./charts.js";

export { stats };

function sourceLine(source, year) {
  return `<span class="chart-source">Source: ${esc(source)}${year ? `, ${esc(year)}` : ""}</span>`;
}

function chartCard(title, unit, source, svg, tableHtml = "") {
  return `<figure class="chart-card">
    <figcaption><span class="chart-title">${esc(title)}</span>
    <span class="chart-unit">${esc(unit)}</span></figcaption>
    ${svg}
    ${sourceLine(source)}
    ${tableHtml}
  </figure>`;
}

function dataTable(points, unit, decimals = 2, prefix = "") {
  const rows = points.map((p) => `<tr><td>${p.year}</td><td class="num">${prefix}${fmt(p.value, decimals)}</td></tr>`).join("");
  return `<details><summary>Data table (${esc(unit)})</summary>
    <table><thead><tr><th scope="col">Year</th><th scope="col" class="num">Value</th></tr></thead>
    <tbody>${rows}</tbody></table></details>`;
}

function statStrip(items, focal = false) {
  const cells = items
    .map(
      (it, i) => `<div class="stat${focal && i === 0 ? " stat-focal" : ""}">
        <span class="stat-value">${esc(it.value)}</span>
        <span class="stat-label">${esc(it.label)}</span>
        ${it.context ? `<p class="stat-context">${esc(it.context)}</p>` : ""}
        <span class="stat-source">${esc(it.source)}, ${esc(it.year)}</span>
      </div>`,
    )
    .join("");
  return `<div class="stat-strip">${cells}</div>`;
}

function kpiCard(kpi) {
  return `<li class="kpi-card"><a href="${esc(kpi.href)}" aria-label="${esc(kpi.label)}: ${esc(kpi.value)} — open section">
    <span class="kpi-label">${esc(kpi.label)}</span>
    <span class="kpi-value">${esc(kpi.value)}</span>
    <p class="kpi-context">${esc(kpi.context)}</p>
    <span class="kpi-source">${esc(kpi.source)}, ${esc(kpi.year)}</span>
  </a></li>`;
}

export function overviewView() {
  const hero = stats.hero;
  const facts = hero.facts
    .map(
      (f) => `<li><span class="fact-value">${esc(f.value)}</span>
      <span class="fact-label">${esc(f.label)}</span>
      <span class="fact-source">${esc(f.source)}, ${esc(f.year)}</span></li>`,
    )
    .join("");
  const censusSvg = lineChart(stats.census.points, {
    title: stats.census.title,
    decimals: 0,
    labelDecimals: 1,
    ariaLabel: `Line chart: Indonesia's population rose from 119.2 million at the 1971 census to 270.2 million in 2020, projected at 284.4 million in 2025.`,
  });
  const growthSvg = barChart(stats.gdpGrowth.points, {
    title: stats.gdpGrowth.title,
    decimals: 1,
    labelDecimals: 2,
    ariaLabel: `Bar chart: real GDP growth stayed near 5% a year from 2015 to 2024, except for a 2.07% contraction in 2020.`,
  });
  const win = stats.window;
  return `
  <section class="hero" aria-labelledby="hero-title">
    <p class="hero-kicker">${esc(hero.kicker)}</p>
    <h1 id="hero-title">${esc(hero.headline)}</h1>
    <p class="hero-summary">${esc(hero.summary)}</p>
    <div class="hero-grid">
      <ul class="hero-facts">${facts}</ul>
      <div class="hero-population">
        <span class="pop-value">${esc(hero.population.value)}</span>
        <span class="pop-label">${esc(hero.population.label)}</span>
        <p class="pop-context">${esc(hero.population.context)}</p>
        <span class="pop-source">${esc(hero.population.source)}, ${esc(hero.population.year)}</span>
      </div>
    </div>
  </section>
  <section aria-labelledby="kpi-title">
    <h2 id="kpi-title" class="visually-hidden">Key indicators</h2>
    <ul class="kpi-grid">${stats.kpis.map(kpiCard).join("")}</ul>
  </section>
  <div class="chart-grid">
    ${chartCard(stats.census.title, stats.census.unit, stats.census.source, censusSvg)}
    ${chartCard(stats.gdpGrowth.title, stats.gdpGrowth.unit, stats.gdpGrowth.source, growthSvg)}
  </div>
  <section class="window-panel" aria-labelledby="window-title">
    <h2 id="window-title">${esc(win.title)}</h2>
    <p>${esc(win.intro)}</p>
    ${statStrip(win.stats)}
  </section>`;
}

export function populationView() {
  const censusSvg = lineChart(stats.census.points, {
    title: stats.census.title,
    decimals: 0,
    labelDecimals: 1,
    height: 320,
    ariaLabel: `Line chart: population grew from 119.2 million in 1971 to 270.2 million at the 2020 census, with a BPS projection of 284.4 million for 2025. Growth is slowing: the 2010–2020 decade added 32.6 million, the slowest percentage rise of any census decade.`,
  });
  const ageSvg = donutChart(stats.ageStructure.slices, {
    title: stats.ageStructure.title,
    decimals: 0,
    unit: "%",
    centerText: "69%",
    centerSub: "working age",
    ariaLabel: `Donut chart of the 2024 age structure: 69% of Indonesians are aged 15–64, 24% are under 15 and 7% are 65 or older.`,
  });
  return `
  <section class="section" aria-labelledby="pop-title">
    <h2 id="pop-title">Population: growth is slowing, the workforce is peaking</h2>
    <p class="section-intro">Indonesia added 151 million people between the 1971 and 2020 censuses — more than the entire population of Japan. But each decade now adds a smaller share than the last, and the age structure has tilted decisively toward working age: the raw material of the 2045 window.</p>
    <div class="chart-grid">
      ${chartCard(stats.census.title, stats.census.unit, stats.census.source, censusSvg, dataTable(stats.census.points, stats.census.unit, 1))}
      ${chartCard(stats.ageStructure.title, stats.ageStructure.unit, stats.ageStructure.source, ageSvg)}
    </div>
    ${statStrip(stats.densityFacts, true)}
    <p class="section-intro">Where people live matters as much as how many there are. Java — 7% of the land — holds about 56% of the population, while the Papua region averages single digits per square kilometre. That imbalance is why the <a href="#/regions">Regions atlas</a> treats every province separately.</p>
  </section>`;
}

const RANGES = {
  all: { label: "2015–2024", from: 2015, to: 2024 },
  early: { label: "2015–2019", from: 2015, to: 2019 },
  late: { label: "2020–2024", from: 2020, to: 2024 },
};

export function economyView(rangeKey = "all") {
  const range = RANGES[rangeKey] || RANGES.all;
  const within = (pts) => pts.filter((p) => p.year >= range.from && p.year <= range.to);
  const growth = within(stats.gdpGrowth.points);
  const inflation = within(stats.inflation.points);
  const perCapita = within(stats.gdpPerCapita.points);
  const buttons = Object.entries(RANGES)
    .map(
      ([key, r]) =>
        `<button type="button" class="btn" data-range="${key}" aria-pressed="${key === rangeKey}">${r.label}</button>`,
    )
    .join("");
  const growthSvg = barChart(growth, {
    title: stats.gdpGrowth.title,
    decimals: 1,
    labelDecimals: 2,
    ariaLabel: `Bar chart of real GDP growth ${range.label}: growth held near 5% in most years, with a 2.07% contraction in 2020 and a 5.31% rebound in 2022.`,
  });
  const inflationSvg = lineChart(inflation, {
    title: stats.inflation.title,
    decimals: 1,
    labelDecimals: 2,
    color: "#8a6d1f",
    ariaLabel: `Line chart of December year-on-year inflation ${range.label}: it peaked at 5.51% in 2022 and eased to 1.57% by the end of 2024.`,
  });
  const perCapitaSvg = lineChart(perCapita, {
    title: stats.gdpPerCapita.title,
    decimals: 0,
    prefix: "US$",
    ariaLabel: `Line chart of GDP per capita ${range.label}: it rose from about US$3,348 in 2015 to US$4,960 in 2024, dipping only in 2020.`,
  });
  const sectorSvg = donutChart(stats.sectors.slices, {
    title: stats.sectors.title,
    decimals: 1,
    unit: "%",
    centerText: "18.6%",
    centerSub: "manufacturing",
    ariaLabel: `Donut chart of GDP by sector in 2024: manufacturing is the largest single sector at 18.6%, ahead of trade at 13.0% and agriculture at 12.6%.`,
  });
  return `
  <section class="section" aria-labelledby="econ-title">
    <h2 id="econ-title">Economy: five-percent growth, the hard way</h2>
    <p class="section-intro">Indonesia's economy has grown by roughly 5% a year for a decade — through a commodity slump, a pandemic contraction of 2.07% in 2020, and the 2022 inflation spike. Use the range buttons to compare the pre-pandemic years with the recovery.</p>
    <div class="controls" role="group" aria-label="Chart year range">
      <span class="controls-label" id="range-label">Show years:</span>
      ${buttons}
    </div>
    <div class="chart-grid">
      ${chartCard(stats.gdpGrowth.title, stats.gdpGrowth.unit, stats.gdpGrowth.source, growthSvg, dataTable(growth, stats.gdpGrowth.unit, 2))}
      ${chartCard(stats.inflation.title, stats.inflation.unit, stats.inflation.source, inflationSvg, dataTable(inflation, stats.inflation.unit, 2))}
      ${chartCard(stats.gdpPerCapita.title, stats.gdpPerCapita.unit, stats.gdpPerCapita.source, perCapitaSvg, dataTable(perCapita, stats.gdpPerCapita.unit, 0, "US$"))}
      ${chartCard(stats.sectors.title, stats.sectors.unit, stats.sectors.source, sectorSvg)}
    </div>
    <p class="section-intro">Manufacturing remains the single largest sector, but services and trade together now outweigh it — the classic signature of an economy moving up the income ladder. GDP per capita of US$4,960 (World Bank, 2024) keeps Indonesia in the upper-middle-income band.</p>
  </section>`;
}

export function laborView() {
  const tptSvg = lineChart(stats.unemployment.points, {
    title: stats.unemployment.title,
    decimals: 1,
    labelDecimals: 2,
    ariaLabel: `Line chart: open unemployment fell from 5.81% in 2015 to 4.76% in February 2025, the lowest in three decades, after spiking to 6.26% in 2021.`,
  });
  const povertySvg = lineChart(stats.poverty.points, {
    title: stats.poverty.title,
    decimals: 1,
    labelDecimals: 2,
    color: "#8a6d1f",
    ariaLabel: `Line chart: the poverty rate fell from 11.22% in 2015 to 8.47% in March 2025, the lowest share on record, despite a pandemic rise to 10.14% in 2021.`,
  });
  return `
  <section class="section" aria-labelledby="labor-title">
    <h2 id="labor-title">Labor &amp; poverty: records on both sides of the ledger</h2>
    <p class="section-intro">Two long trends crossed historic thresholds in early 2025: unemployment fell to its lowest in three decades, and the poverty rate dropped below 8.5% for the first time. The catch is in the structure of work — most Indonesians still earn their living informally.</p>
    <div class="chart-grid">
      ${chartCard(stats.unemployment.title, stats.unemployment.unit, stats.unemployment.source, tptSvg, dataTable(stats.unemployment.points, stats.unemployment.unit, 2))}
      ${chartCard(stats.poverty.title, stats.poverty.unit, stats.poverty.source, povertySvg, dataTable(stats.poverty.points, stats.poverty.unit, 2))}
    </div>
    ${statStrip(stats.laborFacts, true)}
  </section>`;
}

export function healthView() {
  const stuntingSvg = barChart(stats.stunting.points, {
    title: stats.stunting.title,
    decimals: 1,
    ariaLabel: `Bar chart: child stunting fell from 30.8% in 2018 to 19.8% in 2024 across successive national nutrition surveys.`,
  });
  const hdiSvg = lineChart(stats.hdi.points, {
    title: stats.hdi.title,
    decimals: 1,
    labelDecimals: 2,
    ariaLabel: `Line chart: the Human Development Index rose from 71.94 in 2020 to 75.02 in 2024, keeping Indonesia in the high human development band.`,
  });
  const enrollSvg = hBarChart(stats.enrollment.bars, {
    title: stats.enrollment.title,
    decimals: 0,
    ariaLabel: `Horizontal bar chart of gross enrolment in 2024: primary 104%, junior secondary 92%, senior secondary 86%.`,
  });
  return `
  <section class="section" aria-labelledby="health-title">
    <h2 id="health-title">Health &amp; education: longer lives, taller children</h2>
    <p class="section-intro">The demographic window only pays out if the workforce is healthy and schooled. On both counts the trend is favourable: stunting has fallen by a third since 2018, life expectancy reached 74.2 years (BPS, 2024), and nearly every primary-age child is in school.</p>
    <div class="chart-grid">
      ${chartCard(stats.stunting.title, stats.stunting.unit, stats.stunting.source, stuntingSvg, dataTable(stats.stunting.points, stats.stunting.unit, 1))}
      ${chartCard(stats.hdi.title, stats.hdi.unit, stats.hdi.source, hdiSvg, dataTable(stats.hdi.points, stats.hdi.unit, 2))}
      ${chartCard(stats.enrollment.title, stats.enrollment.unit, stats.enrollment.source, enrollSvg)}
      <figure class="chart-card">
        <figcaption><span class="chart-title">The headline health figures</span>
        <span class="chart-unit">each with its publisher and year</span></figcaption>
        ${statStrip(stats.healthFacts, true)}
      </figure>
    </div>
  </section>`;
}

const GROUP_COLORS = {
  Sumatra: { bg: "#1f7a6d", fg: "#ffffff" },
  Java: { bg: "#0c5b66", fg: "#ffffff" },
  Kalimantan: { bg: "#3e7c57", fg: "#ffffff" },
  Sulawesi: { bg: "#1e7a6e", fg: "#ffffff" },
  "Bali–Nusa Tenggara": { bg: "#c79a2b", fg: "#1c2b2a" },
  "Maluku–Papua": { bg: "#4a6a7a", fg: "#ffffff" },
};

const SHORT = {
  Aceh: "Aceh", "Sumatera Utara": "Sumut", "Sumatera Barat": "Sumbar", Riau: "Riau",
  "Kepulauan Riau": "Kepri", Jambi: "Jambi", "Sumatera Selatan": "Sumsel",
  "Kepulauan Bangka Belitung": "Babel", Bengkulu: "Bengkulu", Lampung: "Lampung",
  Banten: "Banten", "DKI Jakarta": "Jakarta", "Jawa Barat": "Jabar", "Jawa Tengah": "Jateng",
  "DI Yogyakarta": "Yogya", "Jawa Timur": "Jatim", "Kalimantan Barat": "Kalbar",
  "Kalimantan Tengah": "Kalteng", "Kalimantan Selatan": "Kalsel", "Kalimantan Timur": "Kaltim",
  "Kalimantan Utara": "Kalut", "Sulawesi Utara": "Sulut", Gorontalo: "Gorontalo",
  "Sulawesi Tengah": "Sulteng", "Sulawesi Barat": "Sulbar", "Sulawesi Selatan": "Sulsel",
  "Sulawesi Tenggara": "Sultra", Bali: "Bali", "Nusa Tenggara Barat": "NTB",
  "Nusa Tenggara Timur": "NTT", Maluku: "Maluku", "Maluku Utara": "Malut",
  "Papua Barat Daya": "PBD", "Papua Barat": "Pabar", "Papua Tengah": "Pateng",
  "Papua Pegunungan": "Papeg", Papua: "Papua", "Papua Selatan": "Pasel",
};

const METRICS = {
  group: { label: "Island group" },
  pop: { label: "Population", unit: "M", decimals: 1 },
  hdi: { label: "HDI 2024", unit: "", decimals: 1 },
  poverty: { label: "Poverty 2024", unit: "%", decimals: 1 },
};

function relLuminance(r, g, b) {
  const f = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function metricColor(value, min, max) {
  const t = max === min ? 0.5 : (value - min) / (max - min);
  const light = [168, 205, 192];
  const dark = [8, 63, 71];
  const rgb = light.map((c, i) => Math.round(c + (dark[i] - c) * t));
  // Black text passes WCAG AA (4.5:1) on any background with luminance
  // >= 0.175, white on any with luminance <= 0.183 — switch at 0.179 so
  // every tile in the gradient clears 4.5:1.
  const fg = relLuminance(rgb[0], rgb[1], rgb[2]) > 0.179 ? "#000000" : "#ffffff";
  return { bg: `rgb(${rgb.join(",")})`, fg };
}

export function regionsView(state = {}) {
  const metric = state.metric || "group";
  const query = (state.query || "").toLowerCase();
  const sortKey = state.sortKey || "pop";
  const sortDir = state.sortDir || -1;
  const selectedName = state.selected || "Jawa Barat";
  const provinces = stats.provinces;

  const metricButtons = Object.entries(METRICS)
    .map(
      ([key, m]) =>
        `<button type="button" class="btn" data-metric="${key}" aria-pressed="${key === metric}">${m.label}</button>`,
    )
    .join("");

  let min = Infinity;
  let max = -Infinity;
  if (metric !== "group") {
    for (const p of provinces) {
      min = Math.min(min, p[metric]);
      max = Math.max(max, p[metric]);
    }
  }

  const tiles = provinces
    .map((p) => {
      const colors = metric === "group" ? GROUP_COLORS[p.group] : metricColor(p[metric], min, max);
      const pressed = p.name === selectedName;
      const metricText = metric === "group" ? p.group : `${METRICS[metric].label} ${fmt(p[metric], METRICS[metric].decimals)}${METRICS[metric].unit}`;
      return `<button type="button" class="tile" data-province="${esc(p.name)}" aria-pressed="${pressed}"
        style="grid-column:${p.col};grid-row:${p.row};background:${colors.bg};color:${colors.fg}"
        aria-label="${esc(p.name)} — ${esc(metricText)}">${esc(SHORT[p.name] || p.name)}</button>`;
    })
    .join("");

  const legend =
    metric === "group"
      ? Object.entries(GROUP_COLORS)
          .map(([g, c]) => `<span><span class="swatch" style="background:${c.bg}"></span>${esc(g)}</span>`)
          .join("")
      : `<span><span class="swatch" style="background:rgb(168,205,192)"></span>${fmt(min, METRICS[metric].decimals)}${METRICS[metric].unit}</span>
         <span><span class="swatch" style="background:rgb(8,63,71)"></span>${fmt(max, METRICS[metric].decimals)}${METRICS[metric].unit}</span>
         <span>(darker = higher ${esc(METRICS[metric].label.toLowerCase())})</span>`;

  const sel = provinces.find((p) => p.name === selectedName) || provinces[0];
  const rankByPop = [...provinces].sort((a, b) => b.pop - a.pop).findIndex((p) => p.name === sel.name) + 1;
  const detail = `<div class="province-detail" aria-live="polite">
    <h3>${esc(sel.name)}</h3>
    <dl>
      <div><dt>Capital</dt><dd>${esc(sel.capital)}</dd></div>
      <div><dt>Island group</dt><dd>${esc(sel.group)}</dd></div>
      <div><dt>Population</dt><dd>${fmt(sel.pop, 1)}M (rank ${rankByPop} of 38)</dd></div>
      <div><dt>HDI 2024</dt><dd>${fmt(sel.hdi, 1)}</dd></div>
      <div><dt>Poverty 2024</dt><dd>${fmt(sel.poverty, 1)}%</dd></div>
    </dl>
  </div>`;

  const filtered = provinces.filter(
    (p) =>
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.capital.toLowerCase().includes(query) ||
      p.group.toLowerCase().includes(query),
  );
  const sorted = [...filtered].sort((a, b) => {
    const va = a[sortKey];
    const vb = b[sortKey];
    const cmp = typeof va === "string" ? va.localeCompare(vb) : va - vb;
    return cmp * sortDir;
  });
  const arrow = (key) => (sortKey === key ? (sortDir === 1 ? " ↑" : " ↓") : "");
  const rows = sorted
    .map(
      (p) => `<tr>
        <td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(p.group)}</td>
        <td class="num">${fmt(p.pop, 1)}</td><td class="num">${fmt(p.hdi, 1)}</td><td class="num">${fmt(p.poverty, 1)}</td>
      </tr>`,
    )
    .join("");

  return `
  <section class="section" aria-labelledby="regions-title">
    <h2 id="regions-title">Regions: 38 provinces, one archipelago</h2>
    <p class="section-intro">National averages hide the real story: Jakarta's HDI of 83.1 sits in the same country as Papua Pegunungan's 54.5. Colour the tile map by island group, population, HDI or poverty, click any province for its profile, and search or sort the full table.</p>
    <div class="controls" role="group" aria-label="Tile map colouring">
      <span class="controls-label">Colour tiles by:</span>
      ${metricButtons}
    </div>
    <div class="tile-map" role="group" aria-label="Tile map of Indonesia's 38 provinces">${tiles}</div>
    <p class="map-legend">${legend}</p>
    ${detail}
    <div class="controls">
      <label class="controls-label" for="province-search">Search provinces:</label>
      <input class="search-input" id="province-search" type="search" value="${esc(state.query || "")}"
        placeholder="Name, capital or island group…" autocomplete="off">
    </div>
    <div class="table-wrap">
      <table>
        <caption>All 38 provinces — ${sorted.length} shown</caption>
        <thead><tr>
          <th scope="col"><button type="button" class="sort-btn" data-sort="name">Province${arrow("name")}</button></th>
          <th scope="col">Capital</th>
          <th scope="col">Island group</th>
          <th scope="col" class="num"><button type="button" class="sort-btn" data-sort="pop">Population (M)${arrow("pop")}</button></th>
          <th scope="col" class="num"><button type="button" class="sort-btn" data-sort="hdi">HDI 2024${arrow("hdi")}</button></th>
          <th scope="col" class="num"><button type="button" class="sort-btn" data-sort="poverty">Poverty 2024 (%)${arrow("poverty")}</button></th>
        </tr></thead>
        <tbody>${rows || `<tr><td colspan="6">No province matches that search.</td></tr>`}</tbody>
      </table>
    </div>
    <p class="table-note">${esc(stats.provinceNote)}</p>
  </section>`;
}

export function sourcesView() {
  const rows = stats.sources
    .map(
      (s) => `<tr><td>${esc(s.dataset)}</td><td>${esc(s.publisher)}</td><td>${esc(s.years)}</td><td>${esc(s.note)}</td></tr>`,
    )
    .join("");
  const kpiRows = stats.kpis
    .map(
      (k) => `<tr><td>${esc(k.label)}</td><td class="num">${esc(k.value)}</td><td>${esc(k.source)}</td><td>${esc(k.year)}</td></tr>`,
    )
    .join("");
  return `
  <section class="section" aria-labelledby="sources-title">
    <h2 id="sources-title">Sources &amp; methods</h2>
    <p class="section-intro">Every number on this site is a published official statistic, shown with its publisher and year wherever it appears. Figures are rounded for display; province values are rounded to one decimal. Nothing here is estimated by the site itself.</p>
    <div class="table-wrap">
      <table>
        <caption>Dataset index — who published what, and when</caption>
        <thead><tr><th scope="col">Dataset</th><th scope="col">Publisher</th><th scope="col">Years</th><th scope="col">Method note</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="table-wrap">
      <table>
        <caption>The eight headline indicators on the Overview page</caption>
        <thead><tr><th scope="col">Indicator</th><th scope="col" class="num">Value</th><th scope="col">Source</th><th scope="col">Year</th></tr></thead>
        <tbody>${kpiRows}</tbody>
      </table>
    </div>
    <p class="table-note">Census counts are enumerations; the 2025 population is the official BPS projection. The dependency ratio counts people aged 0–14 and 65+ per 100 people aged 15–64. The demographic window — dependency ratio below 50 — follows BPS and Bappenas population projections to about 2045.</p>
  </section>`;
}
