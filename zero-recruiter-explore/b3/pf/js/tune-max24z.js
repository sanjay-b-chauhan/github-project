/* v84 (max26, the portfolio in the portal): tools at 12 like every other chip; the tagline at 14; more air between
   sections and rows; the portfolio column width.
   v79: the page is white, not bluish.
   v78: a tool's name IS an item title (the same style as a job title like Business Analyst: 14, medium, Primary),
   so changing Item title changes both. v77: the Tools section has its own spacing across and down.
   The design system for max24 as changed in v73 and v74 (the founders' review, on its own page). It follows the Zero Jobs
   design system (Inter, weights 400 and 500, the ink ramp, hairlines) with one change from the review: every reading
   line is 12.
   Sizes: Name 24, Section 16, Title 14, Body 12/18, Meta 12/16. Every 12 line shares one colour (Secondary).
   js/tune4.js reads this. */
window.TUNE = {
  id: 'max26-v97', build: 'Sirjan · build v97',
  fonts: [
    { name: 'Inter', css: '"Inter",-apple-system,system-ui,sans-serif', url: 'https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300..600&display=swap' },
    { name: 'Geist', css: '"Geist",system-ui,sans-serif', url: 'https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap' },
    { name: 'Google Sans Flex', css: '"GSF Var",system-ui,sans-serif' },
    { name: 'SF Pro', css: '-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",sans-serif' },
    { name: 'Manrope', css: '"Manrope",system-ui,sans-serif', url: 'https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap' },
    { name: 'DM Sans', css: '"DM Sans",system-ui,sans-serif', url: 'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&display=swap' },
    { name: 'Figtree', css: '"Figtree",system-ui,sans-serif', url: 'https://fonts.googleapis.com/css2?family=Figtree:wght@300..900&display=swap' },
    { name: 'IBM Plex Sans', css: '"IBM Plex Sans",system-ui,sans-serif', url: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@100..700&display=swap' }
  ],
  system: {
    fonts: { heading: 'Inter', text: 'Inter' },
    weights: { regular: 400, strong: 500 },
    presets: [[400, 500], [300, 400], [400, 600]],
    scale: [
      { id: 'display', label: 'Name', fs: 24, lh: 30, ls: -0.01 },
      { id: 'title', label: 'Section', fs: 16, lh: 24, ls: -0.006 },
      { id: 'heading', label: 'Title', fs: 14, lh: 20, ls: -0.006 },
      { id: 'body', label: 'Body', fs: 12, lh: 18, ls: -0.006 },
      { id: 'small', label: 'Meta', fs: 12, lh: 16, ls: -0.006 }
    ]
  },
  textColors: [['ink', 'Primary'], ['ink2', 'Secondary'], ['ink3', 'Muted']],
  /* general styles first, more specific ones later (a later style wins where both match the same text). Styles on the
     dark top carry no colour: the top keeps its own light tones. */
  roles: [
    { id: 'tab', group: 'Section tabs', label: 'Tabs', sel: '.sz-tabs button', size: 'body', weight: 'regular', font: 'text' },
    { id: 'tabOn', group: 'Section tabs', label: 'Current tab', sel: '.sz-tabs button[aria-current="true"]', size: 'body', weight: 'strong', font: 'text', color: 'ink' },
    { id: 'section', group: 'Sections', label: 'Section title', sel: '.sz-main .sz-h h2', size: 'title', weight: 'strong', font: 'heading', color: 'ink' },
    { id: 'group', group: 'Sections', label: 'Group heading', sel: '.pf-gh, .rl-pg h4, .rl-sgroups h4', size: 'body', weight: 'strong', font: 'heading', color: 'ink' },
    { id: 'add', group: 'Sections', label: 'Add lines', sel: '.pf-add span, .pf-pempty p', size: 'body', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'cardTitle', group: 'Projects', label: 'Project title', sel: '.sz-t h3', size: 'heading', weight: 'strong', font: 'heading', color: 'ink' },
    { id: 'body', group: 'Projects', label: 'Body text', sel: '.sz-ct p, .rl-ev, .rl-ev li, .rl-skl li, .sz-item p, .rl-rq blockquote, .rl-rq-full, .rl-rq-full p', size: 'body', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'chip', group: 'Projects', label: 'Tools', sel: '.sz-chip, .sz-pill', size: 'body', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'picLabel', group: 'Projects', label: 'Picture labels', sel: '.rl-dur, .rl-lockt, .pf-vt-i em', size: 'small', weight: 'regular', font: 'text' },
    { id: 'zeroTip', group: 'Projects', label: 'Built on Zero', sel: '.pf-tip', size: 'small', weight: 'regular', font: 'text', color: 'ink' },
    { id: 'itemTitle', group: 'Lists', label: 'Item title', sel: '.sz-item b, .sz-cred b, .rl-langs3 b, .rl-rq b', size: 'heading', weight: 'strong', font: 'heading', color: 'ink' },
    { id: 'itemSub', group: 'Lists', label: 'Company and school', sel: '.sz-role', size: 'body', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'meta', group: 'Lists', label: 'Dates and details', sel: '.sz-meta, .sz-cred span, .rl-langs3 em, .rl-src, .rl-rq em', size: 'small', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'link', group: 'Lists', label: 'See more', sel: '.sz-sec .rl-more, .sz-sec .rl-foldl, .rl-rqm, .sz-sec .sz-more, .rl-recm', size: 'small', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'allProjects', group: 'Projects', label: 'See all projects', sel: '.rv-allb', size: 'small', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'lang', group: 'Lists', label: 'Language tile', sel: '.rl-lang', size: 'heading', weight: 'strong', font: 'heading', color: 'ink' },
    { id: 'name', group: 'Top', label: 'Name', sel: '.sz-who h1', size: 'display', weight: 'regular', font: 'heading', color: 'ink' },
    { id: 'tagline', group: 'Top', label: 'Tagline', sel: '.pf-tag', size: 'heading', weight: 'regular', font: 'text', color: 'ink' },
    { id: 'feat', group: 'Top', label: 'Featured project', sel: '.pf-vt-t, .pf-vt-l', size: 'small', weight: 'regular', font: 'text' },
    { id: 'place', group: 'Top', label: 'Place', sel: '.sz-loc', size: 'body', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'bio', group: 'Top', label: 'Bio', sel: '.sz-hero .rl-bio, .pf-head .rl-bio', size: 'body', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'heroMore', group: 'Top', label: 'Bio See more', sel: '.sz-hero .rl-readmore, .pf-head .rl-readmore', size: 'small', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'links', group: 'Top', label: 'Links', sel: '.pf-links a', size: 'body', weight: 'regular', font: 'text', color: 'ink' },
    { id: 'level', group: 'Top', label: 'Level', sel: '.pf-lv b', size: 'heading', weight: 'strong', font: 'heading' },
    { id: 'levelSub', group: 'Top', label: 'Level line', sel: '.pf-lv em', size: 'small', weight: 'regular', font: 'text' },
    { id: 'popTitle', group: 'Popup', label: 'Popup title', sel: '.p9-title', size: 'title', weight: 'strong', font: 'heading', color: 'ink' },
    { id: 'popBody', group: 'Popup', label: 'Popup text', sel: '.p9-brief, .p9-review blockquote, .p9-car p, .p9-car li, .p9-dfile b', size: 'body', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'popMeta', group: 'Popup', label: 'Popup labels', sel: '.p9-k, .p9-review figcaption, .p9-dfile em, .p9-dl h4, .p9-scrl, .p9-nav span, .p9-vp', size: 'small', weight: 'regular', font: 'text' },
    { id: 'popStrong', group: 'Popup', label: 'Rating and folds', sel: '.p9-verdict, .p9-dd summary, .p9-review figcaption b', size: 'small', weight: 'strong', font: 'text' },
    { id: 'popBold', group: 'Popup', label: 'Bold words in text', sel: '.p9-car li b, .p9-car p b, .p9-brief b', size: 'body', weight: 'strong', font: 'text', color: 'ink' },
    { id: 'popChip', group: 'Popup', label: 'Popup tools', sel: '.p9-chip', size: 'small', weight: 'regular', font: 'text', color: 'ink2' },
    { id: 'stamp', group: 'Footer', label: 'Build stamp', sel: '.rl-stamp', size: 'small', weight: 'regular', font: 'text', color: 'ink2' }
  ],
  colors: [
    { id: 'ink', group: 'Text', label: 'Primary', v: '#131417', css: 'body{--c-ink:{v}!important}' },
    { id: 'ink2', group: 'Text', label: 'Secondary', v: '#4e525c', css: 'body{--c-ink2:{v}!important}' },
    { id: 'ink3', group: 'Text', label: 'Muted', v: '#6a6f7a', css: 'body{--c-ink3:{v}!important}' },
    { id: 'rule', group: 'Lines', label: 'Dividers', v: '#e7e7eb', css: 'body{--c-rule:{v}!important}' },
    { id: 'hair', group: 'Lines', label: 'Picture edges', v: '#e7e7eb', css: 'body{--c-hair:{v}!important}' },
    { id: 'page', group: 'Surfaces', label: 'Page', v: '#ffffff', css: 'body{--c-page:{v}!important}' },
    { id: 'surface', group: 'Surfaces', label: 'Picture box', v: '#f3f4f7', css: 'body{--c-surface:{v}!important}' },
    { id: 'card', group: 'Surfaces', label: 'Project on hover', v: '#ffffff', css: 'body{--c-card:{v}!important}' },
    { id: 'ok', group: 'Accents', label: 'Built on Zero', v: '#12733f', css: 'body{--c-ok:{v}!important}' },
    { id: 'ringA', group: 'Accents', label: 'Ring, light end', v: '#8ef0b4', css: 'body{--c-ring-a:{v}!important}' },
    { id: 'ringB', group: 'Accents', label: 'Ring, deep end', v: '#1fb45a', css: 'body{--c-ring-b:{v}!important}' },
    { id: 'la', group: 'Top', label: 'Base', v: '#0d0e10', css: 'body{--la:{v}!important}' },
    { id: 'lb', group: 'Top', label: 'Upper', v: '#2a2c31', css: 'body{--lb:{v}!important}' },
    { id: 'lc', group: 'Top', label: 'Right tint', v: '#4a4d55', css: 'body{--lc:{v}!important}' },
    { id: 'ld', group: 'Top', label: 'Left tint', v: '#17181b', css: 'body{--ld:{v}!important}' }
  ],
  sections: { sel: '.sz-main > .sz-sec', title: '.sz-h h2', tabs: '#tabs', tabAttr: 'data-s',
    order: ['Projects', 'Tools', 'Experience', 'Education', 'Achievements', 'Languages', 'Recommendations', 'Skills'], hidden: ['Skills'] },
  space: [
    { id: 'col', group: 'Page', label: 'Portfolio width', v: 780, min: 640, max: 960, step: 10, css: '.pf-grid{--s-col:{v}px}' },
    { id: 'secTop', group: 'Sections', label: 'Above a section', v: 48, min: 0, max: 120, css: '.rv .sz-main .sz-sec{margin-top:{v}px!important}' },
    { id: 'secPad', group: 'Sections', label: 'Under the divider', v: 36, min: 0, max: 120, css: '.rv .sz-main .sz-sec{padding-top:{v}px!important}' },
    { id: 'head', group: 'Sections', label: 'Title to content', v: 20, min: 0, max: 60, css: '.rv .sz-main .sz-h{margin-bottom:{v}px!important}' },
    { id: 'para', group: 'Text', label: 'Between paragraphs', v: 8, min: 0, max: 32, css: '.sz-main p+p,.pz-modal p+p{margin-top:{v}px!important}' },
    { id: 'bullet', group: 'Text', label: 'Between bullets', v: 4, min: 0, max: 24, css: '.sz-main li+li,.pz-modal li+li{margin-top:{v}px!important}' },
    { id: 'cards', group: 'Projects', label: 'Between projects', v: 36, min: 0, max: 80, css: '.rv .sz-main .sz-cards,.rv .sz-main .sz-rest.open{gap:{v}px!important}' },
    { id: 'box', group: 'Projects', label: 'Picture box corners', v: 16, min: 0, max: 32, css: '' },
    { id: 'boxPad', group: 'Projects', label: 'Picture box padding', v: 10, min: 0, max: 24, css: '' },
    { id: 'chipGap', group: 'Projects', label: 'Between tools', v: 22, min: 0, max: 32, css: '.rv .sz-main .sz-chips,.rv .sz-main .sz-tools:not(.rv-tl){column-gap:{v}px!important}' },
    { id: 'toolCol', group: 'Sections', label: 'Tools, across', v: 24, min: 8, max: 48, css: '@media (min-width:641px){.rv .sz-main .sz-tools.rv-tl{column-gap:{v}px!important}}' },
    { id: 'toolRow', group: 'Sections', label: 'Tools, down', v: 16, min: 8, max: 40, css: '.rv .sz-main .sz-tools.rv-tl{--tlg:{v}px!important}' },
    { id: 'rows', group: 'Lists', label: 'Between jobs and schools', v: 32, min: 0, max: 80, css: '.rv .sz-main .sz-rows{gap:{v}px!important}' },
    { id: 'popW', group: 'Popup', label: 'Popup width', v: 1360, min: 1000, max: 1600, step: 10, css: '' },
    { id: 'popH', group: 'Popup', label: 'Popup height', v: 720, min: 520, max: 900, step: 10, css: '@media (min-width:1101px){.pz-modal.p9{height:min({v}px,calc(100dvh - 108px))!important}}' }
  ]
};
