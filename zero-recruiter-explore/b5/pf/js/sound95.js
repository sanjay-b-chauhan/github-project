/* sound95.js (v95, from sound89): Sanjay: everything at 70% of the old volume. sound89.js (v89, from sound88): Sanjay: the popup rise and fall sounds were harsh and not premium. They are gone;
   opening or closing a project plays the same soft tap as every other click. */
/* v88: interface sounds from SND (snd.dev), kit SND01 "sine". Sanjay loves the library; its swipe sound is harsh, so
   it is never used, not even for the carousel. One sound per action, picked by what the thing does:
   a button presses, a link or See more taps, a checkbox, tab or chip selects, a star or eye toggles, a project opens
   with a tap, a toast notifies, keys type softly in the editor, Level 10 celebrates.
   Sound starts after the first tap (browsers ask for that) and goes quiet when the window is in the background.
   Off switch: localStorage zp-snd = "off" (the Control+D panel sets it). */
(function () {
  if (!window.Snd) return;
  const snd = new Snd({ muteOnWindowBlur: true });
  const S = Snd.SOUNDS;
  let ready = false, off = false;
  try { off = localStorage.getItem('zp-snd') === 'off'; } catch (e) {}
  snd.load(Snd.KITS.SND01).then(() => { ready = true; });
  let last = '', lastAt = 0;
  const play = (key, vol) => {
    if (!ready || off) return;
    const now = performance.now(); if (key === last && now - lastAt < 140) return; last = key; lastAt = now;
    try { snd.play(key, { volume: (vol == null ? 0.7 : vol) * 0.7 }); } catch (e) {}
  };

  // what a click means
  const pick = t => {
    if (t.closest('[disabled],[aria-disabled="true"]')) return [S.DISABLED];
    if (t.closest('.sz-card, .pf-feat, .pf-vt, .av-b, .p9-nav button')) return [S.TAP, 0.55];   // opens a project: a soft tap
    if (t.closest('[data-pfeat], .ed-star, [data-hide], .ed-eye')) return [S.TOGGLE, 0.6];
    if (t.closest('.gs-ck, input[type=checkbox], input[type=radio], [role=tab], .zj-tabs a, .sz-tabs > *, .lv-sets button, .lv-steps button, .dv86 button, .sz-chip')) return [S.SELECT, 0.6];
    if (t.closest('.rl-carb, .rl-readmore, .rl-more, .rl-foldl, .rl-rqm, .rv-allb, .gs-skip, a')) return [S.TAP, 0.55];
    if (t.closest('button, .zj-sec, .zj-key, [role=button]')) return [S.BUTTON, 0.65];
    return null;
  };
  document.addEventListener('click', e => { const p = pick(e.target); if (p) play(p[0], p[1]); }, true);
  // fields: a change selects, keys type softly
  document.addEventListener('change', e => { if (e.target.matches('select')) play(S.SELECT, 0.55); }, true);
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    if (!e.target.matches('input:not([type=checkbox]):not([type=radio]), textarea, [contenteditable]')) return;
    if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Enter') play(S.TYPE, 0.3);
  }, true);
  // toasts notify
  const hookToast = () => { if (!window.zj || !zj.toast || zj.toast._snd) return; const t = zj.toast.bind(zj); zj.toast = function () { play(S.NOTIFICATION, 0.55); return t.apply(this, arguments); }; zj.toast._snd = true; };
  hookToast(); addEventListener('load', hookToast);
  // reaching Level 10 celebrates
  const hookLevel = () => { if (!window.ZT || ZT._snd) return; const lv = ZT.level; ZT.level = function (el, n, opt) { const was = el && el._zt ? el._zt.to.lv : 0; const r = lv.apply(this, arguments); if (n >= 10 && was < 10 && !(opt && opt.instant)) play(S.CELEBRATION, 0.6); return r; }; ZT._snd = true; };
  hookLevel(); addEventListener('load', hookLevel);
  window.ZS = { play, get ready() { return ready; }, get last() { return last; }, set off(v) { off = !!v; try { localStorage.setItem('zp-snd', off ? 'off' : 'on'); } catch (e) {} }, get off() { return off; } };
})();
