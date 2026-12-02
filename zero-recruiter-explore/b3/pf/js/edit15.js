/* edit15.js (v95, from edit14): Sanjay: while an import runs, its to-do shows a loading ring where the checkbox was;
   the résumé needs no real file (Upload reads a sample of hers straight away); and the page follows the import, section
   by section, marking what just arrived, so you see exactly what is being added. */
/* edit14.js (v87, from edit13): the profile preview's banner is the tunnel too, standing still, with the chosen badge
   set and no tier name. */
/* edit13.js (v86): from the sweep: saving an achievement keeps its See more fold, saving a project never stamps it with
   today's date. Share leaves the edit view; a star among a project's controls features it (one at a time). From zero:
   every section shows with its plus, the sheet keeps its full height, imports show their steps inside Getting started
   while the page fills from shimmering placeholders, the résumé is optional, and Zero projects arrive on their own a few
   seconds after LinkedIn, one by one, as if she were finishing them.
   edit12.js (v85): one Edit profile button opens the whole edit view (the pencil at the bottom right goes); inside it
   the same button says Edit details. Text boxes: - or 1. starts a list, Enter carries it on, Enter on an empty item ends
   it, Cmd or Ctrl+B makes words bold.
   edit12.js (v85): the profile preview's level plate matches the card.
   edit11.js (v84): the founders' review in the portal layout. Beside the portfolio, Getting started: every to-do at once,
   each a checkbox, what to do, and a small button to do it or Skip; pointing at one outlines its thing on the page.
   Share gives her public link with an end she can change. Edit profile opens from the profile itself and holds a
   tagline and the featured project. Popups lose their ideas and suggestions; "Description", "Video"; the cover is
   only tiles and a plus. Skills stays hidden.
   edit10.js (v83): every fix carries its context, the way Grammarly ties a suggestion to the sentence it is about. A fix
   shows the real thing it is for (the project's own picture, the certificate's logo, your photo), its name, where it
   stands now and one line of why, next to its button. A group names what is in it. Picking a fix scrolls the portfolio on
   the left to that exact item and outlines it in the fix's colour with a label saying what to do there; pointing at a fix
   outlines it without moving the page. The panel opens wider (460).
   edit9.js (v82): edit8 with touch wording (the phone pass lives in css/m82.css).
   edit8.js (v81): Sanjay's notes on v80. Every fix in the panel has its own clear button again ("Show it", "Add video",
   "Add link"); the kinds are our own pill tabs with a colour dot; the panel resizes from its edge and keeps the width.
   White pictures get a hairline so they never melt into the white popup. Links are added from one "Add a link" button
   and its menu, no pills. "Your location".
   edit7.js (v80): Sanjay's notes on v79. A plus tile always means "add your own": the photo's video shows two of yours
   and a plus, the background its five colours and a plus, a cover its suggestions and a plus (the exact moment from the
   video is one click away). The photo's video plays three minutes at most; a longer one plays its first three.
   The insights panel says only what matters: the score out of 100 and one plain line per fix (fixes of one kind grouped,
   "Add walkthrough videos 3"). Tools gets a plus like every section. Pencils show on hover. The bar lines up with the page.
   edit6.js (v79): Sanjay's notes on v78. The insights panel is rebuilt on Grammarly's way of working (studied on Mobbin):
   the score as a chip in the bar; the panel opens on four kinds of fix, each with its own colour (Profile green, Projects
   blue, Proof purple, Credibility yellow) and a bar filled by its score; fixes are one calm line each, the open one is a
   card with one key and Not now; Zero's bar and your changes fold away at the bottom. In the Zero Jobs look (kit tokens,
   keys, counts). Popups: smaller type, more air, months as two pickers, suggestions right under the field they fill. A
   cover comes from a moment in the video or an upload, with suggested covers under it. Jobs, schools and achievements
   find their logo from the website, or take an upload. Achievements: one plus, then Certificate or Award, one form.
   The plus after the links is gone (links live in Edit profile). An empty portfolio shows example projects while editing.
   edit5.js (v78): Sanjay's notes on v77. Insights is a side panel that pushes the page: Zero's score out of 100, a
   grade for each part, what to fix (each with the points it adds and a real button), Zero's bar for the top 1%, and a
   log of what you changed. Edit profile edits the whole top in one popup: name, place and bio first, then the photo
   and the video it plays (picked by looking at the videos, never a dropdown), then every link (one tap adds any
   platform, a résumé too), then the background. Each project carries up, down, hide and edit, and drags to a new place.
   edit4.js (v77): the owner's edit view on max24, on Sanjay's notes after v76:
   "the edit icon to be above the setting icon at the bottom right"; "when I click on the edit icon, there should be a
   top indication ... like Shopify does it"; "Edit Profile instead of Done" at the top of the profile; "why do we have
   the circles in this edit icon ... no surface color, just the plus and edit icon"; "an icon to add more links, like
   Instagram, LinkedIn, Twitter ... a resume link ... or anything else"; "an option to change the background, every
   freaking thing"; "if people don't write it, you still have an add icon, but once it's done you don't show it"; "a
   multi-crazy experience when editing and give all sorts of ideas and inspiration".
   The pencil at the bottom right turns the edit view on. A dark bar drops in at the top: what you are doing, whether it
   is saved, a list of ideas, and Done. On the page every item carries a bare pencil and every section a bare plus,
   with arrows to move it and an eye to hide it; sections with nothing in them (or hidden ones) show too, so anything
   can be added. The top of the profile gets Background and Edit profile; the links get a plus for any platform. Each
   pencil or plus opens a popup: the form, a live preview, and ideas (prompts and one-click suggestions). Fields are
   checked; Save waits until all pass. A project cover comes from a frame of its video, a real screenshot of its link
   (Microlink's free service), or an upload. Edits stay in this tab: a prototype, nothing is saved anywhere. */
(function () {
  const Z = window.ZR; if (!Z || !Z.R.editable) return;
  const R = Z.R, P = R.person, esc = Z.esc;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  /* Lucide 0.469.0 shapes */
  const ic = (d, s = 16, w = 1.75) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    pen: s => ic('<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>', s),
    plus: s => ic('<path d="M5 12h14M12 5v14"/>', s, 2), up: s => ic('<path d="m18 15-6-6-6 6"/>', s), down: s => ic('<path d="m6 9 6 6 6-6"/>', s),
    eye: s => ic('<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>', s),
    eyeOff: s => ic('<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49M14.084 14.158a3 3 0 0 1-4.242-4.242M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143M2 2l20 20"/>', s),
    check: s => ic('<path d="M20 6 9 17l-5-5"/>', s, 2), x: s => ic('<path d="M18 6 6 18M6 6l12 12"/>', s),
    upload: s => ic('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>', s),
    file: s => ic('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>', s),
    trash: s => ic('<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>', s),
    lock: s => ic('<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', s),
    link: s => ic('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>', s),
    video: s => ic('<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>', s),
    image: s => ic('<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>', s),
    star: (s, on) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${on ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>`,
    award: s => ic('<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>', s),
    work: s => ic('<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>', s),
    school: s => ic('<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>', s),
    quote: s => ic('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', s),
    spark: s => ic('<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>', s) };

  /* ---------- small helpers ---------- */
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const toMonth = t => { const m = /([A-Z][a-z]{2})[a-z]* (\d{4})/.exec(t || ''); return m && MON.includes(m[1]) ? `${m[2]}-${String(MON.indexOf(m[1]) + 1).padStart(2, '0')}` : ''; };
  const fromMonth = v => { if (!v) return ''; const [y, mo] = v.split('-'); return `${MON[+mo - 1]} ${y}`; };
  const mb = n => n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  const isUrl = v => { try { const u = new URL(v); return /^https?:$/.test(u.protocol) && /\.[a-z]{2,}$/i.test(u.hostname); } catch (e) { return /^blob:/.test(v || ''); } };
  const hostOf = v => { try { return new URL(v).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  const extOf = n => (n.split('.').pop() || '').toLowerCase();
  const kindOf = n => ({ pdf: 'pdf', docx: 'doc', doc: 'doc', pptx: 'presentation', key: 'presentation', xlsx: 'sheet', csv: 'sheet', png: 'image', jpg: 'image', jpeg: 'image' })[extOf(n)] || 'file';
  const SHOT = url => `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=720`;
  const copy = o => JSON.parse(JSON.stringify(o));

  /* tools we already have real logos for: suggestions and a mark for anything typed */
  const T = 'img/tools/', RL = 'img/real/';
  const TOOLBANK = { 'Power BI': T + 'powerbi.svg', Tableau: RL + 't-tableau.png', Excel: T + 'ms-excel.svg', 'Google Sheets': RL + 't-sheets.png', SQL: T + 'sql.svg', Python: RL + 't-python.png', pandas: T + 'pandas.svg', Databricks: T + 'databricks.svg', Snowflake: T + 'snowflake.png', dbt: T + 'dbt.png', PostgreSQL: T + 'postgresql.png', Jira: T + 'jira.svg', Confluence: T + 'confluence.svg', Notion: T + 'notion.png', Slack: T + 'slack.png', Figma: T + 'figma.png', Salesforce: T + 'salesforce.png', HubSpot: T + 'hubspot.png', Zapier: T + 'zapier.svg', n8n: T + 'n8n.png', ChatGPT: RL + 't-chatgpt.jpg', Claude: T + 'claude.png', 'Microsoft Word': T + 'ms-word.svg', PowerPoint: T + 'ms-powerpoint.svg', Stripe: T + 'stripe.png', Supabase: T + 'supabase.png', Vercel: T + 'vercel.png', Cursor: T + 'cursor.png', Streamlit: T + 'streamlit.svg', TensorFlow: T + 'tensorflow.svg', PyTorch: T + 'pytorch.svg', Mixpanel: T + 'mixpanel.png' };
  /* platforms a link can be: the host it must live on, and its mark */
  const PLAT = { linkedin: { l: 'LinkedIn', host: ['linkedin.com'], ph: 'https://www.linkedin.com/in/you' }, github: { l: 'GitHub', host: ['github.com'], ph: 'https://github.com/you' },
    x: { l: 'X', host: ['x.com', 'twitter.com'], ph: 'https://x.com/you' }, instagram: { l: 'Instagram', host: ['instagram.com'], ph: 'https://instagram.com/you' },
    behance: { l: 'Behance', host: ['behance.net'], ph: 'https://behance.net/you' }, dribbble: { l: 'Dribbble', host: ['dribbble.com'], ph: 'https://dribbble.com/you' },
    youtube: { l: 'YouTube', host: ['youtube.com', 'youtu.be'], ph: 'https://youtube.com/@you' }, medium: { l: 'Medium', host: ['medium.com'], ph: 'https://medium.com/@you' },
    substack: { l: 'Substack', host: ['substack.com'], ph: 'https://you.substack.com' }, site: { l: 'Website', host: null, ph: 'https://' }, resume: { l: 'Résumé', host: null, ph: 'https:// or upload a PDF' }, other: { l: 'Other', host: null, ph: 'https://' } };
  /* backgrounds for the top: calm and dark, so the name and photo stay the brightest things */
  const BGS = { charcoal: ['Charcoal', '#0d0e10', '#2a2c31', '#4a4d55', '#17181b'], midnight: ['Midnight', '#070b14', '#1b2438', '#34466a', '#0d1322'], forest: ['Forest', '#07100c', '#1b2b23', '#2f4a3c', '#0c1712'], plum: ['Plum', '#0f0a12', '#2a1e30', '#4a3552', '#160f1a'], espresso: ['Espresso', '#110c09', '#2e231c', '#4d3b2f', '#1a120d'] };
  const bgCss = k => { const b = BGS[k] || BGS.charcoal; return `linear-gradient(208deg,${b[3]} 0%,transparent 44%),linear-gradient(24deg,${b[4]} 0%,transparent 58%),linear-gradient(162deg,${b[2]} 0%,${b[1]} 74%)`; };
  const applyBg = bg => { if (!bg) return; const b = BGS[bg.preset] || BGS.charcoal, body = document.body;
    [['--la', b[1]], ['--lb', b[2]], ['--lc', b[3]], ['--ld', b[4]]].forEach(([k, v]) => body.style.setProperty(k, v, 'important'));
    const el = $('#bg'); if (el) el.style.backgroundImage = bg.image ? `linear-gradient(180deg,rgba(0,0,0,.42),rgba(0,0,0,.62)),url("${bg.image}")` : '';
    if (el) el.style.backgroundSize = bg.image ? 'cover' : ''; if (el) el.style.backgroundPosition = bg.image ? 'center' : ''; };

  /* ---------- what the edit view adds to the page ---------- */
  const fab = h('button', 'ed-fab', I.pen(18)); fab.type = 'button'; fab.title = 'Edit your portfolio'; fab.setAttribute('aria-label', 'Edit your portfolio'); fab.setAttribute('aria-pressed', 'false');
  const top = h('div', 'zj ed-top'); top.setAttribute('role', 'region'); top.setAttribute('aria-label', 'Editing');
  const scrim = h('div', 'zj ed-scrim'); scrim.hidden = true;
  document.body.append(fab, top, scrim);
  let cur = null, savedAt = 0;

  /* ---------- the portfolio's data, and ideas that would make it stronger ---------- */
  const onZero = p => Z.onZero(p);
  const projects = () => (R.order || R.projects.map(p => p.id)).map(id => Z.byId[id]).filter(Boolean);
  const coverOf = p => !!(p.shot || p.video || p.zp || (R.screens && R.screens[p.id]));
  const linksOf = p => (p.pz && p.pz.links) || p.links || [];
  const vidOf = p => p.video ? p.video.src : p.pz && p.pz.vsrc ? p.pz.vsrc : '';
  const coName = p => p.co ? p.co.charAt(0).toUpperCase() + p.co.slice(1) : p.title;
  /* the picture a project shows in its card */
  const thumbOf = p => p.shot ? p.shot.thumb : p.video ? p.video.thumb : R.screens && R.screens[p.id] ? R.screens[p.id][1] : Z.logoOf(p);
  /* the video the photo plays: the one chosen, else the page's own first recording */
  const pvOf = () => P.pvideo != null ? P.pvideo : (R.projects.find(p => p.video) || {}).id || '';
  /* Zero's read on the portfolio: a score out of 100 from what is really on it, in four kinds, each with its colour */
  const CATS = { profile: ['Profile', '#12A05C'], projects: ['Projects', '#3E7BF5'], proof: ['Proof', '#7559E8'], cred: ['Trust', '#E0A21B'] };
  const RAW = (m, n) => n ? m / n : 1;
  /* v85, from zero (R.start): her portfolio starts with only her name; LinkedIn, the résumé and Zero fill it */
  let ST = R.start ? { li: false, cv: false, zero: false } : null;
  let IMP = null;
  const readP = () => { const ps = projects().filter(p => !p.hidden && !p.example), own = ps.filter(p => !onZero(p)), recd = ps.filter(p => onZero(p) && (p.video || p.privateVideo));
    const shown = recd.filter(p => p.video || p.shareRec), withLink = own.filter(p => linksOf(p).length || (p.deliverables || []).length), withVid = own.filter(p => vidOf(p)), withCover = own.filter(coverOf);
    const bio = (P.bio || []).join(' ').trim(), kinds = (P.links || []).map(l => l[2]), li = kinds.includes('linkedin'), cv = kinds.includes('resume'), gh = kinds.includes('github') || kinds.includes('site');
    const certs = (R.certs || []).filter(c => !c.hidden), expired = certs.filter(c => /expired/i.test(c.when || '')), awards = R.awards || [], recs = (R.recs || []).length, jobs = (R.work || []).length, schools = (R.school || []).length;
    const n = (k, w) => `${k} ${w}${k === 1 ? '' : 's'}`, pv = pvOf();
    const cats = {
      profile: { of: 25, got: (P.photo ? 4 : 0) + (bio.length >= 40 ? 4 : 0) + (P.place ? 2 : 0) + (pv ? 5 : 0) + (li ? 4 : 0) + (cv ? 3 : 0) + (gh ? 3 : 0),
        line: [!P.photo && 'a photo', bio.length < 40 && 'a bio', !pv && 'a video on your photo', !li && 'LinkedIn', !cv && 'your résumé', !gh && 'GitHub or a website'].filter(Boolean).join(', ').replace(/^./, c => 'Missing ' + c) || 'Photo, video, bio and every link are here' },
      projects: { of: 25, got: ps.length ? Math.min(ps.length, 3) / 3 * 10 + RAW(withCover.length, own.length) * 5 + RAW(withLink.length, own.length) * 10 : 0,
        line: !ps.length ? 'No projects yet' : `${n(ps.length, 'project')}${own.length - withLink.length ? `, ${own.length - withLink.length} without a link` : ', every one opens'}` },
      proof: { of: 20, got: ps.length ? RAW(shown.length, recd.length) * 10 + RAW(withVid.length, own.length) * 10 : 0,
        line: !ps.length ? 'No recordings or videos yet' : [recd.length && `${shown.length} of ${n(recd.length, 'presentation')} shown`, own.length && `${withVid.length} of ${n(own.length, 'build')} with a video`].filter(Boolean).join(', ') },
      cred: { of: 30, got: (jobs ? 6 : 0) + (schools ? 4 : 0) + (certs.length ? Math.max(0, 5 - 2 * expired.length) : 0) + (awards.length ? 5 : 0) + Math.min(recs, 3) / 3 * 10,
        line: `${n(jobs, 'job')}, ${n(recs, 'recommendation')}${expired.length ? `, ${n(expired.length, 'expired certificate')}` : ''}` } };
    const score = Math.round(Object.values(cats).reduce((a2, x) => a2 + x.got, 0));
    /* what lifts it: one line each, the kind, the points, one action */
    /* every fix knows the thing it is for: its picture (or an icon), its name, where it stands, and where it is on the page */
    const F = [], per = (w, of) => Math.max(1, Math.round(w / Math.max(of, 1)));
    const add = (cat, label, main, sub, why, pts, act, go, cx) => F.push(Object.assign({ id: `${cat}|${label}|${main}`, cat, label, main, sub, why, pts, act, go }, cx));
    const me = { img: P.photo, round: true };
    if (!P.photo) add('profile', 'Add a photo', 'Your profile', 'No photo yet', 'A face makes the page feel like a person, not a file.', 4, 'Add photo', ['profile', null, 'media'], { icon: 'image', round: true, sel: '#hero .sz-head' });
    if (bio.length < 40) add('profile', 'Write your bio', 'Your profile', bio ? 'Your bio is one short line' : 'No bio yet', 'The first two lines are what a recruiter reads before anything else.', 4, 'Write it', ['profile', null, 'bio'], Object.assign({ sel: '#hero' }, me));
    if (!pv) add('profile', 'Add a profile video', 'Your photo', 'It does not play a video yet', 'One click on your photo and a recruiter hears how you think.', 5, 'Pick one', ['profile', null, 'media'], Object.assign({ sel: '#hero .sz-head' }, me));
    if (!li) add('profile', 'Add LinkedIn', 'Your profile links', 'No LinkedIn yet', 'It is the first place a recruiter checks.', 4, 'Add it', ['profile', null, 'links'], Object.assign({ sel: '#hero' }, me));
    if (!cv) add('profile', 'Add your résumé', 'Your profile links', 'No résumé yet', 'Nobody has to ask you for it.', 3, 'Add it', ['profile', null, 'links'], Object.assign({ sel: '#hero' }, me));
    if (!gh) add('profile', 'Add GitHub or a website', 'Your profile links', 'No GitHub or website yet', 'It shows the work itself.', 3, 'Add it', ['profile', null, 'links'], Object.assign({ sel: '#hero' }, me));
    const card = p => ({ img: thumbOf(p), co: coName(p), sel: `#app .sz-card[data-p="${p.id}"]` });
    recd.filter(p => !(p.video || p.shareRec)).forEach(p => add('proof', 'Show recording', p.title, `Your presentation${p.privateVideo && p.privateVideo.dur ? ` · ${p.privateVideo.dur}` : ''} · private now`, 'Your recording is the strongest proof on the page. It lets a recruiter hear you think.', per(10, recd.length), 'Show it', ['project', p.id], card(p)));
    own.filter(p => !vidOf(p)).forEach(p => add('proof', 'Add walkthrough video', p.title, 'Your own build · no video yet', 'Two minutes of you walking through it gives it the same proof as a Zero project.', per(10, own.length), 'Add video', ['project', p.id], card(p)));
    own.filter(p => !(linksOf(p).length || (p.deliverables || []).length)).forEach(p => add('projects', 'Add project link', p.title, 'Your own build · no link or file yet', 'A recruiter can open the work itself, not only read about it.', per(10, own.length), 'Add link', ['project', p.id], card(p)));
    own.filter(p => !coverOf(p)).forEach(p => add('projects', 'Add cover', p.title, 'No cover picture yet', 'The picture is the first thing anyone sees in your list.', per(5, own.length), 'Add cover', ['project', p.id], card(p)));
    if (ST) { const st = (k, label, why, act) => F.push({ id: `start|${k}`, cat: k === 'zero' ? 'proof' : 'profile', label, main: '', sub: '', why, pts: 0, act, go: ['import', k], first: true });
      if (!ST.li) st('li', 'Connect your LinkedIn', 'Fills your profile, experience, education, achievements, languages and recommendations.', 'Connect');
      if (!ST.cv) st('cv', 'Upload your résumé', 'Fills your projects, tools and links.', 'Upload'); }
    if (ps.length < 3 && (!ST || ST.cv)) add('projects', ps.length ? 'Add another project' : 'Add your first project', 'Projects', ps.length ? `${n(ps.length, 'project')} so far` : 'Nothing here yet', 'Projects are what get you hired on Zero. Three or more reads strong.', per(10, 3), 'Add project', ['project', null], { icon: 'plus', sel: 'sec:Projects' });
    (R.certs || []).forEach((c, i) => { if (!c.hidden && /expired/i.test(c.when || '')) add('cred', 'Renew or hide certificate', c.title, [c.by, c.when].filter(Boolean).join(' · '), 'An expired certificate reads as out of date. Renew it, or hide it from your portfolio.', 2, 'Review', ['ach', `cert:${i}`], { img: c.logo || Z.logoOf(c), tile: true, sel: `#app [data-k="cert:${i}"]` }); });
    if (!jobs) add('cred', 'Add a job', 'Experience', 'No jobs yet', 'Past work, even short, shows you can show up and deliver.', 6, 'Add job', ['work', null], { icon: 'work', sel: 'sec:Experience' });
    if (!schools) add('cred', 'Add your school', 'Education', 'No school yet', 'It tells a recruiter what you already know.', 4, 'Add school', ['school', null], { icon: 'school', sel: 'sec:Education' });
    if (recs < 3) add('cred', recs ? 'Ask for one more recommendation' : 'Ask for a recommendation', 'Recommendations', recs ? `${n(recs, 'recommendation')} so far · three reads strong` : 'None yet', 'Words from someone you worked with carry more weight than yours.', per(10, 3), 'Ask', ['rec', null], { icon: 'quote', sel: 'sec:Recommendations' });
    if (ST) { const waitLi = ['Add a photo', 'Write your bio', 'Add a profile video', 'Add LinkedIn', 'Add a job', 'Add your school', 'Ask for a recommendation', 'Ask for one more recommendation'], waitCv = ['Add your résumé', 'Add GitHub or a website'];
      for (let k = F.length - 1; k >= 0; k--) { const f = F[k]; if (f.first) continue; if ((!ST.li && waitLi.includes(f.label)) || (!ST.cv && waitCv.includes(f.label))) F.splice(k, 1); } }
    F.sort((x, y) => (y.first ? 1 : 0) - (x.first ? 1 : 0) || y.pts - x.pts);
    /* Zero's bar for the top 1% band, checked against what is really there */
    const bar = [['Every presentation you gave on Zero is shown', recd.length && shown.length === recd.length], ['A walkthrough video on every build of your own', own.length && withVid.length === own.length],
      ['A link or file on every project', own.length && withLink.length === own.length], ['Your photo plays a video', !!pv], ['LinkedIn, a résumé and GitHub or a website', li && cv && gh],
      ['Three recommendations or more', recs >= 3], ['No expired certificates on show', certs.length && !expired.length]].map(([t, ok]) => [t, !!ok]);
    return { score, cats, fixes: F, bar }; };
  const grade = r => r >= .95 ? 'A+' : r >= .88 ? 'A' : r >= .82 ? 'A-' : r >= .76 ? 'B+' : r >= .7 ? 'B' : r >= .64 ? 'B-' : r >= .58 ? 'C+' : r >= .5 ? 'C' : 'D';
  const band = sc => sc >= 95 ? 'Top 1% band' : sc >= 90 ? 'Top 5% band' : sc >= 82 ? 'Top 10% band' : sc >= 72 ? 'Top 25% band' : 'Getting there';
  const agoOf = at => { const s2 = Math.round((Date.now() - at) / 1000); return s2 < 45 ? 'just now' : s2 < 3600 ? `${Math.max(1, Math.round(s2 / 60))} min ago` : `${Math.round(s2 / 3600)} h ago`; };
  const log = []; let lastScore = readP().score;

  /* v82: on a phone the words say tap, not click */
  const TOUCH = matchMedia('(pointer: coarse)').matches;
  /* ---------- the top bar: the score is a chip, like Grammarly's overall score ---------- */
  const drawTop = () => { const ago = savedAt ? Math.round((Date.now() - savedAt) / 1000) : -1, sc = readP().score, open = document.body.classList.contains('ed-insopen');
    top.innerHTML = `<div class="ed-tl">${I.pen(15)}<b>Editing your portfolio</b><span class="ed-st${savedAt ? ' ok' : ''}">${savedAt ? `${I.check(13)}Saved${ago < 10 ? ' just now' : ''}` : (TOUCH ? 'Tap anything to change it' : 'Click anything to change it')}</span></div>
      <div class="ed-tr"><button class="ed-done" type="button" data-done>${I.check(14)}Done</button></div>`; };
  top.addEventListener('click', e => { if (e.target.closest('[data-done]')) return setMode(false);
    if (e.target.closest('[data-ins]')) return insOpen(!document.body.classList.contains('ed-insopen')); });

  /* a kind of fix done to several things reads as one line: "Add walkthrough videos 3" */
  /* a group says what is in it */
  const GW = { 'Show recording': k => `${k} of your Zero presentations are private.`, 'Add walkthrough video': k => `${k} of your own builds have no video yet.`, 'Add project link': k => `${k} of your own builds have no link or file yet.`, 'Add cover': k => `${k} projects have no cover picture yet.`, 'Renew or hide certificate': k => `${k} certificates have expired.` };
  const PL = { 'Show recording': 'Show recordings', 'Add walkthrough video': 'Add walkthrough videos', 'Add project link': 'Add project links', 'Add cover': 'Add covers', 'Renew or hide certificate': 'Renew or hide certificates' };
  /* ---------- the insights panel: it pushes the page, never covers it ---------- */
  const ins = h('aside', 'zj ed-ins'); ins.id = 'ed-ins'; ins.setAttribute('aria-label', 'Review your portfolio'); document.body.append(ins);
  let insCat = 'all', insOpenG = null, ctxSel = null; const insMore = { log: false }, FX = new Map(), GX = new Map();
  const fi = f => f.img ? `<span class="ed-fi${f.round ? ' round' : f.tile ? ' tile' : ''}"><img src="${esc(f.img)}" alt="" loading="lazy"></span>` : `<span class="ed-fi icon${f.round ? ' round' : ''}">${(I[f.icon] || I.plus)(16)}</span>`;
  const drawIns = () => { const r = readP(), all = r.fixes, list = insCat === 'all' ? all : all.filter(f => f.cat === insCat);
    FX.clear(); GX.clear(); all.forEach(f => FX.set(f.id, f));
    const groups = []; list.forEach(f => { const g = groups.find(x => x.label === f.label && x.cat === f.cat); if (g) g.items.push(f); else groups.push({ id: `${f.cat}|${f.label}`, cat: f.cat, label: f.label, items: [f] }); });
    groups.forEach(g => { g.pts = g.items.reduce((a2, f) => a2 + f.pts, 0); GX.set(g.id, g); }); groups.sort((x, y) => y.pts - x.pts);
    if (insOpenG === null) { const fg = groups.find(g => g.items.length > 1); insOpenG = fg ? fg.id : ''; }
    if (ctxSel && !FX.has(ctxSel) && !GX.has(ctxSel)) { ctxSel = null; ctxClear(); }
    const tab = (id, label, color, tail) => `<button type="button" role="tab" class="ed-pt" data-cat="${id}" aria-selected="${insCat === id}" style="--c:${color}">${id === 'all' ? '' : '<i aria-hidden="true"></i>'}<span>${label}</span><b>${tail}</b></button>`;
    const count = k => all.filter(f => f.cat === k).length;
    const cta = f => `<button class="zj-sec zj-sm ed-cta" type="button" data-go="${esc(JSON.stringify(f.go))}">${esc(f.act)}</button>`;
    const one = f => `<div class="ed-fx${ctxSel === f.id ? ' sel' : ''}" style="--c:${CATS[f.cat][1]}"><div class="ed-fr"><button class="ed-fsel" type="button" data-sel="${esc(f.id)}" title="Show it on your portfolio">${fi(f)}<span class="ed-fm"><b>${esc(f.label)}</b><span class="ed-ft">${esc(f.main)}</span><em>${esc(f.sub)}</em><p>${esc(f.why)}</p></span></button><span class="ed-fs"><strong>+${f.pts}</strong>${cta(f)}</span></div></div>`;
    const many = g => { const open = insOpenG === g.id, k = g.items.length, f0 = g.items[0];
      return `<div class="ed-fx ed-fg${open ? ' open' : ''}${ctxSel === g.id ? ' sel' : ''}" style="--c:${CATS[g.cat][1]}"><div class="ed-fr"><button class="ed-fsel" type="button" data-g="${esc(g.id)}" aria-expanded="${open}"><span class="ed-fi stack">${g.items.slice(0, 3).map(f => f.img ? `<img src="${esc(f.img)}" alt="" loading="lazy">` : '').join('')}</span><span class="ed-fm"><b>${esc(PL[g.label] || g.label)}<i class="ed-cnt">${k}</i></b><span class="ed-ft">${esc(GW[g.label] ? GW[g.label](k) : `${k} to do`)}</span><p>${esc(f0.why)}</p></span></button><span class="ed-fs"><strong>+${g.pts}</strong><button class="ed-fxc" type="button" data-g="${esc(g.id)}" aria-label="${open ? 'Hide' : 'Show'} the ${k}">${I.down(16)}</button></span></div>
        ${open ? `<div class="ed-fxl">${g.items.map(f => `<div class="ed-fr ed-fri${ctxSel === f.id ? ' sel' : ''}"><button class="ed-fsel" type="button" data-sel="${esc(f.id)}" title="Show it on your portfolio">${fi(f)}<span class="ed-fm"><span class="ed-ft">${esc(f.main)}</span><em>${esc(f.sub)}</em></span></button><span class="ed-fs"><strong>+${f.pts}</strong>${cta(f)}</span></div>`).join('')}</div>` : ''}</div>`; };
    ins.innerHTML = `<div class="ed-grip" role="separator" aria-orientation="vertical" aria-label="Resize the panel. Arrow keys make it wider or narrower" tabindex="0"></div><header class="ed-insh"><b>Review your portfolio</b><button class="ed-x" type="button" data-insx aria-label="Close">${I.x(16)}</button></header>
      <div class="ed-insb">
        <div class="ed-sc2"><b>${r.score}</b><em>/100</em><span>Portfolio score</span></div>
        <nav class="ed-pts" role="tablist" aria-label="Kinds of fixes">${tab('all', 'All', '#131417', all.length)}${Object.keys(CATS).map(k => tab(k, CATS[k][0], CATS[k][1], count(k) || I.check(11))).join('')}</nav>
        <div class="ed-fxw">${groups.length ? groups.map(g => g.items.length > 1 ? many(g) : one(g.items[0])).join('') : `<div class="ed-sgnone"><i>${I.check(14)}</i><b>Nothing to fix${insCat === 'all' ? '' : ` in ${CATS[insCat][0]}`}</b></div>`}</div>
        ${log.length ? `<details class="ed-more" data-more="log"${insMore.log ? ' open' : ''}><summary><span>What you changed</span><em>${log.length}</em>${I.down(14)}</summary><div class="ed-morein">${log.slice(0, 10).map(x => `<div class="ed-log"><span>${esc(x.t)}</span>${x.d > 0 ? `<em class="up">+${x.d}</em>` : x.d < 0 ? `<em>${x.d}</em>` : ''}<time>${agoOf(x.at)}</time></div>`).join('')}</div></details>` : ''}
      </div>`; };
  /* the context on the page: the fix's thing gets an outline in the fix's colour and a label saying what to do there */
  const targetOf = f => { if (!f.sel) return null; if (f.sel.startsWith('sec:')) return secs().find(x => titleOf(x) === f.sel.slice(4)) || null; return $(f.sel); };
  const ctxClear = () => { $$('.ed-ctx').forEach(x => { x.classList.remove('ed-ctx', 'on'); x.style.removeProperty('--c'); }); $$('.ed-ctxtag').forEach(x => x.remove()); };
  const fixesOf = id => FX.has(id) ? [FX.get(id)] : GX.has(id) ? GX.get(id).items : [];
  const ctxShow = (id, persist, scroll) => { ctxClear(); let first = null;
    fixesOf(id).forEach(f => { const el = targetOf(f); if (!el) return; const fold = el.closest('.rl-xwrap'); if (fold && persist) { fold.classList.add('open'); const fb = $(`[data-fold="${fold.id}"]`); if (fb) fb.setAttribute('aria-expanded', 'true'); }
      el.classList.add('ed-ctx'); if (persist) el.classList.add('on'); el.style.setProperty('--c', CATS[f.cat][1]);
      const tag = h('span', 'ed-ctxtag', `<i aria-hidden="true"></i>${esc(f.label)}<b>+${f.pts}</b>`); el.appendChild(tag); first = first || el; });
    if (scroll && first) first.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
  const pick = id => { ctxSel = ctxSel === id ? null : id; if (!ctxSel) { ctxClear(); return drawIns(); }
    if (innerWidth < 900) insOpen(false); ctxShow(ctxSel, true, true); if (innerWidth >= 900) drawIns(); };
  /* the bar's words line up with the page's column, also while the panel pushes it */
  const alignTop = () => { const m = $('#app .sz-main'); if (!m || innerWidth < 700) { top.style.paddingLeft = top.style.paddingRight = ''; return; } const r = m.getBoundingClientRect(); top.style.paddingLeft = `${Math.max(16, r.left)}px`; top.style.paddingRight = `${Math.max(16, innerWidth - r.right)}px`; };
  const followTop = () => { const t0 = performance.now(); const f = () => { alignTop(); if (performance.now() - t0 < 420) requestAnimationFrame(f); }; f(); };
  addEventListener('resize', alignTop);
  const insOpen = on => { document.body.classList.toggle('ed-insopen', on); if (on) drawIns(); else if (innerWidth >= 900) { ctxSel = null; ctxClear(); } drawTop(); window.dispatchEvent(new Event('resize')); followTop(); };
  ins.addEventListener('click', e => { const t = e.target;
    if (t.closest('[data-insx]')) return insOpen(false);
    const c = t.closest('[data-cat]'); if (c) { insCat = c.dataset.cat; insOpenG = ''; drawIns(); const b2 = $(`[data-cat="${insCat}"]`, ins); if (b2) b2.focus({ preventScroll: true }); return; }
    const gr = t.closest('[data-g]'); if (gr) { const id = gr.dataset.g, opening = insOpenG !== id; insOpenG = opening ? id : ''; if (opening) { ctxSel = id; ctxShow(id, true, innerWidth >= 900); } else if (ctxSel === id) { ctxSel = null; ctxClear(); }
      drawIns(); const b2 = $(`.ed-fsel[data-g="${CSS.escape(id)}"]`, ins); if (b2) b2.focus({ preventScroll: true }); return; }
    const sl = t.closest('[data-sel]'); if (sl) { pick(sl.dataset.sel); const b2 = $(`[data-sel="${CSS.escape(sl.dataset.sel)}"]`, ins); if (b2) b2.focus({ preventScroll: true }); return; }
    const g = t.closest('[data-go]'); if (g) return go(JSON.parse(g.dataset.go));
  });
  ins.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const b2 = e.target.closest('[data-sel], .ed-fsel[data-g]'); if (!b2) return; const id = b2.dataset.sel || b2.dataset.g; ctxShow(id, id === ctxSel, false); });
  ins.addEventListener('pointerout', e => { if (e.pointerType !== 'mouse') return; const b2 = e.target.closest('[data-sel], .ed-fsel[data-g]'); if (!b2 || b2.contains(e.relatedTarget)) return; if (ctxSel) ctxShow(ctxSel, true, false); else ctxClear(); });
  /* the panel resizes from its edge (drag, or the arrow keys); a double click puts it back; the width is kept */
  const INSW = { min: 360, max: 680, def: 460 };
  const setInsW = w => { const v = Math.round(Math.max(INSW.min, Math.min(INSW.max, innerWidth - 560, w))); document.body.style.setProperty('--insw', `${v}px`); return v; };
  const keepW = () => { try { localStorage.setItem('zp-insw2', String(insW)); } catch (x) {} };
  let insW = INSW.def; try { insW = +localStorage.getItem('zp-insw2') || INSW.def; } catch (x) {} insW = setInsW(insW);
  ins.addEventListener('pointerdown', e => { const g = e.target.closest('.ed-grip'); if (!g) return; e.preventDefault(); g.setPointerCapture(e.pointerId); document.body.classList.add('ed-resizing');
    const mv = ev => { insW = setInsW(innerWidth - ev.clientX); alignTop(); };
    const up = () => { g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); document.body.classList.remove('ed-resizing'); keepW(); window.dispatchEvent(new Event('resize')); };
    g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); });
  ins.addEventListener('dblclick', e => { if (!e.target.closest('.ed-grip')) return; insW = setInsW(INSW.def); keepW(); followTop(); });
  ins.addEventListener('keydown', e => { if (!e.target.closest('.ed-grip') || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return; e.preventDefault(); insW = setInsW(insW + (e.key === 'ArrowLeft' ? 24 : -24)); keepW(); alignTop(); });
  addEventListener('resize', () => { insW = setInsW(insW); });
  ins.addEventListener('toggle', e => { const d = e.target.closest && e.target.closest('[data-more]'); if (d) insMore[d.dataset.more] = d.open; }, true);
  /* ---------- Getting started: every to-do at once, a checkbox, what to do, a small button or Skip ---------- */
  const side = R.me ? $('#pf-side') : null, GS = { seen: new Map(), manual: new Set(), skipped: new Set(), showSkipped: false };
  const TODO = { 'Show recording': (m, f) => `Show your ${f.co} presentation`, 'Add walkthrough video': m => `Add a video to ${m}`, 'Add project link': m => `Add a link to ${m}`, 'Add cover': m => `Add a cover to ${m}`, 'Renew or hide certificate': m => `Renew or hide ${m}` };
  const todoText = f => TODO[f.label] ? TODO[f.label](f.main, f) : f.label;
  const drawGS = () => { if (!side) return; const fx = readP().fixes; FX.clear(); fx.forEach(f => { FX.set(f.id, f); if (!GS.seen.has(f.id)) GS.seen.set(f.id, f); });
    const live = new Set(fx.map(f => f.id)), rows = [...GS.seen.values()].map(f => ({ f: FX.get(f.id) || f, done: !live.has(f.id) || GS.manual.has(f.id), skip: GS.skipped.has(f.id) }));
    const open = rows.filter(r => !r.done && !r.skip), done = rows.filter(r => r.done), skipped = rows.filter(r => r.skip && !r.done), total = rows.length;
    const row = r => { const f = r.f, id = esc(f.id); return `<li class="gs-i${r.done ? ' done' : ''}${r.skip && !r.done ? ' skipped' : ''}${ctxSel === f.id ? ' sel' : ''}" data-gid="${id}" style="--c:${CATS[f.cat][1]}">
        ${IMP && f.id === `start|${IMP.k}` && !r.done ? `<span class="gs-ck gs-load" role="img" aria-label="Importing"></span>` : `<button class="gs-ck" type="button" role="checkbox" aria-checked="${r.done}" data-gck="${id}" aria-label="${r.done ? 'Done' : 'Mark as done'}: ${esc(todoText(f))}">${r.done ? I.check(12) : ''}</button>`}
        <div class="gs-b"><button class="gs-t" type="button" data-gsel="${id}" title="Show it on your portfolio">${esc(todoText(f))}${f.id === 'start|cv' && !r.done ? '<em class="gs-opt">Optional</em>' : ''}</button>
        ${IMP && f.id === `start|${IMP.k}` && !r.done ? `<ol class="gs-steps" data-steps="${IMP.k}">${stepsHTML()}</ol>` : ''}
        ${r.done || (IMP && f.id === `start|${IMP.k}`) ? '' : `<div class="gs-a"><button class="zj-sec zj-sm" type="button" data-go="${esc(JSON.stringify(f.go))}">${esc(f.act)}</button>${r.skip ? `<button class="gs-skip" type="button" data-gunskip="${id}">Bring back</button>` : `<button class="gs-skip" type="button" data-gskip="${id}">Skip</button>`}</div>`}</div></li>`; };
    side.innerHTML = total ? `<section class="gs${GS.all ? ' all' : ''}" aria-labelledby="gs-h"><header class="gs-h"><h2 id="gs-h">Getting started</h2><span>${done.length} of ${total} done</span></header>
      <div class="gs-bar" aria-hidden="true"><i style="width:${(done.length / total * 100).toFixed(1)}%"></i></div>
      <ul class="gs-l">${open.map(row).join('')}${done.map(row).join('')}</ul>${total > 3 ? `<button class="gs-all" type="button" data-gall aria-expanded="${!!GS.all}">${GS.all ? 'Show fewer' : `Show all ${total}`}</button>` : ''}
      ${skipped.length ? `<button class="gs-more" type="button" data-gshow aria-expanded="${GS.showSkipped}">${GS.showSkipped ? 'Hide skipped' : `${skipped.length} skipped`}</button>${GS.showSkipped ? `<ul class="gs-l">${skipped.map(row).join('')}</ul>` : ''}` : ''}</section>`
      : `<section class="gs"><header class="gs-h"><h2>Getting started</h2></header><p class="gs-none">${I.check(14)}Your portfolio has everything it needs.</p></section>`; };
  if (side) { side.addEventListener('click', e => { const gt = e.target.closest('[data-goto]'); if (gt) { goSec(gt.dataset.goto, true); markNew(gt.dataset.goto); return; } }); }
  if (side) { side.addEventListener('click', e => { const t = e.target;
      const g = t.closest('[data-go]'); if (g) { e.stopPropagation(); return go(JSON.parse(g.dataset.go)); }
      const sk = t.closest('[data-gskip]'); if (sk) { GS.skipped.add(sk.dataset.gskip); if (ctxSel === sk.dataset.gskip) { ctxSel = null; ctxClear(); } return drawGS(); }
      const us = t.closest('[data-gunskip]'); if (us) { GS.skipped.delete(us.dataset.gunskip); return drawGS(); }
      const ck = t.closest('[data-gck]'); if (ck) { const id = ck.dataset.gck; if (GS.manual.has(id)) GS.manual.delete(id); else if (FX.has(id)) GS.manual.add(id); drawGS(); const b2 = $(`[data-gck="${CSS.escape(id)}"]`, side); if (b2) b2.focus({ preventScroll: true }); return; }
      if (t.closest('[data-gshow]')) { GS.showSkipped = !GS.showSkipped; return drawGS(); }
      if (t.closest('[data-gall]')) { GS.all = !GS.all; return drawGS(); }
      const sl = t.closest('[data-gsel]'); if (sl) { const id = sl.dataset.gsel; if (!FX.has(id)) return; ctxSel = ctxSel === id ? null : id; if (ctxSel) ctxShow(id, true, true); else ctxClear(); drawGS(); } });
    side.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const li = e.target.closest('.gs-i'); if (!li || li.classList.contains('done') || !FX.has(li.dataset.gid)) return; ctxShow(li.dataset.gid, li.dataset.gid === ctxSel, false); });
    side.addEventListener('pointerout', e => { if (e.pointerType !== 'mouse') return; const li = e.target.closest('.gs-i'); if (!li || li.contains(e.relatedTarget)) return; if (ctxSel) ctxShow(ctxSel, true, false); else ctxClear(); });
    drawGS(); }

  /* ---------- Share: the public link, its end hers to change ---------- */
  const slugOf = t => String(t || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'me';
  let handle = slugOf(P.name); const shareEl = h('div', 'zj ed-share'); shareEl.hidden = true; shareEl.setAttribute('role', 'dialog'); shareEl.setAttribute('aria-label', 'Share your portfolio'); document.body.append(shareEl);
  const linkOfH = hd => `${location.origin}/p/${hd}`;
  const okHandle = v => /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/.test(v) && !/--/.test(v);
  const drawShare = () => { shareEl.innerHTML = `<header class="ed-shh"><b>Share your portfolio</b><button class="ed-x" type="button" data-shx aria-label="Close">${I.x(16)}</button></header>
      <p class="ed-shp">Anyone with the link sees your portfolio. Your to-dos and editing stay with you.</p>
      <label class="ed-l" for="ed-hdl">Your link</label>
      <div class="ed-shl"><span>${esc(location.host)}/p/</span><input id="ed-hdl" class="ed-in" value="${esc(handle)}" spellcheck="false" autocomplete="off" aria-describedby="ed-sherr"></div>
      <p class="ed-err" id="ed-sherr" hidden></p>
      <div class="ed-sha"><a class="zj-sec zj-sm" data-shopen href="${esc(linkOfH(handle))}" target="_blank" rel="noopener">${I.link(13)}Open</a><button class="zj-key zj-sm" type="button" data-shcopy>Copy link</button></div>`; };
  const placeShare = btn => { const r = btn.getBoundingClientRect(), w = Math.min(380, innerWidth - 24); shareEl.style.width = `${w}px`; shareEl.style.top = `${Math.round(r.bottom + 8)}px`; shareEl.style.left = `${Math.round(Math.max(12, Math.min(r.right - w, innerWidth - w - 12)))}px`; };
  const openShare = btn => { drawShare(); shareEl.hidden = false; placeShare(btn); const i = $('#ed-hdl', shareEl); i.focus(); i.select(); };
  shareEl.addEventListener('input', e => { if (e.target.id !== 'ed-hdl') return; const v = e.target.value.toLowerCase().replace(/\s+/g, '-'); if (v !== e.target.value) e.target.value = v; const ok = okHandle(v), err = $('#ed-sherr', shareEl);
    err.hidden = ok; err.textContent = ok ? '' : v.length < 3 ? 'Make it 3 characters or more' : 'Use lowercase letters, numbers and single hyphens'; $('.ed-shl', shareEl).classList.toggle('bad', !ok);
    if (ok) { handle = v; $('[data-shopen]', shareEl).href = linkOfH(v); } $('[data-shcopy]', shareEl).disabled = !ok; });
  shareEl.addEventListener('click', e => { if (e.target.closest('[data-shx]')) { shareEl.hidden = true; return; }
    const c = e.target.closest('[data-shcopy]'); if (!c) return; const url = linkOfH(handle), done = () => { c.textContent = 'Copied'; setTimeout(() => { if (c.isConnected) c.textContent = 'Copy link'; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, () => { const i = $('#ed-hdl', shareEl); i.value = url; i.select(); done(); }); else done(); });
  document.addEventListener('click', e => { const sb = e.target.closest('[data-share]'); if (sb) { e.preventDefault(); return shareEl.hidden ? openShare(sb) : (shareEl.hidden = true); }
    if (!shareEl.hidden && !e.target.closest('.ed-share')) shareEl.hidden = true;
    /* Edit profile opens straight from the profile, outside the edit view too */
    if (!document.body.classList.contains('edit') && e.target.closest('#hero .pf-oacts [data-prof]')) { e.preventDefault(); setMode(true); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !shareEl.hidden) shareEl.hidden = true; });
  addEventListener('scroll', () => { if (!shareEl.hidden) { const b2 = $('#hero [data-share]'); if (b2) placeShare(b2); } }, { passive: true });

  /* every change is saved, logged with what it did to the score, and the bar and panel follow */
  const markSaved = msg => { savedAt = Date.now(); const sc = readP().score; if (msg) log.unshift({ t: msg, d: sc - lastScore, at: savedAt }); lastScore = sc;
    drawTop(); if (document.body.classList.contains('ed-insopen')) drawIns(); drawGS(); setTimeout(drawTop, 11000); };

  /* ---------- forms: what each thing holds and the rules for each field ---------- */
  const req = (min, max, what) => v => !String(v || '').trim() ? `Add ${what}` : String(v).trim().length < min ? `Write at least ${min} characters` : String(v).trim().length > max ? `Keep it under ${max} characters` : '';
  const opt = max => v => String(v || '').trim().length > max ? `Keep it under ${max} characters` : '';
  const urlRule = (need, host) => v => !String(v || '').trim() ? (need ? 'Add the link' : '') : !isUrl(v.trim()) ? 'That link does not open. Start it with https://' : host && !hostOf(v).endsWith(host) ? `Use your ${host} link` : '';
  const linksRule = v => (v || []).some(l => l.u && !isUrl(l.u.trim())) ? 'One link does not open. Start it with https://' : (v || []).some(l => !l.u && l.t) ? 'A label needs its link' : '';
  const linkCheck = v => { const L = v || [], seen = {};
    for (let i = 0; i < L.length; i++) { const l = L[i], p = PLAT[l.kind] || PLAT.other, u = (l.url || '').trim();
      if (!u) return { i, msg: `Add the ${p.l} link, or remove that row` };
      if (!isUrl(u)) return { i, msg: `The ${p.l} link does not open. Start it with https://` };
      if (p.host && !/^blob:/.test(u) && !p.host.some(x => hostOf(u).endsWith(x))) return { i, msg: `Your ${p.l} link should be on ${p.host[0]}` };
      if (l.kind === 'other' && !(l.label || '').trim()) return { i, msg: 'Give the other link a name' };
      if (!['site', 'other'].includes(l.kind)) { if (seen[l.kind]) return { i, msg: `${p.l} is here twice. Once is enough` }; seen[l.kind] = 1; } }
    return { i: -1, msg: '' }; };
  const linkListRule = v => linkCheck(v).msg;
  const vidChoices = () => [['', 'No video']].concat(projects().filter(p => vidOf(p)).map(p => [p.id, `${p.title}${p.video && p.video.dur ? ` (${p.video.dur})` : ''}`]), [['upload', 'Upload a short intro']]);
  const LANGLIST = ['English', 'Arabic', 'Bengali', 'Cantonese', 'Czech', 'Danish', 'Dutch', 'Filipino', 'Finnish', 'French', 'German', 'Greek', 'Gujarati', 'Hebrew', 'Hindi', 'Hungarian', 'Indonesian', 'Italian', 'Japanese', 'Kannada', 'Korean', 'Malay', 'Malayalam', 'Mandarin', 'Marathi', 'Nepali', 'Norwegian', 'Persian', 'Polish', 'Portuguese', 'Punjabi', 'Romanian', 'Russian', 'Sinhala', 'Spanish', 'Swahili', 'Swedish', 'Tamil', 'Telugu', 'Thai', 'Turkish', 'Ukrainian', 'Urdu', 'Vietnamese'];
  const BOLDK = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘B' : 'Ctrl+B';
  const SPECS = {
    profile: { title: 'Profile', fields: [
      { k: 'name', label: 'Name', type: 'text', half: true, test: req(2, 60, 'your name') },
      { k: 'tagline', label: 'Tagline', type: 'text', placeholder: 'Business Analyst at Scotiabank', hint: 'One line under your name, like a headline.', test: opt(100) },
      { k: 'place', label: 'Your location', type: 'text', half: true, placeholder: 'City, region', test: req(2, 60, 'your location') },
      { k: 'bio', label: 'Bio', type: 'textarea', rows: 6, max: 600, hint: `Start a line with - or 1. to make a list. ${BOLDK} makes words bold.`, test: opt(600) },
      { k: 'media', label: 'Photo and video', type: 'media', test: (v, d) => !d.photo ? 'Add a photo' : d.pvideo === 'upload' && !d.intro ? 'Upload your video, or pick one of yours' : '' },
      { k: 'links', label: 'Links', type: 'linklist', max: 10, test: linkListRule },
      ] },
    links: { title: 'Links', fields: [{ k: 'links', label: 'Your links', type: 'linklist', max: 10, test: linkListRule }] },
    bg: { title: 'Background', fields: [{ k: 'bg', label: 'Background', type: 'bgpick' }] },
    project: { title: 'Project', fields: [
      { k: 'title', label: 'Title', type: 'text', test: req(4, 90, 'a title') },
      { k: 'brief', label: 'Description', type: 'textarea', rows: 5, max: 500, hint: `Start a line with - or 1. to make a list. ${BOLDK} makes words bold.`, test: req(40, 500, 'a description') },
      { k: 'tools', label: 'Tools you used', type: 'tags', max: 12, placeholder: 'Type a tool, press Enter', test: v => (v || []).length ? '' : 'Add at least one tool', sug: d => chipRow('tool', 'Popular', Object.keys(TOOLBANK), d.tools) },
      { k: 'skills', label: 'Skills it shows', type: 'tags', max: 10, placeholder: 'Type a skill, press Enter', sug: d => chipRow('skill', 'From your Zero work', realSkills(), d.skills) },
      { k: 'links', label: 'Links', type: 'links', max: 3, test: linksRule },
      { k: 'files', label: 'Deliverables', type: 'files', max: 10, accept: ['pdf', 'docx', 'pptx', 'xlsx', 'csv', 'png', 'jpg', 'jpeg'], maxMB: 25 },
      { k: 'video', label: 'Video', type: 'video', maxMB: 500, maxMin: 15, hint: 'Now add a short video of you walking through the work. Any video file, up to 15 minutes.' },
      { k: 'cover', label: 'Cover image', type: 'cover' },
      { k: 'hidden', label: 'Hide this project from my portfolio', type: 'check' }] },
    zero: { title: 'Project built on Zero', note: 'Zero recorded this project and its reviews, so the title, what you did and the review stay as they are. You choose its cover and what shows.', fields: [
      { k: 'cover', label: 'Cover image', type: 'cover' },
      { k: 'shareRec', label: 'Show the recording of your presentation', type: 'check', when: d => d.privateVideo },
      { k: 'hidden', label: 'Hide this project from my portfolio', type: 'check' }] },
    work: { title: 'Job', fields: [
      { k: 'role', label: 'Title', type: 'text', test: req(2, 80, 'your title') },
      { k: 'org', label: 'Company', type: 'text', test: req(2, 80, 'the company') },
      { k: 'logo', label: 'Company logo', type: 'logo', from: 'org' },
      { k: 'type', label: 'Kind of work', type: 'select', opts: () => ['Full-time', 'Part-time', 'Contract, full-time', 'Co-op', 'Internship', 'Freelance'].map(x => [x, x]) },
      { k: 'start', label: 'Started', type: 'month', half: true, test: v => v ? '' : 'Add when you started' },
      { k: 'end', label: 'Ended', type: 'month', half: true, when: d => !d.now, test: (v, d) => d.now ? '' : !v ? 'Add when it ended' : d.start && v < d.start ? 'The end comes after the start' : '' },
      { k: 'now', label: 'I work here now', type: 'check' },
      { k: 'where', label: 'Where', type: 'text', placeholder: 'City, region · Remote or hybrid', test: opt(80) },
      { k: 'points', label: 'Description', type: 'lines', rows: 7, hint: 'One point per line. Each line shows as a bullet.', test: v => (v || []).some(x => x.length > 700) ? 'Keep each point under 700 characters' : (v || []).length > 8 ? 'Keep it to eight points' : '' }] },
    school: { title: 'School', fields: [
      { k: 'degree', label: 'Degree', type: 'text', test: req(2, 120, 'the degree') },
      { k: 'org', label: 'School', type: 'text', test: req(2, 80, 'the school') },
      { k: 'logo', label: 'School logo', type: 'logo', from: 'org' },
      { k: 'start', label: 'Started', type: 'month', half: true, test: v => v ? '' : 'Add when you started' },
      { k: 'end', label: 'Finished', type: 'month', half: true, test: (v, d) => !v ? 'Add when you finished, or when you will' : d.start && v < d.start ? 'The end comes after the start' : '' },
      { k: 'where', label: 'Where', type: 'text', test: opt(80) },
      { k: 'gpa', label: 'GPA', type: 'text', placeholder: '3.84 / 4.00', test: v => !v ? '' : !/^\d+(\.\d{1,2})?\s*\/\s*\d+(\.\d{1,2})?$/.test(v.trim()) ? 'Write it like 3.84 / 4.00' : +v.split('/')[0] > +v.split('/')[1] ? 'The first number is above the scale' : '' },
      { k: 'note', label: 'Honours', type: 'text', placeholder: 'Graduated with Honours', test: opt(80) }] },
    cert: { title: 'Certificate', fields: [
      { k: 'title', label: 'Certificate', type: 'text', test: req(2, 120, 'the certificate') },
      { k: 'by', label: 'Given by', type: 'text', test: req(2, 80, 'who gave it') },
      { k: 'issued', label: 'Issued', type: 'month', half: true, test: v => v ? '' : 'Add when you got it' },
      { k: 'expired', label: 'It has expired', type: 'check' },
      { k: 'url', label: 'Credential link', type: 'url', placeholder: 'https://', test: urlRule(false) },
      { k: 'hidden', label: 'Hide it from my portfolio', type: 'check' }] },
    award: { title: 'Award', fields: [
      { k: 'title', label: 'Award', type: 'text', test: req(2, 120, 'the award') },
      { k: 'by', label: 'Given by, and when', type: 'text', placeholder: 'Algonquin College, 2025', test: req(2, 120, 'who gave it') }] },
    lang: { title: 'Language', fields: [
      { k: 'name', label: 'Language', type: 'select', opts: d => [['', 'Pick a language']].concat(LANGLIST.filter(x => x === d.name || !(R.langs || []).some(l => l[0].toLowerCase() === x.toLowerCase())).map(x => [x, x])), test: v => v ? '' : 'Pick a language' },
      { k: 'level', label: 'How well', type: 'select', opts: () => ['Native or bilingual', 'Full professional', 'Professional working', 'Limited working', 'Elementary'].map(x => [x, x]) }] },
    tools: { title: 'Tools', fields: [
      { k: 'tools', label: 'Tools you use', type: 'tags', max: 30, placeholder: 'Type a tool, press Enter', test: v => (v || []).length ? '' : 'Add at least one tool', sug: d => chipRow('tool', 'Popular', Object.keys(TOOLBANK), d.tools) }] },
    skill: { title: 'Skills', fields: [
      { k: 'name', label: 'Group', type: 'text', placeholder: 'Business analysis', test: req(2, 40, 'a name for the group') },
      { k: 'items', label: 'Skills', type: 'tags', max: 15, placeholder: 'Type a skill, press Enter', test: v => (v || []).length ? '' : 'Add at least one skill', sug: d => chipRow('skill', 'From your Zero work', realSkills(), d.items) }] },
    /* v79: a certificate or an award, one form; an award can carry a link and a logo too */
    ach: { title: 'Achievement', fields: [
      { k: 'type', label: 'Type', type: 'select', half: true, opts: () => [['cert', 'Certificate'], ['award', 'Award']] },
      { k: 'issued', label: 'Issued', type: 'month', half: true, test: (v, d) => d.type === 'cert' && !v ? 'Add when you got it' : '' },
      { k: 'title', label: 'Name', type: 'text', placeholder: 'Google Data Analytics', test: req(2, 120, 'the name') },
      { k: 'by', label: 'Given by', type: 'text', placeholder: 'Coursera, Google, your college', test: req(2, 120, 'who gave it') },
      { k: 'logo', label: 'Logo', type: 'logo', from: 'by' },
      { k: 'url', label: 'Credential link', type: 'url', placeholder: 'https://', test: urlRule(false) },
      { k: 'expired', label: 'It has expired', type: 'check', when: d => d.type === 'cert' },
      { k: 'hidden', label: 'Hide it from my portfolio', type: 'check' }] },
    rec: { title: 'Ask for a recommendation', note: 'Recommendations are written by the people who know your work, so you cannot edit one. Ask someone for a new one.', fields: [
      { k: 'name', label: 'Their name', type: 'text', test: req(2, 80, 'their name') },
      { k: 'email', label: 'Their email', type: 'email', test: v => !String(v || '').trim() ? 'Add their email' : !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()) ? 'That email does not look right' : '' },
      { k: 'rel', label: 'How you know them', type: 'select', opts: () => ['They managed me', 'We worked together', 'They taught me', 'I managed them', 'A client'].map(x => [x, x]) },
      { k: 'note', label: 'A note to them', type: 'textarea', rows: 3, max: 300, test: opt(300) }] } };
  const NAMES = { ach: 'an achievement', profile: 'your profile', links: 'your links', bg: 'the background', project: 'a project', zero: 'a project', work: 'a job', school: 'a school', cert: 'a certificate', award: 'an award', lang: 'a language', tools: 'your tools', skill: 'a skill group', rec: 'a recommendation' };

  /* ---------- data into a form, and back ---------- */
  const load = (kind, key) => {
    if (kind === 'profile') return { photo: P.photo || '', pvideo: pvOf(), intro: P.intro || '', name: P.name, tagline: P.tagline || '', feat: featId(), place: P.place, bio: (P.bio || []).join('\n\n'),
      links: (P.links || []).map(([label, url, k]) => ({ kind: PLAT[k] ? k : 'other', url, label })), bg: Object.assign({ preset: 'charcoal', image: '' }, R.bg || {}) };
    if (kind === 'links') return { links: (P.links || []).map(([label, url, k]) => ({ kind: PLAT[k] ? k : 'other', url, label })) };
    if (kind === 'bg') return { bg: Object.assign({ preset: 'charcoal', image: '' }, R.bg || {}) };
    if (kind === 'project' || kind === 'zero') { const p = key ? Z.byId[key] : null;
      if (!p) return { video: '', cover: '', title: '', brief: '', links: [], tools: [], skills: [], files: [], hidden: false };
      const cover = p.shot ? p.shot.thumb : p.video ? p.video.thumb : R.screens && R.screens[p.id] ? R.screens[p.id][1] : '';
      if (kind === 'zero') return { cover, privateVideo: !!p.privateVideo, shareRec: !!p.shareRec, hidden: !!p.hidden };
      return { video: vidOf(p) ? { src: vidOf(p), dur: p.video ? p.video.dur : '', name: 'Walkthrough' } : '', cover, title: p.title, brief: p.brief, links: linksOf(p).map(l => ({ t: l.t, u: l.u })), tools: (p.tools || []).map(t => t.n), skills: (p.skills || []).map(s => Array.isArray(s) ? s[0] : s), files: (p.deliverables || []).map(d => ({ name: d[1], size: d[3] || 0 })), hidden: !!p.hidden }; }
    if (kind === 'ach') { const [t, i] = key ? key.split(':') : [pendingType || 'cert', null], x = i != null ? (t === 'cert' ? R.certs : R.awards)[+i] : {};
      return { type: t, title: x.title || '', by: x.by || '', issued: toMonth(x.when), expired: /expired/i.test(x.when || ''), url: x.url || '', logo: x.logo || (x.co ? Z.logoOf(x) : ''), hidden: !!x.hidden }; }
    if (kind === 'work') { const w = key == null ? {} : R.work[key]; const [a, b] = String(w.when || '').split(' to '); return { logo: key == null ? '' : Z.logoOf(w), role: w.role || '', org: w.org || '', type: w.type || 'Full-time', start: toMonth(a), now: /present/i.test(b || ''), end: toMonth(b), where: w.where || '', points: (w.points || []).slice() }; }
    if (kind === 'school') { const s = key == null ? {} : R.school[key]; const [a, b] = String(s.when || '').split(' to '); return { logo: key == null ? '' : Z.logoOf(s), degree: s.degree || '', org: s.org || '', start: toMonth(a), end: toMonth(b), where: s.where || '', gpa: s.gpa || '', note: s.note || '' }; }
    if (kind === 'cert') { const c = key == null ? {} : R.certs[key]; return { title: c.title || '', by: c.by || '', issued: toMonth(c.when), expired: /expired/i.test(c.when || ''), url: c.url || '', hidden: !!c.hidden }; }
    if (kind === 'award') { const a = key == null ? {} : R.awards[key]; return { title: a.title || '', by: a.by || '' }; }
    if (kind === 'lang') { const l = key == null ? ['', 'Full professional'] : R.langs[key]; return { name: l[0], level: l[1] }; }
    if (kind === 'tools') return { tools: (R.toolChips || []).map(t => t.n) };
    if (kind === 'skill') { const g = key == null ? { g: '', items: [] } : R.skills[key]; return { name: g.g, items: g.items.slice() }; }
    if (kind === 'rec') return { name: '', email: '', rel: 'We worked together', note: '' };
  };
  /* a logo the student set, found or uploaded; none clears the old one */
  const setLogo = (x, logo) => { if (logo) x.logo = logo; else { delete x.logo; delete x.co; } };
  const logoFor = n => { const all = (R.toolChips || []).concat(...projects().map(p => p.tools || [])); const t = all.find(x => x.n.toLowerCase() === n.toLowerCase() && (x.logo || x.html));
    if (t) return { logo: t.logo || null, html: t.html || null }; const b = Object.keys(TOOLBANK).find(k => k.toLowerCase() === n.toLowerCase()); return b ? { logo: TOOLBANK[b] } : {}; };
  function applyProfile(Pp, d) { Pp.photo = d.photo || Pp.photo; Pp.name = d.name.trim(); Pp.tagline = (d.tagline || '').trim(); Pp.place = d.place.trim(); Pp.bio = d.bio.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean); Pp.pvideo = d.pvideo; Pp.intro = d.intro || ''; return Pp; }
  const linksToP = d => d.links.map(l => [l.kind === 'other' ? (l.label || hostOf(l.url)).trim() : PLAT[l.kind].l, l.url.trim(), l.kind]);
  function applyProject(p, d) { p.title = d.title.trim(); p.brief = d.brief.trim(); p.tools = d.tools.map(n => Object.assign({ n }, logoFor(n))); p.skills = d.skills.map(n => [n]); p.hidden = !!d.hidden;
    p.deliverables = d.files.map(f => [kindOf(f.name), f.name, false, f.size]);
    const links = d.links.filter(l => isUrl(l.u)).map(l => ({ t: l.t || 'Open the project', u: l.u, host: hostOf(l.u) }));
    if (p.pz) { p.pz.title = p.title; p.pz.sum = p.brief; p.pz.rich = true; p.pz.links = links; p.pz.chips = p.tools.map(t => ({ n: t.n, html: t.html || (t.logo ? `<img class="lg" src="${t.logo}" alt="">` : '') })); } else p.links = links;
    if (d.video) { p.video = Object.assign({}, p.video || {}, { src: d.video.src, dur: d.video.dur || (p.video && p.video.dur) || '', thumb: d.cover || (p.video && p.video.thumb), poster: d.cover || (p.video && p.video.poster) }); delete p.shot; if (p.pz) { p.pz.vsrc = d.video.src; p.pz.poster = p.video.poster; } }
    else { delete p.video; if (p.pz) delete p.pz.vsrc; if (d.cover) { p.shot = { src: d.cover, thumb: d.cover, fit: 'cover' }; if (p.pz) p.pz.img = d.cover; } }
    return p; }
  const store = (kind, key, d) => {
    if (kind === 'profile') { applyProfile(P, d); P.links = linksToP(d); return; }
    if (kind === 'links') { P.links = linksToP(d); return; }
    if (kind === 'bg') { R.bg = copy(d.bg); return; }
    if (kind === 'zero') { const p = Z.byId[key]; p.shareRec = !!d.shareRec; p.hidden = !!d.hidden; const was = p.shot ? p.shot.thumb : p.video ? p.video.thumb : R.screens && R.screens[p.id] ? R.screens[p.id][1] : ''; if (d.cover && d.cover !== was) { if (p.video) p.video.thumb = d.cover; else p.shot = { src: d.cover, thumb: d.cover, fit: 'cover' }; } return; }
    if (kind === 'project') { let p = key ? Z.byId[key] : null;
      if (!p) { const id = 'new' + Date.now().toString(36); p = { id, title: '', brief: '', src: fromMonth(new Date().toISOString().slice(0, 7)) }; R.projects.unshift(p); Z.byId[id] = p; R.order = [id].concat(R.order || []); cur.key = id;
        p.pz = { id, real: true, own: true, title: '', sum: '', img: '', fit: 'cover', reviews: [], car: [], chips: [], links: [] }; Z.ZL.unshift(p.pz); }
      applyProject(p, d); return; }
    if (kind === 'work') { R.work = R.work || []; const w = key == null ? (R.work.unshift({}), R.work[0]) : R.work[key]; Object.assign(w, { role: d.role.trim(), org: d.org.trim(), type: d.type, when: `${fromMonth(d.start)} to ${d.now ? 'Present' : fromMonth(d.end)}`, where: d.where.trim(), points: d.points.filter(Boolean) }); setLogo(w, d.logo); return; }
    if (kind === 'school') { R.school = R.school || []; const s = key == null ? (R.school.unshift({}), R.school[0]) : R.school[key]; Object.assign(s, { degree: d.degree.trim(), org: d.org.trim(), when: `${fromMonth(d.start)} to ${fromMonth(d.end)}`, where: d.where.trim(), gpa: d.gpa.trim().replace(/\s*\/\s*/, ' / '), note: d.note.trim() }); setLogo(s, d.logo); return; }
    if (kind === 'cert') { R.certs = R.certs || []; const c = key == null ? (R.certs.unshift({}), R.certs[0]) : R.certs[key]; Object.assign(c, { title: d.title.trim(), by: d.by.trim(), when: fromMonth(d.issued) + (d.expired ? ', expired' : ''), url: d.url.trim(), hidden: !!d.hidden }); return; }
    if (kind === 'ach') { R.certs = R.certs || []; R.awards = R.awards || []; const o = { title: d.title.trim(), by: d.by.trim(), when: fromMonth(d.issued) + (d.type === 'cert' && d.expired ? ', expired' : ''), url: d.url.trim(), hidden: !!d.hidden };
      const into = d.type === 'cert' ? R.certs : R.awards; let x;
      if (key) { const [t, i] = key.split(':'), from = t === 'cert' ? R.certs : R.awards; if (t === d.type) x = from[+i]; else { x = from.splice(+i, 1)[0]; into.unshift(x); } } else { x = {}; into.unshift(x); }
      Object.assign(x, o); setLogo(x, d.logo); return; }
    if (kind === 'award') { R.awards = R.awards || []; const a = key == null ? (R.awards.unshift({}), R.awards[0]) : R.awards[key]; Object.assign(a, { title: d.title.trim(), by: d.by.trim() }); return; }
    if (kind === 'lang') { R.langs = R.langs || []; const l = [d.name.trim(), d.level]; if (key == null) R.langs.push(l); else R.langs[key] = l; return; }
    if (kind === 'tools') { R.toolChips = d.tools.map(n => Object.assign({ n }, logoFor(n))); return; }
    if (kind === 'skill') { R.skills = R.skills || []; const g = { g: d.name.trim(), items: d.items.slice() }; if (key == null) R.skills.push(g); else R.skills[key] = g; return; }
  };

  /* ---------- redraw one thing on the page with the page's own templates ---------- */
  const SECS = [['Projects', 'project'], ['Tools', 'tools'], ['Experience', 'work'], ['Education', 'school'], ['Achievements', 'ach'], ['Languages', 'lang'], ['Recommendations', 'rec'], ['Skills', 'skill']];
  const SEC = { project: 'Projects', zero: 'Projects', tools: 'Tools', skill: 'Skills', work: 'Experience', school: 'Education', cert: 'Achievements', award: 'Achievements', lang: 'Languages', rec: 'Recommendations' };
  const secs = () => $$('#app .sz-main > .sz-sec');
  const titleOf = s => ($('.sz-h h2', s) || {}).textContent;
  const sectionOf = kind => secs().find(s => titleOf(s) === SEC[kind]);
  const ensure = (kind, sel, html) => { const s = sectionOf(kind); if (!s) return null; let box = $(sel, s); if (box) return box;
    const add = $('.pf-pempty', s) || $('.pf-add', s); if (add) { add.insertAdjacentHTML('beforebegin', html); add.remove(); } else s.insertAdjacentHTML('beforeend', html);
    s.classList.remove('ed-empty'); return $(sel, s); };
  const linksHTML = Pp => (Pp.links || []).map(([label, url, k]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${Z.linkMark(k)}<span>${esc(label)}</span></a>`).join('<i class="pf-sep" aria-hidden="true"></i>');
  function drawProfile(Pp) { const hero = $('#hero'); $('.sz-who h1', hero).textContent = Pp.name;
    let tg = $('.pf-tag', hero); if (Pp.tagline && !tg) { tg = h('p', 'pf-tag'); $('.sz-who h1', hero).after(tg); } if (tg) { tg.textContent = Pp.tagline || ''; tg.hidden = !Pp.tagline; } $('.sz-loc', hero).lastChild.textContent = Pp.place;
    const img = $('.av-img', hero); if (img && Pp.photo) img.src = Pp.photo;
    const bio = $('#bio'); $('.rl-bio-in', bio).innerHTML = (Pp.bio || []).map(b => Z.rt(b)).join(''); bio.hidden = !(Pp.bio || []).length; const bm = $('#bio-more'); if (bm && !(Pp.bio || []).length) bm.hidden = true;
    drawLinks(Pp); drawAvatarVideo(Pp); window.dispatchEvent(new Event('resize')); }
  function drawLinks(Pp) { const hero = $('#hero'); $$('.ed-addlink', hero).forEach(x => x.remove()); let nav = $('.pf-links', hero); const html = linksHTML(Pp);
    if (!nav) { nav = h('nav', 'pf-links'); nav.setAttribute('aria-label', 'Links'); $('#bio-more').after(nav); }
    nav.innerHTML = html; decorate(); }
  /* the photo's video follows the profile: a project's recording (her face fills the circle) or an uploaded intro */
  function drawAvatarVideo(Pp) { const av = $('#av'); if (!av) return; const p = Pp.pvideo && Pp.pvideo !== 'upload' ? Z.byId[Pp.pvideo] : null;
    const src = Pp.pvideo === 'upload' ? (Pp.intro && Pp.intro.src) : p ? vidOf(p) : '';
    const oldV = $('#av-vid'); if (oldV && oldV.getAttribute('src') === src) return;
    const photo = Pp.photo ? `<img class="av-img" src="${esc(Pp.photo)}" alt="${esc(Pp.name)}">` : '';
    const fresh = h('div', `av${src ? ' av-has' : ''}${src && !(p && p.id === 'airbnb') ? ' av-cover' : ''}`); fresh.id = 'av';
    fresh.innerHTML = `<button class="av-b" type="button"${src ? ` aria-label="Play ${esc(Pp.name.split(' ')[0])}’s video"` : ' tabindex="-1" aria-hidden="true"'}><span class="av-c">${photo}${src ? `<video class="av-vid" id="av-vid" src="${esc(src)}" preload="none" playsinline></video>` : ''}</span>${src ? `<svg class="av-ring" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="av-g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--c-ring-a,#8ef0b4)"/><stop offset="1" style="stop-color:var(--c-ring-b,#1fb45a)"/></linearGradient></defs><circle class="av-tr" cx="50" cy="50" r="48.6" style="stroke:url(#av-g2)"/><circle class="av-pr" cx="50" cy="50" r="48.6" style="stroke:url(#av-g2)"/></svg><i class="av-play" aria-hidden="true">${Z.playI(12)}</i><i class="av-pause" aria-hidden="true">${Z.svg(12, '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>', 0, 'currentColor')}</i>` : ''}</button>${src ? `<button class="av-x" type="button" aria-label="Stop the video">${Z.xI(12)}</button><em class="av-time" aria-hidden="true"></em>` : ''}`;
    av.replaceWith(fresh); if (!src) return;
    const v = $('.av-vid', fresh), pr = $('.av-pr', fresh), camAt = p && p.id === 'airbnb' ? (R.camAt || 0) : 0, ringEl = $('.av-ring', fresh), tEl = $('.av-time', fresh);
    /* the ring is measured from the circle's real size every frame, the time sits on it (same as the page's own player) */
    const ring = () => { const L = Math.PI * 0.972 * ringEl.getBoundingClientRect().width, d = Math.min(v.duration || 0, PVMAX), f = d ? Math.min(1, v.currentTime / d) : 0;
      pr.style.strokeDasharray = `${L} ${L}`; pr.style.strokeDashoffset = L * f; tEl.textContent = d ? `${mmss(Math.max(0, d - v.currentTime))} left` : ''; };
    let raf = 0; const loop = () => { if (v.currentTime >= PVMAX) return stop(); ring(); if (camAt) fresh.classList.toggle('av-full', v.currentTime >= camAt); raf = fresh.classList.contains('big') ? requestAnimationFrame(loop) : 0; };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; v.pause(); v.currentTime = 0; fresh.classList.remove('big', 'playing', 'paused', 'live', 'av-full'); pr.style.strokeDasharray = '0 99999'; tEl.textContent = ''; };
    $('.av-b', fresh).addEventListener('click', () => { if (!fresh.classList.contains('big')) { fresh.classList.add('big', 'playing'); v.play().catch(() => {}); if (!raf) loop(); return; }
      if (v.paused) { v.play().catch(() => {}); fresh.classList.remove('paused'); fresh.classList.add('playing'); } else { v.pause(); fresh.classList.remove('playing'); fresh.classList.add('paused'); } });
    document.addEventListener('click', e => { if (fresh.isConnected && fresh.classList.contains('big') && !fresh.contains(e.target)) stop(); });
    v.addEventListener('playing', () => fresh.classList.add('live')); v.addEventListener('ended', stop);
    v.addEventListener('timeupdate', () => { if (!raf && fresh.classList.contains('big')) loop(); });
    $('.av-x', fresh).addEventListener('click', stop); }
  const langRow = (l, i) => `<div data-k="lang:${i}"><i class="sz-tile rl-lang" lang="${Z.langCode(l[0])[1]}">${Z.langCode(l[0])[0]}</i><span><b>${esc(l[0])}</b><em>${esc(l[1])}</em></span></div>`;
  const redraw = (kind, key) => {
    if (kind === 'profile') drawProfile(P);
    else if (kind === 'links') drawLinks(P);
    else if (kind === 'bg') applyBg(R.bg);
    else if (kind === 'project' || kind === 'zero') { const p = Z.byId[key]; let el = $(`#app .sz-card[data-p="${key}"]`); const html = Z.card(p);
      if (el) el.outerHTML = html; else { const box = ensure('project', '.sz-cards', '<div class="sz-cards"></div>'); if (box) box.insertAdjacentHTML('afterbegin', html); }
      el = $(`#app .sz-card[data-p="${key}"]`); el.classList.toggle('ed-hid', !!p.hidden); el.classList.toggle('ed-example', !!p.example);
      if (p.shareRec) { const t = $('.rl-lockt', el); if (t) t.innerHTML = `${Z.playI(10)}${p.privateVideo.label} · ${p.privateVideo.dur} · shown`; } }
    else if (kind === 'work') ensure('work', '.sz-rows', '<div class="sz-rows"></div>').innerHTML = R.work.map((w, i) => Z.job(w, i)).join('');
    else if (kind === 'school') ensure('school', '.sz-rows', '<div class="sz-rows"></div>').innerHTML = R.school.map((s, i) => Z.school(s, i)).join('');
    else if (kind === 'cert' || kind === 'award' || kind === 'ach') { const s = sectionOf('cert'); let wrap = $('.rv-ach', s); if (!wrap) wrap = ensure('cert', '.rv-ach', '<div class="rv-ach"></div>');
      const was = $('#cex', s), wasOpen = !!(was && was.classList.contains('open')), sh = R.certShow || 0, many = sh && (R.certs || []).length > sh;
      wrap.innerHTML = `${(R.certs || []).length ? `<div class="rv-achc"><h4 class="pf-gh">Certificates</h4><div class="sz-two sz-one${many ? ` rl-xwrap${wasOpen ? ' open' : ''}" id="cex` : ''}">${R.certs.map((c, i) => many && i >= sh ? Z.cert(c, i).replace('class="sz-cred rl-cert"', 'class="sz-cred rl-cert rl-xh"') : Z.cert(c, i)).join('')}</div>${many ? `<button class="rl-foldl" type="button" data-fold="cex" aria-expanded="${wasOpen}"><span class="m-c">See more</span><span class="m-o">See less</span></button>` : ''}</div>` : ''}${(R.awards || []).length ? `<div class="rv-achc"><h4 class="pf-gh">Awards</h4><div class="sz-two sz-one">${R.awards.map((a, i) => Z.award(a, i)).join('')}</div></div>` : ''}`;
      (R.certs || []).forEach((c, i) => { const el = $(`#app [data-k="cert:${i}"]`); if (el) el.classList.toggle('ed-hid', !!c.hidden); }); }
    else if (kind === 'lang') ensure('lang', '.rl-langs3', '<div class="rl-langs3"></div>').innerHTML = R.langs.map((l, i) => langRow(l, i)).join('');
    else if (kind === 'tools') { const box = ensure('tools', '.sz-tools', '<div class="sz-tools rv-tl" id="tlx"></div>'); box.innerHTML = R.toolChips.map(Z.toolChip).join(''); }
    else if (kind === 'skill') { const s = sectionOf('skill'); $$('.rl-sgroups, [data-fold="skx"]', s).forEach(x => x.remove()); const pa = $('.pf-add', s); if (pa) pa.remove(); s.insertAdjacentHTML('beforeend', `<div class="rl-sgroups">${R.skills.map((g, i) => Z.sgroup(g, i)).join('')}</div>`); s.classList.remove('ed-empty'); }
    Z.clampAll(); decorate(); };

  /* ---------- ideas: prompts and one-click suggestions beside every form ---------- */
  const realSkills = () => [...new Set([].concat(...R.projects.map(p => (p.skills || []).map(s => Array.isArray(s) ? s[0] : s))))].filter(Boolean);
  const sugs = (kind, list, has) => list.filter(x => !has.some(y => y.toLowerCase() === x.toLowerCase())).slice(0, 10).map(x => `<button class="ed-sug" type="button" data-sug="${kind}|${esc(x)}">${kind === 'tool' && TOOLBANK[x] ? `<img src="${TOOLBANK[x]}" alt="">` : kind === 'link' ? Z.linkMark(x) : ''}${esc(kind === 'link' ? PLAT[x].l : x)}</button>`).join('');
  const ideasHTML = () => '';
  const ideasUnused = () => { const k = cur.kind, d = cur.d; let pts = [], chips = '';
    if (k === 'project') { pts = ['Lead with the problem, then what you built, then what changed.', 'Put a number in if you have one: hours saved, money, people who used it.', 'A short walkthrough video shows how you think. Record your screen and talk.'];
      chips = `<p class="ed-idk">Tools people often add</p><div class="ed-sugs">${sugs('tool', Object.keys(TOOLBANK), d.tools || [])}</div>${realSkills().length ? `<p class="ed-idk">Skills from your Zero work</p><div class="ed-sugs">${sugs('skill', realSkills(), d.skills || [])}</div>` : ''}`; }
    if (k === 'zero') pts = ['Your recording is the strongest proof on your portfolio. Showing it lets a recruiter hear you think.', 'A frame where your work is on screen makes the best cover.'];
    if (k === 'profile') pts = ['Write the bio the way you would say it to a hiring manager: what you do, the problem you like solving, one result.', 'The first two lines show before See more, so lead with the strongest one.', 'Your photo plays your strongest presentation, or a short hello you record.', 'LinkedIn and a résumé are what recruiters open first. GitHub or a website shows the work itself.'];
    if (k === 'links') { pts = ['LinkedIn first, then where your work lives: GitHub for code, Behance or Dribbble for design, a website for everything.', 'Add your résumé as a link or a PDF so nobody has to ask for it.'];
      chips = `<p class="ed-idk">Add a platform</p><div class="ed-sugs">${sugs('link', Object.keys(PLAT).filter(x => !['other', 'site'].includes(x)), (d.links || []).map(l => l.kind))}</div>`; }
    if (k === 'bg') pts = ['A calm, dark colour keeps your name and photo the brightest things on the page.', 'A picture of your own work behind your name says what you do before anyone reads.'];
    if (k === 'work') pts = ['Start each point with a verb and end with what changed.', 'One number per point is plenty: how many people, how much time, how much money.', 'Example: "Built a Power BI report that replaced five manual spreadsheets for three managers."'];
    if (k === 'school') pts = ['Add your GPA only when it helps you. Honours and key courses work too.', 'A course list shows what you can already do on day one.'];
    if (k === 'cert') pts = ['Courses you finished on your own time count: Coursera, DataCamp, Google, AWS.', 'A credential link lets anyone check it in one click.'];
    if (k === 'ach') pts = ['Courses count: Coursera, DataCamp, Google, AWS. So do scholarships, dean’s lists and hackathons.', 'A credential link lets anyone check it in one click.'];
    if (k === 'award') pts = ['Scholarships, competitions, dean’s lists and hackathons all belong here.', 'Say who gave it and when. The name alone is not enough.'];
    if (k === 'lang') chips = `<p class="ed-idk">Common languages</p><div class="ed-sugs">${sugs('lang', ['English', 'Hindi', 'Punjabi', 'French', 'Spanish', 'Arabic', 'Mandarin', 'German', 'Portuguese', 'Urdu'], (R.langs || []).map(l => l[0]))}</div>`;
    if (k === 'tools') { pts = ['List the tools you would use on day one. Ten to fifteen reads strong.']; chips = `<p class="ed-idk">Add a tool</p><div class="ed-sugs">${sugs('tool', Object.keys(TOOLBANK), d.tools || [])}</div>`; }
    if (k === 'skill') { pts = ['Group skills the way a job post asks for them: analysis, data, delivery.']; chips = realSkills().length ? `<p class="ed-idk">Skills from your Zero work</p><div class="ed-sugs">${sugs('skill', realSkills(), d.items || [])}</div>` : ''; }
    if (k === 'rec') pts = ['Ask someone who saw your work up close: a manager, a teacher, a client.', 'Tell them one project you would like them to mention. It makes it easier to write.'];
    chips = ''; return pts.length ? `<div class="ed-ideas"><p class="ed-idt">${I.spark(14)}Ideas</p>${pts.length ? `<ul>${pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${chips}</div>` : ''; };

  /* ---------- the popup ---------- */
  const fieldHTML = (f, d) => { const v = d[f.k], id = 'ed-' + f.k, lab = `<label class="ed-l" for="${id}">${esc(f.label)}</label>`;
    let inp = '';
    if (f.type === 'text' || f.type === 'url' || f.type === 'email') inp = `<input class="ed-in" id="${id}" data-k="${f.k}" type="${f.type}" value="${esc(v || '')}" placeholder="${esc(f.placeholder || '')}" autocomplete="off">`;
    else if (f.type === 'month') { const st = (cur.part && cur.part[f.k]) || splitMY(v), Y = new Date().getFullYear();
      inp = `<div class="ed-my"><select class="ed-in" id="${id}" data-my="${f.k}:m" aria-label="${esc(f.label)}, month"><option value="">Month</option>${MON.map((m, i) => { const mm = String(i + 1).padStart(2, '0'); return `<option value="${mm}"${st.m === mm ? ' selected' : ''}>${m}</option>`; }).join('')}</select><select class="ed-in" data-my="${f.k}:y" aria-label="${esc(f.label)}, year"><option value="">Year</option>${Array.from({ length: 45 }, (_, i) => String(Y + 3 - i)).map(y => `<option${st.y === y ? ' selected' : ''}>${y}</option>`).join('')}</select></div>`; }
    else if (f.type === 'logo') inp = logoHTML(f, d);
    else if (f.type === 'textarea' || f.type === 'lines') inp = `<textarea class="ed-in" id="${id}" data-k="${f.k}" rows="${f.rows || 4}">${esc(f.type === 'lines' ? (v || []).join('\n') : v || '')}</textarea>${f.max ? `<span class="ed-count" data-c="${f.k}">${String(v || '').length} / ${f.max}</span>` : ''}`;
    else if (f.type === 'select') inp = `<select class="ed-in" id="${id}" data-k="${f.k}">${f.opts(d).map(([val, lbl]) => `<option value="${esc(val)}"${val === v ? ' selected' : ''}>${esc(lbl)}</option>`).join('')}</select>`;
    else if (f.type === 'check') return `<div class="ed-f ed-chk" data-f="${f.k}"><label><input type="checkbox" data-k="${f.k}"${v ? ' checked' : ''}><span>${esc(f.label)}</span></label></div>`;
    else if (f.type === 'tags') inp = `<div class="ed-tags" data-tags="${f.k}">${(v || []).map((t, i) => `<span class="ed-tag">${logoFor(t).logo ? `<img src="${logoFor(t).logo}" alt="">` : ''}${esc(t)}<button type="button" data-untag="${i}" aria-label="Remove ${esc(t)}">${I.x(12)}</button></span>`).join('')}<input class="ed-tagin" id="${id}" data-tagin="${f.k}" placeholder="${esc(f.placeholder || '')}"></div>`;
    else if (f.type === 'image') inp = `<div class="ed-drop ed-img${f.round ? ' ed-round' : ''}${v ? ' has' : ''}" data-drop="${f.k}" tabindex="0" role="button" aria-label="${v ? 'Replace' : 'Upload'} ${esc(f.label)}">${v ? `<img src="${esc(v)}" alt="">` : `<span>${I.upload(16)}<b>Upload</b></span>`}</div>${v ? `<div class="ed-acts"><button class="ed-lk" type="button" data-pick="${f.k}">Replace</button></div>` : ''}<input type="file" hidden data-file="${f.k}" accept="image/png,image/jpeg,image/webp">`;
    else if (f.type === 'video') inp = v ? `<div class="ed-vid"><video src="${esc(v.src)}" controls preload="metadata" playsinline></video></div><div class="ed-acts"><span class="ed-meta">${esc([v.name, v.dur, v.size ? mb(v.size) : ''].filter(Boolean).join(' · '))}</span><button class="ed-lk" type="button" data-pick="${f.k}">Replace</button><button class="ed-lk" type="button" data-unvid="${f.k}">Remove</button></div><input type="file" hidden data-file="${f.k}" accept="video/mp4,video/webm,video/quicktime">`
      : `<div class="ed-drop" data-drop="${f.k}" tabindex="0" role="button" aria-label="Upload ${esc(f.label)}"><span>${I.video(18)}<b>Drop a video or click to upload</b><em>MP4, WebM or MOV, up to ${f.maxMin} minutes, under ${f.maxMB} MB</em></span></div><input type="file" hidden data-file="${f.k}" accept="video/mp4,video/webm,video/quicktime">`;
    else if (f.type === 'cover') inp = coverHTML(d);
    else if (f.type === 'media') inp = mediaHTML(d);
    else if (f.type === 'feat') inp = featField(d);
    else if (f.type === 'files') inp = `<div class="ed-files">${(v || []).map((x, i) => `<div class="ed-file">${I.file(15)}<span><b>${esc(x.name)}</b><em>${x.size ? mb(x.size) : 'On file'}</em></span><button type="button" data-unfile="${f.k}:${i}" aria-label="Remove ${esc(x.name)}">${I.x(13)}</button></div>`).join('')}</div>${(v || []).length < f.max ? `<div class="ed-drop ed-fdrop" data-drop="${f.k}" tabindex="0" role="button" aria-label="Upload ${esc(f.label)}"><span>${I.upload(16)}<b>Drop files or click to upload</b><em>${f.accept.map(a => a.toUpperCase()).join(', ')}, under ${f.maxMB} MB each</em></span></div>` : ''}<input type="file" hidden data-file="${f.k}"${f.max > 1 ? ' multiple' : ''} accept="${f.accept.map(a => '.' + a).join(',')}">`;
    else if (f.type === 'links') inp = `<div class="ed-links">${(v || []).map((l, i) => `<div class="ed-lrow"><input class="ed-in" data-lk="${i}:t" value="${esc(l.t || '')}" placeholder="Label" aria-label="Link label"><input class="ed-in" data-lk="${i}:u" type="url" value="${esc(l.u || '')}" placeholder="https://" aria-label="Link"><button type="button" data-unlink="${i}" aria-label="Remove this link">${I.x(13)}</button></div>`).join('')}</div>${(v || []).length < f.max ? `<button class="ed-lk ed-addl" type="button" data-addlink>${I.plus(14)}Add a link</button>` : ''}`;
    else if (f.type === 'linklist') inp = `<div class="ed-ll">${(v || []).map((l, i) => `<div class="ed-llr"><span class="ed-llm">${Z.linkMark(l.kind)}</span><select class="ed-in" data-ll="${i}:kind" aria-label="Platform">${Object.keys(PLAT).map(k => `<option value="${k}"${k === l.kind ? ' selected' : ''}>${PLAT[k].l}</option>`).join('')}</select>${l.kind === 'other' ? `<input class="ed-in" data-ll="${i}:label" value="${esc(l.label || '')}" placeholder="Name" aria-label="Link name">` : ''}<input class="ed-in ed-llu" data-ll="${i}:url" type="url" value="${esc(/^blob:/.test(l.url || '') ? '' : l.url || '')}" placeholder="${esc(/^blob:/.test(l.url || '') ? l.label || 'PDF uploaded' : PLAT[l.kind].ph)}" aria-label="${esc(PLAT[l.kind].l)} link"><span class="ed-llp">${l.kind === 'resume' ? `<button class="ed-lk" type="button" data-pick="pdf${i}">${I.upload(13)}PDF</button><input type="file" hidden data-file="pdf${i}" accept=".pdf">` : ''}</span><button class="ed-llx" type="button" data-unll="${i}" aria-label="Remove this link">${I.x(13)}</button></div>`).join('')}</div>${(v || []).length < f.max ? `<div class="ed-addrow"><button class="zj-sec zj-sm ed-addlk" type="button" data-linkmenu aria-haspopup="menu">${I.plus(14)}Add a link</button></div>` : ''}`;
    else if (f.type === 'bgpick') inp = `<div class="ed-bgs">${Object.keys(BGS).map(k => `<button type="button" class="ed-bgo" data-bg="${k}" aria-pressed="${!v.image && v.preset === k}"><i style="background:${bgCss(k)}"></i><span>${BGS[k][0]}</span></button>`).join('')}${v.image ? `<button type="button" class="ed-bgo" aria-pressed="true"><i style="background:url('${esc(v.image)}') center/cover"></i><span>Your picture</span></button>` : ''}<button type="button" class="ed-bgo ed-add" data-pick="bgUp" aria-label="Upload your own background"><i>${I.plus(20)}</i><span>Your own</span></button></div><input type="file" hidden data-file="bgUp" accept="image/png,image/jpeg,image/webp">`;
    return `<div class="ed-f${f.half ? ' ed-half' : ''}${f.type === 'linklist' ? ' ed-flist' : ''}${['media', 'linklist', 'bgpick', 'feat'].includes(f.type) ? ' ed-part' : ''}" data-f="${f.k}">${['media', 'linklist', 'bgpick', 'feat'].includes(f.type) ? `<p class="ed-l">${esc(f.label)}</p>` : lab}${inp}${f.sug ? f.sug(d) : ''}${f.hint ? `<p class="ed-hint">${esc(f.hint)}</p>` : ''}<p class="ed-err" data-err="${f.k}" hidden></p></div>`; };
  /* the featured project sits on the right of the profile; it is picked by its picture */
  const featId = () => R.featured === 'none' ? 'none' : (Z.byId[R.featured] ? R.featured : (R.projects.find(p => p.video) || projects()[0] || {}).id);
  const featHTML = p => `<button class="pf-vt pf-feat" id="pf-feat" type="button" data-feat="${p.id}" data-p="${p.id}" aria-label="Open your featured project, ${esc(p.title)}"><span class="pf-vt-i"><img src="${esc(Z.shotOf(p))}" alt="">${p.video ? `<i class="pf-vt-p">${Z.playI(13)}</i><em>${esc(p.video.dur || '')}</em>` : ''}</span><span class="pf-vt-l">Featured project</span><span class="pf-vt-t">${esc(p.title.trim())}</span></button>`;
  const drawFeat = () => { const p = Z.byId[featId()], old = $('#pf-feat'); if (!p) { if (old) old.remove(); return; } if (old) old.outerHTML = featHTML(p); else { const r2 = $('#hero .pf-row2'); if (r2) r2.insertAdjacentHTML('beforeend', featHTML(p)); } };
  const featField = d => `<div class="ed-fl" role="radiogroup" aria-label="Featured project">${projects().filter(p => !p.hidden && !p.example).map(p => `<button type="button" class="ed-flr" data-featpick="${p.id}" role="radio" aria-checked="${d.feat === p.id}"><i class="ed-rad" aria-hidden="true"></i><span>${esc(p.title)}</span><em>${onZero(p) ? 'Built on Zero' : 'Your own'}${p.video && p.video.dur ? ` · ${esc(p.video.dur)}` : ''}</em></button>`).join('')}<button type="button" class="ed-flr ed-flnone" data-featpick="none" role="radio" aria-checked="${d.feat === 'none'}"><i class="ed-rad" aria-hidden="true"></i><span>Don’t feature a project</span><em>The top shows your profile only</em></button></div>`;
  /* months: two pickers, the value is whole only when both are set */
  const splitMY = v => { const [y, m] = String(v || '').split('-'); return { y: y || '', m: m || '' }; };
  /* suggestions sit right under the field they fill */
  const LANGS = ['English', 'Hindi', 'Punjabi', 'French', 'Spanish', 'Arabic', 'Mandarin', 'German', 'Portuguese', 'Urdu'];
  const chipRow = () => '';
  const chipRowUnused = (kind, label, list, has) => { const html = sugs(kind, list, has || []); return html ? `<div class="ed-fsug"><span class="ed-addk">${esc(label)}</span>${html}</div>` : ''; };
  /* a logo: found from the website (Google's favicon service, the biggest it has), or uploaded */
  const guessHost = name => { const w = String(name || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(x => x && !['inc', 'ltd', 'llc', 'limited', 'corp', 'corporation', 'co', 'the', 'plc', 'gmbh', 'technologies', 'technology'].includes(x)); return w.length ? w.join('') + '.com' : ''; };
  const cleanHost = v => String(v || '').trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[/?#\s]/)[0].toLowerCase();
  const logoHTML = (f, d) => { const st = cur.logo || {}, src = d.logo, guess = guessHost(d[f.from]);
    const note = st.state === 'checking' ? `Looking for the logo on ${st.host}` : src ? (st.state === 'found' ? `Found on ${st.host}` : st.state === 'up' ? 'Your upload' : 'Your logo') : st.state === 'none' ? `No logo on ${st.host}. Try its website, or upload one.` : 'Type the website and we find the logo, or upload your own.';
    return `<div class="ed-logo"><i class="sz-tile ed-lgt">${src ? `<img src="${esc(src)}" alt="">` : I.image(16)}</i>
      <div class="ed-lgb"><div class="ed-lgr"><input class="ed-in" data-logosite type="text" value="${esc(st.host || '')}" placeholder="${esc(guess || 'company.com')}" aria-label="Website to find the logo"><button class="zj-sec zj-sm" type="button" data-logofind>Find</button><button class="zj-sec zj-sm" type="button" data-pick="logoUp">${I.upload(13)}Upload</button></div>
        <p class="ed-meta">${esc(note)}${src ? `<button class="ed-lk ed-inl" type="button" data-unlogo>Remove</button>` : ''}</p></div></div>
      <input type="file" hidden data-file="logoUp" accept="image/png,image/jpeg,image/webp,image/svg+xml">`; };
  const findLogo = (raw, auto) => { const host = cleanHost(raw); if (!host || !/\.[a-z]{2,}$/.test(host) || !cur) return; const mine = cur; cur.logo = { state: 'checking', host }; redrawField('logo');
    const url = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=128`, img = new Image();
    const done = ok => { if (cur !== mine) return; if (ok) { cur.d.logo = url; cur.logo = { state: 'found', host }; } else cur.logo = { state: 'none', host }; redrawField('logo'); };
    img.onload = () => done(img.naturalWidth > 16); img.onerror = () => done(false); img.src = url; };
  /* the preview's stand-in picture while there is no cover yet */
  const PH = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="#f3f3f5"/><g fill="none" stroke="#a6a9b2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(296 156) scale(2)"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></g></svg>');
  /* the photo and the video it plays, side by side; the video is picked by looking at the videos themselves */
  const ADDLINK = ['linkedin', 'resume', 'github', 'site', 'x', 'instagram', 'behance', 'dribbble', 'youtube', 'medium', 'substack', 'other'];
  const posterOf = p => p.video ? (p.video.thumb || p.video.poster) : p.pz && p.pz.poster || '';
  /* the photo plays three minutes at most; a longer video plays its first three */
  const PVMAX = R.pvMax || 180, secsOf = t => { const x = String(t || '').split(':').map(Number); return x.length === 2 ? x[0] * 60 + x[1] : 0; };
  /* v85: two circles, the photo and the About me video; each shows what is there, a hover says Change, a tap changes it */
  const mediaHTML = d => { const sel = d.pvideo || '', up = d.intro || null, sp = sel && sel !== 'upload' ? Z.byId[sel] : null;
    const src = sel === 'upload' ? up && up.src : sp ? vidOf(sp) : '', name = sp ? sp.title : up ? up.name : '', full = sp ? secsOf(sp.video && sp.video.dur) : up ? up.secs || 0 : 0;
    const at = sp && sp.id === 'airbnb' && R.camAt ? R.camAt + 12 : sp ? 4 : 0.5;
    const over = (lab) => `<span class="ed-cov3" aria-hidden="true">${I.upload(16)}<em>${lab}</em></span><span class="ed-cbadge" aria-hidden="true">${I.pen(13)}</span>`;
    return `<div class="ed-two">
      <div class="ed-circ"><button type="button" class="ed-cb${d.photo ? ' has' : ''}" data-pick="photo" aria-label="${d.photo ? 'Change your profile photo' : 'Upload your profile photo'}">${d.photo ? `<img src="${esc(d.photo)}" alt="">` : `<span class="ed-cplus">${I.plus(22)}</span>`}${d.photo ? over('Change photo') : ''}</button>
        <b>Profile photo</b><span>${d.photo ? 'Tap to change it' : 'PNG, JPG or WebP, under 5 MB'}</span></div>
      <div class="ed-circ"><button type="button" class="ed-cb${src ? ' has' : ''}" data-pick="intro" aria-label="${src ? 'Change your About me video' : 'Upload your About me video'}">${src ? `<video data-cvid src="${esc(src)}#t=${at}" preload="auto" muted playsinline${sp && posterOf(sp) ? ` poster="${esc(posterOf(sp))}"` : ''}></video><i class="ed-cplay">${Z.playI(12)}</i>` : `<span class="ed-cplus">${I.plus(22)}</span>`}${src ? over('Change video') : ''}</button>
        <b>About me video</b><span>${src ? `${esc(name)}${full > PVMAX ? ` · plays the first ${mmss(PVMAX)}` : ''}` : 'Up to 3 minutes. A click on your photo plays it.'}</span>
        ${src ? `<span class="ed-cacts"><button class="ed-lk" type="button" data-watch>${Z.playI(10)}Watch</button><button class="ed-lk" type="button" data-unpv>Remove</button></span>` : ''}</div>
    </div><input type="file" hidden data-file="photo" accept="image/png,image/jpeg,image/webp"><input type="file" hidden data-file="intro" accept="video/*">`; };
  /* the cover: a moment from the video or your own picture; suggested covers sit right under it */
  const FR = new Map();
  const covCtx = () => { const p = cur.key ? Z.byId[cur.key] : null, d = cur.d; return { p, d, vsrc: cur.kind === 'zero' ? vidOf(p) : d.video && d.video.src, links: (d.links || []).filter(l => isUrl((l.u || '').trim())) }; };
  const coverSugs = () => { const { p, d, vsrc, links } = covCtx(), t = [];
    (FR.get(vsrc) || []).forEach(u => t.push([u, 'From your video']));
    if (p && R.screens && R.screens[p.id]) t.push([R.screens[p.id][0], 'Your presentation']);
    if (links[0]) t.push([SHOT(links[0].u.trim()), hostOf(links[0].u)]);
    if (d.cover && !t.some(x => x[0] === d.cover)) t.unshift([d.cover, 'Your cover']);
    const wait = vsrc && !(FR.get(vsrc) || []).length;
    return `${t.map(([u, l]) => `<button type="button" class="ed-cs" data-cs="${esc(u)}" aria-pressed="${d.cover === u}" title="${esc(l)}"><i><img src="${esc(u)}" alt="" loading="lazy"></i><em>${esc(l)}</em></button>`).join('')}${wait ? '<span class="ed-cs ed-cswait" aria-hidden="true"><i></i><em>From your video</em></span>' : ''}<button type="button" class="ed-cs ed-add" data-pick="coverUp" aria-label="Upload your own cover"><i>${I.plus(20)}</i><em>Your own</em></button>`; };
  const takeFrames = src => { if (!src || FR.has(src)) return; FR.set(src, []); const v = document.createElement('video'); v.crossOrigin = 'anonymous'; v.muted = true; v.preload = 'auto'; v.playsInline = true;
    const at = [.15, .4, .65, .9]; let i = 0;
    const next = () => { if (i < at.length) v.currentTime = (v.duration || 1) * at[i]; };
    v.addEventListener('loadedmetadata', next, { once: true });
    v.addEventListener('seeked', () => { try { const c = document.createElement('canvas'); c.width = 480; c.height = Math.round(480 * v.videoHeight / Math.max(1, v.videoWidth)) || 270; c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); FR.get(src).push(c.toDataURL('image/jpeg', .8)); } catch (e) { i = at.length; }
      i++; if (FR.get(src).length === 1 && cur && !cur.d.cover && covCtx().vsrc === src && $('[data-f="cover"]', scrim)) { redrawField('cover'); preview(); } next(); });
    v.src = src; };
  const autoCover = () => { const { vsrc } = covCtx(); return vsrc ? (FR.get(vsrc) || [])[0] || '' : ''; };
  const coverHTML = d => { const { vsrc } = covCtx(); takeFrames(vsrc); const auto = !d.cover ? autoCover() : '', img = d.cover || auto;
    const title = d.cover ? 'Your cover' : auto ? 'A moment from your video' : vsrc ? 'Taking a moment from your video' : 'No cover yet';
    const line = d.cover ? 'This is the picture your card shows.' : vsrc ? 'Your card shows this unless you upload your own image.' : 'Optional. Upload an image and your card shows it.';
    return `<div class="ed-cov2"><span class="ed-cov2i${img ? '' : ' none'}">${img ? `<img src="${esc(img)}" alt="">` : I.image(18)}</span>
      <div class="ed-cov2t"><b>${title}</b><span>${line}</span><div class="ed-acts"><button class="zj-sec zj-sm" type="button" data-pick="coverUp">${I.upload(13)}${d.cover ? 'Replace image' : 'Upload your own image'}</button>${d.cover ? '<button class="ed-lk" type="button" data-uncover>Remove</button>' : ''}</div></div>
      <input type="file" hidden data-file="coverUp" accept="image/png,image/jpeg,image/webp"></div>`; };

  const fieldsOf = () => SPECS[cur.kind].fields.filter(f => !f.when || f.when(cur.d));
  const openEditor = (kind, key, focus) => {
    if (kind === 'project' && key && onZero(Z.byId[key])) kind = 'zero';
    if (kind === 'cert' || kind === 'award') { key = key == null ? null : `${kind}:${key}`; kind = 'ach'; }
    cur = { logo: null, part: {}, kind, key, d: load(kind, key), isNew: key == null && !['tools', 'profile', 'links', 'bg'].includes(kind), touched: {}, coverFrom: null };
    const spec = SPECS[kind], p = kind === 'zero' ? Z.byId[key] : null;
    const canDel = !cur.isNew && ['project', 'work', 'school', 'ach', 'lang', 'skill'].includes(kind);
    const title = kind === 'rec' ? spec.title : cur.isNew ? `Add ${NAMES[kind]}` : p ? 'Project built on Zero' : `Edit ${NAMES[kind]}`;
    scrim.innerHTML = `<div class="ed-modal" role="dialog" aria-modal="true" aria-labelledby="ed-mt">
      <header class="ed-mh"><h3 id="ed-mt">${esc(title)}</h3><button class="ed-x" type="button" data-cancel aria-label="Close">${I.x(16)}</button></header>
      <div class="ed-mb"><div class="ed-mf">${spec.note ? `<p class="ed-note">${kind === 'zero' ? I.lock(14) : ''}<span>${esc(spec.note)}</span></p>` : ''}${p ? `<div class="ed-lockd"><b>${esc(p.title)}</b><p>${esc(p.brief)}</p></div>` : ''}<form class="ed-form" novalidate></form></div>
        <aside class="ed-pv" aria-label="Preview"><p class="ed-pvl">Preview</p><div class="ed-pvb"></div><div class="ed-idw2"></div></aside></div>
      <footer class="ed-foot">${canDel ? `<button class="ed-lk ed-del" type="button" data-del>${I.trash(14)}Delete</button>` : ''}<span class="ed-need" id="ed-need"></span><button class="zj-ghost zj-sm" type="button" data-cancel>Cancel</button><button class="zj-key zj-sm" type="button" data-save>${kind === 'rec' ? 'Send' : cur.isNew ? 'Add' : 'Save'}</button></footer></div>`;
    scrim.hidden = false; document.documentElement.style.overflow = 'hidden'; drawForm(); preview();
    setTimeout(() => { const w = focus && $(`[data-f="${focus}"]`, scrim), mf = $('.ed-mf', scrim);
      if (w && mf) w.scrollIntoView({ block: 'start' });
      const f = (w && $(focus === 'links' ? '.ed-sug' : '.ed-in, .ed-sug, [data-drop], button', w)) || $('.ed-form .ed-in, .ed-form .ed-tagin, .ed-form [data-drop], .ed-form button', scrim) || $('.ed-x', scrim); if (f) f.focus({ preventScroll: true }); }, 30); };
  const drawForm = () => { const form = $('.ed-form', scrim); if (!form) return; form.innerHTML = fieldsOf().map(f => fieldHTML(f, cur.d)).join(''); bindFrame(); validate(false); };
  const redrawField = k => { const f = SPECS[cur.kind].fields.find(x => x.k === k), w = $(`[data-f="${k}"]`, scrim); if (!w) return drawForm(); w.outerHTML = fieldHTML(f, cur.d); if (k === 'cover') bindFrame(); validate(false); preview(); };
  const validate = showAll => { let bad = 0;
    fieldsOf().forEach(f => { const pt = f.type === 'month' && cur.part[f.k], half = pt && !!pt.m !== !!pt.y;
      const e = half ? 'Pick the month and the year' : f.test ? f.test(cur.d[f.k], cur.d, cur.key) : ''; if (e) bad++;
      const box = $(`[data-err="${f.k}"]`, scrim); if (!box) return; const show = e && (showAll || cur.touched[f.k]); box.hidden = !show; box.textContent = show ? e : '';
      const w = $(`[data-f="${f.k}"]`, scrim); if (w) w.classList.toggle('bad', !!show);
      if (f.type === 'linklist') { const bi = show ? linkCheck(cur.d[f.k]).i : -1; $$('.ed-llr', scrim).forEach((r, i) => r.classList.toggle('bad', i === bi)); } });
    const need = $('#ed-need', scrim); if (need) need.textContent = bad ? `${bad} ${bad === 1 ? 'field needs' : 'fields need'} you` : '';
    const save = $('[data-save]', scrim); if (save) save.disabled = !!bad;
    return bad; };
  /* the preview: the thing as it will sit on the portfolio; ideas under it */
  let pvT = 0; const preview = () => { clearTimeout(pvT); pvT = setTimeout(() => { const box = $('.ed-pvb', scrim); if (!box || !cur) return; const d = cur.d, k = cur.kind; let html = '';
    const mini = (Pp, bg) => { const b = bg || R.bg || { preset: 'charcoal' }; return `<div class="ed-pvh" style="background:${b.image ? `linear-gradient(180deg,rgba(0,0,0,.42),rgba(0,0,0,.62)),url('${esc(b.image)}') center/cover` : bgCss(b.preset)}"><span class="ed-pva">${Pp.photo ? `<img src="${esc(Pp.photo)}" alt="">` : ''}${Pp.pvideo ? `<i>${Z.playI(10)}</i>` : ''}</span><b>${esc(Pp.name)}</b><span>${esc(Pp.place)}</span>${(Pp.bio || []).length ? `<p>${esc(Pp.bio.join(' '))}</p>` : ''}<nav class="pf-links">${linksHTML(Pp)}</nav></div>`; };
    if (k === 'project' || k === 'zero') { const base = cur.key ? copy(Z.byId[cur.key]) : { id: 'preview', title: '', brief: '' };
      /* the preview never shows a hole: what is not filled in yet shows as an example, quieter */
      const dd = Object.assign({}, d, { cover: d.cover || autoCover(), title: d.title || 'Your project title', brief: d.brief || 'What you did, in two lines: the problem, what you built and what changed because of it.', tools: (d.tools || []).length ? d.tools : ['Your tools'] });
      if (k === 'project') applyProject(base, dd); else if (d.cover) { if (base.video) base.video.thumb = d.cover; else base.shot = { src: d.cover, thumb: d.cover }; }
      if (!base.shot && !base.video && !base.zp && !(R.screens && R.screens[base.id])) base.shot = { src: PH, thumb: PH, fit: 'cover' };
      html = `<div class="sz-main${k === 'project' && !d.title ? ' ph-t' : ''}${k === 'project' && !d.brief ? ' ph-b' : ''}${k === 'project' && !(d.tools || []).length ? ' ph-c' : ''}"><div class="sz-cards">${Z.card(base)}</div></div>`; }
    else if (k === 'profile') { const Pp = Object.assign(applyProfile(copy(P), d), { links: linksToP({ links: d.links.filter(l => (l.url || '').trim()) }) }), L = P.level || 0, lv = (window.ZLV && ZLV[L]) || ['', '#0c0d10', '#3b4048', '#a3adba'], fp2 = Z.byId[d.feat];
      html = `<div class="ed-pvc"><div class="ed-pvband"${L ? ` data-tun data-still data-lv="${L}"` : ''} style="--ba:${lv[1]};--bb:${lv[2]};--bc:${lv[3]}">${L ? `<span class="ed-pvrank"><img src="${(Z.BSET[R.badgeSet] || Z.BSET.cur)(L)}" alt=""><span><b>Level ${L}</b></span></span>` : ''}</div><div class="ed-pvcb"><span class="ed-pva2">${Pp.photo ? `<img src="${esc(Pp.photo)}" alt="">` : ''}</span><b class="ed-pvn">${esc(Pp.name)}</b>${Pp.tagline ? `<span class="ed-pvt">${esc(Pp.tagline)}</span>` : ''}<span class="ed-pvl2">${esc(Pp.place)}</span>${(Pp.bio || []).length ? `<p>${Z.rflat(Pp.bio.join(' '))}</p>` : ''}<nav class="pf-links">${linksHTML(Pp)}</nav>${fp2 ? `<span class="ed-pvf"><img src="${esc(Z.shotOf(fp2))}" alt=""><span><em>Featured project</em>${esc(fp2.title)}</span></span>` : ''}</div></div>`; }
    else if (k === 'links') html = mini(Object.assign(copy(P), { links: linksToP({ links: d.links.filter(l => l.url) }) }));
    else if (k === 'bg') html = mini(P, d.bg);
    else if (k === 'work') html = `<div class="sz-main"><div class="sz-rows">${Z.job({ logo: d.logo, role: d.role || 'Title', org: d.org || 'Company', type: d.type, when: `${fromMonth(d.start) || 'Start'} to ${d.now ? 'Present' : fromMonth(d.end) || 'End'}`, where: d.where, points: d.points }, 0, 'pv')}</div></div>`;
    else if (k === 'school') html = `<div class="sz-main"><div class="sz-rows">${Z.school({ logo: d.logo, degree: d.degree || 'Degree', org: d.org || 'School', when: `${fromMonth(d.start) || 'Start'} to ${fromMonth(d.end) || 'End'}`, where: d.where, gpa: d.gpa, note: d.note }, 0)}</div></div>`;
    else if (k === 'ach') { const x = { logo: d.logo, title: d.title || (d.type === 'cert' ? 'Certificate' : 'Award'), by: d.by || 'Given by', when: fromMonth(d.issued) + (d.type === 'cert' && d.expired ? ', expired' : '') };
      html = `<div class="sz-main"><div class="sz-two sz-one">${d.type === 'cert' ? Z.cert(x, 0) : Z.award(x, 0)}</div></div>`; }
    else if (k === 'cert') html = `<div class="sz-main"><div class="sz-two sz-one">${Z.cert({ title: d.title || 'Certificate', by: d.by || 'Given by', when: fromMonth(d.issued) + (d.expired ? ', expired' : ''), url: '' }, 0)}</div></div>`;
    else if (k === 'award') html = `<div class="sz-main"><div class="sz-two sz-one">${Z.award({ title: d.title || 'Award', by: d.by || 'Given by' }, 0)}</div></div>`;
    else if (k === 'lang') html = `<div class="sz-main"><div class="rl-langs3">${langRow([d.name || 'Language', d.level], 0)}</div></div>`;
    else if (k === 'tools') html = `<div class="sz-main"><div class="sz-tools rv-tl open">${d.tools.map(n => Z.toolChip(Object.assign({ n }, logoFor(n)))).join('')}</div></div>`;
    else if (k === 'skill') html = `<div class="sz-main"><div class="rl-sgroups">${Z.sgroup({ g: d.name || 'Group', items: d.items }, 0)}</div></div>`;
    else if (k === 'rec') html = `<div class="ed-mail"><p><em>To</em>${esc(d.name || 'Their name')}${d.email ? ` &lt;${esc(d.email)}&gt;` : ''}</p><p><em>Subject</em>Would you write me a recommendation?</p><p>Hi ${esc((d.name || '').split(' ')[0] || 'there')}, ${esc(d.note || 'I am putting my portfolio together and a few lines from you would mean a lot.')}</p><p>${esc(P.name)}</p></div>`;
    box.innerHTML = html; const iw = $('.ed-idw2', scrim); if (iw) iw.innerHTML = ideasHTML(); }, 60); };

  /* ---------- the popup's inputs ---------- */
  const onField = t => { if (!cur || !SPECS[cur.kind]) return;
    if (t.dataset.k) { const f = SPECS[cur.kind].fields.find(x => x.k === t.dataset.k);
      cur.d[t.dataset.k] = t.type === 'checkbox' ? t.checked : f && f.type === 'lines' ? t.value.split('\n').map(x => x.replace(/^\s*(?:[•\-*]|\d+[.)])\s+/, '').trim()).filter(Boolean) : t.value;
      const c = $(`[data-c="${t.dataset.k}"]`, scrim); if (c && f) c.textContent = `${t.value.length} / ${f.max}`;
      if ((t.type === 'checkbox' || t.tagName === 'SELECT') && SPECS[cur.kind].fields.some(x => x.when)) { const keep = $('.ed-mf', scrim).scrollTop; drawForm(); $('.ed-mf', scrim).scrollTop = keep; } }
    if (t.dataset.lk) { const [i, part] = t.dataset.lk.split(':'); cur.d.links[+i][part] = t.value; if (part === 'u' && cur.coverFrom !== 'video') cur.coverFrom = null; }
    if (t.dataset.my) { const [k, part] = t.dataset.my.split(':'), st = cur.part[k] = cur.part[k] || splitMY(cur.d[k]); st[part] = t.value; cur.d[k] = st.m && st.y ? `${st.y}-${st.m}` : ''; cur.touched[k] = true; }
    if (t.dataset.ll) { const [i, part] = t.dataset.ll.split(':'); cur.d.links[+i][part] = t.value; cur.touched.links = true; if (part === 'kind') { redrawField('links'); return; } }
    validate(false); preview(); };
  scrim.addEventListener('input', e => { if (e.target.dataset.scrub != null) return scrub(e.target); onField(e.target); });
  scrim.addEventListener('change', e => { const t = e.target;
    if (t.dataset && (t.dataset.k || t.dataset.lk) && t.type !== 'checkbox' && t.tagName !== 'SELECT') onField(t);
    if (t.dataset && t.dataset.tagin && t.value.trim() && cur) addTag(SPECS[cur.kind].fields.find(x => x.k === t.dataset.tagin), t.value.trim());
    if (t.dataset && t.dataset.file && cur) { takeFiles(t.dataset.file, [...t.files]); t.value = ''; } });
  scrim.addEventListener('focusout', e => { if (!cur || !SPECS[cur.kind]) return; const k = e.target.dataset && (e.target.dataset.k || e.target.dataset.tagin); if (k) { cur.touched[k] = true; validate(false); }
    /* the logo looks itself up from the company's name the first time it is typed */
    const lf = SPECS[cur.kind] && SPECS[cur.kind].fields.find(x => x.type === 'logo'); if (lf && k === lf.from && !cur.d.logo && !cur.logo && String(cur.d[k] || '').trim().length > 1) findLogo(guessHost(cur.d[k]), true);
    if (e.target.dataset && e.target.dataset.lk) { cur.touched.links = true; validate(false); if ($('[data-f="cover"]', scrim) && !cur.d.cover) redrawField('cover'); }
    if (e.target.dataset && e.target.dataset.ll) { cur.touched.links = true; validate(false); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !scrim.hidden) { e.preventDefault(); if (!menu.hidden) { menu.hidden = true; return; } close(); } });
  const smartKeys = (t, e) => { const v = t.value, a = t.selectionStart, z = t.selectionEnd, ls = v.lastIndexOf('\n', a - 1) + 1;
    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'b') { e.preventDefault(); const sel = v.slice(a, z);
      if (sel) t.setRangeText(`**${sel}**`, a, z, 'end'); else { t.setRangeText('****', a, z, 'end'); t.setSelectionRange(a + 2, a + 2); } return true; }
    if (e.key === ' ' && a === z && /^\s*[-*]$/.test(v.slice(ls, a))) { e.preventDefault(); t.setRangeText(v.slice(ls, a).replace(/[-*]$/, '• '), ls, a, 'end'); return true; }
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && a === z) { const line = v.slice(ls, a), m = /^(\s*)(?:([•\-*])|(\d+)([.)]))\s+(.*)$/.exec(line); if (!m) return false;
      e.preventDefault(); if (!m[5].trim() && v.slice(a, (v.indexOf('\n', a) + 1 || v.length + 1) - 1).trim() === '') { t.setRangeText(m[1], ls, a, 'end'); return true; }
      const next = m[3] ? `${+m[3] + 1}${m[4]} ` : '• '; t.setRangeText(`\n${m[1]}${next}`, a, a, 'end');
      if (m[3]) { /* the numbers after keep counting */ let n = +m[3] + 1, at = t.selectionStart; const rest = t.value.slice(at).replace(/^([^\n]*)((?:\n\s*\d+[.)]\s[^\n]*)+)/, (all, head, tail) => head + tail.replace(/(\n\s*)\d+([.)])/g, (x, pre, d) => `${pre}${++n}${d}`)); t.value = t.value.slice(0, at) + rest; t.setSelectionRange(at, at); }
      return true; }
    return false; };
  scrim.addEventListener('keydown', e => { const t = e.target; if (e.key === 'Escape') return;
    if (t.tagName === 'TEXTAREA' && smartKeys(t, e)) { t.dispatchEvent(new Event('input', { bubbles: true })); return; }
    if (t.dataset && t.dataset.logosite != null && e.key === 'Enter') { e.preventDefault(); return findLogo(t.value || t.placeholder); }
    if (t.dataset && t.dataset.tagin && cur) { const k = t.dataset.tagin, f = SPECS[cur.kind].fields.find(x => x.k === k);
      if ((e.key === 'Enter' || e.key === ',') && t.value.trim()) { e.preventDefault(); addTag(f, t.value.trim().replace(/,$/, '')); }
      else if (e.key === 'Backspace' && !t.value && cur.d[k].length) { cur.d[k].pop(); redrawField(k); focusTag(k); } }
    const z = t.closest && t.closest('[data-drop]'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); $(`[data-file="${z.dataset.drop}"]`, scrim).click(); } });
  const errOn = (k, msg) => { const box = $(`[data-err="${k}"]`, scrim); if (!box) return; box.hidden = false; box.textContent = msg; $(`[data-f="${k}"]`, scrim).classList.add('bad'); };
  const focusTag = k => { const i = $(`[data-tagin="${k}"]`, scrim); if (i) i.focus(); };
  const addTag = (f, v) => { const L = cur.d[f.k]; if (v.length > 40) return errOn(f.k, 'Keep each one under 40 characters');
    if (L.some(x => x.toLowerCase() === v.toLowerCase())) return errOn(f.k, `${v} is already here`);
    if (L.length >= f.max) return errOn(f.k, `Keep it to ${f.max}`);
    L.push(v); cur.touched[f.k] = true; redrawField(f.k); focusTag(f.k); };
  /* uploads: type, size (and a video's length) are checked before anything is taken */
  const readImg = (x, done, k) => { if (!/^image\/(png|jpe?g|webp)$/.test(x.type)) return errOn(k, 'Use a PNG, JPG or WebP picture'); if (x.size > 5 * 1048576) return errOn(k, `Keep it under 5 MB. This one is ${mb(x.size)}`); const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(x); };
  const takeFiles = (k, files) => { if (!files.length) return;
    if (k === 'logoUp') { const x = files[0]; if (!/^image\/(png|jpe?g|webp|svg\+xml)$/.test(x.type)) return errOn('logo', 'Use a PNG, JPG, WebP or SVG');
      if (x.size > 2 * 1048576) return errOn('logo', `Keep it under 2 MB. This one is ${mb(x.size)}`); const r = new FileReader(); r.onload = () => { cur.d.logo = r.result; cur.logo = { state: 'up' }; redrawField('logo'); }; r.readAsDataURL(x); return; }
    if (k === 'coverUp') return readImg(files[0], url => { cur.d.cover = url; cur.touched.cover = true; redrawField('cover'); }, 'cover');
    if (k === 'bgUp') return readImg(files[0], url => { cur.d.bg = Object.assign({}, cur.d.bg, { image: url }); redrawField('bg'); }, 'bg');
    if (k === 'photo') return readImg(files[0], url => { cur.d.photo = url; cur.touched.media = true; redrawField('media'); }, 'media');
    if (k === 'intro') return takeVideo(files[0], 'media', 500, Infinity, v => { cur.d.intro = v; cur.d.pvideo = 'upload'; cur.touched.media = true; redrawField('media'); });
    if (/^pdf\d+$/.test(k)) { const x = files[0], i = +k.slice(3); if (extOf(x.name) !== 'pdf') return errOn('links', 'Use a PDF for your résumé'); if (x.size > 10 * 1048576) return errOn('links', `Keep the PDF under 10 MB. This one is ${mb(x.size)}`); cur.d.links[i].url = URL.createObjectURL(x); cur.d.links[i].label = x.name; return redrawField('links'); }
    const f = SPECS[cur.kind].fields.find(x => x.k === k); cur.touched[k] = true;
    if (f.type === 'image') return readImg(files[0], url => { cur.d[k] = url; redrawField(k); }, k);
    if (f.type === 'video') return takeVideo(files[0], k, f.maxMB, f.maxMin, v => { cur.d[k] = v; if (k === 'video') cur.coverFrom = 'video'; redrawField(k); if (k === 'video') redrawField('cover'); });
    const errs = []; files.forEach(x => { const ext = extOf(x.name);
      if (!f.accept.includes(ext)) return errs.push(`${x.name} is a .${ext} file. Use ${f.accept.join(', ')}`);
      if (x.size > f.maxMB * 1048576) return errs.push(`${x.name} is ${mb(x.size)}. Keep each under ${f.maxMB} MB`);
      if (cur.d[k].length >= f.max) return errs.push(`Keep it to ${f.max} ${f.max === 1 ? 'file' : 'files'}`);
      if (cur.d[k].some(y => y.name === x.name)) return errs.push(`${x.name} is already here`);
      cur.d[k].push({ name: x.name, size: x.size, url: URL.createObjectURL(x) }); });
    redrawField(k); if (errs.length) errOn(k, errs[0]); };
  /* a video is checked for its type, size and length before anything is taken */
  const takeVideo = (x, k, maxMB, maxMin, done) => {
    if (!/^video\//.test(x.type)) return errOn(k, 'That is not a video. Try an MP4');
    if (x.size > maxMB * 1048576) return errOn(k, `Keep it under ${maxMB} MB. This one is ${mb(x.size)}`);
    const url = URL.createObjectURL(x), probe = document.createElement('video'); probe.preload = 'metadata'; probe.muted = true;
    probe.onloadedmetadata = () => { const s2 = probe.duration;
      if (!isFinite(s2) || s2 <= 0) { URL.revokeObjectURL(url); return errOn(k, 'That video does not play here. Try another file'); }
      if (isFinite(maxMin) && s2 > maxMin * 60) { URL.revokeObjectURL(url); return errOn(k, `Keep it under ${maxMin} minutes. This one runs ${mmss(s2)}`); }
      done({ src: url, name: x.name, size: x.size, dur: mmss(s2), secs: s2 }); };
    probe.onerror = () => { URL.revokeObjectURL(url); errOn(k, 'That video does not play here. Try another file'); }; probe.src = url; };
  const bindFrame = () => { const v = $('[data-frame]', scrim); if (!v) return; const go2 = () => { const r = $('[data-scrub]', scrim); if (r) scrub(r); };
    v.addEventListener('loadedmetadata', go2, { once: true }); v.addEventListener('seeked', () => { const t = $('[data-t]', scrim); if (t) t.textContent = mmss(v.currentTime); }); };
  const scrub = r => { const v = $('[data-frame]', scrim); cur.scrub = +r.value; if (v && v.duration) v.currentTime = v.duration * r.value / 1000; };
  const grab = () => { const v = $('[data-frame]', scrim); if (!v || !v.videoWidth) return errOn('cover', 'The video is still loading. Try again in a moment');
    try { const c = document.createElement('canvas'); c.width = 1280; c.height = Math.round(1280 * v.videoHeight / v.videoWidth); c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
      cur.d.cover = c.toDataURL('image/jpeg', .86); cur.touched.cover = true; cur.moment = false; redrawField('cover'); }
    catch (e) { errOn('cover', 'This video does not allow a frame to be taken. Upload a picture instead'); } };
  const fetchShot = () => { const links = (cur.d.links || []).filter(l => isUrl((l.u || '').trim())); const sel = $('[data-shotlink]', scrim), l = links[sel ? +sel.value : 0]; if (!l) return;
    const st = $('[data-status]', scrim), btn = $('[data-fetch]', scrim), url = SHOT(l.u.trim()); st.textContent = `Taking a picture of ${hostOf(l.u)}. This takes a few seconds.`; btn.disabled = true;
    const img = new Image(); const done = ok => { clearTimeout(t); btn.disabled = false; if (!ok) { st.textContent = `I could not reach ${hostOf(l.u)}. Try again, or upload a picture.`; return; } cur.d.cover = url; cur.touched.cover = true; redrawField('cover'); };
    const t = setTimeout(() => done(false), 25000); img.onload = () => done(img.naturalWidth > 100); img.onerror = () => done(false); img.src = url; };
  scrim.addEventListener('click', e => { if (e.target === scrim) return close(); const t = e.target.closest('button,[data-drop]'); if (!t || !cur) return;
    if (t.matches('[data-cancel]')) return close();
    if (t.matches('[data-linkmenu]')) return menu.hidden ? openLinkMenu(t) : (menu.hidden = true);
    if (t.matches('[data-moment]')) { cur.moment = !cur.moment; return redrawField('cover'); }
    if (t.matches('[data-uncover]')) { cur.d.cover = ''; return redrawField('cover'); }
    if (t.matches('[data-cs]')) { cur.d.cover = t.dataset.cs; cur.touched.cover = true; return redrawField('cover'); }
    if (t.matches('[data-logofind]')) { const inp = $('[data-logosite]', scrim); return findLogo(inp.value || inp.placeholder); }
    if (t.matches('[data-unlogo]')) { cur.d.logo = ''; cur.logo = null; return redrawField('logo'); }
    if (t.matches('[data-from]')) { cur.coverFrom = t.dataset.from; return redrawField('cover'); }
    if (t.matches('[data-grab]')) return grab();
    if (t.matches('[data-fetch]')) return fetchShot();
    if (t.matches('[data-sug]')) { const [k, v] = t.dataset.sug.split('|');
      if (k === 'tool') return addTag(SPECS[cur.kind].fields.find(x => x.k === 'tools'), v);
      if (k === 'skill') return addTag(SPECS[cur.kind].fields.find(x => x.k === (cur.kind === 'skill' ? 'items' : 'skills')), v);
      if (k === 'lang') { cur.d.name = v; cur.touched.name = true; redrawField('name'); return; }
      if (k === 'link') { cur.d.links.push({ kind: v, url: '', label: '' }); cur.touched.links = false; redrawField('links'); const rows = $$('.ed-llr', scrim), last = rows[rows.length - 1]; if (last) $(v === 'other' ? '[data-ll$=":label"]' : '.ed-llu', last).focus(); return; } }
    if (t.matches('[data-watch]')) { const box = t.closest('.ed-circ').querySelector('.ed-cb'), v = $('[data-cvid]', box); if (!v) return;
      if (v.paused) { if (!box.dataset.started) { v.currentTime = 0; box.dataset.started = '1'; } v.muted = false; v.play().catch(() => {}); box.classList.add('playing'); t.innerHTML = 'Pause'; v.ontimeupdate = () => { if (v.currentTime >= PVMAX) { v.pause(); box.classList.remove('playing'); t.innerHTML = `${Z.playI(10)}Watch`; } }; }
      else { v.pause(); box.classList.remove('playing'); t.innerHTML = `${Z.playI(10)}Watch`; } return; }
    if (t.matches('[data-unpv]')) { cur.d.pvideo = ''; cur.d.intro = ''; cur.touched.media = true; return redrawField('media'); }
    if (t.matches('[data-featpick]')) { cur.d.feat = t.dataset.featpick; redrawField('feat'); const b = $(`[data-featpick="${t.dataset.featpick}"]`, scrim); if (b) b.focus({ preventScroll: true }); return; }
    if (t.matches('[data-pv]')) { const v = t.dataset.pv; if (v === 'upload' && !cur.d.intro) return $('[data-file="intro"]', scrim).click();
      cur.d.pvideo = v; cur.touched.media = true; redrawField('media'); const b = $(`[data-pv="${v}"]`, scrim); if (b) b.focus({ preventScroll: true }); return; }
    if (t.matches('[data-bg]')) { cur.d.bg = { preset: t.dataset.bg, image: '' }; return redrawField('bg'); }
    if (t.matches('[data-unbg]')) { cur.d.bg = Object.assign({}, cur.d.bg, { image: '' }); return redrawField('bg'); }
    if (t.matches('[data-drop]') || t.matches('[data-pick]')) { $(`[data-file="${t.dataset.drop || t.dataset.pick}"]`, scrim).click(); return; }
    if (t.matches('[data-unvid]')) { cur.d[t.dataset.unvid] = ''; if (cur.coverFrom === 'video') cur.coverFrom = null; redrawField(t.dataset.unvid); if (t.dataset.unvid === 'video') redrawField('cover'); return; }
    if (t.matches('[data-unfile]')) { const [k, i] = t.dataset.unfile.split(':'); cur.d[k].splice(+i, 1); return redrawField(k); }
    if (t.matches('[data-untag]')) { const k = t.closest('[data-tags]').dataset.tags; cur.d[k].splice(+t.dataset.untag, 1); cur.touched[k] = true; return redrawField(k); }
    if (t.matches('[data-addlink]')) { cur.d.links.push({ t: '', u: '' }); redrawField('links'); const ins = $$('[data-lk$=":u"]', scrim); if (ins.length) ins[ins.length - 1].focus(); return; }
    if (t.matches('[data-unlink]')) { cur.d.links.splice(+t.dataset.unlink, 1); return redrawField('links'); }
    if (t.matches('[data-addll]')) { const used = cur.d.links.map(l => l.kind), next = ['linkedin', 'github', 'site', 'x', 'instagram', 'resume'].find(k => !used.includes(k)) || 'other'; cur.d.links.push({ kind: next, url: '', label: '' }); redrawField('links'); const ins = $$('.ed-llu', scrim); if (ins.length) ins[ins.length - 1].focus(); return; }
    if (t.matches('[data-unll]')) { cur.d.links.splice(+t.dataset.unll, 1); cur.touched.links = true; return redrawField('links'); }
    if (t.matches('[data-save]')) return save();
    if (t.matches('[data-del]')) return del(); });
  scrim.addEventListener('dragover', e => { const z = e.target.closest('[data-drop]'); if (!z) return; e.preventDefault(); z.classList.add('over'); });
  scrim.addEventListener('dragleave', e => { const z = e.target.closest('[data-drop]'); if (z) z.classList.remove('over'); });
  scrim.addEventListener('drop', e => { const z = e.target.closest('[data-drop]'); if (!z || !cur) return; e.preventDefault(); z.classList.remove('over'); takeFiles(z.dataset.drop, [...e.dataTransfer.files]); });

  const close = () => { scrim.hidden = true; scrim.innerHTML = ''; cur = null; document.documentElement.style.overflow = ''; hl(null); };
  const save = () => { if (validate(true)) { const first = $('.ed-f.bad .ed-in, .ed-f.bad input, .ed-f.bad [data-drop], .ed-f.bad .ed-seg button', scrim); if (first) first.focus(); return; }
    const kind = cur.kind;
    if (kind === 'rec') { const who = cur.d.name.trim(); close(); return markSaved(`Asked ${who} for a recommendation`); }
    if ((kind === 'project' || kind === 'zero') && !cur.d.cover) { const fr = autoCover(); if (fr) cur.d.cover = fr; }
    const isNew = cur.isNew, d0 = cur.d, showed = kind === 'zero' && d0.shareRec && !Z.byId[cur.key].shareRec; store(kind, cur.key, cur.d); redraw(kind, cur.key); const key = cur.key; close();
    if (kind === 'project' && Z.byId[key].example) { delete Z.byId[key].example; R.order = [key].concat((R.order || []).filter(x => x !== key)); redraw('project', key); }
    const what = kind === 'project' || kind === 'zero' ? Z.byId[key].title : kind === 'profile' ? 'your profile' : kind === 'tools' ? 'your tools' : kind === 'lang' ? d0.name : kind === 'ach' ? d0.title.trim() : NAMES[kind];
    markSaved(showed ? `Showed your ${coName(Z.byId[key])} presentation` : `${isNew ? 'Added' : 'Updated'} ${what}`); distribute();
    const el = kind === 'project' || kind === 'zero' ? $(`#app .sz-card[data-p="${key}"]`) : null; if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); hl(el); setTimeout(() => hl(null), 1600); } };
  const del = () => { const { kind, key } = cur; if (!confirm('Delete this from your portfolio? This cannot be undone here.')) return;
    if (kind === 'project') { R.order = (R.order || []).filter(x => x !== key); R.projects = R.projects.filter(p => p.id !== key); const el = $(`#app .sz-card[data-p="${key}"]`); if (el) el.remove(); }
    else if (kind === 'ach') { const [t, i] = key.split(':'); (t === 'cert' ? R.certs : R.awards).splice(+i, 1); redraw('ach'); }
    else { const arr = { work: R.work, school: R.school, cert: R.certs, award: R.awards, lang: R.langs, skill: R.skills }[kind]; arr.splice(key, 1); redraw(kind); }
    const what = kind === 'project' ? 'a project' : NAMES[kind]; close(); distribute(); markSaved(`Deleted ${what}`); };

  /* ---------- the page in the edit view ---------- */
  const ADD = { project: 'Add a project', tools: 'Edit tools', skill: 'Add a skill group', work: 'Add a job', school: 'Add a school', lang: 'Add a language', rec: 'Ask for a recommendation' };
  const EMPTYLINE = { project: 'Add a project', tools: 'Add the tools you use', skill: 'Add your skills', work: 'Add a job', school: 'Add a school', ach: 'Add a certificate or award', lang: 'Add a language', rec: 'Ask someone for a recommendation' };
  /* every section shows in the edit view, even one with nothing in it yet */
  const injectMissing = () => { let prev = $('#tabs'); SECS.forEach(([t, k]) => { if (t === 'Skills') return; let s = secs().find(x => titleOf(x) === t);
      if (!s) { s = h('section', 'sz-sec ed-new', `<div class="sz-h"><h2>${t}</h2></div><button class="pf-add" type="button">${I.plus(16)}<span>${EMPTYLINE[k]}</span></button>`); prev.after(s); }
      prev = s; }); };
  const hiddenSec = s => s.classList.contains('tune-off') || s.classList.contains('ed-secoff');
  const tabOf = s => s.id ? $(`#tabs [data-s="${s.id}"]`) : null;
  const decorate = () => { if (!document.body.classList.contains('edit')) return;
    secs().forEach(s => { const head = $('.sz-h', s), t = titleOf(s), k = (SECS.find(x => x[0] === t) || [])[1]; if (!k) return; if (t === 'Skills') { s.classList.add('ed-skip'); return; }
      let sc = $('.ed-sc', head); if (!sc) { sc = h('span', 'ed-sc'); head.appendChild(sc); }
      const off = hiddenSec(s);
      sc.innerHTML = `${off ? `<em class="ed-hidtag">Hidden on your portfolio</em>` : ''}<button class="ed-ib" type="button" data-mv="-1" title="Move up" aria-label="Move ${t} up">${I.up(16)}</button><button class="ed-ib" type="button" data-mv="1" title="Move down" aria-label="Move ${t} down">${I.down(16)}</button><button class="ed-ib" type="button" data-eye title="${off ? 'Show on your portfolio' : 'Hide from your portfolio'}" aria-label="${off ? 'Show' : 'Hide'} ${t}">${off ? I.eyeOff(16) : I.eye(16)}</button>${k === 'ach' ? `<button class="ed-ib" type="button" data-achmenu aria-haspopup="menu" title="Add a certificate or an award" aria-label="Add a certificate or an award">${I.plus(18)}</button>` : k === 'tools' ? `<button class="ed-ib" type="button" data-add="tools" title="Add tools" aria-label="Add tools">${I.plus(18)}</button>` : k === 'rec' ? '' : `<button class="ed-ib" type="button" data-add="${k}" title="${ADD[k]}" aria-label="${ADD[k]}">${I.plus(18)}</button>`}`; });
    /* a project carries the same four as a section: up, down, hide, edit, under its words; it also drags */
    const cs = allCards();
    cs.forEach((c, i) => { const p = Z.byId[c.dataset.p]; if (!p) return; c.draggable = true; let pc = $('.ed-pc', c);
      if (!pc) { pc = h('span', 'ed-pc'); ($('.rl-foot', c) || $('.sz-ct', c)).appendChild(pc); }
      const sig = `${!!p.hidden}|${i === 0}|${i === cs.length - 1}|${featId() === p.id}`; if (pc.dataset.sig === sig) return; pc.dataset.sig = sig;
      const nm = esc(p.title);
      pc.innerHTML = `${p.hidden ? '<em class="ed-hidtag">Hidden</em>' : ''}<button class="ed-ib" type="button" data-pmv="-1" title="Move up" aria-label="Move ${nm} up"${i === 0 ? ' disabled' : ''}>${I.up(16)}</button><button class="ed-ib" type="button" data-pmv="1" title="Move down" aria-label="Move ${nm} down"${i === cs.length - 1 ? ' disabled' : ''}>${I.down(16)}</button><button class="ed-ib ed-star${featId() === p.id ? ' on' : ''}" type="button" data-pfeat aria-pressed="${featId() === p.id}" title="${featId() === p.id ? 'Featured at the top. Tap to take it off' : 'Feature it at the top of your profile'}" aria-label="${featId() === p.id ? 'Featured' : 'Feature'} ${nm}">${I.star(16, featId() === p.id)}</button><button class="ed-ib" type="button" data-peye title="${p.hidden ? 'Show on your portfolio' : 'Hide from your portfolio'}" aria-label="${p.hidden ? 'Show' : 'Hide'} ${nm}">${p.hidden ? I.eyeOff(16) : I.eye(16)}</button><button class="ed-ib" type="button" data-pedit title="Edit" aria-label="Edit ${nm}">${I.pen(16)}</button>`; });
    $$('#app .sz-main [data-k]').forEach(el => { const kk = (el.dataset.k || '').split(':')[0];
      if ($(':scope > .ed-pen', el) || kk === 'rec' || (kk && !SPECS[kk])) return;
      el.insertAdjacentHTML('beforeend', `<button class="ed-pen" type="button" aria-label="Edit" title="Edit">${I.pen(15)}</button>`); });
    const hero = $('#hero'); if (hero && !$('.ed-hb', hero)) hero.insertAdjacentHTML('afterbegin', `<div class="ed-hb"><button type="button" data-prof>${I.pen(15)}<span>Edit profile</span></button></div>`);
    $$('.ed-addlink', hero).forEach(x => x.remove());
    /* example projects on a new portfolio: they show how a project looks while editing, never on the portfolio itself */
    $$('#app .sz-main .sz-card.ed-example').forEach(c => { let pc = $('.ed-pc', c); if (pc) return; pc = h('span', 'ed-pc'); ($('.rl-foot', c) || $('.sz-ct', c)).appendChild(pc);
      pc.innerHTML = `<em class="ed-extag">Example</em><button class="ed-ib" type="button" data-pedit title="Make it yours" aria-label="Make this example yours">${I.pen(16)}</button><button class="ed-ib" type="button" data-exdel title="Remove the example" aria-label="Remove this example">${I.trash(16)}</button>`; }); };
  /* the achievements plus opens a small menu: a certificate or an award */
  let pendingType = 'cert';
  const menu = h('div', 'zj ed-menu'); menu.hidden = true; menu.setAttribute('role', 'menu'); document.body.append(menu);
  /* a menu sits under its button, or above it when there is no room below */
  const placeMenu = (btn, alignLeft) => { menu.hidden = false; const r = btn.getBoundingClientRect(), h2 = menu.offsetHeight, below = r.bottom + 6 + h2 < innerHeight - 8;
    menu.style.top = `${Math.round(below ? r.bottom + 6 : Math.max(8, r.top - 6 - h2))}px`; menu.style.left = `${Math.round(alignLeft ? Math.min(r.left, innerWidth - menu.offsetWidth - 12) : Math.max(12, r.right - menu.offsetWidth))}px`; $('button', menu).focus({ preventScroll: true }); };
  const openLinkMenu = btn => { const used = (cur.d.links || []).map(l => l.kind); menu.className = 'zj ed-menu ed-lmenu';
    menu.innerHTML = ADDLINK.filter(k => k === 'other' || !used.includes(k)).map(k => `<button type="button" role="menuitem" data-lkind="${k}">${k === 'other' ? I.link(15) : Z.linkMark(k)}<span><b>${k === 'other' ? 'Other link' : PLAT[k].l}</b></span></button>`).join('');
    placeMenu(btn, true); };
  const openMenu = btn => { menu.className = 'zj ed-menu'; menu.innerHTML = `<button type="button" role="menuitem" data-mk="cert">${I.file(16)}<span><b>Certificate</b><em>A course or an exam you passed</em></span></button><button type="button" role="menuitem" data-mk="award">${I.award(16)}<span><b>Award</b><em>A prize, a scholarship or an honour</em></span></button>`;
    placeMenu(btn, false); };
  menu.addEventListener('click', e => { const lk = e.target.closest('[data-lkind]');
    if (lk && cur) { menu.hidden = true; const k = lk.dataset.lkind; cur.d.links.push({ kind: k, url: '', label: '' }); cur.touched.links = false; redrawField('links'); const rows = $$('.ed-llr', scrim), last = rows[rows.length - 1]; if (last) $(k === 'other' ? '[data-ll$=":label"]' : '.ed-llu', last).focus(); return; }
    const b = e.target.closest('[data-mk]'); if (!b) return; menu.hidden = true; pendingType = b.dataset.mk; openEditor('ach', null); });
  document.addEventListener('click', e => { if (!menu.hidden && !e.target.closest('.ed-menu,[data-achmenu],[data-linkmenu]')) menu.hidden = true; });
  scrim.addEventListener('scroll', () => { if (!menu.hidden) menu.hidden = true; }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) menu.hidden = true; });
  addEventListener('scroll', () => { if (!menu.hidden) menu.hidden = true; }, { passive: true });
  /* projects: the arrows and a drag move one; the order is kept, and the first ones that show stay above See all */
  const allCards = () => $$('#app .sz-main .sz-card:not(.ed-example)');
  const flip = mutate => { const cs = allCards(), y0 = new Map(cs.map(c => [c, c.getBoundingClientRect().top])); mutate();
    cs.forEach(c => { const dy = y0.get(c) - c.getBoundingClientRect().top; if (Math.abs(dy) > 1) c.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,0,0,1)' }); }); };
  const distribute = () => { const main = $('#app .sz-main .sz-cards'); if (!main) return; const rest = $('#rest', main), SHOW = R.projShow || 6; let shown = 0;
    allCards().forEach(c => { const p = Z.byId[c.dataset.p]; if (rest && shown >= SHOW) rest.appendChild(c); else main.insertBefore(c, rest && rest.parentElement === main ? rest : null); if (p && !p.hidden) shown++; });
    const allp = $('#app .rv-allp'); if (allp && rest) allp.hidden = ![...rest.children].some(c => !c.classList.contains('ed-hid')); };
  const commitOrder = () => { const ids = allCards().map(c => c.dataset.p); R.order = ids.concat((R.order || []).filter(id => !ids.includes(id))); distribute(); decorate(); };
  const moveProj = (card, d) => { const cs = allCards(), i = cs.indexOf(card), j = i + d; if (j < 0 || j >= cs.length) return;
    flip(() => { if (d < 0) cs[j].before(card); else cs[j].after(card); }); commitOrder();
    markSaved(`Moved ${Z.byId[card.dataset.p].title} ${d < 0 ? 'up' : 'down'}`);
    const b = $(`[data-pmv="${d}"]`, card); if (b && !b.disabled) b.focus({ preventScroll: true }); card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  const eyeProj = card => { const p = Z.byId[card.dataset.p]; p.hidden = !p.hidden; card.classList.toggle('ed-hid', p.hidden); distribute(); decorate();
    markSaved(`${p.hidden ? 'Hid' : 'Showed'} ${p.title}`); const b = $('[data-peye]', card); if (b) b.focus({ preventScroll: true }); };
  let dragEl = null;
  document.addEventListener('dragstart', e => { if (!document.body.classList.contains('edit')) return; const c = e.target.closest && e.target.closest('#app .sz-main .sz-card'); if (!c) return;
    dragEl = c; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', c.dataset.p); } catch (x) {} requestAnimationFrame(() => c.classList.add('ed-drag')); });
  document.addEventListener('dragover', e => { if (!dragEl) return; e.preventDefault(); const c = e.target.closest && e.target.closest('#app .sz-main .sz-card'); if (!c || c === dragEl) return;
    const r = c.getBoundingClientRect(), after = e.clientY > r.top + r.height / 2; if (after ? c.nextElementSibling === dragEl : c.previousElementSibling === dragEl) return;
    flip(() => after ? c.after(dragEl) : c.before(dragEl)); });
  document.addEventListener('drop', e => { if (dragEl) e.preventDefault(); });
  document.addEventListener('dragend', () => { if (!dragEl) return; const c = dragEl; dragEl = null; c.classList.remove('ed-drag'); const before = (R.order || []).join(); commitOrder();
    if ((R.order || []).join() !== before) markSaved(`Moved ${Z.byId[c.dataset.p].title}`); });
  /* section arrows move it (and its tab); the eye hides or shows it */
  const moveSec = (s, d) => { const list = secs(), i = list.indexOf(s), j = i + d; if (j < 0 || j >= list.length) return; const other = list[j];
    if (d < 0) other.before(s); else other.after(s);
    const ta = tabOf(s), tb = tabOf(other); if (ta && tb) { if (d < 0) tb.before(ta); else tb.after(ta); }
    document.dispatchEvent(new CustomEvent('zp:sections')); s.scrollIntoView({ block: 'center', behavior: 'smooth' }); markSaved(`Moved ${titleOf(s)} ${d < 0 ? 'up' : 'down'}`); };
  const eyeSec = s => { const off = hiddenSec(s), tab = tabOf(s);
    if (off) { s.classList.remove('tune-off', 'ed-secoff'); if (tab) tab.classList.remove('tune-off', 'ed-secoff'); } else { s.classList.add('ed-secoff'); if (tab) tab.classList.add('ed-secoff'); }
    document.dispatchEvent(new CustomEvent('zp:sections')); decorate(); markSaved(`${off ? 'Showed' : 'Hid'} ${titleOf(s)}`); };
  /* in the edit view a click on the page opens what it lands on (links, See more and the tabs still work) */
  document.addEventListener('click', e => { if (!document.body.classList.contains('edit')) return; const t = e.target;
    if (t.closest('.ed-top,.ed-ins,.ed-menu,.ed-scrim,.ed-fab,.tune-panel,.tune-gear,.sz-tabs,.rl-more,.rl-foldl,.rl-recm,.rl-rqm,#more-p,.rl-carb,.av-b,.av-x,.rl-readmore,.pf-links a')) return;
    const mv = t.closest('[data-mv]'); if (mv) { e.preventDefault(); e.stopPropagation(); return moveSec(mv.closest('.sz-sec'), +mv.dataset.mv); }
    const eye = t.closest('[data-eye]'); if (eye) { e.preventDefault(); e.stopPropagation(); return eyeSec(eye.closest('.sz-sec')); }
    const am = t.closest('[data-achmenu]'); if (am) { e.preventDefault(); e.stopPropagation(); return menu.hidden ? openMenu(am) : (menu.hidden = true); }
    const ex = t.closest('[data-exdel]'); if (ex) { e.preventDefault(); e.stopPropagation(); const c = ex.closest('.sz-card'); flip(() => c.remove()); delete Z.byId[c.dataset.p].example; R.projects = R.projects.filter(x => x.id !== c.dataset.p); return; }
    const pm = t.closest('[data-pmv]'); if (pm) { e.preventDefault(); e.stopPropagation(); return moveProj(pm.closest('.sz-card'), +pm.dataset.pmv); }
    const pe = t.closest('[data-peye]'); if (pe) { e.preventDefault(); e.stopPropagation(); return eyeProj(pe.closest('.sz-card')); }
    const pf = t.closest('[data-pfeat]'); if (pf) { e.preventDefault(); e.stopPropagation(); const id = pf.closest('.sz-card').dataset.p, on = featId() !== id; R.featured = on ? id : 'none'; drawFeat(); decorate();
      const nb = $(`#app .sz-card[data-p="${id}"] [data-pfeat]`); if (nb) nb.focus({ preventScroll: true }); markSaved(on ? `Featured ${Z.byId[id].title}` : `Took ${Z.byId[id].title} off the top`); if (window.zj && zj.toast) zj.toast(on ? 'Featured at the top of your profile' : 'Taken off the top of your profile', { icon: 'check' }); return; }
    if (t.closest('[data-linksopen]')) { e.preventDefault(); e.stopPropagation(); hl($('#hero')); return openEditor('profile', null, 'links'); }
    const add = t.closest('[data-add]'); if (add) { e.preventDefault(); e.stopPropagation(); return openEditor(add.dataset.add, null); }
    if (t.closest('[data-prof]') || t.closest('#app .sz-head')) { e.preventDefault(); e.stopPropagation(); hl($('#hero')); return openEditor('profile', null); }
    const addRow = t.closest('.pf-add'); if (addRow) { e.preventDefault(); e.stopPropagation(); const k = (SECS.find(x => x[0] === titleOf(addRow.closest('.sz-sec'))) || [])[1]; if (k === 'ach') pendingType = 'cert'; return openEditor(k, null); }
    const c = t.closest('#app .sz-main .sz-card'); if (c) { e.preventDefault(); e.stopPropagation(); hl(c); return openEditor('project', c.dataset.p); }
    const it = t.closest('#app .sz-main [data-k]'); if (it) { const [kind, i] = it.dataset.k.split(':'); if (!SPECS[kind]) return;
      if (kind === 'cert' || kind === 'award') { e.preventDefault(); e.stopPropagation(); hl(it); return openEditor('ach', `${kind}:${i}`); } e.preventDefault(); e.stopPropagation(); hl(it); return openEditor(kind === 'rec' ? 'rec' : kind, kind === 'rec' ? null : +i); } }, true);
  const hl = el => { $$('.ed-sel').forEach(x => x.classList.remove('ed-sel')); if (el) el.classList.add('ed-sel'); };
  const go = ([kind, key, focus]) => { if (kind === 'import') return startImport(key);
    const target = kind === 'profile' ? $('#hero') : kind === 'ach' ? (key ? $(`#app [data-k="${key}"]`) : sectionOf('cert')) : kind === 'project' ? (key ? $(`#app .sz-card[data-p="${key}"]`) : null) : key != null ? $(`#app [data-k="${kind}:${key}"]`) : sectionOf(kind);
    if (target) { const fold = target.closest('.rl-xwrap, .sz-rest'); if (fold) fold.classList.add('open'); target.scrollIntoView({ block: 'center', behavior: 'smooth' }); hl(target); }
    openEditor(kind, key, focus); };

  /* ---------- in and out of the edit view ---------- */
  const syncEmpty = on => { secs().forEach(s => { const empty = !$('.sz-card:not(.ed-example), [data-k], .sz-chip, .sz-pill', s), hide = empty && !on && !R.start;
      s.classList.toggle('ed-empty', hide); const tab = tabOf(s); if (tab) tab.classList.toggle('ed-empty', hide); });
    document.dispatchEvent(new CustomEvent('zp:sections')); };
  const markFirst = () => { const vis = secs().filter(x => getComputedStyle(x).display !== 'none'); secs().forEach(x => x.classList.toggle('pf-firstvis', x === vis[0])); };
  document.addEventListener('zp:sections', () => requestAnimationFrame(markFirst)); addEventListener('load', markFirst);
  const profBtn = () => { const b = $('#hero .pf-oacts [data-prof]'); if (b) b.innerHTML = `${I.pen(14)}${document.body.classList.contains('edit') ? 'Edit details' : 'Edit profile'}`; };
  const setMode = on => { if (!on) close(); document.body.classList.toggle('edit', on); fab.setAttribute('aria-pressed', on); fab.innerHTML = on ? I.check(18) : I.pen(18); fab.title = on ? 'Done editing' : 'Edit your portfolio';
    if (on) { followTop(); injectMissing(); (R.projects || []).filter(p => p.example && !$(`#app .sz-card[data-p="${p.id}"]`)).reverse().forEach(p => redraw('project', p.id)); decorate(); drawTop(); } else { hl(null); $$('.ed-new').forEach(s => { if (!$('.sz-card, [data-k], .sz-chip, .sz-pill', s)) s.remove(); }); document.body.classList.remove('ed-insopen'); ctxSel = null; ctxClear(); allCards().forEach(c => c.removeAttribute('draggable')); distribute(); }
    syncEmpty(on); profBtn(); window.dispatchEvent(new Event('resize')); };
  fab.addEventListener('click', () => setMode(!document.body.classList.contains('edit')));
  /* ---------- from zero: what each source fills, and the import that shows its work ---------- */
  let SRC = null;
  const SECTAG = { li: 'Imported from LinkedIn', cv: 'From your résumé', zero: 'From Zero' };
  const secBody = s => [...s.children].filter(x => !x.classList.contains('sz-h'));
  const emptyOut = (title, line) => { const s = secs().find(x => titleOf(x) === title); if (!s) return; const kept = document.createDocumentFragment(); secBody(s).forEach(x => kept.appendChild(x));
    s.insertAdjacentHTML('beforeend', `<button class="pf-add" type="button">${I.plus(16)}<span>${line}</span></button>`); return kept; };
  const tagSec = (title, src) => { const s = secs().find(x => titleOf(x) === title); if (!s) return; const h2 = $('.sz-h h2', s); if (!h2 || $('.st-tag', h2.parentElement)) return; h2.insertAdjacentHTML('afterend', `<em class="st-tag">${SECTAG[src]}</em>`); };
  const startPrep = () => { const own = R.projects.filter(p => !onZero(p)), zero = R.projects.filter(p => onZero(p));
    SRC = { photo: P.photo, tagline: P.tagline, bio: P.bio, links: P.links, pvideo: P.pvideo, work: R.work, school: R.school, certs: R.certs, awards: R.awards, langs: R.langs, recs: R.recs, tools: R.toolChips, order: R.order.slice(), own: own.map(p => p.id), zero: zero.map(p => p.id), featured: R.featured };
    P.photo = ''; P.tagline = ''; P.bio = []; P.links = []; P.pvideo = ''; R.work = []; R.school = []; R.certs = []; R.awards = []; R.langs = []; R.recs = []; R.toolChips = []; R.order = []; R.featured = 'none';
    $$('#app .sz-main .sz-card').forEach(c => c.remove());
    SRC.nodes = {}; [['Recommendations', EMPTYLINE.rec], ['Tools', EMPTYLINE.tools], ['Experience', EMPTYLINE.work], ['Education', EMPTYLINE.school], ['Achievements', EMPTYLINE.ach], ['Languages', EMPTYLINE.lang]].forEach(([t, l]) => { SRC.nodes[t] = emptyOut(t, l); });
    const pj = sectionOf('project'); if (pj && !$('.pf-add', pj)) { const cards = $('.sz-cards', pj); cards.insertAdjacentHTML('beforebegin', `<div class="pf-pempty"><button class="pf-add" type="button">${I.plus(16)}<span>${EMPTYLINE.project}</span></button><p>Projects you finish on Zero, and the ones on your résumé, show up here.</p></div>`); }
    const allp = $('#app .rv-allp'); if (allp) allp.hidden = true;
    drawProfile(P); drawFeat(); document.body.classList.add('st-on'); GS.seen.clear(); GS.manual.clear(); GS.skipped.clear(); drawGS(); lastScore = readP().score; };
  const restore = (title, has, merge) => { const s2 = secs().find(x => titleOf(x) === title); if (!s2) return; if (has) return merge();
    $$(':scope > .pf-add', s2).forEach(x => x.remove()); s2.appendChild(SRC.nodes[title]); };
  const putProjects = ids => { const pj = sectionOf('project'); const pe = pj && $('.pf-pempty', pj); if (pe) pe.remove();
    ids.slice().reverse().forEach(id => redraw('project', id)); R.order = R.order.concat(ids); const order = SRC.order.filter(id => R.order.includes(id)); R.order = order;
    const box = pj && $('.sz-cards', pj); if (box) order.forEach(id => { const c = $(`#app .sz-card[data-p="${id}"]`); if (c) box.appendChild(c); }); const rest = $('#rest'); if (rest && box) box.appendChild(rest); distribute();
    const allp = $('#app .rv-allp'); if (allp) allp.hidden = !rest || !rest.children.length; };
  const apply = k => {
    if (k === 'li') { P.photo = SRC.photo; P.tagline = SRC.tagline; P.bio = SRC.bio; P.links = SRC.links.filter(l => l[2] === 'linkedin').concat(P.links.filter(l => l[2] !== 'linkedin'));
      drawProfile(P);
      const mine = { work: R.work.slice(), school: R.school.slice(), certs: (R.certs || []).slice(), awards: (R.awards || []).slice(), langs: (R.langs || []).slice() };
      R.work = mine.work.concat(SRC.work); R.school = mine.school.concat(SRC.school); R.certs = mine.certs.concat(SRC.certs || []); R.awards = mine.awards.concat(SRC.awards || []); R.langs = mine.langs.concat((SRC.langs || []).filter(l => !mine.langs.some(m => m[0] === l[0]))); R.recs = SRC.recs;
      restore('Experience', mine.work.length, () => redraw('work')); restore('Education', mine.school.length, () => redraw('school')); restore('Achievements', mine.certs.length + mine.awards.length, () => redraw('ach')); restore('Languages', mine.langs.length, () => redraw('lang')); restore('Recommendations', 0);
      ['Experience', 'Education', 'Achievements', 'Languages', 'Recommendations'].forEach(t => tagSec(t, 'li')); }
    if (k === 'cv') { const kinds = P.links.map(l => l[2]); P.links = SRC.links.filter(l => l[2] === 'linkedin' ? kinds.includes('linkedin') : true); const mt = (R.toolChips || []).slice(); R.toolChips = mt.concat(SRC.tools.filter(t => !mt.some(m => m.n === t.n)));
      drawLinks(P); restore('Tools', mt.length, () => redraw('tools')); putProjects(SRC.own); tagSec('Tools', 'cv'); }
    if (k === 'zero') { P.pvideo = SRC.pvideo != null ? SRC.pvideo : (SRC.zero.find(id => Z.byId[id].video) || ''); R.featured = SRC.featured; drawAvatarVideo(P); putProjects(SRC.zero); drawFeat(); }
    ST[k] = true;
    Z.clampAll(); syncEmpty(document.body.classList.contains('edit')); decorate(); document.dispatchEvent(new CustomEvent('zp:sections')); window.dispatchEvent(new Event('resize')); };
  /* the import: its steps tick inside the to-do with their times; the page shows shimmering placeholders and fills
     section by section as each step lands. After LinkedIn, her Zero projects arrive by themselves, one by one. */
  const stepsHTML = () => IMP.steps.map((x, i) => `<li class="${i < IMP.at ? 'ok' : i === IMP.at ? 'run' : ''}"><i aria-hidden="true"></i><span><b>${esc(x.t)}</b>${x.m && i < IMP.at ? (x.sec ? `<button type="button" class="gs-goto" data-goto="${esc(x.sec)}">${esc(x.m)}</button>` : `<em>${esc(x.m)}</em>`) : ''}</span><time>${x.time || ''}</time></li>`).join('');
  /* the page follows the import: each step scrolls to the part it fills and marks what arrived. If she scrolls
     herself, the page stops following and stays where she put it. */
  const ITEMS = '.sz-rows > *, .sz-cards > *, .rv-achc .sz-cred, .rl-langs3 > *, .sz-tools > *, .rl-car-vp > *';
  let follow = true; const stopFollow = () => { if (IMP) follow = false; };
  ['wheel', 'touchmove', 'keydown'].forEach(ev => addEventListener(ev, stopFollow, { passive: true }));
  const secEl = title => title === 'hero' ? $('#hero') : secs().find(x => titleOf(x) === title);
  const goSec = (title, force) => { const el = secEl(title); if (!el || (!follow && !force)) return; const top = el.getBoundingClientRect().top + scrollY - (title === 'hero' ? 96 : 120); scrollTo({ top: Math.max(0, top), behavior: 'smooth' }); };
  const markNew = (title, from) => { const el = secEl(title); if (!el) return; el.classList.remove('st-fill'); void el.offsetWidth; el.classList.add('st-fill'); clearTimeout(el._stf); el._stf = setTimeout(() => el.classList.remove('st-fill'), 2600);
    if (from != null) $$(ITEMS, el).slice(from).forEach((r, i) => { r.style.setProperty('--sti', i); r.classList.add('st-new'); setTimeout(() => r.classList.remove('st-new'), 2600); }); };
  const patchSteps = () => { const ol = $(`[data-steps="${IMP.k}"]`); if (ol) ol.innerHTML = stepsHTML(); };
  const SK = { row: '<div class="st-sk st-skrow"><i class="st-sh st-tile"></i><span><i class="st-sh" style="width:44%"></i><i class="st-sh" style="width:30%"></i><i class="st-sh" style="width:62%"></i></span></div>',
    chips: '<div class="st-sk st-skchips">' + Array.from({ length: 8 }, () => '<i class="st-sh"></i>').join('') + '</div>',
    card: '<div class="st-sk st-skcard"><i class="st-sh st-thumb"></i><span><i class="st-sh" style="width:58%"></i><i class="st-sh" style="width:90%"></i><i class="st-sh" style="width:70%"></i><i class="st-sh" style="width:36%"></i></span></div>',
    lang: '<div class="st-sk st-sklang">' + Array.from({ length: 3 }, () => '<span><i class="st-sh st-tile"></i><i class="st-sh" style="width:60%"></i></span>').join('') + '</div>',
    rec: '<div class="st-sk st-skrec"><i class="st-sh"></i><i class="st-sh"></i></div>' };
  const shimmer = (title, html, n = 1) => { const s2 = secs().find(x => titleOf(x) === title); if (!s2) return; $$(':scope > .pf-add, :scope > .pf-pempty', s2).forEach(x => x.style.display = 'none'); s2.insertAdjacentHTML('beforeend', `<div class="st-skw">${Array.from({ length: n }, () => html).join('')}</div>`); };
  const unshimmer = title => { const s2 = secs().find(x => titleOf(x) === title); if (!s2) return; $$(':scope > .st-skw', s2).forEach(x => x.remove()); $$(':scope > .pf-add, :scope > .pf-pempty', s2).forEach(x => x.style.display = ''); };
  const heroShimmer = on => { const hero = $('#hero'); if (!hero) return; hero.classList.toggle('st-hload', on); $$('.st-hsk', hero).forEach(x => x.remove());
    if (on) { const loc = $('.pf-loc', hero); if (loc) loc.insertAdjacentHTML('afterend', '<div class="st-hsk"><i class="st-sh" style="width:38%"></i><i class="st-sh" style="width:92%"></i><i class="st-sh" style="width:84%"></i><i class="st-sh" style="width:26%"></i></div>'); } };
  const fillLi = { profile: () => { heroShimmer(false); P.photo = SRC.photo; P.tagline = SRC.tagline; P.bio = SRC.bio; P.links = SRC.links.filter(l => l[2] === 'linkedin').concat(P.links.filter(l => l[2] !== 'linkedin')); drawProfile(P); },
    work: () => { unshimmer('Experience'); const mine = R.work.slice(); R.work = mine.concat(SRC.work); restore('Experience', mine.length, () => redraw('work')); tagSec('Experience', 'li'); },
    school: () => { unshimmer('Education'); const mine = R.school.slice(); R.school = mine.concat(SRC.school); restore('Education', mine.length, () => redraw('school')); tagSec('Education', 'li'); },
    ach: () => { unshimmer('Achievements'); const mc = (R.certs || []).slice(), ma = (R.awards || []).slice(); R.certs = mc.concat(SRC.certs || []); R.awards = ma.concat(SRC.awards || []); restore('Achievements', mc.length + ma.length, () => redraw('ach')); tagSec('Achievements', 'li'); },
    lang: () => { unshimmer('Languages'); const ml = (R.langs || []).slice(); R.langs = ml.concat((SRC.langs || []).filter(l => !ml.some(m => m[0] === l[0]))); restore('Languages', ml.length, () => redraw('lang')); tagSec('Languages', 'li'); },
    rec: () => { unshimmer('Recommendations'); R.recs = SRC.recs; restore('Recommendations', 0); tagSec('Recommendations', 'li'); } };
  const fillCv = { links: () => { const kinds = P.links.map(l => l[2]); P.links = SRC.links.filter(l => l[2] === 'linkedin' ? kinds.includes('linkedin') : true); drawLinks(P); },
    projects: () => { unshimmer('Projects'); putProjects(SRC.own); }, tools: () => { unshimmer('Tools'); const mt = (R.toolChips || []).slice(); R.toolChips = mt.concat(SRC.tools.filter(t => !mt.some(m => m.n === t.n))); restore('Tools', mt.length, () => redraw('tools')); tagSec('Tools', 'cv'); } };
  const after = () => { Z.clampAll(); syncEmpty(document.body.classList.contains('edit')); decorate(); document.dispatchEvent(new CustomEvent('zp:sections')); window.dispatchEvent(new Event('resize')); };
  const PLAN = { li: () => [{ t: 'Reading your profile', m: 'photo, headline, About', go: fillLi.profile, sec: 'hero' }, { t: 'Found your jobs', m: `${SRC.work.length} jobs`, go: fillLi.work, sec: 'Experience' }, { t: 'Found your schools', m: `${SRC.school.length} schools`, go: fillLi.school, sec: 'Education' },
      { t: 'Found your certificates and awards', m: `${(SRC.certs || []).length + (SRC.awards || []).length} in all`, go: fillLi.ach, sec: 'Achievements' }, { t: 'Found your languages', m: (SRC.langs || []).map(l => l[0]).join(', '), go: fillLi.lang, sec: 'Languages' }, { t: 'Found your recommendations', m: `${(SRC.recs || []).length} people`, go: fillLi.rec, sec: 'Recommendations' }],
    cv: f => [{ t: `Reading ${f}`, m: '', go: () => {} }, { t: 'Found your links', m: SRC.links.filter(l => l[2] !== 'linkedin').map(l => l[0]).join(', '), go: fillCv.links, sec: 'hero' }, { t: 'Found your tools', m: `${SRC.tools.length} tools`, go: fillCv.tools, sec: 'Tools' }, { t: 'Found your projects', m: `${SRC.own.length} projects`, go: fillCv.projects, sec: 'Projects' }] };
  const countIn = title => { const el = secEl(title); return el ? $$(ITEMS, el).length : 0; };
  const runImport = (k, file) => { if (IMP) return; IMP = { k, steps: PLAN[k](file), at: 0 };
    if (k === 'li') { heroShimmer(true); shimmer('Experience', SK.row, 3); shimmer('Education', SK.row, 2); shimmer('Achievements', SK.row, 3); shimmer('Languages', SK.lang); shimmer('Recommendations', SK.rec); }
    else { shimmer('Tools', SK.chips); shimmer('Projects', SK.card, 2); }
    follow = true; drawGS(); let t0 = performance.now(); if (IMP.steps[0].sec) goSec(IMP.steps[0].sec);
    const tick = () => { const st = IMP.steps[IMP.at], before = st.sec && st.sec !== 'hero' ? countIn(st.sec) : null; st.time = `${((performance.now() - t0) / 1000).toFixed(1)}s`; st.go(); IMP.at++; t0 = performance.now(); after(); patchSteps();
      if (st.sec) { markNew(st.sec, before); const nx = IMP.steps[IMP.at]; goSec(nx && nx.sec ? nx.sec : st.sec); }
      if (IMP.at < IMP.steps.length) return setTimeout(tick, 600 + Math.random() * 500);
      setTimeout(() => { IMP = null; ST[k] = true; after(); markSaved(k === 'li' ? 'Imported from LinkedIn' : 'Read from your résumé'); if (window.zj && zj.toast) zj.toast(k === 'li' ? 'Imported from LinkedIn' : 'Read from your résumé', { icon: 'check' }); if (k === 'li') zeroArrive(); }, 500); };
    setTimeout(tick, 700); };
  /* her Zero projects, as she finishes them: a shimmering card first, then the project, each a few seconds apart */
  let zeroStarted = false;
  const zeroArrive = () => { if (zeroStarted || !SRC.zero.length) return; zeroStarted = true; const queue = SRC.zero.slice();
    const next = () => { const id = queue.shift(); if (!id) { ST.zero = true; return; } shimmer('Projects', SK.card, 1);
      goSec('Projects'); setTimeout(() => { const before = countIn('Projects'); unshimmer('Projects'); putProjects([id]); markNew('Projects', Math.max(0, before)); const p = Z.byId[id];
        if (p.video && !P.pvideo) { P.pvideo = id; drawAvatarVideo(P); } if (p.video && (R.featured === 'none' || !Z.byId[R.featured])) { R.featured = SRC.featured && SRC.zero.includes(SRC.featured) && SRC.featured === id ? id : (R.featured !== 'none' ? R.featured : id); drawFeat(); }
        after(); markSaved(`Finished on Zero: ${p.title}`); if (window.zj && zj.toast) zj.toast(`You finished ${coName(p)} on Zero. It is on your portfolio`, { icon: 'check' }); setTimeout(next, 3000); }, 1500); };
    setTimeout(next, 3000); };
  const startImport = k => { if (!ST || ST[k] || IMP) return;
    if (k === 'li') { scrim.innerHTML = `<div class="ed-modal st-modal" role="dialog" aria-modal="true" aria-labelledby="st-t"><header class="ed-mh"><h3 id="st-t">Connect your LinkedIn</h3><button class="ed-x" type="button" data-cancel aria-label="Close">${I.x(16)}</button></header>
        <div class="st-b"><p class="st-p">Paste your profile link. Zero reads it once and fills your portfolio. You can change anything after.</p><label class="ed-l" for="st-li">Your LinkedIn</label><input id="st-li" class="ed-in" type="url" placeholder="https://www.linkedin.com/in/you" value="https://www.linkedin.com/in/sirjan-bhalla"><p class="ed-err" id="st-err" hidden></p></div>
        <footer class="ed-foot"><span class="ed-need"></span><button class="zj-ghost zj-sm" type="button" data-cancel>Cancel</button><button class="zj-key zj-sm" type="button" data-stgo="li">Connect</button></footer></div>`;
      scrim.hidden = false; document.documentElement.style.overflow = 'hidden'; cur = { kind: 'start', d: {} }; setTimeout(() => $('#st-li', scrim).focus(), 30); return; }
    if (k === 'cv') runImport('cv', `${(P.name || 'Your').trim().replace(/\s+/g, '_')}_Resume.pdf`); };
  scrim.addEventListener('click', e => { if (!cur || cur.kind !== 'start') return; const g = e.target.closest('[data-stgo]'); if (!g) return;
    const v = $('#st-li', scrim).value.trim(), err = $('#st-err', scrim); if (!/^https?:\/\/(www\.)?linkedin\.com\/in\/[^/\s]+/i.test(v)) { err.hidden = false; err.textContent = 'Paste the link to your LinkedIn profile, like linkedin.com/in/you'; return; }
    close(); runImport('li'); }, true);
  /* from zero, an empty section's plus opens its form straight away, also outside the edit view */
  document.addEventListener('click', e => { if (!R.start || document.body.classList.contains('edit')) return; const a = e.target.closest('#app .sz-main .pf-add'); if (!a) return; e.preventDefault();
    const k = (SECS.find(x => x[0] === titleOf(a.closest('.sz-sec'))) || [])[1]; if (!k) return; if (k === 'ach') pendingType = 'cert'; openEditor(k === 'ach' ? 'ach' : k, null); });
  if (R.start) startPrep();
  syncEmpty(false);
  if (R.startEdit) setMode(true);
})();
