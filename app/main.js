// Router and control wiring for Nusantara Crossroads.
// Hash routes: #/overview (default), #/population, #/economy, #/labor,
// #/health, #/regions, #/sources. Every control on every page works:
// economy year-range buttons, the regions tile map, metric switcher,
// province search and table sorting.

import { renderNav, ROUTES } from "./nav.js";
import {
  economyView,
  healthView,
  laborView,
  overviewView,
  populationView,
  regionsView,
  sourcesView,
  stats,
} from "./views.js";

const app = document.getElementById("app");
document.getElementById("footer-note").textContent = stats.site.footerNote;

const state = {
  economyRange: "all",
  regions: { metric: "group", query: "", sortKey: "pop", sortDir: -1, selected: "Jawa Barat" },
};

function currentRoute() {
  const hash = window.location.hash || "#/overview";
  return ROUTES.some((r) => r.hash === hash) ? hash : "#/overview";
}

function render({ focusHeading = false } = {}) {
  const hash = currentRoute();
  let html;
  if (hash === "#/population") html = populationView();
  else if (hash === "#/economy") html = economyView(state.economyRange);
  else if (hash === "#/labor") html = laborView();
  else if (hash === "#/health") html = healthView();
  else if (hash === "#/regions") html = regionsView(state.regions);
  else if (hash === "#/sources") html = sourcesView();
  else html = overviewView();
  app.innerHTML = html;
  renderNav(hash);
  const route = ROUTES.find((r) => r.hash === hash);
  document.title = `${route.title} — Nusantara Crossroads`;
  if (focusHeading) {
    const heading = app.querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
  }
}

function refocus(selector) {
  const el = app.querySelector(selector);
  if (el) el.focus({ preventScroll: true });
}

app.addEventListener("click", (event) => {
  const rangeBtn = event.target.closest("[data-range]");
  if (rangeBtn) {
    state.economyRange = rangeBtn.dataset.range;
    render();
    refocus(`[data-range="${state.economyRange}"]`);
    return;
  }
  const metricBtn = event.target.closest("[data-metric]");
  if (metricBtn) {
    state.regions.metric = metricBtn.dataset.metric;
    render();
    refocus(`[data-metric="${state.regions.metric}"]`);
    return;
  }
  const tile = event.target.closest("[data-province]");
  if (tile) {
    state.regions.selected = tile.dataset.province;
    render();
    refocus(`[data-province="${CSS.escape(state.regions.selected)}"]`);
    return;
  }
  const sortBtn = event.target.closest("[data-sort]");
  if (sortBtn) {
    const key = sortBtn.dataset.sort;
    if (state.regions.sortKey === key) state.regions.sortDir *= -1;
    else {
      state.regions.sortKey = key;
      state.regions.sortDir = key === "name" ? 1 : -1;
    }
    render();
    refocus(`[data-sort="${key}"]`);
  }
});

app.addEventListener("input", (event) => {
  if (event.target.id !== "province-search") return;
  state.regions.query = event.target.value;
  const caret = event.target.selectionStart;
  render();
  const input = document.getElementById("province-search");
  if (input) {
    input.focus({ preventScroll: true });
    input.setSelectionRange(caret, caret);
  }
});

window.addEventListener("hashchange", () => render({ focusHeading: true }));
render();
