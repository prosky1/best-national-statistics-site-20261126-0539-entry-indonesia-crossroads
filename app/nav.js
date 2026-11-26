// Section navigation: one tab per hash route, rendered into the header.

export const ROUTES = [
  { hash: "#/overview", label: "Overview", title: "Overview" },
  { hash: "#/population", label: "Population", title: "Population" },
  { hash: "#/economy", label: "Economy", title: "Economy" },
  { hash: "#/labor", label: "Labor & Poverty", title: "Labor & Poverty" },
  { hash: "#/health", label: "Health & Education", title: "Health & Education" },
  { hash: "#/regions", label: "Regions", title: "Regions — 38 provinces" },
  { hash: "#/sources", label: "Sources", title: "Sources & methods" },
];

export function renderNav(activeHash) {
  const nav = document.getElementById("site-nav");
  nav.innerHTML = ROUTES.map(
    (r) =>
      `<a href="${r.hash}"${r.hash === activeHash ? ' aria-current="page"' : ""}>${r.label}</a>`,
  ).join("");
}
