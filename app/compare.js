// Cross-store comparison. One job: build the "same product, different
// stores" view and the comparison block shown on a deal's detail page.
import { DEALS, GROUPS, STORE_URLS, money, pctOff, saved } from "./deals.js";
import { esc, verdictClass } from "./render.js";

export function groupRows(groupId) {
  return DEALS.filter((d) => d.grp === groupId).slice().sort((a, b) => a.sale - b.sale);
}

export function compareBlockHtml(deal) {
  if (!deal.grp) return "";
  const rows = groupRows(deal.grp);
  const best = rows[0];
  const worst = rows[rows.length - 1];
  const lines = rows.map((r) => {
    const isBest = r.id === best.id;
    return `<tr><td>${esc(r.store)}${isBest ? '<span class="best-tag">BEST PRICE</span>' : ""}</td>
      <td class="${isBest ? "best" : ""}">${money(r.sale)}</td>
      <td>${money(r.was)}</td><td>${pctOff(r)}% off</td>
      <td><span class="verdict ${verdictClass(r.verdict)}">${r.verdict}</span></td>
      <td><a href="${STORE_URLS[r.store]}" target="_blank" rel="noopener">View</a></td></tr>`;
  }).join("");
  const spread = worst.sale - best.sale;
  return `<h3>Same product, different stores</h3>
  <p class="sub">${esc(GROUPS[deal.grp])} at ${rows.length} stores. Best price <b>${money(best.sale)} at ${esc(best.store)}</b> — ${money(spread)} less than the highest price (${money(worst.sale)} at ${esc(worst.store)}).</p>
  <table class="compare-table"><thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Off</th><th>Verdict</th><th>Link</th></tr></thead><tbody>${lines}</tbody></table>`;
}

export function compareViewHtml() {
  const groups = Object.keys(GROUPS);
  const blocks = groups.map((g) => {
    const rows = groupRows(g);
    const best = rows[0];
    const worst = rows[rows.length - 1];
    const lines = rows.map((r) => {
      const isBest = r.id === best.id;
      return `<tr><td>${esc(r.store)}${isBest ? '<span class="best-tag">BEST PRICE</span>' : ""}</td>
        <td class="${isBest ? "best" : ""}">${money(r.sale)}</td>
        <td>${money(r.was)}</td><td>${pctOff(r)}% off</td>
        <td><span class="verdict ${verdictClass(r.verdict)}">${r.verdict}</span></td>
        <td><a href="#/deal/${r.id}">Details</a> · <a href="${STORE_URLS[r.store]}" target="_blank" rel="noopener">View at store</a></td></tr>`;
    }).join("");
    return `<div class="compare-group"><h3>${esc(GROUPS[g])}</h3>
    <p class="sub">${rows.length} stores · best ${money(best.sale)} at ${esc(best.store)} · saves ${money(worst.sale - best.sale)} vs the highest price · checked 28 Nov 2026</p>
    <table class="compare-table"><thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Off</th><th>Verdict</th><th>Links</th></tr></thead><tbody>${lines}</tbody></table></div>`;
  }).join("");
  return `<h2 class="section-title">Same product, different stores</h2>
  <p class="lede">Nine products shoppers compare across stores, every price checked today, 28 Nov 2026. The best price in each group is highlighted — never pay the highest one.</p>${blocks}`;
}
