/* tune4.js (v72): tune3 plus a text colour on every style (Primary, Secondary, Muted from the Colours tab) and
   sections the page can hide or order by default. tune3.js (v70): tune2 plus a Sections tab (hide, unhide, rearrange the page's sections; a hidden section takes its
   divider and its tab with it) and paragraph and bullet spacing. Sanjay's design controls as a small design system. A gear at the bottom right (or Ctrl+D) opens it.
   System: the two fonts (headings, text), the two weights (regular, strong) and the type scale. Every text style on the
   page points at those, so one change moves every heading or every body line at once. Styles: pick a style (row, Pick,
   or right-click any text) and only that style opens; its text on the page fills with a blue surface. Editing a size,
   line height or letter spacing there gives that style its own value; "Back to the scale" undoes it. Colours and
   Spacing hold the text colours, dividers, surfaces and gaps. Changes stay in this browser; "Copy changes" gives a plain
   list to paste to Claude. The page passes window.TUNE = { id, build, fonts, system, roles, space, colors, sections }. */
(function () {
  const C = window.TUNE; if (!C) return;
  const KEY = 'zp-tune-' + C.id;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const num = v => +(+v).toFixed(3);
  const fontOf = name => C.fonts.find(f => f.name === name) || C.fonts[0];
  const loaded = new Set();
  const useFont = name => { const f = fontOf(name); if (f.url && !loaded.has(f.url)) { loaded.add(f.url); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = f.url; document.head.appendChild(l); } return f.css; };
  const scaleOf = id => C.system.scale.find(t => t.id === id);
  const roleById = id => C.roles.find(r => r.id === id);
  /* the page's sections as they were rendered: key = the section title, with its tab button */
  const SEC = C.sections ? $$(C.sections.sel).map(el => ({ key: ($(C.sections.title, el) || {}).textContent || el.id, el, tab: el.id ? $(`${C.sections.tabs} [${C.sections.tabAttr}="${el.id}"]`) : null })) : [];

  /* ---------- state: the defaults, then whatever this browser saved ---------- */
  const def = () => ({
    sys: { fh: C.system.fonts.heading, ft: C.system.fonts.text, wr: C.system.weights.regular, ws: C.system.weights.strong,
      scale: Object.fromEntries(C.system.scale.map(t => [t.id, { fs: t.fs, lh: t.lh, ls: t.ls }])) },
    roles: Object.fromEntries(C.roles.map(r => [r.id, { size: r.size, weight: r.weight, font: r.font, color: r.color || '', o: {} }])),
    space: Object.fromEntries(C.space.map(s => [s.id, s.v])),
    colors: Object.fromEntries(C.colors.map(c => [c.id, c.v])),
    sec: { order: secOrder(), hidden: ((C.sections || {}).hidden || []).filter(k => SEC.some(x => x.key === k)) } });
  function secOrder() { const keys = SEC.map(x => x.key), want = (C.sections || {}).order || []; return want.filter(k => keys.includes(k)).concat(keys.filter(k => !want.includes(k))); }
  const D = def();
  let S = def();
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (!v) return;
    Object.assign(S.sys, v.sys || {}); S.sys.scale = Object.assign(def().sys.scale, (v.sys || {}).scale || {});
    Object.keys(S.roles).forEach(k => { const r = (v.roles || {})[k]; if (r) S.roles[k] = Object.assign(S.roles[k], r, { o: Object.assign({}, r.o) }); });
    Object.keys(S.space).forEach(k => { if (v.space && v.space[k] != null) S.space[k] = v.space[k]; });
    Object.keys(S.colors).forEach(k => { if (v.colors && v.colors[k]) S.colors[k] = v.colors[k]; });
    if (v.sec) { const keys = SEC.map(x => x.key); S.sec.order = (v.sec.order || []).filter(k => keys.includes(k)).concat(keys.filter(k => !(v.sec.order || []).includes(k))); S.sec.hidden = (v.sec.hidden || []).filter(k => keys.includes(k)); } } catch (e) {} };
  load();
  let saveT; const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }, 200); };

  /* ---------- what a style resolves to: its scale step, unless it has its own value ---------- */
  const eff = id => { const r = S.roles[id], t = S.sys.scale[r.size] || {};
    return { fs: r.o.fs ?? t.fs, lh: r.o.lh ?? t.lh, ls: r.o.ls ?? t.ls, fw: r.weight === 'strong' ? S.sys.ws : S.sys.wr,
      ff: r.font === 'heading' ? S.sys.fh : r.font === 'text' ? S.sys.ft : r.font, co: r.color }; };
  const own = id => Object.keys(S.roles[id].o).length > 0;

  /* ---------- the stylesheet these values write ---------- */
  const out = document.createElement('style'); out.id = 'tune-out'; document.head.appendChild(out);
  const css = () => {
    let t = ':root{';
    C.roles.forEach(r => { const v = eff(r.id); t += `--t-${r.id}-fs:${v.fs}px;--t-${r.id}-lh:${v.lh}px;`; });
    C.space.forEach(s => { t += `--s-${s.id}:${S.space[s.id]}${s.unit || 'px'};`; });
    t += '}\n';
    C.roles.forEach(r => { const v = eff(r.id);
      t += `${r.sel}{font-family:${useFont(v.ff)}!important;font-size:${v.fs}px!important;font-weight:${v.fw}!important;line-height:${v.lh}px!important;letter-spacing:${num(v.ls)}em!important${v.co ? `;color:var(--c-${v.co})!important` : ''}}\n`; });
    C.space.forEach(s => { if (s.css) t += s.css.split('{v}').join(S.space[s.id]) + '\n'; });
    C.colors.forEach(c => { t += c.css.split('{v}').join(S.colors[c.id]) + '\n'; });
    return t;
  };
  const apply = () => { out.textContent = css(); save(); refresh(); requestAnimationFrame(drawSel); document.dispatchEvent(new CustomEvent('zp:tune')); };

  /* ---------- which style a piece of text belongs to: the closest element that matches a style ---------- */
  const roleOf = el => { for (let n = el, d = 0; n && n !== document.body && d < 8; n = n.parentElement, d++) { for (let i = C.roles.length - 1; i >= 0; i--) { try { if (n.matches(C.roles[i].sel)) return { role: C.roles[i], node: n }; } catch (e) {} } } return null; };
  const countOf = r => { try { return $$(r.sel).length; } catch (e) { return 0; } };
  const sumOf = id => { const r = S.roles[id], v = eff(id), t = scaleOf(r.size);
    return `${own(id) ? 'Own ' + v.fs : t ? t.label : v.fs} · ${r.weight === 'strong' ? 'Strong' : 'Regular'}`; };

  /* ---------- the launcher and the panel ---------- */
  const gear = h('button', 'tune-gear', '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>');
  gear.type = 'button'; gear.title = 'Design controls (Ctrl+D)'; gear.setAttribute('aria-label', 'Design controls');
  const panel = h('aside', 'tune-panel'); panel.hidden = true; panel.setAttribute('aria-label', 'Design controls');
  panel.innerHTML = `<header class="tune-head"><b>Design</b><em>${C.build || ''}</em><button class="tune-x" type="button" aria-label="Close">×</button></header>
    <nav class="tune-tabs"><button type="button" data-tab="sys" aria-current="true">System</button><button type="button" data-tab="styles">Styles</button><button type="button" data-tab="colors">Colours</button><button type="button" data-tab="space">Spacing</button>${SEC.length ? '<button type="button" data-tab="secs">Sections</button>' : ''}</nav>
    <div class="tune-body"><section data-pane="sys"></section><section data-pane="styles" hidden></section><section data-pane="colors" hidden></section><section data-pane="space" hidden></section><section data-pane="secs" hidden></section></div>
    <footer class="tune-foot"><button type="button" class="tune-pick" aria-pressed="false">Pick</button><button type="button" data-copy="changes">Copy changes</button><button type="button" data-copy="css">Copy CSS</button><button type="button" data-reset>Reset</button></footer>
    <p class="tune-tip">Right-click any text to select its style. Shift + right-click for the browser menu.</p>`;
  document.body.append(gear, panel);
  const body = $('.tune-body', panel), pane = n => $(`[data-pane="${n}"]`, panel);
  const tab = n => { if (!$(`[data-pane="${n}"]`, panel).hidden) return; body.scrollTop = 0; $$('.tune-tabs button', panel).forEach(x => x.setAttribute('aria-current', x.dataset.tab === n)); $$('[data-pane]', panel).forEach(p => p.hidden = p.dataset.pane !== n); };
  $$('.tune-tabs button', panel).forEach(b => b.addEventListener('click', () => { tab(b.dataset.tab); if (b.dataset.tab !== 'styles') clearSel(); }));
  const fontOpts = sel => C.fonts.map(f => `<option value="${f.name}"${f.name === sel ? ' selected' : ''}>${f.name}</option>`).join('');
  const W = [100, 200, 300, 400, 500, 600, 700];

  /* System: fonts, the two weights, the type scale */
  const renderSys = () => { const p = pane('sys'); const used = id => C.roles.filter(r => S.roles[r.id].size === id).length;
    p.innerHTML = `<h4>Fonts</h4>
      <label class="tune-row"><span>Headings</span><span class="tune-f"><select data-s="fh">${fontOpts(S.sys.fh)}</select></span></label>
      <label class="tune-row"><span>Text</span><span class="tune-f"><select data-s="ft">${fontOpts(S.sys.ft)}</select></span></label>
      <h4>Weights</h4>
      <label class="tune-row"><span>Regular</span><span class="tune-f"><select data-s="wr">${W.map(w => `<option${w === +S.sys.wr ? ' selected' : ''}>${w}</option>`).join('')}</select></span></label>
      <label class="tune-row"><span>Strong</span><span class="tune-f"><select data-s="ws">${W.map(w => `<option${w === +S.sys.ws ? ' selected' : ''}>${w}</option>`).join('')}</select></span></label>
      <div class="tune-presets">${C.system.presets.map(([a, b]) => `<button type="button" data-w="${a},${b}" aria-pressed="${a === +S.sys.wr && b === +S.sys.ws}">${a} / ${b}</button>`).join('')}</div>
      <h4>Type scale</h4>
      <div class="tune-scale"><small></small><small>Size</small><small>Line</small><small>Spacing</small>
      ${C.system.scale.map(t => { const v = S.sys.scale[t.id]; return `<span><b>${t.label}</b><em>${used(t.id)} ${used(t.id) === 1 ? 'style' : 'styles'}</em></span>
        <input class="tune-n" type="number" step="0.5" min="8" max="96" data-t="${t.id}" data-k="fs" value="${v.fs}" aria-label="${t.label} size">
        <input class="tune-n" type="number" step="0.5" min="8" max="120" data-t="${t.id}" data-k="lh" value="${v.lh}" aria-label="${t.label} line height">
        <input class="tune-n" type="number" step="0.005" min="-0.1" max="0.3" data-t="${t.id}" data-k="ls" value="${v.ls}" aria-label="${t.label} letter spacing in em">`; }).join('')}</div>`; };
  pane('sys').addEventListener('input', e => { const el = e.target;
    if (el.dataset.s) { S.sys[el.dataset.s] = el.dataset.s[0] === 'w' ? +el.value : el.value; apply(); $$('[data-w]', panel).forEach(b => b.setAttribute('aria-pressed', b.dataset.w === `${S.sys.wr},${S.sys.ws}`)); return; }
    if (el.dataset.t && el.value !== '') { S.sys.scale[el.dataset.t][el.dataset.k] = +el.value; apply(); } });
  pane('sys').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (!b) return; const [a, c] = b.dataset.w.split(',').map(Number); S.sys.wr = a; S.sys.ws = c; renderSys(); apply(); });

  /* Styles: grouped rows; one open at a time; the open one is the selection */
  const renderStyles = () => { const p = pane('styles'); p.innerHTML = '';
    [...new Set(C.roles.map(r => r.group))].forEach(g => { p.appendChild(h('h4', '', g));
      C.roles.filter(r => r.group === g).forEach(r => { const row = h('div', 'tune-role'); row.dataset.role = r.id;
        row.innerHTML = `<button class="tune-rh" type="button"><span>${r.label}</span><em>${sumOf(r.id)}</em></button>`; p.appendChild(row); }); }); };
  const controls = id => { const r = S.roles[id], v = eff(id), box = h('div', 'tune-ctl');
    const o = k => r.o[k] != null ? ' own' : '';
    box.innerHTML = `<label class="tune-f tune-two"><span>Scale</span><select data-k="size">${C.system.scale.map(t => `<option value="${t.id}"${t.id === r.size ? ' selected' : ''}>${t.label}  ${S.sys.scale[t.id].fs}/${S.sys.scale[t.id].lh}</option>`).join('')}</select></label>
      <label class="tune-f"><span>Weight</span><select data-k="weight"><option value="regular"${r.weight === 'regular' ? ' selected' : ''}>Regular ${S.sys.wr}</option><option value="strong"${r.weight === 'strong' ? ' selected' : ''}>Strong ${S.sys.ws}</option></select></label>
      <label class="tune-f tune-wide"><span>Font</span><select data-k="font"><option value="heading"${r.font === 'heading' ? ' selected' : ''}>Headings font (${S.sys.fh})</option><option value="text"${r.font === 'text' ? ' selected' : ''}>Text font (${S.sys.ft})</option>${C.fonts.map(f => `<option value="${f.name}"${f.name === r.font ? ' selected' : ''}>${f.name}</option>`).join('')}</select></label>
      ${C.textColors ? `<label class="tune-f tune-wide"><span>Colour</span><select data-k="color">${C.textColors.map(([k, l]) => `<option value="${k}"${k === r.color ? ' selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}
      <label class="tune-f${o('fs')}"><span>Size</span><input data-k="fs" type="number" step="0.5" min="8" max="96" value="${v.fs}"></label>
      <label class="tune-f${o('lh')}"><span>Line height</span><input data-k="lh" type="number" step="0.5" min="8" max="120" value="${v.lh}"></label>
      <label class="tune-f${o('ls')}"><span>Spacing</span><input data-k="ls" type="number" step="0.005" min="-0.1" max="0.3" value="${v.ls}"><i>em</i></label>
      <div class="tune-meta"><span>${countOf(roleById(id))} on this page</span><button type="button" data-back${own(id) ? '' : ' hidden'}>Back to the scale</button></div>`;
    box.addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return;
      if (k === 'size' || k === 'weight' || k === 'font' || k === 'color') r[k] = e.target.value;
      else if (e.target.value !== '') { r.o[k] = +e.target.value; e.target.parentElement.classList.add('own'); $('[data-back]', box).hidden = false; }
      apply(); if (k === 'size') { r.o = {}; box.replaceWith(controls(id)); apply(); } });
    $('[data-back]', box).addEventListener('click', () => { r.o = {}; box.replaceWith(controls(id)); apply(); });
    return box; };
  pane('styles').addEventListener('click', e => { const b = e.target.closest('.tune-rh'); if (!b) return; const id = b.parentElement.dataset.role; if (sel && sel.id === id) clearSel(); else select(id, null); });

  /* Colours and Spacing */
  const renderColors = () => { const p = pane('colors'); p.innerHTML = '';
    [...new Set(C.colors.map(c => c.group))].forEach(g => { p.appendChild(h('h4', '', g));
      C.colors.filter(c => c.group === g).forEach(c => { const row = h('label', 'tune-sp tune-col'); row.innerHTML = `<span>${c.label}</span><input type="color" value="${S.colors[c.id]}"><code>${S.colors[c.id]}</code>`;
        const ci = $('input', row); ci.addEventListener('input', () => { S.colors[c.id] = ci.value; $('code', row).textContent = ci.value; apply(); }); p.appendChild(row); }); }); };
  const renderSpace = () => { const p = pane('space'); p.innerHTML = '';
    [...new Set(C.space.map(s => s.group))].forEach(g => { p.appendChild(h('h4', '', g));
      C.space.filter(s => s.group === g).forEach(s => { const row = h('label', 'tune-sp'); row.innerHTML = `<span>${s.label}</span><input type="range" min="${s.min}" max="${s.max}" step="${s.step || 1}" value="${S.space[s.id]}"><input type="number" min="${s.min}" max="${s.max}" step="${s.step || 1}" value="${S.space[s.id]}"><i>${s.unit || 'px'}</i>`;
        const [rg, nb] = $$('input', row); const set = v => { S.space[s.id] = +v; rg.value = v; nb.value = v; apply(); };
        rg.addEventListener('input', () => set(rg.value)); nb.addEventListener('input', () => { if (nb.value !== '') set(nb.value); }); p.appendChild(row); }); }); };
  /* Sections: an eye to hide or show, a handle (or the arrows) to move; the page follows at once */
  const eyeI = on => on ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>'
    : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l16 16M9.9 5.7A9.9 9.9 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.6M6.4 7.3A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5c1.7 0 3.2-.5 4.5-1.2"/><path d="M9.9 9.9a2.8 2.8 0 0 0 4.2 4.2"/></svg>';
  const arrowI = d => `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d ? 'M6 9l6 6 6-6' : 'M6 15l6-6 6 6'}"/></svg>`;
  const renderSecs = () => { const p = pane('secs'); if (!p) return;
    p.innerHTML = `<h4>Drag to move, the eye to hide</h4><div class="tune-secs">${S.sec.order.map((k, i) => { const off = S.sec.hidden.includes(k);
      return `<div class="tune-srow${off ? ' off' : ''}" draggable="true" data-k="${k}"><i class="tune-grip" aria-hidden="true"></i><span>${k}</span>
        <button type="button" data-mv="-1" aria-label="Move ${k} up"${i ? '' : ' disabled'}>${arrowI(0)}</button><button type="button" data-mv="1" aria-label="Move ${k} down"${i < S.sec.order.length - 1 ? '' : ' disabled'}>${arrowI(1)}</button>
        <button type="button" data-eye aria-pressed="${!off}" aria-label="${off ? 'Show' : 'Hide'} ${k}">${eyeI(!off)}</button></div>`; }).join('')}</div>`; };
  const applySecs = () => { if (!SEC.length) return; const by = Object.fromEntries(SEC.map(x => [x.key, x]));
    let ref = SEC[0].el.previousElementSibling; const ind = $(`${C.sections.tabs} .sz-ind`);
    S.sec.order.forEach(k => { const x = by[k]; ref.after(x.el); ref = x.el; if (x.tab) (ind ? ind.before(x.tab) : x.tab.parentElement.appendChild(x.tab));
      const off = S.sec.hidden.includes(k); x.el.classList.toggle('tune-off', off); if (x.tab) x.tab.classList.toggle('tune-off', off); });
    SEC.forEach(x => x.el.classList.remove('tune-first')); const first = S.sec.order.map(k => by[k]).find(x => !S.sec.hidden.includes(x.key)); if (first) first.el.classList.add('tune-first');
    document.dispatchEvent(new CustomEvent('zp:sections')); save(); requestAnimationFrame(drawSel); };
  pane('secs').addEventListener('click', e => { const row = e.target.closest('.tune-srow'); if (!row) return; const k = row.dataset.k;
    const mv = e.target.closest('[data-mv]'); if (mv) { const i = S.sec.order.indexOf(k), j = i + +mv.dataset.mv; if (j < 0 || j >= S.sec.order.length) return; S.sec.order.splice(i, 1); S.sec.order.splice(j, 0, k); renderSecs(); applySecs(); $(`.tune-srow[data-k="${k}"] [data-mv="${mv.dataset.mv}"]`, panel)?.focus(); return; }
    if (e.target.closest('[data-eye]')) { const h2 = S.sec.hidden; if (h2.includes(k)) h2.splice(h2.indexOf(k), 1); else h2.push(k); renderSecs(); applySecs(); $(`.tune-srow[data-k="${k}"] [data-eye]`, panel)?.focus(); } });
  let dragK = null;
  pane('secs').addEventListener('dragstart', e => { const row = e.target.closest('.tune-srow'); if (!row) return; dragK = row.dataset.k; row.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', dragK); } catch (x) {} });
  pane('secs').addEventListener('dragover', e => { if (!dragK) return; e.preventDefault(); const over = e.target.closest('.tune-srow'), drag = $('.tune-srow.drag', panel); if (!over || over === drag) return;
    const b = over.getBoundingClientRect(); (e.clientY > b.top + b.height / 2) ? over.after(drag) : over.before(drag); });
  pane('secs').addEventListener('dragend', () => { if (!dragK) return; dragK = null; S.sec.order = $$('.tune-srow', panel).map(r => r.dataset.k); renderSecs(); applySecs(); });
  const renderAll = () => { renderSys(); renderStyles(); renderColors(); renderSpace(); renderSecs(); };

  /* keep summaries and any open style's numbers in step with the system */
  const refresh = () => { C.roles.forEach(r => { const e = $(`[data-role="${r.id}"] .tune-rh em`, panel); if (e) e.textContent = sumOf(r.id); });
    $$('.tune-role.open .tune-ctl', panel).forEach(box => { const id = box.parentElement.dataset.role, v = eff(id);
      ['fs', 'lh', 'ls'].forEach(k => { const i = $(`[data-k="${k}"]`, box); if (i && document.activeElement !== i) i.value = v[k]; }); }); };

  /* ---------- selection: one style open, its text filled with a blue surface ---------- */
  const layer = h('div', 'tune-layer'); document.body.appendChild(layer);
  let sel = null;
  const inView = b => b.width > 0 && b.height > 0 && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth;
  const drawSel = () => { layer.textContent = ''; if (!sel) return; const r = roleById(sel.id);
    const nodes = sel.node && sel.node.isConnected ? [sel.node] : $$(r.sel).filter(n => inView(n.getBoundingClientRect())).slice(0, 40);
    nodes.forEach((n, i) => { const b = n.getBoundingClientRect(); if (!inView(b)) return; const box = h('div', 'tune-sel');
      Object.assign(box.style, { left: b.left - 3 + 'px', top: b.top - 2 + 'px', width: b.width + 6 + 'px', height: b.height + 4 + 'px' });
      if (i === 0) { const v = eff(r.id); box.appendChild(h('span', 'tune-sel-tag', `${r.label} · ${v.fs}/${v.lh} · ${v.fw}`)); }
      layer.appendChild(box); }); };
  const select = (id, node) => { toggle(true); tab('styles'); sel = { id, node };
    $$('.tune-role', panel).forEach(row => { const on = row.dataset.role === id; row.classList.toggle('open', on); const c = $('.tune-ctl', row); if (c) c.remove(); if (on) row.appendChild(controls(id)); });
    const row = $(`[data-role="${id}"]`, panel); body.scrollTop = row.offsetTop - body.offsetTop - 34; drawSel(); };
  const clearSel = () => { sel = null; $$('.tune-role.open', panel).forEach(row => { row.classList.remove('open'); const c = $('.tune-ctl', row); if (c) c.remove(); }); drawSel(); };
  let rafT = 0; const redraw = () => { if (rafT) return; rafT = requestAnimationFrame(() => { rafT = 0; drawSel(); if (!hl.hidden) hl.hidden = true; }); };
  addEventListener('scroll', redraw, { passive: true, capture: true }); addEventListener('resize', redraw);

  const toggle = on => { panel.hidden = !(on == null ? panel.hidden : on); gear.classList.toggle('on', !panel.hidden); if (panel.hidden) { setPick(false); clearSel(); } };
  gear.addEventListener('click', () => toggle());
  $('.tune-x', panel).addEventListener('click', () => toggle(false));
  addEventListener('keydown', e => { if (e.ctrlKey && !e.metaKey && (e.key === 'd' || e.key === 'D')) { e.preventDefault(); toggle(); } if (e.key === 'Escape' && !panel.hidden) { setPick(false); clearSel(); } });

  /* ---------- pick: hover shows a style, click selects it (pick stays on until Esc or Pick) ---------- */
  const hl = h('div', 'tune-hl'), hlL = h('span', 'tune-hl-l'); hl.appendChild(hlL); hl.hidden = true; document.body.appendChild(hl);
  let picking = false;
  const setPick = on => { picking = on; hl.hidden = true; $('.tune-pick', panel).setAttribute('aria-pressed', on); document.documentElement.classList.toggle('tune-picking', on); };
  $('.tune-pick', panel).addEventListener('click', () => setPick(!picking));
  document.addEventListener('mousemove', e => { if (!picking || panel.contains(e.target)) return; const m = roleOf(e.target);
    if (!m) { hl.hidden = true; return; } const b = m.node.getBoundingClientRect();
    Object.assign(hl.style, { left: b.left - 3 + 'px', top: b.top - 2 + 'px', width: b.width + 6 + 'px', height: b.height + 4 + 'px' }); hlL.textContent = m.role.label; hl.hidden = false; }, { passive: true });
  document.addEventListener('click', e => { if (!picking || panel.contains(e.target) || gear.contains(e.target)) return; const m = roleOf(e.target); if (!m) return; e.preventDefault(); e.stopPropagation(); hl.hidden = true; select(m.role.id, m.node); }, true);
  document.addEventListener('contextmenu', e => { if (e.shiftKey || panel.contains(e.target)) return; const m = roleOf(e.target); if (!m) return; e.preventDefault(); select(m.role.id, m.node); });

  /* ---------- copy: only what changed (to paste to Claude), or the whole stylesheet ---------- */
  const toast = t => { const n = h('div', 'tune-toast', t); document.body.appendChild(n); setTimeout(() => n.remove(), 1600); };
  const changes = () => { const L = [`${C.build || C.id}: design changes`], a = S.sys, b = D.sys;
    if (a.fh !== b.fh) L.push(`Headings font: ${a.fh}`); if (a.ft !== b.ft) L.push(`Text font: ${a.ft}`);
    if (a.wr !== b.wr || a.ws !== b.ws) L.push(`Weights: regular ${a.wr}, strong ${a.ws}`);
    C.system.scale.forEach(t => { const x = a.scale[t.id], y = b.scale[t.id]; if (x.fs !== y.fs || x.lh !== y.lh || x.ls !== y.ls) L.push(`Scale ${t.label}: ${x.fs}px / ${x.lh}px / ${num(x.ls)}em`); });
    C.roles.forEach(r => { const x = S.roles[r.id], y = D.roles[r.id], d = [];
      if (x.size !== y.size) d.push(`scale ${scaleOf(x.size).label}`); if (x.weight !== y.weight) d.push(`weight ${x.weight}`); if (x.font !== y.font) d.push(`font ${x.font}`); if (x.color !== y.color) d.push(`colour ${x.color}`);
      if (x.o.fs != null) d.push(`own size ${x.o.fs}px`); if (x.o.lh != null) d.push(`own line height ${x.o.lh}px`); if (x.o.ls != null) d.push(`own letter spacing ${num(x.o.ls)}em`);
      if (d.length) L.push(`${r.label}: ${d.join(', ')}`); });
    C.colors.forEach(c => { if (S.colors[c.id] !== D.colors[c.id]) L.push(`${c.label}: ${S.colors[c.id]}`); });
    C.space.forEach(s => { if (S.space[s.id] !== D.space[s.id]) L.push(`${s.label}: ${S.space[s.id]}${s.unit || 'px'}`); });
    if (S.sec.order.join('|') !== D.sec.order.join('|')) L.push(`Section order: ${S.sec.order.join(', ')}`);
    if (S.sec.hidden.length) L.push(`Hidden sections: ${S.sec.hidden.join(', ')}`);
    if (L.length === 1) L.push('No changes yet.'); return L.join('\n'); };
  const copy = t => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Copied'), () => { const a = h('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); toast('Copied'); });
  $$('[data-copy]', panel).forEach(b => b.addEventListener('click', () => copy(b.dataset.copy === 'css' ? css() : changes())));
  $('[data-reset]', panel).addEventListener('click', () => { S = def(); try { localStorage.removeItem(KEY); } catch (e) {} const keep = sel; renderAll(); apply(); applySecs(); if (keep) select(keep.id, keep.node); toast('Back to the defaults'); });

  renderAll(); apply(); applySecs();
})();
