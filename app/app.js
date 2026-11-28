// Entrypoint. One job: state, hash routing and wiring the controls to the
// list, compare and detail views.
import { DEALS, CATEGORIES, CHECKED_LABEL } from "./deals.js";
import { defaultFilters, filterDeals, topSavings } from "./filters.js";
import { gridHtml, statsHtml, railHtml } from "./render.js";
import { detailHtml } from "./detail.js";
import { compareViewHtml } from "./compare.js";

const filters = defaultFilters();
const grid = document.getElementById("grid");
const countEl = document.getElementById("count");
const listView = document.getElementById("listView");
const detailView = document.getElementById("detailView");
const compareView = document.getElementById("compareView");
const callout = document.getElementById("callout");

document.getElementById("stats").innerHTML = statsHtml(DEALS);
document.getElementById("railList").innerHTML = railHtml(topSavings(DEALS, 5));
document.getElementById("checkedStamp").textContent = "Every price re-checked " + CHECKED_LABEL + " · prices read at the store or in a deals source naming the store.";
document.getElementById("footChecked").textContent = CHECKED_LABEL;

// Category chips
const chipsEl = document.getElementById("chips");
chipsEl.innerHTML = ["All", ...CATEGORIES].map((c) =>
  `<button class="chip${c === "All" ? " active" : ""}" data-cat="${c}">${c}</button>`).join("");
chipsEl.addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (!b) return;
  filters.cat = b.dataset.cat;
  chipsEl.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === b));
  renderList();
});

// Store select
const storeSel = document.getElementById("storeSel");
[...new Set(DEALS.map((d) => d.store))].sort().forEach((s) => {
  const o = document.createElement("option");
  o.value = s; o.textContent = s;
  storeSel.appendChild(o);
});

document.getElementById("q").addEventListener("input", (e) => { filters.q = e.target.value; renderList(); });
storeSel.addEventListener("change", (e) => { filters.store = e.target.value; renderList(); });
document.getElementById("offSel").addEventListener("change", (e) => { filters.minOff = Number(e.target.value); renderList(); });
document.getElementById("verdictSel").addEventListener("change", (e) => { filters.verdict = e.target.value; renderList(); });
document.getElementById("sortSel").addEventListener("change", (e) => { filters.sort = e.target.value; renderList(); });

function renderList() {
  const rows = filterDeals(DEALS, filters);
  grid.innerHTML = gridHtml(rows);
  countEl.innerHTML = `Showing <b>${rows.length}</b> of ${DEALS.length} deals${filters.lowsOnly ? " · new lows only" : ""} · sorted ${document.getElementById("sortSel").selectedOptions[0].textContent.toLowerCase().replace(/^sort: /, "")}`;
}

// Card click opens the detail view (store buttons keep their own link).
grid.addEventListener("click", (e) => {
  if (e.target.closest("a")) return;
  const card = e.target.closest("[data-id]");
  if (card) location.hash = "#/deal/" + card.dataset.id;
});
grid.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const card = e.target.closest("[data-id]");
  if (card) location.hash = "#/deal/" + card.dataset.id;
});

function show(view) {
  listView.classList.toggle("hidden", view !== "list");
  callout.classList.toggle("hidden", view !== "list");
  detailView.classList.toggle("hidden", view !== "detail");
  compareView.classList.toggle("hidden", view !== "compare");
  const active = (view === "list" && (location.hash || "#/") === "#/lows") ? "lows" : view;
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.view === active));
}

function route() {
  const h = location.hash || "#/";
  if (h.startsWith("#/deal/")) {
    const d = DEALS.find((x) => x.id === h.slice(7));
    if (d) {
      detailView.innerHTML = detailHtml(d);
      show("detail");
      window.scrollTo(0, 0);
      return;
    }
  }
  if (h === "#/compare") {
    compareView.innerHTML = compareViewHtml();
    show("compare");
    window.scrollTo(0, 0);
    return;
  }
  filters.lowsOnly = (h === "#/lows");
  show("list");
  renderList();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
