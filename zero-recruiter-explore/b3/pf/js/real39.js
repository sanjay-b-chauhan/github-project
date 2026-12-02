/* real18 (v68): for max21, the student's own view: her links sit in the top beside her level (Zero's read is hidden
   by css/max21.css), as pills of the same make as the level.
   real17 (v67): for max20. Zero's read, condensed: a one-line head, the summary clamped to three lines with Read
   more, the questions folded behind one row, the links as four slim one-line buttons.
   real16 (v66): for max19, Sirjan condensed. Few things show and the rest opens on request: a folded project group
   (Earlier builds), "See all" for tools, certificates and skills, all recommendations in a row moved with arrow
   buttons or the arrow keys, and in the popup her Result shows while Context and Action open on click.
   real15 (v65): for max18, the edited Sirjan. Projects sit in named groups (Reviewed on Zero, Her own builds) with no
   fold, the tool stack sits in named groups, and recommendations are one exact sentence each in a row of three with
   a link to the rest.
   real14 (v64): for max17 (Sirjan, every real source). Adds her LinkedIn headline under the name, link rows with their
   own second line, an Impact row, her recommendations, a source line on each project card (On Zero or Own build), a
   picture thumbnail for builds without video, and in the popup: her own builds open with their demo video or picture,
   her links, and her context, action and result.
   real13 (v62): for max15 (Sirjan, real data). A real project (p.pz) opens the same popup: its own recording in a
   player when there is one, else its number on a card in the sky's colours; every manager review on the record;
   tools as stored; deliverables marked private. Maya's projects (p.zp) open exactly as before.
   real12 (v61): for max14. No counts after the section labels or in the tabs. Awards carry a medal. In the popup the
   highlights live on the player (hover a dot for its frame and line), the deliverables take their place under the
   video as bigger file cards, and the right side ends on the Tool stack.
   real11 (v60): for max13. Skills are bullet lists in three columns (no pills); a job shows its role, company,
   dates and bullets only (no summary paragraph above the bullets).
   real10 (v59): for max12. Awards carry an icon that says what kind of award it is (an academic honour, leading a
   team, a win), not a blank document; skills sit in three columns (styled in css/max12.css).
   real9 (v58): for max11. In the popup the title, brief and review sit at the top and the tools and deliverables
   sit together at the bottom of the reading.
   real8 (v57): for max10. Languages are tiles with the language's own short name (En, Es) instead of bars; the popup
   keeps one height, a bigger video, and two highlights with a frame each.
   real7 (v56): for max9. The popup's left is a video player with quick highlights, its right uses the page's own type
   sizes, deliverables are small chips with an eye, and Previous and Next float under the popup.
   real6 (v55): for max8, Maya's real material. A project with a ZP record (p.zp) is drawn as the tool screen it was
   built in with her talking head (ZP.meet), the top carries a slow wall of those screens (R.wall), logos can be
   inline marks (x.html), the first six projects show and the rest fold, and a project opens Sanjay's b2 popup:
   the screen and the recording with what she said, then the title, her words, the review, tools, files,
   Previous and Next. No company line on it.
   real5 (v53): for max7. No current role pill on the top (only the level); experience shows its first two points as
   bullets and folds the rest under a quiet "See N more".
   real4 (v48): the live top is now soft drifting fields of colour (no lines, no marble), and the presentation
   picture is bigger. real3 (v47): Sanjay's notes on max.html. No rating chips on the projects, "Tool stack", the résumé and LinkedIn
   live in the right panel (and the island), a live moving gradient behind the top when the data asks for one
   (R.live), and the presentation keeps its picture at 16:9: on the left on a desktop, on top on a phone.
   The portfolio page for one candidate, from window.REAL (real2.html: Siri, the real learner; max.html: a dummy
   candidate with every kind of record a résumé or LinkedIn can hold). Slate 12 underneath: the top is their card in
   the finish of their level, Zero's read sits on the right on a desktop and in the island on phones.
   Sections appear only when the record has them: projects, skills, tools, experience, education, publications,
   certificates, awards, languages, volunteering. Long parts fold until asked for.
   A project opens its presentation: the recording big across the top, then the title, the brief (Read more),
   the deliverables and the tools as chips. No company branding on it. */
(function () {
  const Z = window.ZP, R = window.REAL, P = R.person, I = R.read, $ = id => document.getElementById(id), first = P.name.split(' ')[0];
  document.title = `${P.name} | zero portfolio`;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const svg = (s, d, w = 1.8, fill = 'none') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const down = s => svg(s, '<path d="M6 9l6 6 6-6"/>', 2.2), tick = s => svg(s, '<path d="M20 6L9 17l-5-5"/>', 3.2);
  const heart = s => svg(s, '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>', 2);
  const out = s => svg(s, '<path d="M7 17L17 7M9 7h8v8"/>', 1.8), pinI = s => svg(s, '<path d="M12 21s-6.5-5.4-6.5-11a6.5 6.5 0 0 1 13 0c0 5.6-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>', 1.7);
  const playI = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>`;
  const lock = s => svg(s, '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>', 1.7);
  const docI = s => svg(s, '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20V3.5zM14 3.5v4h4M10 12.5h5M10 16h5"/>', 1.6);
  const slideI = s => svg(s, '<rect x="3.5" y="5" width="17" height="11.5" rx="1.5"/><path d="M12 16.5V20M8.5 20h7"/>', 1.6);
  const sheetI = s => svg(s, '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.5h16M4 14.5h16M9.5 4v16"/>', 1.6);
  const dlI = s => svg(s, '<path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14"/>', 1.8);
  const xI = s => svg(s, '<path d="M6 6l12 12M18 6L6 18"/>', 2);
  const globeI = s => svg(s, '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>', 1.6);
  const linkI = { linkedin: 'logos/linkedin.svg', github: 'img/tools/github-mark.svg' };
  /* v72: Lucide 0.469.0 shapes for the owner's controls and the Zero badge */
  const plusI = s => svg(s, '<path d="M5 12h14M12 5v14"/>', 1.75), penI = s => svg(s, '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>', 1.75);
  const badgeI = s => svg(s, '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>', 2);
  const owner = !!R.owner, EMPTY = !!R.empty;
  /* an owner sees an add and an edit beside every section title; an empty section says what goes there */
  const editBtns = t => owner ? `<span class="pf-acts"><button class="pf-ib" type="button" aria-label="Add to ${t}" title="Add">${plusI(16)}</button>${EMPTY ? '' : `<button class="pf-ib" type="button" aria-label="Edit ${t}" title="Edit">${penI(15)}</button>`}</span>` : '';
  const emptyRow = t => `<button class="pf-add" type="button">${plusI(16)}<span>${t}</span></button>`;
  const logoOf = x => x.logo || (x.co ? `${R.coDir || 'img/real'}/co-${x.co}.png` : '');
  const tile = (src, cls = '') => src ? `<i class="sz-tile${cls}"><img src="${src}" alt="" loading="lazy"></i>` : `<i class="sz-tile${cls}">${docI(18)}</i>`;
  const L = P.level, LV = window.ZLV;
  const lt = x => x.html ? `<i class="sz-tile rl-lgt">${x.html}</i>` : tile(logoOf(x));

  /* ---------- the parts ---------- */
  const pr = R.projects, byId = Object.fromEntries(pr.map(p => [p.id, p]));
  const order = (R.order || pr.map(p => p.id)).map(k => byId[k]);
  const feat = pr.find(p => p.video) || order[0] || null;
  const chips = R.toolGroups ? R.toolGroups.flatMap(g => g.items) : (R.toolChips || []);

  const tabs = [];
  const sec = (title, body, n, tab = '') => `<section class="sz-sec"${tab ? ` id="s-${tabs.push([tab, n])}"` : ''}><div class="sz-h"><h2>${title}</h2>${editBtns(title)}</div>${body}</section>`;
  const thumb = (p, i = 9) => p.shot ? `<div class="rl-shot rl-pic${p.shot.fit === 'contain' ? ' rl-fit' : ''}"><img src="${p.shot.thumb}" alt="${esc(p.title)}" loading="lazy"></div>` : p.zp ? `<div class="rl-meet">${Z.meet(p.zp, { bare: true, thumb: true, eager: i < 3 })}</div>` : p.video
    ? `<div class="rl-shot"><img src="${p.video.thumb}" alt="${esc(p.title)}, the presentation" loading="lazy"><i class="rl-play">${playI(14)}</i><em class="rl-dur">${p.video.dur}</em></div>`
    : R.screens && R.screens[p.id] ? `<div class="rl-shot rl-scr"><img src="${R.screens[p.id][1]}" alt="${esc(p.title)}, her presentation screen" loading="lazy">${p.privateVideo ? `<em class="rl-lockt">${p.privateVideo.label} · ${p.privateVideo.dur}</em>` : ''}</div>`
    : p.big ? `<div class="rl-shot rl-num" style="${p.tint ? `--tint:${p.tint}` : ''}"><b>${p.big}</b><span>${p.bigL}</span>${p.privateVideo ? `<em class="rl-lockt">${p.privateVideo.label} · ${p.privateVideo.dur}</em>` : ''}</div>`
    : `<div class="rl-shot rl-num rl-zero"><img src="${logoOf(p)}" alt=""><span>${esc(p.title.trim())}</span></div>`;
  const card = p => `<article class="sz-card" data-p="${p.id}" tabindex="0" role="button" aria-label="Open ${esc(p.title)}">
      <div class="sz-thumb rl-thumb">${thumb(p)}</div>
      <div class="sz-ct"><div class="sz-t"><h3>${esc(p.title.trim())}${onZero(p) ? ZB : ''}</h3></div><p>${rflat(p.brief)}</p>
        <div class="rl-foot"><div class="sz-chips">${(p.tools || []).filter(t => t.logo || t.html).slice(0, 4).map(t => `<span class="sz-chip">${t.html ? t.html : `<img class="rl-lg" src="${t.logo}" alt="">`}${esc(t.n)}</span>`).join('')}</div>${p.src && !onZero(p) ? `<span class="rl-src">${esc(p.src)}</span>` : ''}</div></div>
    </article>`;
  function onZero(p) { return (R.onZero || []).includes(p.id); }
  /* v76: the Verified: Built on Zero badge, the same on a card and in its popup */
  const ZB = `<span class="pf-zb" tabindex="0" aria-label="Verified: Built on Zero"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" fill="currentColor"/><path d="m9 12 2 2 4-4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="pf-tip" role="tooltip">Verified: Built on Zero</span></span>`;
  const foldL = id => `<button class="rl-foldl" type="button" data-fold="${id}" aria-expanded="false"><span class="m-c">See more</span><span class="m-o">See less</span></button>`;
  const toolChip = t => `<span class="sz-pill" title="${esc(t.n)}">${t.html ? t.html : t.logo ? `<img class="rl-lg" src="${t.logo}" alt="">` : ''}<span>${esc(t.n)}</span></span>`;

  /* the first two points are shown as bullets; the rest stay in the same list, hidden, and one quiet button under
     the whole list shows them ("See N more") or folds them again ("Show less") */
  /* v72: the points show two lines and end in an ellipsis; See more opens them all (the button only shows when more is there) */
  /* v85: text people write: **bold**, and lines starting with • or - (a bullet) or 1. (a number) become lists */
  const MK = /^\s*(?:[•\-*]|\d+[.)])\s+/;
  const ri = t => esc(String(t || '')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const rflat = t => ri(String(t || '').split('\n').map(x => x.replace(MK, '').trim()).filter(Boolean).join(' '));
  const rt = t => { const out = []; let list = null; String(t || '').split('\n').forEach(raw => { const line = raw.trim(); if (!line) { list = null; return; }
      const m = /^(?:([•\-*])|(\d+)[.)])\s+(.*)$/.exec(line), kind = m ? (m[2] ? 'ol' : 'ul') : null;
      if (kind) { if (!list || list.kind !== kind) { list = { kind, items: [] }; out.push(list); } list.items.push(m[3]); } else { list = null; out.push(line); } });
    return out.map(x => typeof x === 'string' ? `<p>${ri(x)}</p>` : `<${x.kind} class="rt-${x.kind}">${x.items.map(i => `<li>${ri(i)}</li>`).join('')}</${x.kind}>`).join(''); };
  const pts = (n, items) => !items || !items.length ? '' : `<ul class="rl-ev pf-cl">${items.map(t => `<li>${ri(t)}</li>`).join('')}</ul><button class="rl-more pf-more" type="button" aria-expanded="false"><span class="m-c">See more</span><span class="m-o">See less</span></button>`;
  const clampAll = () => document.querySelectorAll('.pf-cl, .rv-tl').forEach(ul => { if (ul.classList.contains('open')) return; const b = ul.nextElementSibling; if (b) b.hidden = ul.scrollHeight <= ul.clientHeight + 2; });
  setTimeout(clampAll, 0); addEventListener('resize', clampAll); document.addEventListener('zp:tune', clampAll);
  document.addEventListener('click', e => { const b = e.target.closest('.rl-more'); if (!b) return; const ul = b.previousElementSibling, on = !ul.classList.contains('open'); ul.classList.toggle('open', on); b.setAttribute('aria-expanded', on); });
  document.addEventListener('click', e => { const b = e.target.closest('.si-more'); if (!b) return; const on = document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open'); b.setAttribute('aria-expanded', on); });
  /* folds: a button opens the hidden part it names and swaps its own words */
  document.addEventListener('click', e => { const b = e.target.closest('[data-fold]'); if (!b) return; const on = document.getElementById(b.dataset.fold).classList.toggle('open'); b.setAttribute('aria-expanded', on); });
  /* the recommendation row: arrow buttons or the arrow keys move it one card at a time; the ends dim their arrow */
  const carStep = (vp, d) => { const c = vp.querySelector('.rl-rq'); if (!c) return; vp.scrollBy({ left: d * (c.offsetWidth + 14), behavior: 'smooth' }); };
  const carEnds = vp => { const nav = vp.parentElement.querySelectorAll('.rl-carb'); nav[0].disabled = vp.scrollLeft < 4; nav[1].disabled = vp.scrollLeft > vp.scrollWidth - vp.clientWidth - 4; };
  document.addEventListener('click', e => { const b = e.target.closest('[data-car]'); if (b) return carStep(b.closest('.rl-car').querySelector('.rl-car-vp'), +b.dataset.car);
    const m = e.target.closest('.rl-rqm'); if (m) { const on = m.closest('.rl-rq').classList.toggle('open'); m.setAttribute('aria-expanded', on); } });
  document.addEventListener('keydown', e => { const vp = e.target.closest && e.target.closest('.rl-car-vp'); if (!vp || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return; e.preventDefault(); carStep(vp, e.key === 'ArrowRight' ? 1 : -1); });
  setTimeout(() => document.querySelectorAll('.rl-car-vp').forEach(vp => { carEnds(vp); vp.addEventListener('scroll', () => carEnds(vp), { passive: true }); }), 0);
  /* a recommendation shows five lines and opens on Read more; the button only shows when there is more to read */
  document.addEventListener('click', e => { const b = e.target.closest('.rl-recm'); if (!b) return; const on = b.closest('.rl-rec').classList.toggle('open'); b.setAttribute('aria-expanded', on); });
  setTimeout(() => document.querySelectorAll('.rl-rec').forEach(r => { const t = r.querySelector('.rl-rec-t'); if (t.scrollHeight <= t.clientHeight + 2) r.querySelector('.rl-recm').hidden = true; }), 0);
  const job = (w, i = 0, k = 'work') => `<div class="sz-item rl-job" data-k="${k}:${i}">${lt(w)}<div><b>${esc(w.role)}</b><span class="sz-role">${esc(w.org)}</span><span class="sz-meta">${[w.type, w.when, w.where].filter(Boolean).join(' · ')}</span>
      ${pts(0, w.points)}
      ${w.tags && w.tags.length ? `<div class="rl-tags">${w.tags.map(t => `<span class="sz-chip">${esc(t)}</span>`).join('')}</div>` : ''}</div></div>`;
  const school = (s, i = 0) => `<div class="sz-item rl-job" data-k="school:${i}">${lt(s)}<div><b>${esc(s.degree)}</b><span class="sz-role">${esc(s.org)}</span><span class="sz-meta">${[s.when, s.where, s.note, s.gpa ? `GPA ${s.gpa}` : ''].filter(Boolean).join(' · ')}</span>${pts(0, s.courses, 'courses')}</div></div>`;
  const cert = (c, i = 0) => `<${c.url ? `a href="${c.url}" target="_blank" rel="noopener"` : 'div'} class="sz-cred rl-cert" data-k="cert:${i}">${lt(c)}<div><b>${esc(c.title)}</b><span>${[c.by, c.when].filter(Boolean).join(' · ')}</span></div></${c.url ? 'a' : 'div'}>`;
  /* a paper: the year on the left, the title opens the paper (or a search for it) in a new tab, her own name stands out among the authors */
  const pub = p => { const href = p.url || 'https://scholar.google.com/scholar?q=' + encodeURIComponent(p.title), me = P.name;
    const authors = esc(p.authors).split(', ').map(a => a === me ? `<b>${a}</b>` : a).join(', ');
    return `<a class="rl-pub2" href="${href}" target="_blank" rel="noopener"><span class="rl-yr">${p.when}</span><span class="rl-pm2"><span class="rl-pt">${esc(p.title)}${out(14)}</span><span class="rl-pv">${esc(p.venue)}</span><span class="rl-pa">${authors}</span>${p.note ? `<span class="rl-pn">${esc(p.note)}</span>` : ''}</span></a>`; };
  /* awards: a small gold medal on a ribbon in the sky's navy and steel blue, the same object for every award */
  let awN = 0;
  const medal = () => { const g = `aw${awN++}`; return `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F5DFA6"/><stop offset=".55" stop-color="#D9B166"/><stop offset="1" stop-color="#A57B31"/></linearGradient></defs>
    <path d="M9.5 2.5h5.2l3.4 9.6h-5.2z" fill="#163b5c"/><path d="M22.5 2.5h-5.2l-3.4 9.6h5.2z" fill="#2d658e"/>
    <circle cx="16" cy="20.5" r="9" fill="url(#${g})"/><circle cx="16" cy="20.5" r="6.7" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".9"/>
    <path d="M16 16.3l1.25 2.55 2.8.4-2.03 1.98.48 2.79L16 22.7l-2.5 1.32.48-2.79-2.03-1.98 2.8-.4z" fill="#fff" fill-opacity=".92"/></svg>`; };
  const awTile = a => `<i class="sz-tile rl-aw rl-medal" title="${esc(a.title)}">${medal()}</i>`;
  /* v79: an award can carry its own logo and a credential link, like a certificate */
  const award = (a, i = 0) => `<${a.url ? `a href="${a.url}" target="_blank" rel="noopener"` : 'div'} class="sz-cred" data-k="award:${i}">${a.html || a.logo ? lt(a) : awTile(a)}<div><b>${esc(a.title)}</b><span>${[a.by, a.when].filter(Boolean).join(' · ')}</span>${a.note ? `<p class="rl-anote">${esc(a.note)}</p>` : ''}</div></${a.url ? 'a' : 'div'}>`;

  /* how well, on a five step scale */
  /* each language by its own short name, written the way its speakers write it */
  const langCode = n => ({ english: ['En', 'en'], spanish: ['Es', 'es'], french: ['Fr', 'fr'], german: ['De', 'de'], italian: ['It', 'it'], portuguese: ['Pt', 'pt'], dutch: ['Nl', 'nl'], hindi: ['हि', 'hi'], punjabi: ['ਪੰ', 'pa'], marathi: ['म', 'mr'], gujarati: ['ગુ', 'gu'], arabic: ['ع', 'ar'], mandarin: ['中', 'zh'], chinese: ['中', 'zh'], japanese: ['日', 'ja'], korean: ['한', 'ko'], bengali: ['বা', 'bn'], tamil: ['த', 'ta'], telugu: ['తె', 'te'], urdu: ['ار', 'ur'], malayalam: ['മ', 'ml'], kannada: ['ಕ', 'kn'], nepali: ['ने', 'ne'], russian: ['Ру', 'ru'], ukrainian: ['Ук', 'uk'], greek: ['Ελ', 'el'], hebrew: ['עב', 'he'], persian: ['فا', 'fa'], turkish: ['Tr', 'tr'], polish: ['Pl', 'pl'], swedish: ['Sv', 'sv'], norwegian: ['No', 'no'], danish: ['Da', 'da'], finnish: ['Fi', 'fi'], czech: ['Cs', 'cs'], romanian: ['Ro', 'ro'], hungarian: ['Hu', 'hu'], vietnamese: ['Vi', 'vi'], thai: ['ไท', 'th'], indonesian: ['Id', 'id'], malay: ['Ms', 'ms'], filipino: ['Fil', 'fil'], swahili: ['Sw', 'sw'], cantonese: ['粵', 'yue'], sinhala: ['සි', 'si'] })[String(n).toLowerCase()] || [String(n).slice(0, 2), 'en'];
  const langLv = t => ({ native: 5, bilingual: 5, fluent: 5, professional: 4, 'full professional': 4, 'working': 3, 'limited working': 3, conversational: 3, elementary: 2, basic: 1 })[String(t).toLowerCase().replace(/[.,].*$/, '').trim()] || 3;
  const sgroup = (g, i = 0) => `<div data-k="skill:${i}"><h4>${esc(g.g)}</h4><ul class="rl-skl">${g.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  const skShow = R.skillShow || (R.skills || []).length;
  const skillsBody = R.skills ? `<div class="rl-sgroups">${R.skills.slice(0, skShow).map((g, i) => sgroup(g, i)).join('')}</div>${R.skills.length > skShow ? `<div class="rl-sgroups rl-fold" id="skx">${R.skills.slice(skShow).map((g, i) => sgroup(g, i + skShow)).join('')}</div>${foldL('skx', 'See all skills', 'Show fewer skills')}` : ''}` : '';
  R.pubs && R.pubs.sort((a, b) => (+b.when || 0) - (+a.when || 0));
  const SHOW = R.projShow || 6, firstP = order.slice(0, SHOW), restP = order.slice(SHOW);
  const impact = R.impact ? sec('Impact', `<div class="rl-impact">${R.impact.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`) : '';
  const recq = r => `<article class="rl-rec"><header>${tile(`${R.coDir || 'img/real'}/co-${r.co}.png`)}<div><b>${esc(r.by)}</b><span>${esc(r.head)}</span><em>${esc(r.rel)}</em></div></header><div class="rl-rec-t">${r.text.map(t => `<p>${esc(t)}</p>`).join('')}</div><button class="rl-recm" type="button" aria-expanded="false"><span class="m-c">See more</span><span class="m-o">See less</span></button></article>`;
  const projBody = R.projGroups ? `<div class="rl-pgroups">${R.projGroups.map(([g, ids, fold], gi) => { const body = `<div class="rl-pg${fold ? ' rl-fold' : ''}" id="pg${gi}"><h4>${esc(g)}</h4><div class="sz-cards">${ids.map(id => card(byId[id])).join('')}</div></div>`; return fold ? `${body}<button class="sz-more rl-pgb" type="button" data-fold="pg${gi}" aria-expanded="false"><span class="m-c">See ${ids.length} ${esc(g.toLowerCase())}</span><span class="m-o">Hide ${esc(g.toLowerCase())}</span>${down(15)}</button>` : body; }).join('')}</div>` : null;
  const recList = R.recs ? (R.recOrder ? R.recOrder.map(n => R.recs.find(r => r.by === n)) : R.recs) : [];
  const sections = `${impact}${EMPTY ? sec('Projects', `<div class="pf-pempty">${emptyRow('Add a project')}<p>Projects you finish on Zero show up here by themselves.</p></div>`, 0, 'Projects') : ''}${projBody ? sec('Projects', projBody, pr.length, 'Projects') : ''}${projBody || EMPTY ? '' : sec('Projects', `<div class="sz-cards">${firstP.map(card).join('')}${restP.length ? `<div class="sz-rest" id="rest">${restP.map(card).join('')}</div>` : ''}</div>${restP.length ? `<div class="rv-allp"><button class="rv-allb" id="more-p" type="button" aria-expanded="false"><span>See all projects</span>${down(14)}</button></div>` : ''}`, pr.length, 'Projects')}
    ${R.skills ? sec('Skills', skillsBody, R.skills.reduce((a, g) => a + g.items.length, 0), 'Skills') : ''}
    ${chips.length ? sec('Tools', `<div class="sz-tools rv-tl" id="tlx">${chips.map(toolChip).join('')}</div>${foldL('tlx')}`, chips.length, 'Tools') : EMPTY ? sec('Tools', emptyRow('Add the tools you use'), 0, 'Tools') : ''}
    ${sec('Experience', (R.work || []).length ? `<div class="sz-rows">${R.work.map((w, i) => job(w, i)).join('')}</div>` : emptyRow('Add a job'), (R.work || []).length, 'Experience')}
    ${sec('Education', (R.school || []).length ? `<div class="sz-rows">${R.school.map((x, i) => school(x, i)).join('')}</div>` : emptyRow('Add a school'), (R.school || []).length, 'Education')}
    ${R.pubs ? sec('Publications', `<div class="sz-rows">${R.pubs.map(pub).join('')}</div>`, R.pubs.length, 'Publications') : ''}
    ${R.certs || R.awards ? sec('Achievements', `<div class="rv-ach">${R.certs ? `<div class="rv-achc"><h4 class="pf-gh">Certificates</h4>${R.certShow && R.certs.length > R.certShow ? `<div class="sz-two sz-one rl-xwrap" id="cex">${R.certs.map((c, i) => i < R.certShow ? cert(c, i) : cert(c, i).replace('class="sz-cred rl-cert"', 'class="sz-cred rl-cert rl-xh"')).join('')}</div>${foldL('cex')}` : `<div class="sz-two sz-one">${R.certs.map((c, i) => cert(c, i)).join('')}</div>`}</div>` : ''}${R.awards ? `<div class="rv-achc"><h4 class="pf-gh">Awards</h4><div class="sz-two sz-one">${R.awards.map((a, i) => award(a, i)).join('')}</div></div>` : ''}</div>`, (R.certs || []).length + (R.awards || []).length, 'Achievements') : EMPTY ? sec('Achievements', emptyRow('Add a certificate or award'), 0, 'Achievements') : ''}
    ${EMPTY ? sec('Languages', emptyRow('Add a language'), 0, 'Languages') : ''}${R.langs ? sec('Languages', `<div class="rl-langs3">${R.langs.map((l, li) => `<div data-k="lang:${li}"><i class="sz-tile rl-lang" lang="${langCode(l[0])[1]}">${langCode(l[0])[0]}</i><span><b>${esc(l[0])}</b><em>${esc(l[1])}</em></span></div>`).join('')}</div>`, R.langs.length, 'Languages') : ''}
    ${R.volunteer ? sec('Volunteering', `<div class="sz-rows">${R.volunteer.map((w, i) => job(w, i, 'vol')).join('')}</div>`, R.volunteer.length, 'Volunteering') : ''}
    ${EMPTY ? sec('Recommendations', emptyRow('Ask someone for a recommendation'), 0, 'Recommendations') : ''}${R.recs ? sec('Recommendations', `<div class="rl-car"><div class="rl-car-nav"><button class="rl-carb" type="button" data-car="-1" aria-label="Previous recommendation">${svg(15, '<path d="M15 18l-6-6 6-6"/>', 2)}</button><button class="rl-carb" type="button" data-car="1" aria-label="Next recommendation">${svg(15, '<path d="M9 18l6-6-6-6"/>', 2)}</button></div>
      <div class="rl-car-vp" tabindex="0" aria-label="Recommendations. Use the arrow keys to move.">${recList.map((r, ri) => `<figure class="rl-rq" data-k="rec:${ri}"><blockquote>${r.text ? esc(r.text.join(' ')) : `“${esc(r.quote)}”`}</blockquote>${r.text ? `<div class="rl-rq-full">${r.text.map(t => `<p>${esc(t)}</p>`).join('')}</div><button class="rl-rqm" type="button" aria-expanded="false"><span class="m-c">See more</span><span class="m-o">See less</span></button>` : ''}<figcaption>${tile(`${R.coDir || 'img/real'}/co-${r.co}.png`)}<span><b>${esc(r.by)}</b><em>${esc(r.rel)}</em></span></figcaption></figure>`).join('')}</div></div>`, R.recs.length, 'Recommendations') : ''}`;

  /* ---------- Zero's read ---------- */
  const sig = s => `<details class="rl-sig ${s[0]}"><summary><i>${s[0] === 'yes' ? tick(8) : ''}</i><span>${esc(s[1])}</span></summary><p>${esc(s[2])}</p></details>`;
  const probe = q => `<details class="rl-probe"><summary><span>${esc(q[0])}</span></summary><p>${esc(q[1])}</p></details>`;
  /* the résumé and LinkedIn sit with the read, where a recruiter decides */
  const docs = (P.resume || (P.links || []).length) ? `<div class="rl-docs">${P.resume ? `<a class="rl-doc" href="${P.resume}" download>${docI(16)}<span><b>Résumé</b><em>PDF</em></span>${dlI(15)}</a>` : ''}${(P.links || []).map(([label, url, kind, sub]) => `<a class="rl-doc" href="${url}" target="_blank" rel="noopener">${linkI[kind] ? `<img src="${linkI[kind]}" alt="">` : kind === 'resume' ? docI(16) : globeI(16)}<span><b>${esc(label)}</b><em>${esc(sub || 'Profile')}</em></span>${out(14)}</a>`).join('')}</div>` : '';
  const note = `Written by Zero from ${first}’s projects, recordings and reviews. A reading aid, not a hiring decision.`;
  const docsC = (P.links || []).length ? `<div class="rl-docsc">${(P.links || []).map(([label, url, kind]) => `<a class="rl-docc" href="${url}" target="_blank" rel="noopener">${linkI[kind] ? `<img src="${linkI[kind]}" alt="">` : kind === 'resume' ? docI(15) : globeI(15)}<span>${esc(label)}</span></a>`).join('')}</div>` : '';
  const qs = !I ? '' : `<details class="si-dd"><summary><span>Before you talk to ${first}</span><em>${I.probe.length}</em>${down(13)}</summary><ol class="si-first rl-probes">${I.probe.map(q => `<li>${probe(q)}</li>`).join('')}</ol></details>`;
  const sideRead = !I ? '' : `<aside class="sz-side" id="side" aria-label="Zero’s read">
      <div class="si-fit">
        <div class="si-h si-h1"><i class="sz-tile"><i class="zm"></i></i><div><b>${I.role ? esc(I.role) : 'Zero’s read'}</b>${I.co ? `<span>${esc(I.co)}</span>` : ''}</div><span class="si-tag">Zero insight</span></div>
        <div class="si-b"><h2 class="si-verdict">${I.rating}</h2><p class="si-sum si-clamp" id="si-sum">${esc(I.summary)}</p><button class="si-more" type="button" aria-expanded="false" aria-controls="si-sum"><span class="m-c">Read more</span><span class="m-o">Show less</span></button>
          <div class="si-list rl-sigs">${I.signals.map(sig).join('')}</div>
          ${qs}${docsC}</div>
        <div class="si-f"><button class="sz-btn sz-ghost js-short" aria-pressed="false">${heart(15)}<span>Shortlist</span></button><button class="sz-btn" data-intro="Request intro">Request intro</button></div>
      </div><p class="si-note">${note}</p></aside>`;
  const isle = !I ? '' : `<div class="sz-isle" id="isle" role="region" aria-label="Zero’s read">
      <div class="sz-isle-row"><button class="sz-why" id="why" aria-expanded="false" aria-controls="fold"><span class="sz-fitpill${I.tone ? ' ' + I.tone : ''}">${I.rating}</span>${down(15)}</button>
        <div class="sz-acts"><button class="sz-btn sz-ghost js-short" aria-pressed="false" aria-label="Shortlist">${heart(15)}<span>Shortlist</span></button><button class="sz-btn" data-intro="Request intro">Request intro</button></div></div>
      <div class="sz-fold" id="fold"><div><div class="sz-fold-in"><p class="sz-sum">${esc(I.summary)}</p>
        <h3 class="sz-k">What Zero is seeing</h3><div class="si-list rl-sigs">${I.signals.map(sig).join('')}</div>
        <h3 class="sz-k">Before you talk to ${first}</h3><ol class="si-first rl-probes">${I.probe.map(q => `<li>${probe(q)}</li>`).join('')}</ol>${docs}<p class="sz-note">${note}</p></div></div></div></div>`;

  /* ---------- v72: the portfolio inside the portal. The portal's top bar, then two columns: the portfolio, and the
     student's To-dos as their own section beside it (never floating). The profile is LinkedIn-like: a short dark band,
     the white card over it, the face, the name, where they are, the level on its own, the bio, links as plain words,
     and a small video that grows in place and plays. ---------- */
  const face = P.photo ? `<img src="${P.photo}" alt="${esc(P.name)}">` : `<i class="rl-av" role="img" aria-label="${esc(P.name)}, no photo on file">${P.name[0]}</i>`;
  /* v74: links keep their words, each with a small mark: LinkedIn's logo, a globe for the website, a page for the
     résumé, GitHub's mark kept as small as it reads */
  /* v78: a recommendation shows its own letter, cut at four lines with an ellipsis; See more sits right under it */
  /* v77: a mark for every kind of link (simple-icons for the brands, Lucide for the rest) */
  const BRAND = { linkedin: 'linkedin', github: 'github', x: 'x', instagram: 'instagram', behance: 'behance', dribbble: 'dribbble', youtube: 'youtube', medium: 'medium', substack: 'substack' };
  const linkMark = kind => BRAND[kind] ? `<img class="rv-lm" src="img/tools/si-${BRAND[kind]}.svg" alt="">` : kind === 'resume' ? svg(13, '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/>', 1.75) : svg(13, '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>', 1.75);
  const links = (P.links || []).length ? `<nav class="pf-links" aria-label="Links">${P.links.map(([label, url, kind]) => `<a href="${url}" target="_blank" rel="noopener">${linkMark(kind)}<span>${esc(label)}</span></a>`).join('<i class="pf-sep" aria-hidden="true"></i>')}</nav>` : '';
  const vid = feat && feat.video;
  const lvl = '';
  /* the photo: a green ring and a play mark; a click grows the circle and her presentation plays inside it, the ring
     running round as it plays. Her face sits in the recording's corner for the first part and fills it after, so the
     circle follows her face (R.camAt: the second the recording switches). */
  const avatar = `<div class="av${vid ? ' av-has' : ''}" id="av">
      <button class="av-b" id="av-b" type="button"${vid ? ` aria-label="Play ${esc(first)}’s presentation, ${vid.dur}"` : ' tabindex="-1" aria-hidden="true"'}>
        <span class="av-c">${P.photo ? `<img class="av-img" src="${P.photo}" alt="${esc(P.name)}">` : `<i class="rl-av" role="img" aria-label="${esc(P.name)}, no photo on file">${P.name[0]}</i>`}${vid ? `<video class="av-vid" id="av-vid" src="${vid.src}" preload="none" playsinline></video>` : ''}</span>
        ${vid ? `<svg class="av-ring" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="av-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--c-ring-a,#8ef0b4)"/><stop offset="1" style="stop-color:var(--c-ring-b,#1fb45a)"/></linearGradient></defs><circle class="av-tr" cx="50" cy="50" r="48.6"/><circle class="av-pr" id="av-pr" cx="50" cy="50" r="48.6"/></svg><i class="av-play" aria-hidden="true">${playI(12)}</i><i class="av-pause" aria-hidden="true">${svg(12, '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>', 0, 'currentColor')}</i>` : ''}
      </button>
      ${vid ? `<button class="av-x" id="av-x" type="button" aria-label="Stop the presentation">${xI(12)}</button><em class="av-time" id="av-time" aria-hidden="true"></em>` : ''}
    </div>`;
  /* v86: no star in the project popup (featuring lives in the edit view).
  /* v85: the level sits on a small solid plate (the badge, then Level 1 and its tier name); the banner is the badge's
     brushed metal, darkest behind it. */
  /* ---------- v84: the portfolio back inside the portal (the founders liked max25's job portal layout) ----------
     The profile is a white card under a banner that is the level badge's own extension: the badge sits big on the
     banner's right with its number, and the banner takes the badge's colours, its darkest tone behind the badge fading
     lighter away from it (Trackmania's rank plates). Under the photo: the name, a tagline, where she is, the bio, her
     links, and her featured project on the right. Her own view adds Edit profile and Share, and the Getting started
     list beside the portfolio. A public view (R.publicView) shows the portfolio alone. */
  /* v86: the banner for any level and any badge set (R.badgeSet: cur, pf1 shape ladder, tint and lining card ladders,
     v87: sans inlay and jewelry enamel). v87: the banner is drawn by tunnel87.js from data-lv; the tier name is gone. */
  const BSET = { cur: n => `img/badges-ink/n${n}.webp`, pf1: n => `img/badges-pf1/n${n}.webp`, tint: n => `img/badges-tint/n${n}.webp`, lining: n => `img/badges-lining/n${n}.webp`, sans: n => `img/badges-sans/n${n}.webp`, jewel: n => `img/badges-jewel/n${n}.webp` };
  const bandHTML = (n, set) => { const f = (LV && LV[n]) || ['', '#0c0d10', '#3b4048', '#a3adba', '#1a2433'];
    /* v91 (the founder): one simple gradient matched to the badge, no effects; just the badge and "Level N" when you
       hover or focus it. v92: the number reads because the badge's own engraved number is filled with its enamel
       (img/badges-ink), not a second number laid on top */
    return `<div class="pf-band pf-b91 pf-lv${n}" id="pf-band" style="--ba:${f[1]};--bb:${f[2]};--bc:${f[3]};--bd:${f[4]}">${n ? `<div class="pf-rank" tabindex="0" aria-label="Level ${n}"><span class="pf-rtip" aria-hidden="true">Level ${n}</span><span class="pf-bdg"><img src="${(BSET[set] || BSET.cur)(n)}" alt=""></span></div>` : ''}</div>`; };
  const band = bandHTML(L, R.badgeSet || 'cur');
  const shotOf = p => p.shot ? p.shot.thumb : p.video ? p.video.thumb : R.screens && R.screens[p.id] ? R.screens[p.id][1] : logoOf(p);
  const fp = R.featured === 'none' ? null : byId[R.featured] || pr.find(p => p.video) || order[0] || null;
  const featTile = fp ? `<button class="pf-vt pf-feat" id="pf-feat" type="button" data-feat="${fp.id}" data-p="${fp.id}" aria-label="Open your featured project, ${esc(fp.title)}"><span class="pf-vt-i"><img src="${shotOf(fp)}" alt="">${fp.video ? `<i class="pf-vt-p">${playI(13)}</i><em>${fp.video.dur}</em>` : ''}</span><span class="pf-vt-l">Featured project</span><span class="pf-vt-t">${esc(fp.title.trim())}</span></button>` : '';
  const ownerActs = R.me && !R.publicView ? `<div class="pf-oacts"><button class="zj-sec zj-sm" type="button" data-prof>${penI(14)}Edit profile</button><button class="zj-key zj-sm" type="button" data-share>${svg(14, '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>', 1.75)}Share</button></div>` : '';
  const head = `<section class="pf-head" id="hero">
      ${band}
      <div class="pf-hb">
        <div class="pf-row1">${avatar}${ownerActs}</div>
        <div class="pf-row2">
          <div class="pf-id">
            <header class="sz-head pf-headl"><div class="sz-who"><h1 class="pf-name">${esc(P.name)}</h1>${P.tagline ? `<p class="pf-tag">${esc(P.tagline)}</p>` : ''}<p class="sz-loc pf-loc">${pinI(13)}${esc(P.place)}</p></div></header>
            <div class="rl-bio" id="bio"><div class="rl-bio-in">${(P.bio || []).map(b => rt(b)).join('')}</div></div>
            <button class="rl-readmore" id="bio-more" type="button" hidden>See more</button>
            ${links}
          </div>
          ${featTile}
        </div>
      </div>
    </section>`;
  const ptab = (t, on) => `<button type="button"${on ? ' class="zj-on"' : ''}>${t}</button>`;
  const portalTop = `<header class="zj-top pf-top">
      <div class="zj-top-l">${window.zj ? zj.logoMark() : ''}<div class="zj-mode"><button type="button">Learn</button><button type="button" class="zj-on">Jobs</button></div></div>
      <nav class="zj-tabs" aria-label="Main">${ptab('For you')}${ptab('Jobs')}${ptab('Inbox')}${ptab('Portfolio', true)}</nav>
      <div class="zj-top-r"><span class="zj-who"><span>${esc(first)}</span><span class="zj-av">${P.photo ? `<img src="${P.photo}" alt="">` : ''}</span></span></div>
    </header>`;
  const publicTop = `<header class="zj-top pf-top pf-ptop"><div class="zj-top-l">${window.zj ? zj.logoMark() : ''}<span class="pf-pon">Portfolio</span></div><span></span><div class="zj-top-r"><a class="zj-sec zj-sm" href="https://learnwithzero.com" target="_blank" rel="noopener">Join Zero</a></div></header>`;
  $('app').innerHTML = `<div class="zj zj-app pf-app${R.publicView ? ' pf-public' : ''}"><div class="zj-stage"><div class="zj-sheet">
    ${R.publicView ? publicTop : portalTop}
    <main class="zj-body" id="pf-scroll"><div class="pf-grid${R.publicView ? ' pf-solo' : ''}">
      <div class="sz-main pf-main">
        ${head}
        <nav class="sz-tabs" id="tabs" aria-label="Sections">${tabs.map((t, i) => `<button type="button" data-s="s-${i + 1}" aria-current="${!i}">${t[0]}</button>`).join('')}<i class="sz-ind" id="ind"></i></nav>
        ${sections}
        <small class="rl-stamp">${R.stamp}</small>
      </div>
      ${R.publicView ? '' : '<aside class="pf-side" id="pf-side" aria-label="Getting started"></aside>'}
    </div></main>
  </div></div></div>
  ${I ? `<div hidden>${isle}${sideRead}</div>` : ''}`;
  /* the featured project opens its popup like its card (it carries data-p) */

  /* the photo's player: click plays (the circle grows), click again pauses, the x stops and folds it back */
  const av = $('av'), avv = $('av-vid'), avpr = $('av-pr');
  if (av && avv) { const camAt = R.camAt || 0;
    /* v79: the ring keeps one line width at any size, so it is drawn in screen pixels: its length is measured from the
       circle's real size every frame, and it counts down: full when the video starts, running backwards to nothing as it ends. The time left sits on the ring. */
    const ringEl = av.querySelector('.av-ring'), tEl = $('av-time'), mm = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    /* v80: the photo plays three minutes at most (R.pvMax); a longer recording plays its first three */
    const MAX = R.pvMax || 180;
    const ring = () => { const L = Math.PI * 0.972 * ringEl.getBoundingClientRect().width, d = Math.min(avv.duration || 0, MAX), f = d ? Math.min(1, avv.currentTime / d) : 0;
      avpr.style.strokeDasharray = `${L} ${L}`; avpr.style.strokeDashoffset = L * f; if (tEl) tEl.textContent = d ? `${mm(Math.max(0, d - avv.currentTime))} left` : ''; };
    let raf = 0; const loop = () => { if (avv.currentTime >= MAX) return stop(); ring(); if (camAt) av.classList.toggle('av-full', avv.currentTime >= camAt); raf = av.classList.contains('big') ? requestAnimationFrame(loop) : 0; };
    const tick = () => { if (!raf) loop(); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; avv.pause(); avv.currentTime = 0; av.classList.remove('big', 'playing', 'paused', 'live', 'av-full'); avpr.style.strokeDasharray = '0 99999'; if (tEl) tEl.textContent = ''; };
    /* a click anywhere else puts the photo back */
    document.addEventListener('click', e => { if (av.classList.contains('big') && !av.contains(e.target)) stop(); });
    $('av-b').addEventListener('click', () => { if (!av.classList.contains('big')) { av.classList.add('big', 'playing'); avv.play().catch(() => {}); tick(); return; }
      if (avv.paused) { avv.play().catch(() => {}); av.classList.remove('paused'); av.classList.add('playing'); } else { avv.pause(); av.classList.remove('playing'); av.classList.add('paused'); } });
    avv.addEventListener('playing', () => av.classList.add('live'));
    avv.addEventListener('timeupdate', tick); avv.addEventListener('ended', stop);
    $('av-x').addEventListener('click', stop); }



  /* the top carries a slow wall of her real screens under a dark scrim (Sanjay's b2 banner) */
  if (R.wall && Z) { const row = ids => { const h = ids.map(id => byId[id] && byId[id].zp ? Z.meet(byId[id].zp, { bare: true, thumb: true, eager: true }) : '').join(''); return `<div class="pz-row">${h}${h}</div>`; };
    $('bg').insertAdjacentHTML('afterbegin', `<div class="pz-wall" aria-hidden="true">${R.wall.map(row).join('')}</div><i class="rl-wallshade" aria-hidden="true"></i>`); }
  const moreP = $('more-p'), restBox = $('rest');
  if (moreP) moreP.addEventListener('click', () => { const on = restBox.classList.toggle('open'); moreP.setAttribute('aria-expanded', on); moreP.firstChild.textContent = on ? 'See fewer projects' : 'See all projects'; });

  /* the about: four lines, then Read more */
  const bio = $('bio'), bioMore = $('bio-more');
  /* folded only when the words really run past four lines */
  const fit = (b, m) => { b.classList.remove('clamp'); const over = b.scrollHeight > parseFloat(getComputedStyle(b).lineHeight) * 2 + 2; b.classList.toggle('clamp', over); m.hidden = !over; };
  const clampCheck = () => { if (!bio.hidden && !bio.classList.contains('open')) fit(bio, bioMore); };
  clampCheck(); addEventListener('resize', () => { if (!bio.classList.contains('open')) clampCheck(); });
  bioMore.addEventListener('click', () => { const on = bio.classList.toggle('open'); bioMore.textContent = on ? 'See less' : 'See more'; });

  /* ---------- the presentation ---------- */
  const pm = document.createElement('div'); pm.className = 'rl-pm'; pm.setAttribute('role', 'dialog'); pm.setAttribute('aria-modal', 'true'); document.body.appendChild(pm);
  const fileI = t => t === 'presentation' ? slideI(18) : t === 'sheet' ? sheetI(18) : docI(18);
  const fileKind = t => ({ presentation: 'Slides', sheet: 'Spreadsheet', doc: 'Document', pdf: 'PDF' })[t] || 'File';
  const fileRow = d => `<div class="rl-file">${fileI(d[0])}<span><b>${esc(d[1])}</b><em>${fileKind(d[0])}${d[2] ? '' : ''}</em></span></div>`;
  const media = p => p.video
    ? `<div class="rl-media"><video id="pm-v" src="${p.video.src}" poster="${p.video.poster}" controls playsinline preload="metadata"></video><button class="rl-bigplay" id="pm-play" aria-label="Play the presentation">${playI(30)}</button></div>`
    : `<div class="rl-media rl-mnum" style="${p.tint ? `--tint:${p.tint}` : ''}">${p.big ? `<b>${p.big}</b><span>${p.bigL}</span>` : `<img src="${logoOf(p)}" alt=""><span>${esc(p.title.trim())}</span>`}${p.privateVideo ? `<em class="rl-lockt">${p.privateVideo.label} · ${p.privateVideo.dur}</em>` : ''}</div>`;

  /* ---------- real7 (v56): a project with real material opens its popup. Left is a video player: her screen with
     her face, playing her own words as subtitles, with the quick highlights under it to tap straight to a moment.
     Right is the reading in the page's own sizes: title, a short brief, the review, tools and deliverables as small
     chips (an eye comes up on hover and opens the file on the left). Previous and Next float under the popup. ---------- */
  const zsvg = (d, w = 1.75) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const zic = { x: zsvg('<path d="M18 6 6 18M6 6l12 12"/>', 2), l: zsvg('<path d="M15 18l-6-6 6-6"/>', 2), r: zsvg('<path d="M9 18l6-6-6-6"/>', 2),
    eye: zsvg('<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>', 1.9),
    ok: zsvg('<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>', 1.9), ck: zsvg('<path d="M20 6 9 17l-5-5"/>', 2.2) };
  /* one small icon per kind of file */
  const fic = {
    pdf: zsvg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>', 1.8),
    csv: zsvg('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16"/>', 1.8),
    json: zsvg('<path d="M8 4H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"/>', 1.8),
    code: zsvg('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>', 1.9),
    md: zsvg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>', 1.8),
    pptx: zsvg('<rect x="3" y="4" width="18" height="12.5" rx="1.8"/><path d="M12 16.5V20M8.5 20h7M8 12.5l2.5-3 2.2 2 3.3-3.5"/>', 1.8) };
  const extOf = f => f.split('.').pop().toLowerCase(), ficOf0 = f => fic[{ sql: 'code', py: 'code', docx: 'md', xlsx: 'csv' }[extOf(f)] || extOf(f)] || fic.md;
  /* v97: an Office file shows its app's real mark (Word, PowerPoint, Excel); anything else keeps its drawn icon */
  const OFFICE = { doc: 'ms-word', docx: 'ms-word', ppt: 'ms-powerpoint', pptx: 'ms-powerpoint', xls: 'ms-excel', xlsx: 'ms-excel' };
  const ficOf = f => OFFICE[extOf(f)] ? `<img class="p9-om" src="img/tools/${OFFICE[extOf(f)]}.svg" alt="">` : ficOf0(f);
  const kindOf = f => ({ json: 'JSON file', csv: 'Spreadsheet, CSV', pdf: 'PDF document', md: 'Written doc, Markdown', sql: 'SQL query', py: 'Python script', docx: 'Word document', pptx: 'PowerPoint deck', xlsx: 'Excel workbook' })[extOf(f)] || 'File';
  const zplay = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>', zpause = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5.5h3v13h-3zM13.5 5.5h3v13h-3z"/></svg>';
  const secsOf = d => { const [m, x] = String(d || '0:0').split(':').map(Number); return m * 60 + x; }, mmss = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  const AT = [0.04, 0.27, 0.52, 0.86], STEP = 3600, HL = [1, 3];
  const ZL = order.filter(p => p.zp || p.pz).map(p => p.zp || p.pz);
  const scrim = document.createElement('div'); scrim.className = 'pz-scrim zj p9-scrim'; scrim.hidden = true; document.body.appendChild(scrim);
  let zcur = 0, ztimer = null, zh = -1, zt0 = 0;
  const $s = sel => scrim.querySelector(sel);
  /* the player: a highlight plays for a few seconds while the clock runs from its moment, then the next one starts */
  const zshow = (p, i, k) => { const D = secsOf(p.dur), t = AT[i] * D + k * (STEP / 1000);
    $s('.p9-fill').style.width = (t / D * 100) + '%'; $s('.p9-time').textContent = `${mmss(t)} / ${p.dur}`; };
  const zline = (p, i) => { const sub = $s('.p9-sub'); sub.textContent = p.said[i]; sub.hidden = false;
    scrim.querySelectorAll('.p9-mark').forEach(h => h.classList.toggle('on', +h.dataset.h === i)); };
  const zstop = () => { clearInterval(ztimer); ztimer = null; scrim.querySelectorAll('video').forEach(v => v.pause()); const v = $s('.p9-vid'), pp = $s('.p9-pp'); if (v && pp) { v.dataset.state = 'paused'; pp.innerHTML = zplay; pp.setAttribute('aria-label', 'Play'); } };
  const zgo = i => { const p = ZL[zcur]; if (!p.said) return; clearInterval(ztimer); zh = i; zline(p, i); zt0 = performance.now();
    const v = $s('.p9-vid'); v.dataset.state = 'playing'; $s('.p9-pp').innerHTML = zpause; $s('.p9-pp').setAttribute('aria-label', 'Pause');
    ztimer = setInterval(() => { const k = Math.min(1, (performance.now() - zt0) / STEP); zshow(p, zh, k);
      if (k >= 1) { if (zh < p.said.length - 1) { zh++; zline(p, zh); zt0 = performance.now(); } else zstop(); } }, 80); };
  const zarr = zsvg('<path d="M7 17 17 7M9 7h8v8"/>', 1.9);
  const zlockI = zsvg('<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>', 1.8);
  const zreal = p => p.vsrc
    ? zplayer(p)
    : p.img ? `<div class="p9-vid p9-imgs${p.fit === 'contain' ? ' p9-fit' : ''}"><img src="${p.img}" alt="${p.title}"></div>`
    : R.screens && R.screens[p.id] ? `<div class="p9-vid p9-imgs p9-scr"><img src="${R.screens[p.id][0]}" alt="${p.title}, her presentation screen"></div>`
    : `<div class="p9-vid p9-num"><div class="p9-numc">${p.coLogo ? `<i class="p9-numco"><img src="${p.coLogo}" alt=""></i>` : ''}${p.big ? `<b>${p.big}</b><em>${p.bigL}</em>` : `<b class="p9-numt">${p.title}</b>`}</div></div>`;
  /* v97: real Office marks for Office files, an icon-only back, zoom for documents (buttons, pinch, Ctrl/Cmd+wheel).
     v96: deliverables open in our own viewer (zview): pages for a document, slides with thumbnails for a deck,
     Download for the original file. v94: the two parts are named above the timeline where they start, each with a white dot, the one playing bright
     (in the Q&A it names the question); hovering or dragging shows a still from that moment with its time, section and
     question under it. v93: our own player (Sanjay: no browser controls, no three dots or download; clean like Loom's). The sections sit
     on its timeline: the presentation, then each question. Hover shows the section and the question; a click plays
     from there (inside a question's silence it lands where the manager asks again). The bar never hides. */
  const zpI = { play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg>', pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.5 5.5h3v13h-3zM13.5 5.5h3v13h-3z"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>' };
  const zSegs = p => (R.chapters && R.chapters[p.id]) || null;
  const zplayer = p => { const C = zSegs(p), D = secsOf(p.dur);
    return `<div class="p9-vid p9-real zp" data-state="paused" data-d="${D}" tabindex="0" aria-label="Video player. Space plays or pauses, arrows skip 5 seconds.">
      <video class="p9-video" src="${p.vsrc}" poster="${p.poster}" playsinline preload="metadata"></video>
      <button class="zp-big" type="button" data-zp="play" aria-label="Play">${zpI.play}</button>
      <div class="zp-ui">
        ${C ? `<div class="zp-labs">${(R.chapterGroups || ['Presentation', 'Q&A']).map((g, gi) => { const f = C.find(c => c.g === gi); return f ? `<button type="button" class="zp-lab${gi ? '' : ' on'}" data-g="${gi}" style="left:${f.from / D * 100}%"><i></i><span>${esc(g)}</span></button>` : ''; }).join('')}</div>` : ''}
        <div class="zp-track" role="slider" tabindex="-1" aria-label="Seek" aria-valuemin="0" aria-valuemax="${D}" aria-valuenow="0"><div class="zp-segs">${(C || [{ label: '', from: 0, to: D }]).map((c, i) => `<i class="zp-seg" data-i="${i}" style="flex:${Math.max(1, c.to - c.from)} 1 0"><b></b></i>`).join('')}</div><i class="zp-head"></i><div class="zp-tip" hidden>${R.sprites && R.sprites[p.id] ? '<i class="zp-th"></i>' : ''}<span class="zp-pill"><b></b><em></em></span></div></div>
        <div class="zp-row"><button class="zp-b zp-pp" type="button" data-zp="play" aria-label="Play">${zpI.play}</button><span class="zp-time"><b>0:00</b> / ${p.dur}</span><span class="zp-sp"></span>
          <button class="zp-b zp-speed" type="button" data-zp="speed" aria-label="Playback speed">1x</button><button class="zp-b" type="button" data-zp="mute" aria-label="Mute">${zpI.vol}</button><button class="zp-b" type="button" data-zp="full" aria-label="Full screen">${zpI.full}</button></div>
      </div></div>`; };
  const zpNow = (pl, t) => { const C = zSegs(ZL[zcur]); if (!C) return null; let k = 0; C.forEach((c, i) => { if (t >= c.from) k = i; }); return { C, k }; };
  const zpPaint = pl => { const v = pl.querySelector('video'), D = v.duration || +pl.dataset.d, t = v.currentTime, C = zSegs(ZL[zcur]) || [{ from: 0, to: D }];
    pl.querySelectorAll('.zp-seg').forEach((s, i) => { const c = C[i]; s.firstChild.style.width = (t >= c.to ? 100 : t <= c.from ? 0 : (t - c.from) / (c.to - c.from) * 100) + '%'; });
    pl.querySelector('.zp-head').style.left = (t / D * 100) + '%'; pl.querySelector('.zp-time b').textContent = mmss(t); pl.querySelector('.zp-track').setAttribute('aria-valuenow', Math.round(t));
    const n = zpNow(pl, t), labs = pl.querySelector('.zp-labs'); if (n && labs && labs.dataset.k != n.k) { labs.dataset.k = n.k; const c = n.C[n.k], G = R.chapterGroups || ['Presentation', 'Q&A'];
      labs.querySelectorAll('.zp-lab').forEach(l => { const gi = +l.dataset.g, on = gi === c.g; l.classList.toggle('on', on); l.querySelector('span').textContent = on && c.q ? `${G[gi]} · ${c.label}` : G[gi]; }); } };
  const zpAt = (pl, x) => { const tr = pl.querySelector('.zp-track').getBoundingClientRect(), v = pl.querySelector('video'), D = v.duration || +pl.dataset.d; return Math.max(0, Math.min(1, (x - tr.left) / tr.width)) * D; };
  const zpSeek = (pl, t) => { const v = pl.querySelector('video'), n = zpNow(pl, t); if (n) { const c = n.C[n.k]; if (c.q && t < c.at) t = c.at; } v.currentTime = t; zpPaint(pl); };
  const zpTip = (pl, x) => { const tip = pl.querySelector('.zp-tip'), tr = pl.querySelector('.zp-track').getBoundingClientRect(), t = zpAt(pl, x), n = zpNow(pl, t), c = n && n.C[n.k];
    tip.hidden = false; const shown = c && c.q && t < c.at ? c.at : t, sp = R.sprites && R.sprites[ZL[zcur].id], th = tip.querySelector('.zp-th');
    if (th && sp) { const i = Math.min(sp.n - 1, Math.round(shown / sp.step)), W = th.offsetWidth || 176, k = W / sp.w; th.style.backgroundImage = `url(${sp.src})`; th.style.backgroundSize = `${sp.cols * sp.w * k}px auto`; th.style.backgroundPosition = `${-(i % sp.cols) * sp.w * k}px ${-Math.floor(i / sp.cols) * sp.h * k}px`; }
    tip.querySelector('b').textContent = mmss(shown); tip.querySelector('em').textContent = c ? (c.q ? `${c.label} · ${c.q}` : c.label) : ''; tip.hidden = false;
    const w = tip.offsetWidth, L = Math.max(w / 2, Math.min(tr.width - w / 2, x - tr.left)); tip.style.left = L + 'px';
    pl.querySelectorAll('.zp-seg').forEach((s, i) => s.classList.toggle('hov', !!n && i === n.k)); };
  const zpToggle = pl => { const v = pl.querySelector('video'); if (v.paused) v.play().catch(() => {}); else v.pause(); };
  const zvid = p => p.real ? zreal(p) : `<div class="p9-vid" data-state="paused">
      <div class="p9-frame">${Z.meet(p, { bare: true, eager: true })}</div>
      <button class="p9-big" type="button" data-play aria-label="Play">${zplay}</button>
      <p class="p9-sub" hidden></p>
      <div class="p9-bar"><button class="p9-pp" type="button" data-play aria-label="Play">${zplay}</button>
        <div class="p9-track"><i class="p9-fill"></i>${p.said ? HL.map((i, k) => { const at = mmss(AT[i] * secsOf(p.dur)); return `<button class="p9-mark${AT[i] > .6 ? ' p9-r' : AT[i] < .3 ? ' p9-l' : ''}" type="button" data-h="${i}" style="left:${AT[i] * 100}%" aria-label="Jump to ${at}: ${esc(p.said[i])}"><span class="p9-pop" aria-hidden="true"><span class="p9-ht">${k ? `<img src="${p.camS || p.cam}" style="object-position:${p.camX || 50}% 40%" alt="" loading="lazy">` : Z.meet(p, { bare: true, thumb: true })}<em>${at}</em></span><span class="p9-hx">${p.said[i]}</span></span></button>`; }).join('') : ''}</div>
        <span class="p9-time">0:00 / ${p.dur}</span></div>
    </div>
`;
  /* the deliverables sit in the right column above the tool stack (v70), so the video takes the whole left side; an eye comes up on hover and the file opens where the video is */
  const zdl = p => p.own ? `<div class="p9-dl"><h4>Links</h4><div class="p9-dls">${p.links.length ? p.links.map(l => `<a class="p9-dfile p9-link" href="${l.u}" target="_blank" rel="noopener"><i class="p9-dfi">${zic.r}</i><span><b>${l.t}</b><em>${l.host}</em></span><i class="p9-deye">${zarr}</i></a>`).join('') : `<p class="p9-dnone">No public link for this project</p>`}</div></div>` : p.real && p.files && !p.files.length ? `<div class="p9-dl"><h4>Deliverables</h4><div class="p9-dls"><p class="p9-dnone">No files on the Zero record for this project</p></div></div>` : p.files ? `<div class="p9-dl"><h4>Deliverables</h4><div class="p9-dls">${p.files.map((f, i) => `<button class="p9-dfile" type="button" data-f="${i}" aria-label="View ${f}"><i class="p9-dfi p9-k-${extOf(f)}">${ficOf(f)}</i><span><b>${f}</b><em>${kindOf(f)}${R.files && R.files[f] ? ` · ${R.files[f].pages.length} ${R.files[f].kind === 'deck' ? 'slides' : 'pages'}` : ''}</em></span><i class="p9-deye">${zic.eye}</i></button>`).join('')}</div></div>` : '';
  const zleft = p => `<div class="p9-screen">${zvid(p)}</div>`;
  /* v96: a deliverable opens in our own viewer where the video was: a document as its pages, a deck as its slides */
  const dvI = zsvg('<path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14"/>', 1.9);
  const dzI = { out: zsvg('<path d="M5 12h14"/>', 2), in: zsvg('<path d="M5 12h14M12 5v14"/>', 2) };
  /* zoom: the page's width is the fit width times the zoom; the spot in the middle of the view stays put */
  const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2];   // pages are 2550px wide (300 dpi), sharp to 200% on a 2x screen
  const dvZoom = (v, z) => { const box = v.querySelector('.dv-pages'); if (!box) return; z = Math.max(ZOOMS[0], Math.min(ZOOMS[ZOOMS.length - 1], z));
    const cs = getComputedStyle(box), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight), fit = Math.min(box.clientWidth - pad, 760), was = box.querySelector('.dv-page').offsetWidth || fit, nw = fit * z, k = nw / was;
    const cx = box.scrollLeft + box.clientWidth / 2, cy = box.scrollTop + box.clientHeight / 2;
    v.dataset.z = z; box.style.setProperty('--pw', nw + 'px'); box.classList.toggle('dv-wide', nw > box.clientWidth - pad);
    box.scrollLeft = cx * k - box.clientWidth / 2; box.scrollTop = cy * k - box.clientHeight / 2;
    v.querySelector('.dv-zl').textContent = Math.round(z * 100) + '%';
    const [o, , i] = v.querySelectorAll('.dv-zoom button'); o.disabled = z <= ZOOMS[0]; i.disabled = z >= ZOOMS[ZOOMS.length - 1]; };
  const dvStep = (v, d) => { const z = +(v.dataset.z || 1); if (!d) return dvZoom(v, 1); const next = d > 0 ? ZOOMS.find(x => x > z + 0.001) : [...ZOOMS].reverse().find(x => x < z - 0.001); dvZoom(v, next || z); };
  const zview = (p, f) => { const F = R.files && R.files[f]; if (!F) return null; const n = F.pages.length, deck = F.kind === 'deck';
    return `<div class="p9-ql dv dv-${F.kind}" data-dv="${esc(f)}" data-i="0">
      <div class="dv-top"><button class="dv-back" type="button" data-back aria-label="Back to the video" title="Back to the video">${zic.l}</button>
        <span class="dv-name"><i class="dv-fi">${ficOf(f)}</i><b>${esc(f)}</b></span>
        ${deck ? '' : `<span class="dv-zoom" role="group" aria-label="Zoom"><button type="button" data-dvz="-1" aria-label="Zoom out">${dzI.out}</button><button type="button" class="dv-zl" data-dvz="0" aria-label="Fit to width">100%</button><button type="button" data-dvz="1" aria-label="Zoom in">${dzI.in}</button></span>`}
        <span class="dv-n">${deck ? 'Slide' : 'Page'} 1 of ${n}</span>
        <a class="zj-sec zj-sm dv-dl" href="${F.src}" download="${esc(f)}">${dvI}Download</a></div>
      ${deck ? `<div class="dv-deck"><button class="dv-arr" type="button" data-dvgo="-1" aria-label="Previous slide" disabled>${zic.l}</button><div class="dv-slide"><img src="${F.pages[0]}" alt="${esc(f)}, slide 1"></div><button class="dv-arr" type="button" data-dvgo="1" aria-label="Next slide">${zic.r}</button></div>
        <div class="dv-thumbs">${F.thumbs.map((t, i) => `<button type="button" class="dv-th${i ? '' : ' on'}" data-dvs="${i}" aria-label="Slide ${i + 1}"><img src="${t}" alt=""></button>`).join('')}</div>`
      : `<div class="dv-pages" tabindex="0" aria-label="${esc(f)}, ${n} pages">${F.pages.map((pg, i) => `<img class="dv-page" src="${pg}" alt="${esc(f)}, page ${i + 1}" loading="${i < 2 ? 'eager' : 'lazy'}">`).join('')}</div>`}
    </div>`; };
  const dvGo = (v, i) => { const F = R.files[v.dataset.dv], n = F.pages.length; i = Math.max(0, Math.min(n - 1, i)); v.dataset.i = i;
    const img = v.querySelector('.dv-slide img'); img.src = F.pages[i]; img.alt = `${v.dataset.dv}, slide ${i + 1}`;
    v.querySelector('.dv-n').textContent = `Slide ${i + 1} of ${n}`; v.querySelectorAll('.dv-th').forEach((t, k) => t.classList.toggle('on', k === i));
    const [a, b] = v.querySelectorAll('.dv-arr'); a.disabled = i === 0; b.disabled = i === n - 1; const th = v.querySelector('.dv-th.on'); if (th) th.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
  const zlook = (p, f) => zview(p, f) || `<div class="p9-ql">
      <button class="p9-back" type="button" data-back>${zic.l}Back to the video</button>
      <div class="p9-qlb"><i class="p9-doc p9-k-${extOf(f)}">${ficOf(f)}</i><b>${f}</b><span>${[kindOf(f), p.date].filter(Boolean).join(' · ')}</span>${p.private ? `<span>Kept private in ${first}’s Zero record</span>` : ''}</div></div>`;
  const znav = () => { $s('.p9-nav span').textContent = `${zcur + 1} of ${ZL.length}`; };
  const zfill = () => { const p = ZL[zcur]; zstop(); zh = -1; const top = p.verdict === 'Exceptional';
    $s('.pz-modal').innerHTML = `
      <button class="p9-x" type="button" data-x aria-label="Close">${zic.x}</button>
      <div class="p9-stage">${zleft(p)}</div>
      <div class="p9-right"><div class="p9-body">
        <h3 class="p9-title">${p.title}${p.real && !p.own ? ZB : ''}</h3>
        ${p.rich ? `<div class="p9-brief">${rt(p.sum)}</div>` : `<p class="p9-brief">${p.sum || p.me}</p>`}
        ${p.real ? (p.reviews.length || p.verdict ? `<figure class="p9-review">${p.reviews.map(r => `<blockquote>“${r.quote}”</blockquote><figcaption><b>${r.by}</b> · ${r.role}</figcaption>`).join('')}</figure>` : '') : ''}
        ${p.car ? (() => { const g = Object.fromEntries(p.car); const li = x => { const k = x.indexOf(': '); return `<li>${k > 0 && k < 40 ? `<b>${x.slice(0, k)}</b> ${x.slice(k + 2)}` : x}</li>`; };
          return `<div class="p9-car">${g.Result ? `<h4 class="p9-k">Result</h4><p>${g.Result}</p>` : ''}${['Context', 'Action'].filter(k => g[k]).map(k => `<details class="p9-dd"><summary>${k}${zsvg('<path d="M6 9l6 6 6-6"/>', 2)}</summary>${Array.isArray(g[k]) ? `<ul>${g[k].map(li).join('')}</ul>` : `<p>${g[k]}</p>`}</details>`).join('')}</div>`; })() : ''}
        ${!p.real && p.quote ? `<figure class="p9-review"><div class="p9-verdict${top ? ' p9-top' : ''}">${top ? zic.ok : zic.ck}Rated ${p.verdict}</div><blockquote>“${p.quote}”</blockquote><figcaption><b>${p.by}</b> · ${p.byRole}</figcaption></figure>` : ''}
        <div class="p9-foot">${p.tools || (p.chips && p.chips.length) ? `<h4 class="p9-k">Tools</h4><div class="p9-chips">${p.chips ? p.chips.map(t => `<span class="p9-chip">${t.html}${esc(t.n)}</span>`).join('') : p.tools.map(t => `<span class="p9-chip">${Z.logo(t)}${Z.name(t)}</span>`).join('')}</div>` : ''}${zdl(p)}</div>
      </div></div>`;
    znav(); $s('.p9-body').scrollTop = 0; zfix(); };
  const openB2 = id => { zcur = Math.max(0, ZL.findIndex(p => p.id === id)); scrim.hidden = false;
    scrim.innerHTML = `<div class="pz-modal p9" role="dialog" aria-modal="true"></div><nav class="p9-nav" aria-label="Projects"><button type="button" data-go="-1" aria-label="Previous project">${zic.l}</button><span></span><button type="button" data-go="1" aria-label="Next project">${zic.r}</button></nav>`;
    zfill(); document.documentElement.style.overflow = 'hidden'; $s('[data-x]').focus({ preventScroll: true }); };
  const shutB2 = () => { zstop(); scrim.hidden = true; scrim.innerHTML = ''; document.documentElement.style.overflow = ''; };
  const zscreen = html => { zstop(); zh = -1; const sc = $s('.p9-screen'); sc.style.height = html ? sc.offsetHeight + 'px' : ''; sc.innerHTML = html || zvid(ZL[zcur]); };
  const zfix = () => { const m = $s('.pz-modal'); if (!m || !$s('.p9-vid')) return; m.style.height = ''; if (innerWidth > 1100) m.style.height = m.offsetHeight + 'px'; };
  addEventListener('resize', () => { if (!scrim.hidden) zfix(); });
  /* v85: a star on the project features it at the top of her profile; one at a time, a second tap takes it off */
  const starI = on => svg(16, '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>', 1.75, on ? 'currentColor' : 'none');
  const drawFeatTile = () => { const f = R.featured === 'none' ? null : byId[R.featured], old = $('pf-feat'), row = document.querySelector('#hero .pf-row2'); if (!f) { if (old) old.remove(); return; }
    const html = `<button class="pf-vt pf-feat" id="pf-feat" type="button" data-feat="${f.id}" data-p="${f.id}" aria-label="Open your featured project, ${esc(f.title)}"><span class="pf-vt-i"><img src="${shotOf(f)}" alt="">${f.video ? `<i class="pf-vt-p">${playI(13)}</i><em>${f.video.dur}</em>` : ''}</span><span class="pf-vt-l">Featured project</span><span class="pf-vt-t">${esc(f.title.trim())}</span></button>`;
    if (old) old.outerHTML = html; else if (row) row.insertAdjacentHTML('beforeend', html); };
  const zstep = d => { zcur = (zcur + d + ZL.length) % ZL.length; zfill(); };
  /* the player's own wiring: media events don't bubble, so they are caught on the way down */
  ['play', 'pause', 'timeupdate', 'volumechange', 'loadedmetadata', 'ratechange'].forEach(ev => scrim.addEventListener(ev, e => { const pl = e.target.closest && e.target.closest('.zp'); if (!pl) return; const v = pl.querySelector('video');
    if (ev === 'play') pl.classList.add('used');
    if (ev === 'play' || ev === 'pause') { pl.dataset.state = v.paused ? 'paused' : 'playing'; pl.querySelectorAll('[data-zp="play"]').forEach(b => { if (b.classList.contains('zp-pp')) b.innerHTML = v.paused ? zpI.play : zpI.pause; b.setAttribute('aria-label', v.paused ? 'Play' : 'Pause'); }); }
    if (ev === 'volumechange') { const m = pl.querySelector('[data-zp="mute"]'); m.innerHTML = v.muted ? zpI.mute : zpI.vol; m.setAttribute('aria-label', v.muted ? 'Unmute' : 'Mute'); }
    if (ev === 'ratechange') pl.querySelector('[data-zp="speed"]').textContent = (+v.playbackRate.toFixed(2)) + 'x';
    zpPaint(pl); }, true));
  scrim.addEventListener('pointerdown', e => { const tr = e.target.closest('.zp-track'); if (!tr) return; const pl = tr.closest('.zp'); e.preventDefault(); tr.setPointerCapture(e.pointerId); pl.classList.add('drag'); zpSeek(pl, zpAt(pl, e.clientX)); zpTip(pl, e.clientX);
    const mv = ev => { pl.querySelector('video').currentTime = zpAt(pl, ev.clientX); zpPaint(pl); zpTip(pl, ev.clientX); }, up = ev => { tr.removeEventListener('pointermove', mv); tr.removeEventListener('pointerup', up); tr.removeEventListener('pointercancel', up); pl.classList.remove('drag'); zpSeek(pl, zpAt(pl, ev.clientX)); };
    tr.addEventListener('pointermove', mv); tr.addEventListener('pointerup', up); tr.addEventListener('pointercancel', up); });
  scrim.addEventListener('pointermove', e => { const tr = e.target.closest('.zp-track'); if (tr && e.pointerType !== 'touch') zpTip(tr.closest('.zp'), e.clientX); });
  scrim.addEventListener('pointerout', e => { const tr = e.target.closest('.zp-track'); if (!tr || (e.relatedTarget && tr.contains(e.relatedTarget))) return; const pl = tr.closest('.zp'); if (pl.classList.contains('drag')) return; pl.querySelector('.zp-tip').hidden = true; pl.querySelectorAll('.zp-seg.hov').forEach(s => s.classList.remove('hov')); });
  scrim.addEventListener('keydown', e => { const pl = e.target.closest && e.target.closest('.zp'); if (!pl || e.metaKey || e.ctrlKey) return; const v = pl.querySelector('video');
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); zpToggle(pl); } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); v.currentTime = Math.max(0, v.currentTime + (e.key === 'ArrowRight' ? 5 : -5)); } else if (e.key === 'm') v.muted = !v.muted; else if (e.key === 'f') pl.querySelector('[data-zp="full"]').click(); });
  scrim.addEventListener('click', e => {
    if (e.target === scrim || e.target.closest('[data-x]')) return shutB2();
    const st = e.target.closest('[data-star]'); if (st) { const id = st.dataset.star, on = R.featured !== id; R.featured = on ? id : 'none'; drawFeatTile();
      st.outerHTML = `<button class="p9-star" type="button" data-star="${id}" aria-pressed="${on}" title="${on ? 'Featured on your profile. Tap to remove it.' : 'Feature this project on your profile'}">${starI(on)}<span>${on ? 'Featured' : 'Feature'}</span></button>`;
      const nb = $s('[data-star]'); if (nb) nb.focus({ preventScroll: true }); if (window.zj && zj.toast) zj.toast(on ? 'Featured at the top of your profile' : 'Taken off the top of your profile', { icon: 'check' }); document.dispatchEvent(new CustomEvent('zp:featured')); return; }
    const g = e.target.closest('[data-go]'); if (g) return zstep(+g.dataset.go);
    const zb = e.target.closest('[data-zp]'), pl = e.target.closest('.zp');
    const lb = e.target.closest('.zp-lab'); if (lb && pl) { const C = zSegs(ZL[zcur]), f = C.find(c => c.g === +lb.dataset.g); zpSeek(pl, f.at); pl.querySelector('video').play().catch(() => {}); return; }
    if (zb && pl) { const v = pl.querySelector('video'), k = zb.dataset.zp;
      if (k === 'play') zpToggle(pl); else if (k === 'mute') v.muted = !v.muted;
      else if (k === 'speed') { const R2 = [1, 1.25, 1.5, 2]; v.playbackRate = R2[(R2.indexOf(v.playbackRate) + 1) % R2.length]; }
      else if (k === 'full') { if (document.fullscreenElement) document.exitFullscreen(); else if (pl.requestFullscreen) pl.requestFullscreen().catch(() => {}); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); }
      return; }
    if (pl && e.target.closest('video')) return zpToggle(pl);
    if (pl) return;
    const h = e.target.closest('[data-h]'); if (h) return zgo(+h.dataset.h);
    if (e.target.closest('[data-play]')) { if (ztimer) zstop(); else zgo(zh < 0 ? 0 : zh); return; }
    const tr = e.target.closest('.p9-track'); if (tr) { const r = tr.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; let i = HL[0]; HL.forEach(k => { if (x >= AT[k] - 0.06) i = k; }); return zgo(i); }
    const f = e.target.closest('[data-f]'); if (f) { const p = ZL[zcur]; zscreen(zlook(p, p.files[+f.dataset.f])); scrim.querySelectorAll('.p9-dfile').forEach(b => b.classList.toggle('on', b === f)); if (matchMedia('(max-width:1100px)').matches) $s('.pz-modal').scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (e.target.closest('[data-back]')) { zscreen(''); scrim.querySelectorAll('.p9-dfile.on').forEach(b => b.classList.remove('on')); return; }
    const dg = e.target.closest('[data-dvgo]'), ds = e.target.closest('[data-dvs]'), v = e.target.closest('.dv');
    if (v && (dg || ds)) return dvGo(v, ds ? +ds.dataset.dvs : +v.dataset.i + +dg.dataset.dvgo);
    const dz = e.target.closest('[data-dvz]'); if (v && dz) dvStep(v, +dz.dataset.dvz); });
  /* pinch on a trackpad, or Ctrl/Cmd with the wheel, zooms the document smoothly */
  scrim.addEventListener('wheel', e => { const box = e.target.closest && e.target.closest('.dv-pages'); if (!box || !(e.ctrlKey || e.metaKey)) return; e.preventDefault();
    const v = box.closest('.dv'); dvZoom(v, +(v.dataset.z || 1) * Math.exp(-e.deltaY * 0.01)); }, { passive: false });
  /* a deck steps with the arrow keys; a document counts its pages as it scrolls */
  scrim.addEventListener('keydown', e => { const v = $s('.dv-deck') && $s('.dv'); if (!v || scrim.hidden || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.target.closest('input, textarea')) return; e.preventDefault(); dvGo(v, +v.dataset.i + (e.key === 'ArrowRight' ? 1 : -1)); });
  scrim.addEventListener('scroll', e => { const box = e.target; if (!box.classList || !box.classList.contains('dv-pages')) return; const pages = [...box.querySelectorAll('.dv-page')], mid = box.scrollTop + box.clientHeight * 0.35;
    let k = 0; pages.forEach((pg, i) => { if (pg.offsetTop <= mid) k = i; }); const n = box.closest('.dv').querySelector('.dv-n'), t = `Page ${k + 1} of ${pages.length}`; if (n.textContent !== t) n.textContent = t; }, true);
  addEventListener('keydown', e => { if (scrim.hidden) return; if (e.key === 'Escape') shutB2(); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') zstep(e.key === 'ArrowRight' ? 1 : -1); });

  const open = id => {
    const p = byId[id]; if (!p) return;
    if (p.zp || p.pz) return openB2(id);
    const tl = (p.tools || []);
    pm.innerHTML = `<div class="rl-pm-box"><button class="rl-x" id="pm-x" aria-label="Close">${xI(16)}</button>
      ${media(p)}
      <div class="rl-pm-r">
        <div class="rl-pm-main"><h3>${esc(p.title.trim())}</h3>
          <div class="rl-bio rl-pbody" id="pm-body"><div class="rl-bio-in">${rt(p.brief)}</div></div><button class="rl-readmore" id="pm-more" hidden>Read more</button></div>
        <div class="rl-pm-side">
          ${p.deliverables && p.deliverables.length ? `<h4 class="rl-k">Deliverables</h4>${p.deliverables.map(fileRow).join('')}` : ''}
          ${tl.length ? `<h4 class="rl-k">Tools</h4><div class="sz-tools rl-ptools">${tl.map(toolChip).join('')}</div>` : ''}
        </div>
      </div></div>`;
    pm.classList.add('on'); document.documentElement.style.overflow = 'hidden';
    const b = $('pm-body'), m = $('pm-more'); fit(b, m);
    m.addEventListener('click', () => { const on = b.classList.toggle('open'); m.textContent = on ? 'Read less' : 'Read more'; });
    const v = $('pm-v'), pb = $('pm-play');
    if (v && pb) { pb.addEventListener('click', () => v.play()); v.addEventListener('play', () => pb.classList.add('gone')); v.addEventListener('ended', () => pb.classList.remove('gone')); }
    $('pm-x').focus({ preventScroll: true });
  };
  const close = () => { const v = $('pm-v'); if (v) v.pause(); pm.classList.remove('on'); pm.innerHTML = ''; document.documentElement.style.overflow = ''; };
  pm.addEventListener('click', e => { if (e.target === pm || e.target.closest('#pm-x')) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && pm.classList.contains('on')) close(); });
  document.addEventListener('click', e => { const c = e.target.closest('[data-p]'); if (c && !pm.contains(c)) open(c.dataset.p); });
  document.addEventListener('keydown', e => { const c = e.target.closest && e.target.closest('[data-p]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(c.dataset.p); } });

  /* v74: the edit view (js/edit.js) redraws one item at a time with the same templates */
  const segRedraw = () => { if (!scrim.hidden && $s('.p9-screen')) zscreen(null); };
  window.ZR = { segRedraw, bandHTML, BSET, rt, ri, rflat, shotOf: p => p.shot ? p.shot.thumb : p.video ? p.video.thumb : R.screens && R.screens[p.id] ? R.screens[p.id][1] : logoOf(p), R, byId, ZL, card, job, school, cert, award, sgroup, linkMark, langCode, toolChip, esc, tile, lt, onZero, clampAll, logoOf, playI, xI, penI, plusI, svg };

  /* ---------- the finish of their level ---------- */
  const app = $('app'), hero = $('hero'), body = document.body, meta = document.querySelector('meta[name="theme-color"]');
  const fin = R.finish || (L && LV ? LV[L] : null) || [null, '#0c0f15', '#2b3446', '#55688a', '#1a2233', '206,216,232'];
  [['--la', fin[1]], ['--lb', fin[2]], ['--lc', fin[3]], ['--ld', fin[4]], ['--lm', fin[5]]].forEach(([k, v]) => body.style.setProperty(k, v));
  document.documentElement.style.setProperty('--top', fin[1]); if (meta) meta.content = fin[1];
  const ground = () => { let y = hero.offsetHeight, el = hero; while (el && el !== app) { y += el.offsetTop; el = el.offsetParent; } app.style.setProperty('--hero-h', y + 'px'); };
  ground(); addEventListener('resize', ground); if (window.ResizeObserver) new ResizeObserver(ground).observe(hero);
  /* a live gradient behind the top: soft fields of the level's colours drifting over near black, more on the right
     where the work sits, calm on the left under the name. Drawn at a third of the size; it rests when out of view. */
  if (R.live && !matchMedia('(prefers-reduced-motion: reduce)').matches) liveBg($('bg'), R.live);
  new IntersectionObserver(([e]) => { const day = !e.isIntersecting; document.documentElement.classList.toggle('sz-day', day); if (meta) meta.content = day ? '#fafcff' : fin[1]; }).observe(hero);


  /* ---------- the rest, as on Slate 12 ---------- */
  const isleEl = $('isle'), why = $('why');
  if (isleEl && why) { const fold = on => { isleEl.classList.toggle('open', on); why.setAttribute('aria-expanded', on); };
    why.addEventListener('click', () => fold(!isleEl.classList.contains('open')));
    document.addEventListener('click', e => { if (isleEl.classList.contains('open') && !isleEl.contains(e.target)) fold(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && isleEl.classList.contains('open')) { fold(false); why.focus(); } }); }
  const shorts = [...document.querySelectorAll('.js-short')];
  shorts.forEach(b => b.addEventListener('click', () => { const on = !b.classList.contains('on'); shorts.forEach(x => { x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); x.lastChild.textContent = on ? 'Shortlisted' : 'Shortlist'; }); }));

  const asks = [...document.querySelectorAll('[data-intro]')];
  document.addEventListener('click', e => { const b = e.target.closest('[data-intro]'); if (!b) return; const done = !b.classList.contains('done'); asks.forEach(x => { x.classList.toggle('done', done); x.textContent = done ? 'Intro requested' : x.dataset.intro; }); });

  function liveBg(host, cols) {
    const cv = document.createElement('canvas'); cv.className = 'rl-live'; host.prepend(cv);
    const gl = cv.getContext('webgl', { antialias: false, depth: false, premultipliedAlpha: false }); if (!gl) { cv.remove(); return; }
    /* soft fields of colour that drift and melt into each other over near black: no lines, no marble */
    const fs = `precision mediump float;
uniform vec2 R;uniform float T;uniform vec3 A,B,C,D;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 orb(vec2 p,vec2 c,float r,vec3 col){vec2 d=(p-c)/r;return col*exp(-dot(d,d));}
void main(){
  vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;float ar=R.x/R.y;vec2 p=vec2(uv.x*ar,uv.y);
  float t=T*.11,wide=step(1.2,ar);
  vec2 w=p+.1*vec2(sin(p.y*2.+t),cos(p.x*1.6-t*.8));
  vec3 c=mix(vec3(.052,.044,.05),vec3(.026,.022,.03),uv.y);
  c+=orb(w,vec2(ar*(.6+.09*sin(t*.7)),.06+.1*cos(t*.5)),.5,A)*.95;
  c+=orb(w,vec2(ar*(.8+.06*cos(t*.6)),.78+.12*sin(t*.4)),.46,B)*.85;
  c+=orb(w,vec2(ar*(.4+.1*sin(t*.5+1.)),1.08+.06*cos(t*.7)),.44,D)*.85;
  c+=orb(w,vec2(ar*(.98+.03*sin(t*.8)),.0),.36,C)*.85;
  c+=orb(w,vec2(ar*(.06+.05*cos(t*.4)),1.1),.4,D)*.35;
  c+=orb(w,vec2(ar*(.14+.06*cos(t*.4)),-.08),.38,A)*.25;
  c*=mix(.72+.2*(1.-wide),1.,smoothstep(.04,.6,uv.x));
  c=c/(1.+c*.3);
  c+=(h(gl_FragCoord.xy)-.5)*.022;
  gl_FragColor=vec4(c,1.);}`;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) { cv.remove(); return; }
    gl.useProgram(pg); const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pg, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = k => gl.getUniformLocation(pg, k), rgb = hx => { const v = parseInt(hx.slice(1), 16); return [(v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255]; };
    ['A', 'B', 'C', 'D'].forEach((k, i) => gl.uniform3fv(U(k), rgb(cols[i])));
    const uR = U('R'), uT = U('T');
    const size = () => { const r = host.getBoundingClientRect(), q = .34; cv.width = Math.max(2, Math.round(r.width * q)); cv.height = Math.max(2, Math.round(r.height * q)); gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uR, cv.width, cv.height); };
    size(); addEventListener('resize', size); if (window.ResizeObserver) new ResizeObserver(size).observe(host);
    let on = true, last = 0; const t0 = performance.now();
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(draw); }).observe(host);
    function draw(now) { if (!on) return; if (now - last > 30) { last = now; gl.uniform1f(uT, (now - t0) / 1000 + 20); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } requestAnimationFrame(draw); }
    requestAnimationFrame(draw);
  }

  /* the tabs follow the sections as shown: the design controls can hide or move them and say so with zp:sections */
  const nav = $('tabs'), ind = $('ind'); let btns, secs;
  const relist = () => { btns = [...nav.querySelectorAll('button')].filter(b => !b.classList.contains('tune-off') && !b.classList.contains('ed-empty') && !b.classList.contains('ed-secoff')); secs = btns.map(b => $(b.dataset.s)); };
  relist();
  let cur = -1, lockT = 0, pin = -1, pinY = 0;
  const scEl = $('pf-scroll'), inner = () => scEl && getComputedStyle(scEl).overflowY !== 'visible' && scEl.scrollHeight > scEl.clientHeight + 1;
  const curY = () => inner() ? scEl.scrollTop : scrollY, atEnd = () => inner() ? scEl.scrollTop + scEl.clientHeight >= scEl.scrollHeight - 2 : innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const mark = i => { if (i === cur) return; cur = i; btns.forEach((b, k) => b.setAttribute('aria-current', k === i)); const b = btns[i]; if (!b) return; ind.style.setProperty('--x', b.offsetLeft + 'px'); ind.style.setProperty('--w', b.offsetWidth + 'px'); if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: b.offsetLeft - 16, behavior: 'smooth' }); };
  const spy = () => { if (lockT) return; if (pin >= 0) { if (Math.abs(curY() - pinY) < 4) return; pin = -1; } const line = nav.getBoundingClientRect().bottom + 24; let i = 0; secs.forEach((s, k) => { if (s.getBoundingClientRect().top <= line) i = k; }); if (atEnd()) i = secs.length - 1; mark(i); };
  let raf = 0; addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; spy(); }); }, { passive: true, capture: true });
  addEventListener('resize', () => { const i = cur; cur = -1; mark(Math.max(0, i)); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const i = cur; cur = -1; mark(Math.max(0, i)); clampCheck(); });
  mark(0); spy();
  document.addEventListener('zp:sections', () => { relist(); cur = -1; mark(0); spy(); });
  nav.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = btns.indexOf(b), s = secs[i];
    const In = inner(), top = Math.max(0, s.getBoundingClientRect().top + curY() - (In ? scEl.getBoundingClientRect().top : 0) - (parseFloat(getComputedStyle(nav).top) || 0) - nav.offsetHeight + 1), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    mark(i); clearTimeout(lockT); lockT = setTimeout(() => { lockT = 0; pin = i; pinY = curY(); }, calm ? 60 : 900); (In ? scEl : window).scrollTo({ top, behavior: calm ? 'auto' : 'smooth' }); });
})();
