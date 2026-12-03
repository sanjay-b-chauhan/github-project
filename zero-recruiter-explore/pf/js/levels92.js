/* levels92 (v92): Sanjay: the banner must match the badge. Each badge is two things, its metal and its enamel, so the
   banner is the same two: the metal light on the left (sampled from img/badge-N), fading through it into the
   enamel's dark behind the badge. Level 1 graphite, Level 10 gold into black. */
/* The ten level finishes, shared by the ID cards and the top of the portfolio. Each level is its own colour story:
   a deep base, a lighter body, a bright sweep from the top right, a second hue from the bottom left, and the
   metal of its sheen. All linear, no glow. Level 10 adds an iridescent band. */
window.ZLV = [null,
  ['Graphite',       '#0e0d0d', '#3a3836', '#8d8a88', '#3a3836', '205,211,219'],
  ['Silver, slate',  '#11151f', '#4b5871', '#b9bdc7', '#4b5871', '206,230,240'],
  ['Copper, teal',   '#071a1f', '#7a5038', '#c08f6c', '#1b4956', '242,204,146'],
  ['Copper, green',  '#08170a', '#6e4636', '#b97f6a', '#1d4a22', '255,198,168'],
  ['Silver, blue',   '#070f26', '#23397a', '#b9bcc6', '#23397a', '206,224,255'],
  ['Silver, purple', '#170a20', '#4a2362', '#bdb8c4', '#4a2362', '234,214,255'],
  ['Gold, green',    '#061a0e', '#6f5a2c', '#cfae6c', '#17542d', '246,218,142'],
  ['Gold, red',      '#220506', '#7a3a22', '#cfae6c', '#771317', '246,210,142'],
  ['Silver, black',  '#0b0d12', '#4a4d55', '#c3c6cc', '#4a4d55', '242,220,168'],
  ['Gold, black',    '#050404', '#3a2e1e', '#cfae6c', '#2a2318', '255,255,255']];
/* paint a finish onto an element through its custom properties */
window.zlv = (el, n) => { const f = ZLV[n] || ZLV[8]; el.style.setProperty('--la', f[1]); el.style.setProperty('--lb', f[2]); el.style.setProperty('--lc', f[3]); el.style.setProperty('--ld', f[4]); el.style.setProperty('--lm', f[5]); return f; };
