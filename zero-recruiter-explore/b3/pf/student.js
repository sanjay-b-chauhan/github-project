/* b3: the real Zero portfolio (zero-portfolio v97, the public /p/ page) filled with one student from ../data.js.
   The page code is the portfolio's own; only the data is ours. No real learner data is loaded here:
   data-real.js and sirjan-data5.js are left out on purpose. The student is picked by the hash (#7 = id 7). */
(function () {
  const X = window.ZX, id = +(location.hash.slice(1)) || 1, p = X.people.find(s => s.id === id) || X.people[0], o = p.o;
  const NAME = X.NAME, TOOL = X.TOOL, DOM = X.DOM;
  const fav = n => DOM[n] ? `https://www.google.com/s2/favicons?domain=${DOM[n]}&sz=128` : '';
  const coLogo = c => c === 'salesforce' ? '../img/tool/salesforce.png' : `../img/logo/${c}.svg`;
  const tool = t => ({ n: TOOL[t] ? TOOL[t][0] : t, logo: TOOL[t] ? '../img/tool/' + TOOL[t][1] : null });
  const C = p.skills.map(s => s.name);
  /* the portfolio's own dark number tiles, one quiet colour each */
  const TINT = ['linear-gradient(150deg,#1b2130,#0f131c)', 'linear-gradient(150deg,#22262b,#121416)', 'linear-gradient(150deg,#1d2622,#0f1412)', 'linear-gradient(150deg,#262027,#141014)'];
  const lvl = r => r.startsWith('Exceeds') ? 'Expert' : 'Proficient';

  /* her Zero projects, newest first; each is a scenario a manager approved */
  const projects = p.done.slice().reverse().map((d, j) => {
    const pid = 'z' + (p.done.length - j), tools = d.tools.map(tool);
    const title = `${d.title} at ${NAME[d.co]}`;
    const res = X.RESULT[p.focus][p.done.length - 1 - j];
    return { id: pid, co: d.co, logo: coLogo(d.co), title, big: res[0], bigL: res[1], tint: TINT[j % TINT.length], rating: d.rating, brief: d.brief, unlocked: d.learned[0],
      tools, skills: [0, 1, 2].map(k => [C[(j + k) % C.length], lvl(d.rating), 70 + ((j * 7 + k * 5) % 22)]), signals: d.learned,
      src: `Rated ${d.rating}`,
      pz: { id: pid, real: true, title, sum: d.brief, coLogo: coLogo(d.co), big: res[0], bigL: res[1], verdict: d.rating, reviews: [],
        chips: tools.map(t => ({ n: t.n, html: t.logo ? `<img class="lg" src="${t.logo}" alt="">` : '' })), files: [] } };
  });

  /* "Role at Org, when" or "Role, Org, when" from onboarding */
  const job = x => { let m = x.match(/^(.*?) at ([^,]+),\s*(.*)$/); const [role, org, when] = m ? [m[1], m[2], m[3]] : x.split(/,\s*/);
    return { org, logo: fav(org), role, type: '', when: (when || '').replace(/^./, c => c.toUpperCase()), where: '', points: [] }; };
  const work = o.past.map(job);

  window.REAL = {
    stamp: `${p.name} · Portfolio on Zero`, wall: null, screens: {}, files: {}, heroLinks: true,
    finish: [null, '#0D0E10', '#2a2c31', '#4a4d55', '#17181b', '226,228,234'],
    person: { name: p.name, photo: '../' + p.face, place: p.place, level: p.level, tagline: o.title ? `${o.title} at ${o.employer}` : `${o.studied}, ${o.school}`,
      bio: [p.bio], links: [['Résumé', '#', 'resume', 'PDF'], ['LinkedIn', '#', 'linkedin', 'Profile']] },
    read: { rating: '', summary: '', signals: [], probe: [] },
    projects, order: projects.map(x => x.id), onZero: projects.map(x => x.id), projGroups: null, projShow: 4,
    featured: 'none',
    skillShow: 3,
    skills: [{ g: p.focus, items: C.slice(0, 4) }, { g: 'How ' + p.first + ' works', items: o.strengths.split(', ').map(s => s[0].toUpperCase() + s.slice(1)) }, { g: 'Also building', items: C.slice(4) }],
    toolShow: 10, toolChips: p.tools.map(tool),
    work, school: [{ org: o.school, logo: fav(o.school), degree: o.studied, when: `Class of ${o.grad}`, where: '' }],
    certShow: 3, certs: null, awards: null, recs: null, recOrder: null, volunteer: null, pubs: null,
    langs: o.langs.split(', ').map(l => [l, '']),
    me: false, editable: false, publicView: true, levelLine: null
  };
})();
