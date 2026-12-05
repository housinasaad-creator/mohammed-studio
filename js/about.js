/* صفحة «من نحن»: وكالة رقمية بقيادة محمد. الفيديو بثلاث نسخ (عربي بصوته الأصلي، إنجليزي، تركي) يتبدّل مع اللغة، ولا يُحمَّل قبل الضغط على تشغيل */
import { CONFIG, WORKS } from './content.js';
import { $, esc, shell, href, waUrl, ICON } from './shared.js';
import { workCard } from './cards.js';

const PICKS = ['mozaik', 'ftth'];
function render(t, lang) {
  const a = t.about, byId = Object.fromEntries(WORKS.map((w) => [w.id, w]));
  $('#aBack').innerHTML = `<span class="bi">${ICON.back}</span>${esc(t.list.back)}`; $('#aBack').href = href('index.html');
  $('#aKick').textContent = a.kicker; $('#aH1').textContent = a.h1; $('#aLead').textContent = a.lead;
  const v = $('#aVid'), src = `assets/about/mjh-intro-${lang}.mp4`;
  if (v.dataset.l !== lang) { v.pause(); v.poster = `assets/about/mjh-intro-${lang}.webp`; v.src = src; v.preload = 'none'; v.dataset.l = lang; }
  v.setAttribute('aria-label', a.videoT);
  $('#aVidT').textContent = a.videoT; $('#aVidP').textContent = a.videoP;
  $('#aStoryT').textContent = a.storyT; $('#aText').innerHTML = a.p.map((x) => `<p>${esc(x)}</p>`).join('');
  $('#aValT').textContent = a.valuesT;
  $('#aVals').innerHTML = a.values.map(([h, p], i) => `<li class="rv" style="--d:${i * .06}s"><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('');
  $('#aServT').textContent = a.servT; $('#aChips').innerHTML = a.chips.map((x) => `<span>${esc(x)}</span>`).join('');
  $('#aLeadT').textContent = a.leadT; $('#aName').textContent = CONFIG.CREDIT; $('#aRole').textContent = a.role;
  $('#aWorkT').textContent = a.workT; $('#aWorks').innerHTML = PICKS.map((id, i) => workCard(byId[id], t, i)).join('');
  $('#aMore').innerHTML = `${esc(t.featured.more)}<span class="bi">${ICON.arrow}</span>`; $('#aMore').href = href('projects.html');
  const c = t.contact; $('#cKicker').textContent = c.kicker; $('#cH2').textContent = a.ctaT; $('#cLead').textContent = a.ctaP;
  const wu = waUrl(c.waMsg);
  $('#cBtns').innerHTML = (CONFIG.WA_NUMBER ? `<a class="btn btn-lg" href="${esc(wu)}" target="_blank" rel="noopener"><span class="bi ico-wa">${ICON.wa}</span>${esc(c.wa)}</a>` : '')
    + `<a class="btn btn-lg btn-line" href="${esc(CONFIG.INSTAGRAM)}" target="_blank" rel="noopener"><span class="bi">${ICON.ig}</span><span dir="ltr">${esc(CONFIG.INSTAGRAM_SHOW)}</span></a>`
    + `<a class="btn btn-lg btn-line" href="${esc(CONFIG.LINKEDIN)}" target="_blank" rel="noopener"><span class="bi">${ICON.li}</span>${esc(c.linkedin)}</a>`;
  $('#cTel').innerHTML = CONFIG.WA_NUMBER ? `<a dir="ltr" href="${esc(wu)}" target="_blank" rel="noopener">${esc(CONFIG.WA_SHOW)}</a>` : '';
}
shell({ active: 'about', render, title: (t) => t.about.title, desc: (t) => t.about.desc, hideFabAt: 'contact' });
