// Card rendering and the stats strip. One job: turn deal rows into HTML.
import { CHECKED_LABEL, CHECKED_SHORT, STORE_URLS, money, moneyShort, pctOff, saved } from "./deals.js";

export function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function verdictClass(v) {
  return v === "NEW LOW" ? "NEWLOW" : v;
}

export function cardHtml(d) {
  const cls = d.verdict === "NEW LOW" ? "card newlow" : d.verdict === "ROUTINE" ? "card routine" : "card";
  const hu = d.hu ? `<div class="headsup">Heads up: ${esc(d.hu)}</div>` : "";
  const grp = d.grp ? `<div class="meta">Also at other stores — <a href="#/deal/${d.id}">compare prices</a></div>` : "";
  return `<article class="${cls}" data-id="${d.id}" tabindex="0">
    <span class="verdict ${verdictClass(d.verdict)}">${d.verdict}</span>
    <h3>${esc(d.name)}</h3>
    <div class="meta">${esc(d.store)} · ${esc(d.cat)}</div>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="off">${pctOff(d)}% off</span></div>
    <div class="save-line">You save ${money(saved(d))}</div>
    <p class="evidence"><span class="src">${esc(d.source)}:</span> ${esc(d.ev)}</p>
    ${hu}${grp}
    <div class="foot"><span class="checked-line">Checked ${CHECKED_SHORT}</span>
    <a class="btn" href="${STORE_URLS[d.store]}" target="_blank" rel="noopener">View at ${esc(d.store)}</a></div>
  </article>`;
}

export function gridHtml(rows) {
  if (!rows.length) return `<div class="empty">No deals match those filters. Clear the search or widen a filter.</div>`;
  return rows.map(cardHtml).join("");
}

export function statsHtml(deals) {
  const stores = new Set(deals.map((d) => d.store)).size;
  const lows = deals.filter((d) => d.verdict === "NEW LOW").length;
  const total = deals.reduce((a, d) => a + saved(d), 0);
  const deepest = Math.max(...deals.map((d) => pctOff(d)));
  return `<div class="stat gold"><div class="num">${deals.length}</div><div class="lbl">Deals checked</div></div>
  <div class="stat"><div class="num">${stores}</div><div class="lbl">Stores</div></div>
  <div class="stat gold"><div class="num">${lows}</div><div class="lbl">New lows</div></div>
  <div class="stat"><div class="num">${moneyShort(total)}</div><div class="lbl">Total savings</div></div>
  <div class="stat"><div class="num">${deepest}%</div><div class="lbl">Deepest cut</div></div>`;
}

export function railHtml(top5) {
  return top5.map((d, i) => `<li><div class="rank">#${i + 1} BIGGEST SAVE</div>
    <div class="rname">${esc(d.name)}</div>
    <div class="rsave">Save ${money(saved(d))} · ${pctOff(d)}% off</div>
    <div class="rstore">${esc(d.store)} · ${money(d.sale)} was ${money(d.was)}</div></li>`).join("");
}

export function checkedLabel() {
  return CHECKED_LABEL;
}
