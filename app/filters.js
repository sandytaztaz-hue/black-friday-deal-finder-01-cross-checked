// Filtering and sorting for the deal list. One job: turn the deal array
// plus a filter state into the ordered rows the page shows.
import { pctOff, saved } from "./deals.js";

export const VERDICT_RANK = { "NEW LOW": 0, "STRONG": 1, "SOLID": 2, "ROUTINE": 3 };

export function defaultFilters() {
  return { q: "", cat: "All", store: "All", minOff: 0, verdict: "All", sort: "verdict", lowsOnly: false };
}

export function filterDeals(deals, f) {
  const q = f.q.trim().toLowerCase();
  let rows = deals.filter((d) => {
    if (f.lowsOnly && d.verdict !== "NEW LOW") return false;
    if (f.verdict !== "All" && d.verdict !== f.verdict) return false;
    if (f.cat !== "All" && d.cat !== f.cat) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (pctOff(d) < f.minOff) return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.cat.toLowerCase().includes(q))) return false;
    return true;
  });
  rows = rows.slice();
  if (f.sort === "verdict") {
    rows.sort((a, b) => (VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict]) || (saved(b) - saved(a)));
  } else if (f.sort === "saved") {
    rows.sort((a, b) => saved(b) - saved(a));
  } else if (f.sort === "pct") {
    rows.sort((a, b) => pctOff(b) - pctOff(a));
  } else if (f.sort === "newlow") {
    rows.sort((a, b) => (VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict]) || (pctOff(b) - pctOff(a)));
  }
  return rows;
}

export function topSavings(deals, n) {
  return deals.slice().sort((a, b) => saved(b) - saved(a)).slice(0, n);
}
