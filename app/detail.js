// Deal detail view. One job: the full facts table for one deal, plus its
// cross-store comparison block when the product is sold at several stores.
import { CHECKED_LABEL, STORE_URLS, money, pctOff, saved } from "./deals.js";
import { esc, verdictClass } from "./render.js";
import { compareBlockHtml } from "./compare.js";

export function detailHtml(d) {
  const hu = d.hu ? `<tr><td>Heads up</td><td>${esc(d.hu)}</td></tr>` : "";
  return `<a class="back" href="#/">&larr; Back to all deals</a>
  <div class="detail">
    <span class="verdict ${verdictClass(d.verdict)}">${d.verdict}</span>
    <h2>${esc(d.name)}</h2>
    <div class="meta">${esc(d.store)} · ${esc(d.cat)}</div>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="off">${pctOff(d)}% off — you save ${money(saved(d))}</span></div>
    <table class="facts">
      <tr><td>Store</td><td>${esc(d.store)}</td></tr>
      <tr><td>Sale price</td><td><b>${money(d.sale)}</b></td></tr>
      <tr><td>Usual price</td><td>${money(d.was)}</td></tr>
      <tr><td>Discount</td><td>${pctOff(d)}% off, ${money(saved(d))} saved</td></tr>
      <tr><td>Verdict</td><td><b>${d.verdict}</b> — ${d.verdict === "NEW LOW" ? "the lowest price ever seen for this product" : d.verdict === "STRONG" ? "a genuinely deep cut" : d.verdict === "SOLID" ? "a good price" : "an ordinary sale, called out honestly"}</td></tr>
      <tr><td>Evidence</td><td><b>${esc(d.source)}:</b> ${esc(d.ev)}</td></tr>
      ${hu}
      <tr><td>Price checked</td><td>${CHECKED_LABEL}</td></tr>
      <tr><td>Store link</td><td><a href="${STORE_URLS[d.store]}" target="_blank" rel="noopener">View at ${esc(d.store)}</a></td></tr>
    </table>
    <a class="btn" href="${STORE_URLS[d.store]}" target="_blank" rel="noopener">View at ${esc(d.store)} — ${money(d.sale)}</a>
    ${compareBlockHtml(d)}
  </div>`;
}
