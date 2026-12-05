/* صفحة «المشاريع»: كل الأعمال في قائمة واحدة مرتّبة من الأهم إلى الأقل (ترتيب WORKS)، وكل بطاقة بمقطع قصير يعمل عند ظهورها فقط */
import { CONFIG, WORKS } from './content.js';
import { $, esc, shell, href, waUrl, ICON } from './shared.js';
import { workCard } from './cards.js';

function render(t) {
  const w = t.works, vis = WORKS.filter((x) => !x.hidden);
  $('#pBack').innerHTML = `<span class="bi">${ICON.back}</span>${esc(t.list.back)}`; $('#pBack').href = href('index.html');
  $('#pKick').textContent = w.kicker; $('#pH1').textContent = w.h2; $('#pLead').textContent = w.lead;
  $('#wAll').innerHTML = vis.map((x, i) => workCard(x, t, i, 2)).join('');
  const c = t.contact, cs = t.case; $('#cKicker').textContent = c.kicker; $('#cH2').textContent = cs.ctaT; $('#cLead').textContent = cs.ctaP;
  const wu = waUrl(c.waMsg);
  $('#cBtns').innerHTML = (CONFIG.WA_NUMBER ? `<a class="btn btn-lg" href="${esc(wu)}" target="_blank" rel="noopener"><span class="bi ico-wa">${ICON.wa}</span>${esc(c.wa)}</a>` : '')
    + `<a class="btn btn-lg btn-line" href="${esc(CONFIG.INSTAGRAM)}" target="_blank" rel="noopener"><span class="bi">${ICON.ig}</span><span dir="ltr">${esc(CONFIG.INSTAGRAM_SHOW)}</span></a>`
    + `<a class="btn btn-lg btn-line" href="${esc(CONFIG.LINKEDIN)}" target="_blank" rel="noopener"><span class="bi">${ICON.li}</span>${esc(c.linkedin)}</a>`;
  $('#cTel').innerHTML = CONFIG.WA_NUMBER ? `<a dir="ltr" href="${esc(wu)}" target="_blank" rel="noopener">${esc(CONFIG.WA_SHOW)}</a>` : '';
}
shell({ active: 'works', render, title: (t) => `${t.works.kicker} · MJH Code`, desc: (t) => t.works.lead, hideFabAt: 'contact' });
