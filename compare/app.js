{
const h = React.createElement, A = window.AdminUI, F = React.Fragment;
const { useState, useRef } = React;
const MODE = window.PT_MODE === 'test' ? 'test' : 'main';
const IMG = n => 'img/' + n + '.jpg';
const LOCK = (s = 18) => h('svg', { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('rect', { x: 5, y: 11, width: 14, height: 9 }), h('path', { d: 'M8 11V8a4 4 0 0 1 8 0v3' }));
const Info = ({ tip }) => h(A.Tooltip, { content: tip, position: 'bottom' }, h('button', { type: 'button', 'aria-label': tip, style: { border: 0, background: 'none', padding: 0, display: 'inline-flex', color: 'var(--gray-600)', cursor: 'help' } }, h(A.Icon, { name: 'info', size: 16 })));

/* ---------- data ----------
   Facts: FTW style guide (views, laces, details, lighting, reflective, waterproof, tiers) and werkbank app (PRD: authority, fallback, versions).
   ver / date / by are simulated. */
const VIEWS = [
  { id: 'plp', n: 'PLP lateral', img: 'plp', t3: 1 }, { id: 'pdp', n: 'PDP lateral', img: 'pdp', t3: 1 }, { id: 'medial', n: 'Side medial', img: 'medial', t3: 1 },
  { id: 'top', n: 'Top', img: 'top', t3: 1 }, { id: 'bottom', n: 'Bottom', img: 'bottom', t3: 1 }, { id: 'flt', n: 'Front lateral top', img: 'flt', t3: 1 },
  { id: 'blt', n: 'Back lateral top', img: 'blt', t3: 1 }, { id: 'd1', n: 'Detail 1', img: 'd1', t3: 1 }, { id: 'd2', n: 'Detail 2', img: 'd2', t3: 1 },
  { id: 'mp', n: 'Mirrored pair', t3: 1 }, { id: 'whs', n: 'WHS', t3: 1 }, { id: 'onmodel', n: 'On-model', img: 'onmodel', t3: 0 },
  { id: 'video', n: 'On-model video', t3: 0, video: 1 }, { id: 'pair', n: 'Pair shot', opt: 1 }, { id: 'refl', n: 'Reflective', img: 'refl', opt: 1 }, { id: 'wpd', n: 'Waterproof', img: 'wp', opt: 1 }];
const LACED = ['plp', 'pdp', 'medial', 'top', 'flt', 'blt', 'd1', 'd2', 'mp'];
const R = [
  { id: 'specs', type: 'guide', lvl: 'ecom', t: 'Tech specs: size and format', s: 'From the FTW guide, specs page', views: 'all', imgs: [], topic: 'Specs', ver: 'v1', date: '14 Oct 2026' },
  { id: 'post', type: 'guide', lvl: 'ftw', t: 'Post-production and crops', s: 'Background, layering, shadow, retouching', views: 'all', imgs: [], topic: 'Post-production', ver: 'v2', date: '3 Nov 2026' },
  { id: 'light', type: 'guide', lvl: 'ftw', t: 'Lighting', s: 'Main light for standard views, detail light (FTW guide p.53)', views: 'all', imgs: [['', 'Set-up'], ['pdp', 'Do']], topic: 'Lighting', ver: 'v1', date: '14 Oct 2026' },
  { id: 'tucked', type: 'hard', lvl: 'ftw', t: 'Lace ends tucked in, no knot visible', s: 'Every view that shows laces', views: LACED, imgs: [['laces', 'Do'], ['', "Don't"]], topic: 'Styling', ver: 'v3', date: '28 Nov 2026' },
  { id: 'cross', type: 'guide', lvl: 'ftw', t: 'Laces cross in an X', s: 'Footwear with laces', views: LACED, imgs: [['top', 'Do'], ['', "Don't"]], topic: 'Styling', not: 'Slides and laceless boots: no laces', ver: 'v2', date: '21 Nov 2026' },
  { id: 'details', type: 'guide', lvl: 'ftw', t: 'Details: features, technology, branding, material', s: '2 detail shots for Tier 2 and 3, a 3rd if needed', views: ['d1', 'd2'], imgs: [['d1', 'Do'], ['d2', 'Do']], topic: 'Details', ver: 'v1', date: '14 Oct 2026' },
  { id: 'refl', type: 'guide', lvl: 'ftw', t: 'Reflective and glow: black molleton', s: 'A black molleton replaces the standard background', views: ['refl'], imgs: [['refl', 'Do'], ['refl2', 'Standard']], topic: 'Lighting', onlyIf: 'Only for reflective or glow products', feat: 'Reflective / glow', ver: 'v1', date: '14 Oct 2026' },
  { id: 'wp', type: 'guide', lvl: 'ftw', t: 'Waterproof: water drops on the toe', s: 'Only for waterproof, not water-resistant', views: ['d1', 'd2', 'wpd'], imgs: [['wp', 'Do']], topic: 'Details', onlyIf: 'Only for waterproof products', feat: 'Waterproof', ver: 'v1', date: '14 Oct 2026' },
  { id: 'right', type: 'hard', lvl: 'fb', t: 'Right shoe only', s: 'Football views, every tier', views: 'all', imgs: [['pdp', 'Do']], topic: 'Carousels', ver: 'v2', date: '30 Nov 2026' },
  { id: 'combo', type: 'guide', lvl: 'fb', t: 'Show the side and the sole in one image', s: 'PLP lateral: lateral and bottom view combined', views: ['plp'], imgs: [['plp', 'Do']], topic: 'Carousels', ver: 'v1', date: '2 Nov 2026' },
  { id: 't2om', type: 'guide', lvl: 'fb', t: 'On-model still and video: Tier 2 only', s: 'Tier 3 has no on-model content', views: ['onmodel', 'video'], imgs: [['onmodel', 'Do']], topic: 'Carousels', ver: 'v1', date: '2 Nov 2026' },
  { id: 'ball', type: 'sel', lvl: 'fb', t: 'Ball only for on-pitch articles', s: 'Article pairing', views: 'all', imgs: [], topic: 'Selection', ver: 'v1', date: '2 Nov 2026' },
  { id: 'rival', type: 'sel', lvl: 'fb', t: 'Rival clubs never share talent', s: 'Model selection, e.g. Manchester and Liverpool', views: ['onmodel', 'video'], imgs: [], topic: 'Selection', ver: 'v1', date: '2 Nov 2026', src: 'APP on-model guide p.186' },
  /* Audience · FTW guide p.66–68 */
  { id: 'cropad', pcat: ['Boots'], type: 'guide', lvl: 'ftw', t: 'Boots PLP crop: not centred, shadow never cut', s: '3 units whitespace from the right. Adult footwear only', views: ['plp'], imgs: [['', 'Do']], topic: 'Crops', aud: ['Adult'], ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.66' },
  { id: 'plpinf', type: 'guide', lvl: 'ftw', t: 'PLP size for infants: 12 units (boots 10)', s: '6 units whitespace left and right, centred', views: ['plp'], imgs: [['', 'Do']], topic: 'Crops', aud: ['Infant'], ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.67–68' },
  { id: 'plpkid', type: 'guide', lvl: 'ftw', t: 'PLP size for kids: 14 units (boots 12)', s: '5 units whitespace left and right, centred', views: ['plp'], imgs: [['', 'Do']], topic: 'Crops', aud: ['Kids'], ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.67–68' },
  { id: 'plpjr', type: 'guide', lvl: 'ftw', t: 'PLP size for juniors: 16 units (boots 14)', s: '4 units whitespace left and right, centred', views: ['plp'], imgs: [['', 'Do']], topic: 'Crops', aud: ['Junior'], ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.67–68' },
  /* Season · FTW guide p.5 and p.37 */
  { id: 'fw26om', type: 'guide', lvl: 'ftw', t: 'FW26: Tier 2 on-model only for selected kids and infants', s: 'Adult footwear gets stills only this season', views: ['onmodel', 'video'], imgs: [], topic: 'Carousels', season: 'FW26', ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.5' },
  { id: 'ss27led', type: 'guide', lvl: 'ftw', t: 'SS27: LED lights get a special PLP video', s: 'Selected Tier 2 infants, kids and juniors articles', views: ['plp'], imgs: [], topic: 'Carousels', season: 'SS27', aud: ['Infant', 'Kids', 'Junior'], feat: 'LED lights', onlyIf: 'Only for products with LED lights', ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.5, p.37' },
  /* Brand / division · FTW on-model guide p.6, 9–11 · FTW guide p.48 */
  { id: 'stysp', type: 'guide', lvl: 'ftw', t: 'Style with adidas Sport products only', s: 'Same category, e.g. running shoes with running pants', views: ['onmodel', 'video'], imgs: [['', 'Do']], topic: 'Styling', div: ['Football', 'Running', 'Specialty sports', 'Outdoor (Terrex)'], ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.9' },
  { id: 'stysw', type: 'guide', lvl: 'ftw', t: 'Style with Sportswear apparel stock', s: 'Up to 30% can be paired with jeans. Socks match the shoes', views: ['onmodel', 'video'], imgs: [['', 'Do']], topic: 'Styling', div: ['Sportswear'], ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.10' },
  { id: 'styor', type: 'guide', lvl: 'ftw', t: 'Style with Originals products only', s: 'Rolled or cuffed pants. High tops never with cropped pants', views: ['onmodel', 'video'], imgs: [['', 'Do'], ['', "Don't"]], topic: 'Styling', div: ['Originals'], ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.11' },
  { id: 'castor', type: 'guide', lvl: 'ftw', t: 'Include talents with a disability or leg prosthesis', s: 'Originals on-model stills, no video', views: ['onmodel'], imgs: [], topic: 'Casting', div: ['Originals'], ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.6' },
  { id: 'skate', type: 'guide', lvl: 'ftw', t: 'Skateboarding lacing: looser, top loop open', s: 'Tongue not cinched. Exceptions: Nora and Glenburn styles', views: LACED, imgs: [['', 'Do'], ['', "Don't"]], topic: 'Styling', div: ['Originals'], sport: 'Skateboarding', ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.48' },
  { id: 'castfb', type: 'guide', lvl: 'fb', t: 'Football models: strong calves', s: 'Fit, toned musculature. Leg hair trimmed, ankles shaved', views: ['onmodel', 'video'], imgs: [], topic: 'Casting', ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.6' },
  /* Global / local · APP on-model guide p.186 */
  { id: 'clubjp', type: 'guide', lvl: 'app', pts: ['Apparel'], sport: 'Football', t: 'Japanese clubs: cast talent who looks local', s: 'Applies to all ages, genders and brands', views: 'all', imgs: [], topic: 'Casting', local: ['Japan'], ver: 'v1', date: '14 Oct 2026', src: 'APP on-model guide p.186' },
  { id: 'clublam', type: 'guide', lvl: 'app', pts: ['Apparel'], sport: 'Football', t: 'LAM A-clubs: cast talent who looks local or regional', s: 'Applies to all ages, genders and brands', views: 'all', imgs: [], topic: 'Casting', local: ['Latin America'], ver: 'v1', date: '14 Oct 2026', src: 'APP on-model guide p.186' }];
const SPORTDIV = { Football: ['Football'], Running: ['Running'], Basketball: ['Specialty sports'], Motorsport: ['Specialty sports'], 'Padel & Tennis': ['Specialty sports'], Golf: ['Specialty sports'], 'Training & Yoga': ['Specialty sports'], Outdoor: ['Outdoor (Terrex)'], Skateboarding: ['Originals'] }; /* FTW guide: Football sits under Sport (p.8), skateboarding under Originals (p.48) */
const HIST = {
  tucked: [['v3', '28 Nov 2026', 'Football digital owner', 'Added a Don\'t image slot'], ['v2', '12 Nov 2026', 'Footwear digital owner', 'Locked it'], ['v1', '14 Oct 2026', 'Footwear digital owner', 'Created from the FTW guide']],
  right: [['v2', '30 Nov 2026', 'Football digital owner', 'Applies to every tier'], ['v1', '2 Nov 2026', 'Football digital owner', 'Created']],
  cross: [['v2', '21 Nov 2026', 'Footwear digital owner', 'Added "not for slides and laceless boots"'], ['v1', '14 Oct 2026', 'Footwear digital owner', 'Created from the FTW guide']],
  post: [['v2', '3 Nov 2026', 'Footwear digital owner', 'Added shadow and retouching'], ['v1', '14 Oct 2026', 'Footwear digital owner', 'Created from the FTW guide']]};
const hist = r => HIST[r.id] || [[r.ver, r.date, r.lvl === 'fb' ? 'Football digital owner' : 'Footwear digital owner', r.lvl === 'fb' ? 'Created' : 'Created from the FTW guide']];
const LV = { ecom: 'All e-com', ftw: 'Footwear', fb: 'Football', app: 'Apparel' };
const PTYPES = [{ v: 'Footwear', icon: 'sportsproduct' }, { v: 'Apparel', icon: 'shoppingbag' }, { v: 'Accessories', icon: 'store' }];
/* Facets: canvas board "Facets and dependencies". Sport is the tree level; division is a filter, never mixed with sport. */
const SPORTS = ['Football', 'Running', 'Basketball', 'Outdoor', 'Motorsport', 'Padel & Tennis', 'Golf', 'Training & Yoga', 'Skateboarding'];
const CATS = { Footwear: SPORTS, Apparel: SPORTS.filter(x => x !== 'Skateboarding'), Accessories: SPORTS.filter(x => x !== 'Skateboarding') };
const PCATS = { Footwear: ['Boots', 'Shoes', 'Sandals', 'Slippers'], Apparel: ['Tops', 'Bras', 'Jackets', 'Tights', 'Swimwear'], Accessories: ['Bags', 'Hats & caps', 'Beanies', 'Gloves', 'Socks', 'Balls'] };
const TOPICS = ['Lighting', 'Styling', 'Crops', 'Post-production', 'Carousels', 'Details', "Don'ts", 'Specs'];
const TOPICS_OM = ['Casting', 'Posing', 'Hair & make-up', 'Facial expression'];
const FEATS = ['Reflective / glow', 'LED lights', 'Velcro', 'BOA', 'Soft sole', 'Waterproof', 'Two designs', 'Add-ons', 'Packaging', 'Skate lacing'];
const MAIN_F = [['tier', 'Tier', ['Tier 3', 'Tier 2', 'Tier 1']], ['aud', 'Consumer', ['Adult', 'Teen', 'Junior', 'Kids', 'Infant', 'Women', 'Men', 'Unisex', 'Inclusive sizing', 'Maternity', 'Modesty', 'Adaptive', 'Pets']], ['mkt', 'Market', ['All markets', 'Japan', 'South Korea', 'Latin America']], ['topic', 'Topic', null]];
const MORE_F = [['scope', 'Global / local', ['Global', 'Local']], ['div', 'Business unit', ['Football', 'Running', 'Specialty sports', 'Outdoor (Terrex)', 'Originals', 'Sportswear', 'Y-3']], ['season', 'Season', ['SS27', 'FW26']], ['made', 'Made with', ['Photo', 'GenAI', '3D / CG']], ['feat', 'Technology and feature', null], ['pcat', 'Product type', null], ['sl', 'Sales line', null], ['dtype', 'Detail type', null]];
const isOM = S => S.ct === 'om' || S.ct === 'vid' || S.ct === 'man';
const facetVals = (k, S) => k === 'topic' ? TOPICS.concat(TOPICS_OM) : k === 'feat' ? FEATS : k === 'pcat' ? PCATS[S.pt] : k === 'sl' ? ['Predator'] : k === 'dtype' ? ['Features', 'Technology', 'Branding', 'Material']
  : (MAIN_F.concat(MORE_F).find(f => f[0] === k) || [])[2];
/* "Narrowed by" rules from the Facets board. A value that can't apply is greyed out with the reason, never hidden. */
const DEP = (k, v, S) =>
  k === 'aud' && v === 'Pets' && S.pt === 'Footwear' ? 'No footwear for pets'
  : k === 'aud' && ['Inclusive sizing', 'Maternity', 'Modesty'].includes(v) && !isOM(S) ? 'Only for on-model set-ups'
  : k === 'topic' && TOPICS_OM.includes(v) && !isOM(S) ? 'Only for on-model set-ups'
  : k === 'feat' && S.pt === 'Apparel' ? 'Not for apparel'
  : k === 'feat' && S.pt === 'Accessories' && v !== 'Reflective / glow' ? 'Accessories: reflective only'
  : k === 'div' && SPORTDIV[S.cat] && !SPORTDIV[S.cat].includes(v) ? S.cat + ' is ' + SPORTDIV[S.cat].join(', ') + ' only'
  : k === 'sl' && S.cat !== 'Football' ? 'Football only'
  : k === 'dtype' && !(S.view === 'd1' || S.view === 'd2') ? 'Only for Detail 1 and Detail 2'
  : null;
const lvlsFor = S => S.pt === 'Apparel' ? ['ecom', 'app'] : S.pt !== 'Footwear' ? ['ecom'] : S.cat === 'Football' ? ['ecom', 'ftw', 'fb'] : ['ecom', 'ftw'];
const inScope = (r, S) => lvlsFor(S).includes(r.lvl) && (!r.pts || r.pts.includes(S.pt)) && (!r.sport || r.sport === S.cat)
  && (!r.div || !SPORTDIV[S.cat] || r.div.some(d => SPORTDIV[S.cat].includes(d)));
const scopeRules = S => R.filter(r => inScope(r, S));
const countFor = (k, v, S) => scopeRules(S).filter(r => fits(r, Object.assign({}, S, { [k]: v }))).length;
const state = (k, v, S) => { const why = DEP(k, v, S); if (why) return { n: 0, off: why }; const n = countFor(k, v, S); return { n, off: n ? null : 'No guidelines yet' }; };
/* When a pick stops making sense, remove it and say so. */
const CLEARABLE = ['aud', 'topic', 'feat', 'sl', 'dtype'];
function clean(n, prev) {
  const gone = [];
  CLEARABLE.forEach(k => { const why = n[k] && DEP(k, n[k], n); if (why) { gone.push(n[k] + ' (' + why.toLowerCase() + ')'); n[k] = null; } });
  n.note = gone.length ? 'Removed ' + gone.join(', ') : (prev && prev.note && n.scr === prev.scr && n.ct === prev.ct ? prev.note : null);
  return n;
}
const RESET = { tier: 'Tier 3', aud: null, mkt: 'All markets', topic: null, scope: null, div: null, season: null, made: null, feat: null, pcat: null, sl: null, dtype: null };
const fits = (r, S) => (!S.topic || r.topic === S.topic) && (!S.feat || !r.feat || r.feat === S.feat) && (!S.scope || (S.scope === 'Local') === !!r.local)
  && (!r.aud || !S.aud || r.aud.includes(S.aud)) && (!r.season || !S.season || r.season === S.season) && (!r.div || !S.div || r.div.includes(S.div)) && (!r.pcat || !S.pcat || r.pcat.includes(S.pcat))
  && (!r.local || !['Japan', 'South Korea', 'Latin America'].includes(S.mkt) || r.local.includes(S.mkt));
const scopeLine = S => [S.tier || 'All tiers', S.aud || 'All consumers', S.mkt].concat(['scope', 'div', 'season', 'made', 'topic', 'feat', 'pcat', 'sl', 'dtype'].map(k => S[k]).filter(Boolean)).join(' · ');
/* Every filter starts with an "All …" option, like Market. */
const ALL = { tier: 'All tiers', aud: 'All consumers', topic: 'All topics', scope: 'Global and local', div: 'All business units', season: 'All seasons', made: 'All methods', feat: 'All products', pcat: 'All product types', sl: 'All sales lines', dtype: 'All detail types' };
const allCount = (k, S) => scopeRules(S).filter(r => fits(r, Object.assign({}, S, { [k]: null }))).length;
/* Medium first (Imagery / Video), then content type. Video: only on-model video is in the FTW guide. */
/* Set-up by product type (board): FTW product views, on-model, video; ACC on-table / on-mannequin; APP on-mannequin / lay-down. */
const CTYPES = [{ id: 'pow', n: 'On white', icon: 'product', med: 'Imagery', pts: ['Footwear'] }, { id: 'om', n: 'On-model', icon: 'profile', med: 'Imagery', pts: ['Footwear', 'Apparel'] },
  { id: 'man', n: 'On-mannequin', icon: 'profile', med: 'Imagery', pts: ['Apparel', 'Accessories'] }, { id: 'lay', n: 'Lay-down', icon: 'grid', med: 'Imagery', pts: ['Apparel'] },
  { id: 'table', n: 'On-table', icon: 'store', med: 'Imagery', pts: ['Accessories'] }, { id: 'vid', n: 'On-model', icon: 'medialibrary', med: 'Video', pts: ['Footwear'] }];
const ctFor = pt => CTYPES.filter(t => t.pts.includes(pt));
const MEDIA = ['Imagery', 'Video'];
const ctl = t => t.med + ' · ' + t.n;
const TYPE = { hard: 'Creative guideline', guide: 'Creative guideline', sel: 'Rule' };
/* Locked is its own flag (PRD: non-negotiable), not a type. A creative guideline or a rule can be locked. */
const isLk = r => r.type === 'hard' || !!r.lock;
const LkTag = () => h('span', { className: 'pt-lk', role: 'img', 'aria-label': 'Locked', title: 'Locked: fixed globally. No market, sport or consumer group can change it.' }, LOCK(14));
try { if (!document.getElementById('lk-css')) { const st = document.createElement('style'); st.id = 'lk-css'; st.textContent = '.pt-lk{display:inline-flex;align-items:center;margin-left:6px;color:var(--gray-700);vertical-align:-1px}.pt-lk svg{flex:none}.pt-ic,.pt-ic.sel,.pt-ic.hard{background:var(--gray-100)!important;color:var(--gray-700)!important;box-shadow:none!important}.pt-r .pt-th{min-width:120px;justify-content:flex-end}.pt-r>.pt-th{margin-left:16px}'; document.head.appendChild(st); } } catch (e) {}
/* Real PDF images only where they match: Product on white, football boots. Everything else is a grey placeholder. */
const NOTFB = ['refl', 'wpd'];
const viewImg = () => null; // shot grid shows grey placeholders only
const pool = q => scopeRules(Object.assign({ pt: 'Footwear' }, q));
const missing = R.filter(r => r.type !== 'sel' && (!r.imgs.length || r.imgs.some(i => !i[0])));

/* ---------- small pieces ---------- */
const Ic = ({ r }) => r.type === 'sel' ? h('span', { className: 'pt-ic sel', title: 'Rule: picks products, talent or shots' }, h(A.Icon, { name: 'gear', size: 20 }))
  : h('span', { className: 'pt-ic', title: 'Creative guideline: how it should look' }, h(A.Icon, { name: 'text', size: 20 }));
const roleCls = r => r === 'Do' ? 'pt-role pt-do' : r === "Don't" ? 'pt-role pt-dont' : 'pt-role';
const Ph = ({ size = 20 }) => h('div', { className: 'pt-ph' }, h(A.Icon, { name: 'image', size, label: 'Image to add' }));
const Thumbs = ({ r }) => h('div', { className: 'pt-th' }, r.imgs.map(([k, role], i) => h('figure', { key: i }, h(Ph), h('span', { className: roleCls(role) }, role))));
const Row = ({ r, extra, go }) => h('button', { className: 'pt-r', onClick: () => go({ g: r.id, scr: 'detail', tab: 'overview' }) },
  h(Ic, { r }), h('span', { className: 'pt-rt' }, h('b', null, r.t, isLk(r) ? h(LkTag) : null), h('span', null, r.s, extra ? ' · ' : '', extra ? h('strong', null, extra) : null)),
  h(A.Badge, { size: 'small', type: 'neutral' }, 'from ' + LV[r.lvl]), h(Thumbs, { r }));
const Chips = ({ items, cur, onPick, multi, stat }) => h('div', { className: 'pt-chips' }, items.map(it => {
  const v = it.v || it, on = multi ? (cur || []).includes(v) : cur === v, st = stat ? stat(v) : null, off = st && st.off && !on;
  return h(A.Pill, { key: v, size: 'small', icon: it.icon || (on ? 'check' : undefined), selected: on, disabled: off || undefined, title: off ? v + ': ' + st.off : undefined, className: off ? 'pt-off' : undefined, onClick: () => { if (!off) onPick(v); } },
    v, st ? h('span', { className: 'pt-cnt' }, st.n) : null);
}));
const Tiles = ({ items }) => h('section', { className: 'pt-tiles' }, items.map(([icon, l, v, tip]) => h('div', { className: 'pt-tl', key: l },
  h('span', { className: 'pt-ic' }, icon === 'lock' ? LOCK(20) : h(A.Icon, { name: icon, size: 20 })),
  h('div', null, h('div', { className: 'pt-tl-l' }, l, tip ? h(Info, { tip }) : null), h('div', { className: 'pt-tl-v' }, v)))));
const Card = ({ title, tip, right, children }) => h('section', { className: 'pt-card' },
  h('div', { className: 'pt-head' }, h('h2', { className: 'pt-h2' }, title, tip ? h(Info, { tip }) : null), right || null), children);
const Top = ({ crumbs, meta }) => h('div', { className: 'pt-top' }, h(A.Breadcrumb, { items: crumbs }), meta ? h('div', { className: 'pt-meta' }, meta) : null);

/* ---------- app ---------- */
function App() {
  const hash = location.hash.slice(1);
  const FIXED = +window.PT_VARIANT || 0;
  const test = FIXED > 0 || /^test-v[123]$/.test(hash);
  const init = { v: FIXED || (/v[123]$/.test(hash) ? +hash.slice(-1) : 1), scr: window.PT_START || (MODE === 'test' ? 'guides' : 'home'), pt: 'Footwear', cat: null, ct: null, view: null, g: null, q: '', show: 'all', more: false, tier: 'Tier 3', aud: null, mkt: 'All markets', topic: null, div: null, season: null, made: null, feat: null, pcat: null, sl: null, dtype: null, tab: 'overview', rq: { pt: 'Footwear', cat: 'Football', ct: 'pow', view: 'pdp', tier: 'Tier 3', mkt: 'All markets' } };
  const [S, setS] = useState(init);
  const hist = useRef([]);
  const [brief, setBrief] = useState(false);
  const [proto, setProto] = useState(false);
  const go = p => { hist.current.push(S); setS(clean(Object.assign({}, S, p, { note: null }), null)); window.scrollTo(0, 0); };
  const set = p => setS(clean(Object.assign({}, S, p), S));
  const back = () => { const p = hist.current.pop(); if (p) setS(p); };
  const onG = ['guides', 'level', 'shot', 'detail'].includes(S.scr);
  /* Each screen gets its own URL so Maze can track click paths. Only on the hosted build (window.PT_URLS). */
  React.useEffect(() => {
    if (!window.PT_URLS) return;
    const slug = x => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const key = S.scr === 'overview' ? ['overview', S.cmDim || 'aud', slug(S.ovOpen)].filter(Boolean).join('/') : S.scr === 'compare' ? ['compare', S.cmDim || 'aud', slug(S.cmTopic)].filter(Boolean).join('/') : [S.scr, S.scr === 'detail' ? S.g : '', slug(S.pt), slug(S.cat), S.ct || '', S.scr === 'shot' ? S.view : ''].filter(Boolean).join('/');
    try { history.replaceState(null, '', location.pathname + '?s=' + key); } catch (e) {}
  }, [S.scr, S.pt, S.cat, S.ct, S.view, S.g, S.cmDim, S.cmTopic, S.ovOpen]);

  const nav = MODE === 'test'
    ? [{ title: 'Library', items: [{ label: 'Guidelines', value: 'guides', icon: 'list' }] }]
    : [{ title: 'Library', items: [{ label: 'Home', value: 'home', icon: 'grid' }, { label: 'Guidelines', value: 'guides', icon: 'list' }, { label: 'Compare', value: 'compare', icon: 'filter' }, { label: 'Overview', value: 'overview', icon: 'grid' }, { label: 'Library health', value: 'health', icon: 'stats' }] },
       { title: 'Work', items: [{ label: 'Test a request', value: 'test', icon: 'search' }, { label: 'Versions', value: 'versions', icon: 'history' }] }];
  const HIDE = window.PT_HIDE || []; nav.forEach(sec => { sec.items = sec.items.filter(it => !HIDE.includes(it.value)); }); for (let i = nav.length - 1; i >= 0; i--) if (!nav[i].items.length) nav.splice(i, 1);
  const r = R.find(x => x.id === S.g);
  const ct = S.ct && CTYPES.find(t => t.id === S.ct);
  const v = S.view && VIEWS.find(x => x.id === S.view);
  const title = { home: 'Home', guides: S.pt, level: (S.cat || '') + (ct ? ' · ' + ctl(ct) : ''), shot: (S.cat || '') + ' · ' + (v ? v.n : ''), detail: r ? r.t : '', search: 'Search', add: 'Add guidelines', health: 'Library health', compare: 'Compare guidelines', overview: 'Football', test: 'Test a request', versions: 'Versions' }[S.scr];
  const badge = S.scr === 'detail' && r ? h(F, null, h(A.Badge, { size: 'small', type: 'neutral' }, TYPE[r.type]), isLk(r) ? h(LkTag) : null) : null;
  const canBack = hist.current.length > 0 && !['home', 'health', 'test', 'versions', 'compare', 'overview'].includes(S.scr);

  return h('div', { className: 'pt-app' },
    h('div', { className: 'pt-side' }, h(A.SideMenuNav, { sections: nav, current: onG ? 'guides' : S.scr, collapsed: onG || S.scr === 'search' || S.scr === 'add', onCollapse: () => {}, user: { name: 'Digital owner' }, onNavigate: x => { hist.current = []; setS(Object.assign({}, S, { scr: x, cat: null, ct: null })); } })),
    h('div', { className: 'pt-main' },
      h('div', { className: 'pt-hdr' }, h(A.Header, { title, badge, onBack: canBack ? back : null, backLabel: 'Back',
        actions: h(F, null, h('div', { style: { width: 400 } }, h(A.Search, { key: S.scr + S.q, defaultValue: S.q, placeholder: 'Search guidelines, e.g. laces, technology', 'aria-label': 'Search guidelines', size: 'small', fullWidth: true, onSubmit: q => go({ q, scr: 'search' }) })),
          S.scr === 'add' ? null : h(A.Button, { iconLeft: 'plus', size: 'small', onClick: () => go({ scr: 'add' }) }, 'Add guidelines')) })),
      onG && S.v === 2 ? h(FilterBar, { S, go, set }) : null,
      onG && S.v === 3 ? h(TabsBar, { S, go, set }) : null,
      h('div', { className: 'pt-row' },
        onG && S.v === 1 ? h(TreePanel, { S, go, set }) : null,
        h('main', { className: 'pt-body' }, h(Screen, { S, go, set, openBrief: () => setBrief(true) })))),
    test ? null : h('div', { className: 'pt-proto' },
      proto ? h('div', { className: 'pt-proto-panel', role: 'dialog', 'aria-label': 'Prototype settings' }, h('h3', null, 'Prototype settings'),
        h('div', { className: 'pt-meta' }, 'Navigation variant'),
        h(Chips, { items: ['V1 Tree + chips', 'V2 Filter bar', 'V3 Tabs'], cur: ['V1 Tree + chips', 'V2 Filter bar', 'V3 Tabs'][S.v - 1], onPick: x => set({ v: +x[1] }) })) : null,
      h('button', { type: 'button', 'aria-label': 'Prototype settings', 'aria-expanded': proto, onClick: () => setProto(!proto) }, h(A.Icon, { name: proto ? 'close' : 'filter', size: 20 }))),
    h(A.Modal, { open: brief, onClose: () => setBrief(false), title: 'Brief for Luma', size: 'medium' }, brief ? h(Brief, { q: S.scr === 'test' ? S.rq : S }) : null));
}

/* ---------- the 3 navigation variants: the only part that changes ---------- */
/* Same facets in every variant; only the control differs. Main 4 always shown, the rest under "More filters". */
/* Only values that apply here and have guidelines are shown. The current pick always stays. A facet with nothing left is hidden. */
/* Audience, season and division: only values that have their own guidelines in this view. */
const OWN = { aud: 'aud', season: 'season', div: 'div' };
const NONE_TXT = { aud: 'every consumer', season: 'every season', div: 'every business unit' };
const hasOwn = (k, v, S) => { const a = OWN[k]; const base = Object.assign({}, S, { [k]: null });
  return scopeRules(S).some(r => r[a] && [].concat(r[a]).includes(v) && fits(r, Object.assign({}, base, { [k]: v }))); };
const shown = (k, S) => {
  if (!OWN[k]) return facetVals(k, S).filter(v => S[k] === v || !state(k, v, S).off);
  const own = facetVals(k, S).filter(v => !state(k, v, S).off && hasOwn(k, v, S));
  return own.length ? facetVals(k, S).filter(v => own.includes(v) || S[k] === v) : [];
};
/* One priority list. When a facet drops out, the next one moves up into the 4 visible slots. */
function FacetList(S) {
  /* Audience, season and division always stay visible: with no own values they say so in one line. */
  const all = MAIN_F.concat(MORE_F).map(f => [f[0], f[1], shown(f[0], S)]).filter(f => f[2].length || OWN[f[0]]);
  return { main: all.slice(0, 4), more: all.slice(4) };
}
const pickF = (S, set, k) => x => set({ [k]: x === ALL[k] ? null : x });
function Refine({ S, set }) {
  const { main, more } = FacetList(S);
  const g = ([k, n, vals]) => h('div', { key: k, style: { marginBottom: 16 } }, h('div', { className: 'pt-meta', style: { marginBottom: 8 } }, n), h(Chips, { items: ALL[k] ? [ALL[k]].concat(vals) : vals, cur: S[k] || ALL[k], onPick: pickF(S, set, k), stat: v => v === ALL[k] ? { n: allCount(k, S), off: null } : state(k, v, S) }));
  return h(F, null, S.note ? h('div', { style: { marginBottom: 16 } }, h(A.InlineMessage, { type: 'info' }, S.note)) : null, main.map(g),
    more.length ? h(A.Button, { variant: 'tertiary', size: 'small', iconRight: S.more ? 'chevron-up' : 'chevron-down', onClick: () => set({ more: !S.more }) }, (S.more ? 'Fewer filters' : 'More filters') + ' · ' + more.length) : null,
    S.more && more.length ? h('div', { style: { marginTop: 16 } }, more.map(g)) : null);
}
function RefineSelects({ S, set }) {
  const { main, more } = FacetList(S);
  const sel = ([k, n, vals]) => h('div', { key: k, className: 'pt-sel', style: { width: 170 } }, h(A.Select, { label: n, size: 'small', options: (ALL[k] ? [{ value: '', label: ALL[k] + ' · ' + allCount(k, S) }] : []).concat(vals.map(v => { const st = state(k, v, S); return { value: v, label: v + ' · ' + st.n }; })), value: S[k] || '', onChange: x => set({ [k]: x || null }) }));
  return h(F, null, main.map(sel),
    S.more && more.length ? more.map(sel) : null,
    S.note ? h('div', { style: { flexBasis: '100%' } }, h(A.InlineMessage, { type: 'info' }, S.note)) : null,
    more.length ? h(A.Button, { variant: 'tertiary', size: 'small', iconRight: S.more ? 'chevron-up' : 'chevron-down', onClick: () => set({ more: !S.more }) }, (S.more ? 'Fewer filters' : 'More filters') + ' · ' + more.length) : null,
    h(A.Button, { variant: 'tertiary', size: 'small', onClick: () => set(RESET) }, 'Clear all'));
}
const clear = RESET;
function TreePanel({ S, go, set }) {
  return h('aside', { className: 'pt-panel', 'aria-label': 'Browse' },
    h('div', { className: 'pt-lbl', style: { marginTop: 0 } }, 'Division'),
    h(Chips, { items: PTYPES, cur: S.pt, onPick: x => go({ pt: x, cat: null, ct: null, scr: 'guides' }) }),
    h('div', { className: 'pt-lbl' }, 'Sport · set-up'),
    h('div', { className: 'pt-tree', role: 'tree' }, CATS[S.pt].map(c => h(F, { key: c },
      h('button', { 'aria-current': c === S.cat && !S.ct ? 'true' : 'false', onClick: () => go({ cat: c, ct: null, scr: 'level' }) }, h(A.Icon, { name: c === S.cat ? 'chevron-down' : 'chevron-right', size: 16 }), c),
      c === S.cat ? MEDIA.filter(m => ctFor(S.pt).some(t => t.med === m)).map(m => h(F, { key: m }, h('div', { className: 'pt-tree-med' }, m), ctFor(S.pt).filter(t => t.med === m).map(t => h('button', { key: t.id, className: 'l3', 'aria-current': S.ct === t.id ? 'true' : 'false', onClick: () => go({ ct: t.id, scr: 'level' }) }, t.n)))) : null))),
    h('div', { className: 'pt-lbl' }, h('span', null, 'Refine'), h(A.Button, { variant: 'tertiary', size: 'mini', onClick: () => set(RESET) }, 'Clear all')),
    h(Refine, { S, set }));
}
function FilterBar({ S, go, set }) {
  const n = q => { const T = Object.assign({}, S, q); return scopeRules(T).filter(r => fits(r, T)).length; };
  const sel = (label, options, value, onChange, w) => h('div', { key: label, className: 'pt-sel', style: { width: w || 170 } }, h(A.Select, { label, size: 'small', options, value: value || '', onChange }));
  return h('div', { className: 'pt-fbar', role: 'group', 'aria-label': 'Filters' },
    sel('Division', PTYPES.map(p => ({ value: p.v, label: p.v + ' · ' + n({ pt: p.v, cat: null, ct: null }) })), S.pt, x => go({ pt: x, cat: null, ct: null, scr: 'guides' })),
    sel('Sport', [{ value: '', label: 'All sports · ' + n({ cat: null, ct: null }) }].concat(CATS[S.pt].map(c => ({ value: c, label: c + ' · ' + n({ cat: c, ct: null }) }))), S.cat, x => go(x ? { cat: x, ct: null, scr: 'level' } : { cat: null, ct: null, scr: 'guides' })),
    sel('Set-up', [{ value: '', label: 'All set-ups · ' + n({ ct: null }) }].concat(ctFor(S.pt).map(t => ({ value: t.id, label: ctl(t) + ' · ' + n({ ct: t.id }) }))), S.ct, x => go({ ct: x || null, scr: S.cat ? 'level' : 'guides' }), 220),
    h(RefineSelects, { S, set }));
}
function TabsBar({ S, go, set }) {
  return h('div', { className: 'pt-tabsbar' },
    h(A.Tabs, { tabs: PTYPES.map(p => ({ label: p.v, value: p.v, icon: p.icon })), value: S.pt, onChange: x => go({ pt: x, cat: null, ct: null, scr: 'guides' }) }),
    h('div', { style: { padding: '16px 0 8px' } }, h(Chips, { items: CATS[S.pt], cur: S.cat, onPick: x => go({ cat: x, ct: null, scr: 'level' }) })),
    h('div', { className: 'pt-fbar', style: { padding: '8px 0 16px', border: 0 } }, h(RefineSelects, { S, set })));
}

/* ---------- screens ---------- */
function Screen(p) {
  const f = { overview: Overview, compare: Compare, home: Home, guides: Guides, level: Level, shot: Shot, detail: Detail, search: SearchRes, add: Add, health: Health, test: TestReq, versions: Versions }[p.S.scr];
  return h(f || Guides, p);
}

function Home({ go }) {
  const gl = R.filter(x => x.type === 'guide').length, hd = R.filter(x => x.type === 'hard').length;
  const attn = (icon, text, btn, onClick) => h('div', { className: 'pt-attn', key: text }, h('span', { className: 'pt-ic' }, h(A.Icon, { name: icon, size: 20 })), h('b', null, text), h(A.Button, { variant: 'secondary', size: 'small', onClick }, btn));
  const bus = [{ n: 'Football', own: R.filter(x => x.lvl === 'fb').length, ready: true }, { n: 'Running', own: 0, ready: false }];
  return h(F, null,
    h('div', { className: 'pt-top' }, h('div', { className: 'pt-meta', style: { display: 'flex', gap: 8, alignItems: 'center' } }, h(A.Icon, { name: 'info', size: 16 }), h('span', null, h('b', { style: { color: 'var(--black)' } }, 'Your BUs'), ' · Football, Running · Footwear')), h(A.Badge, { size: 'small', type: 'neutral' }, 'Simulated')),
    h(Tiles, { items: [['list', 'Guidelines', gl], ['lock', 'Locked', hd, 'Always sent. No narrower guideline can change them.'], ['image', 'Missing images', missing.length], ['check', 'Ready for Luma', 'Football']] }),
    h(Card, { title: 'Needs attention' },
      attn('image', missing.length + ' guidelines are missing images', 'Review', () => go({ scr: 'health' })),
      attn('sportsproduct', 'Running has no own guidelines yet', 'Add', () => go({ scr: 'add' }))),
    h(Card, { title: 'My BUs' },
      h('table', { className: 'pt-tbl' }, h('thead', null, h('tr', null, h('th', null, 'BU'), h('th', { className: 'num' }, 'Own guidelines'), h('th', null, 'Uses'), h('th', null, 'Status'), h('th', null))),
        h('tbody', null, bus.map(b => h('tr', { key: b.n, className: 'go', tabIndex: 0, onClick: () => go({ scr: 'level', pt: 'Footwear', cat: b.n, ct: null }), onKeyDown: e => { if (e.key === 'Enter') go({ scr: 'level', pt: 'Footwear', cat: b.n, ct: null }); } },
          h('td', null, h('div', { className: 'pt-cell' }, h('span', { className: 'pt-ic' }, h(A.Icon, { name: 'sportsproduct', size: 20 })), h('span', null, h('b', { style: { fontWeight: 500 } }, b.n), h('small', null, 'Footwear')))),
          h('td', { className: 'num' }, b.own), h('td', null, b.own ? 'Own + Footwear + All e-com' : 'Footwear + All e-com'),
          h('td', null, h(A.Badge, { size: 'small', type: b.ready ? 'success' : 'attention' }, b.ready ? 'Ready' : 'Falls back to Footwear')),
          h('td', { className: 'num' }, h(A.Icon, { name: 'chevron-right', size: 16 }))))))));
}

/* Sports: only what differs from the division. The tree navigates; this card shows what is different. */
try { if (!document.getElementById('sd-css')) { const st = document.createElement('style'); st.id = 'sd-css'; st.textContent = '.sd-row{display:grid;grid-template-columns:200px 1fr auto;gap:16px;align-items:center;padding:16px 0;border-bottom:1px solid var(--gray-100)}.sd-name{border:0;background:none;padding:0;font:inherit;font-size:16px;font-weight:600;text-align:left;cursor:pointer;color:var(--black)}.sd-name:hover{text-decoration:underline}.sd-tp{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.sd-chip{display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:12px;background:var(--blue-100);color:var(--blue-900);font-size:12px;font-weight:600;white-space:nowrap}.sd-n{font-size:13px;color:var(--gray-600);white-space:nowrap}.sd-same{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-top:16px;font-size:14px;color:var(--gray-700)}.sd-link{border:0;background:none;padding:0;font:inherit;font-size:14px;color:var(--black);text-decoration:underline;cursor:pointer}'; document.head.appendChild(st); } } catch (e) {}
const sportOwn = (pt, c) => scopeRules({ pt, cat: c }).filter(r => r.sport === c || (r.lvl === 'fb' && c === 'Football'));
function SportDiff({ S, go }) {
  const open = c => go({ cat: c, ct: null, scr: 'level' });
  const diff = CATS[S.pt].filter(c => sportOwn(S.pt, c).length), same = CATS[S.pt].filter(c => !sportOwn(S.pt, c).length);
  return h(Card, { title: 'Sports in ' + S.pt, tip: 'Every sport gets the ' + S.pt + ' guidelines below. Some sports also add their own.' },
    h('div', { className: 'pt-meta', style: { margin: '4px 0 8px' } }, 'Every sport gets the ' + S.pt + ' guidelines below. ' + (diff.length ? diff.length + (diff.length === 1 ? ' sport adds its own on top.' : ' sports add their own on top.') : '')),
    diff.length ? diff.map(c => { const rs = sportOwn(S.pt, c), tps = Array.from(new Set(rs.map(r => r.topic)));
      return h('div', { key: c, className: 'sd-row' },
        h('button', { type: 'button', className: 'sd-name', onClick: () => open(c) }, c),
        h('div', { className: 'sd-tp' }, h('span', { className: 'sd-n', style: { marginRight: 4 } }, 'Adds its own rules for'), tps.map(t => h('span', { key: t, className: 'sd-chip' }, t))),
        h(A.Button, { variant: 'secondary', size: 'small', onClick: () => open(c) }, 'Open · ' + rs.length + ' own rule' + (rs.length === 1 ? '' : 's'))); })
      : h('div', { className: 'pt-meta', style: { marginTop: 8 } }, 'No sport has its own guidelines yet.'),
    same.length ? h('div', { className: 'sd-same' }, h('span', null, 'Only the ' + S.pt + ' guidelines:'), same.map((c, i) => h(F, { key: c }, h('button', { type: 'button', className: 'sd-link', onClick: () => open(c) }, c), i < same.length - 1 ? h('span', { 'aria-hidden': 'true' }, '·') : null))) : null);
}
function Guides({ S, go, set }) {
  return h(F, null,
    h(Top, { crumbs: [{ label: 'All e-com' }, { label: S.pt }] }),
    h(Applies, { S, set, go, lvls: lvlsFor(Object.assign({}, S, { cat: null })), title: 'Applies to all of ' + S.pt }));
}

function Applies({ S, set, go, lvls, title }) {
  const all = R.filter(x => lvls.includes(x.lvl) && inScope(x, S) && fits(x, S));
  const list = all.filter(x => S.show === 'sel' ? x.type === 'sel' : S.show === 'guide' ? x.type !== 'sel' : true);
  const cnt = t => all.filter(x => x.type === t).length;
  const groups = lvls.slice().reverse().map(l => [l, list.filter(x => x.lvl === l && !x.local)]).filter(x => x[1].length);
  const loc = all.filter(x => x.local), glob = all.filter(x => !x.local);
  const gl = S.gl || 'global';
  const MK = ['Japan', 'South Korea', 'Latin America'];
  const mk = MK.includes(S.mkt) ? S.mkt : null;
  const locM = mk ? loc.filter(x => x.local.includes(mk)) : loc;

  const tabs = h('div', { style: { marginTop: 16 } }, h(A.Tabs, { size: 'small', tabs: [{ label: 'Global · ' + glob.length, value: 'global' }, { label: 'Local · ' + loc.length, value: 'local' }], value: gl, onChange: x => set({ gl: x }) }));
  const showSel = h('div', { className: 'pt-sel', style: { width: 200 } }, h(A.Select, { label: 'Show', size: 'small', value: S.show, onChange: x => set({ show: x }), options: [{ value: 'all', label: 'All' }, { value: 'guide', label: 'Creative guidelines' }, { value: 'sel', label: 'Rules' }] }));
  /* A market is picked: one stack. Its local guidelines first, then every global one that applies on top. */
  if (mk) {
    const locL = list.filter(x => x.local && x.local.includes(mk));
    return h(Card, { title: 'Applies in ' + mk + ' · ' + (locL.length + list.filter(x => !x.local).length), tip: 'Local guidelines for ' + mk + ' first, then the global guidelines that apply on top', right: showSel },
      h('div', { className: 'pt-grp' }, h(A.Badge, { size: 'small', type: 'info' }, 'Local'), mk + ' · ' + locL.length),
      locL.length ? locL.map(x => h(Row, { key: x.id, r: x, go })) : h(A.InlineMessage, { type: 'default' }, 'No local guidelines for ' + mk + ' yet. The global guidelines below apply.'),
      groups.map(([l, rs]) => h(F, { key: l }, h('div', { className: 'pt-grp' }, h(A.Badge, { size: 'small', type: 'neutral' }, 'Global'), (l === lvls[lvls.length - 1] ? LV[l] + ' only' : 'From ' + LV[l]) + ' · ' + rs.length), rs.map(x => h(Row, { key: x.id, r: x, go })))));
  }
  if (gl === 'local') return h(Card, { title: title + ' · ' + all.length, tip: 'Global guidelines apply everywhere. Local guidelines are a market\'s own version.' }, tabs,
    h('div', { style: { marginTop: 16, display: 'flex', alignItems: 'center', gap: 12 } }, h('span', { className: 'pt-meta' }, 'Market'),
      h(Chips, { items: MK, cur: mk, onPick: x => set({ mkt: mk === x ? 'All markets' : x }), stat: x => ({ n: loc.filter(r => r.local.includes(x)).length, off: null }) })),
    locM.length ? locM.map(x => h(Row, { key: x.id, r: x, go })) : h('div', { style: { marginTop: 16 } }, h(A.InlineMessage, { type: 'info' }, (mk ? 'No local guidelines for ' + mk + ' yet.' : 'Pick a market to see its local guidelines.') + ' A market can adapt a guideline for its own market. Locked guidelines can\'t be changed.')));
  return h(Card, { title: title + ' · ' + all.length, tip: (cnt('hard') + cnt('guide')) + ' creative guidelines · ' + cnt('sel') + ' rules (not sent to Luma) · ' + cnt('hard') + ' locked',
      right: h('div', { className: 'pt-sel', style: { width: 200 } }, h(A.Select, { label: 'Show', size: 'small', value: S.show, onChange: x => set({ show: x }), options: [{ value: 'all', label: 'All' }, { value: 'guide', label: 'Creative guidelines' }, { value: 'sel', label: 'Rules' }] })) },
    tabs,
    groups.length ? groups.map(([l, rs]) => h(F, { key: l }, h('div', { className: 'pt-grp' }, (l === lvls[lvls.length - 1] ? LV[l] + ' only' : 'From ' + LV[l]) + ' · ' + rs.length), rs.map(x => h(Row, { key: x.id, r: x, go }))))
      : h('div', { style: { marginTop: 16 } }, h(A.InlineMessage, { type: 'info' }, S.topic || S.feat ? 'No guidelines for this filter yet.' : 'Nothing of this type here.')));
}

function Level({ S, set, go }) {
  const ct = S.ct && CTYPES.find(t => t.id === S.ct);
  const crumbs = [{ label: 'All e-com', onClick: () => go({ scr: 'guides', cat: null, ct: null }) }, { label: S.pt, onClick: () => go({ scr: 'guides', cat: null, ct: null }) }, { label: S.cat, onClick: ct ? () => go({ ct: null }) : undefined }].concat(ct ? [{ label: ct.med }, { label: ct.n }] : []);
  const views = !ct ? [] : ct.id === 'vid' ? VIEWS.filter(x => x.video) : ct.id === 'om' && S.pt === 'Footwear' ? VIEWS.filter(x => x.id === 'onmodel') : ct.id === 'pow' ? VIEWS.filter(x => !x.video && x.id !== 'onmodel') : [];
  const own = S.cat === 'Football' && S.pt === 'Footwear';
  return h(F, null,
    h(Top, { crumbs, meta: scopeLine(S) }),
    own ? null : h(A.InlineMessage, { type: 'info' }, 'No ' + S.cat + ' guidelines yet. ' + (S.pt === 'Footwear' ? 'Footwear and All e-com guidelines apply.' : 'All e-com guidelines apply.')),
    !ct ? h(Card, { title: 'Set-up', tip: 'Pick imagery or video, then the set-up' },
      MEDIA.filter(m => ctFor(S.pt).some(t => t.med === m)).map(m => h(F, { key: m }, h('div', { className: 'pt-grp', style: { marginTop: m === 'Imagery' ? 16 : 32 } }, m), h('div', { className: 'pt-cts', style: { marginTop: 0 } }, ctFor(S.pt).filter(t => t.med === m).map(t => h('button', { key: t.id, className: 'pt-ct', onClick: () => go({ ct: t.id }) }, h('span', { className: 'pt-ic' }, h(A.Icon, { name: t.icon, size: 20 })), h('span', null, h('b', null, t.n)))))))) : null,
    ct ? h(Card, { title: 'Shot grid', tip: 'Pick a view to see everything that applies to it',
        right: h(A.Tabs, { size: 'small', tabs: [{ label: 'Tier 3', value: 'Tier 3' }, { label: 'Tier 2', value: 'Tier 2' }], value: S.tier, onChange: x => set({ tier: x }) }) },
      h('div', { style: { marginTop: 16 } }, h(A.InlineMessage, { type: 'info' }, views.length ? 'Images to add. Grey tiles are placeholders.' : 'No ' + ctl(ct).toLowerCase() + ' shot list in the docs yet.')),
      h('div', { className: 'pt-grid' }, views.map(x => { const no = !x.t3 && !x.opt && S.tier === 'Tier 3';
        return h('button', { key: x.id, className: 'pt-tile', 'aria-disabled': no ? 'true' : undefined, onClick: () => { if (!no) go({ view: x.id, scr: 'shot' }); } },
          h('div', { className: 'pt-img' }, viewImg(x, S.ct) ? h('img', { src: IMG(viewImg(x, S.ct)), alt: '' }) : h(Ph, { size: 24 })),
          h('span', null, x.n, x.opt ? ' · if the product has it' : '', no ? ' · Tier 2 only' : '')); }))) : null,
    h(Applies, { S, set, go, lvls: lvlsFor(S), title: 'Applies to all of ' + S.cat }));
}

function applyShot(q) {
  const v = VIEWS.find(x => x.id === q.view) || VIEWS[1];
  const P = pool(q).filter(r => fits(r, q));
  const ap = r => r.views === 'all' || r.views.includes(v.id);
  const hard = P.filter(r => r.type === 'hard' && ap(r));
  const local = P.filter(r => r.type === 'guide' && ap(r) && !r.onlyIf && Array.isArray(r.views) && r.views.length <= 3);
  const shared = P.filter(r => r.type === 'guide' && ap(r) && !r.onlyIf && !local.includes(r));
  const notA = P.filter(r => (r.type === 'sel' && ap(r)) || (r.onlyIf && ap(r)) || (!ap(r) && r.topic === 'Carousels'));
  return { v, hard, local, shared, notA };
}
const why = r => r.type === 'sel' ? 'Rule: picks products, not sent to Luma' : r.onlyIf ? r.onlyIf : 'Not for this view';
function Applied({ q, go, withVer }) {
  const { hard, local, shared, notA } = applyShot(q);
  const step = (n, t) => h('div', { className: 'pt-grp' }, h('span', { className: 'pt-step' }, n), t);
  const row = x => h(Row, { key: x.id, r: x, go, extra: withVer ? x.ver : null });
  return h(F, null,
    step(1, 'Locked · always sent'), hard.map(row),
    step(2, 'This view only'), local.length ? local.map(row) : h('div', { className: 'pt-meta', style: { padding: '8px 0' } }, 'None'),
    step(3, 'All views · shared'), shared.map(row),
    step(4, 'Local · market version'), h(A.InlineMessage, { type: 'default' }, q.mkt === 'All markets' ? 'Global only. Pick a market to see its local guidelines.' : 'No local guidelines for ' + q.mkt + ' yet. Global guidelines apply.'),
    h('div', { className: 'pt-grp' }, h('span', { className: 'pt-step off' }, h(A.Icon, { name: 'close', size: 12 })), 'Not applied here, and why'),
    notA.map(x => h(Row, { key: x.id, r: x, go, extra: why(x) })));
}
function LumaCard({ q, openBrief }) {
  const { v, hard, local, shared } = applyShot(q);
  const imgs = [...hard, ...local, ...shared].reduce((n, r) => n + r.imgs.filter(i => i[0]).length, 0);
  const im = viewImg(v, q.ct);
  return h(Card, { title: 'What Luma gets' },
    h('div', { style: { height: 180, marginTop: 16 } }, im ? h('img', { src: IMG(im), alt: v.n, style: { width: '100%', height: 180, objectFit: 'cover', display: 'block' } }) : h(Ph, { size: 32 })),
    h('dl', { className: 'pt-kv' }, h('dt', null, 'Locked'), h('dd', null, hard.length), h('dt', null, 'Guidelines'), h('dd', null, local.length + shared.length), h('dt', null, 'Images'), h('dd', null, imgs), h('dt', null, 'Not sent'), h('dd', null, 'Rules')),
    h('div', { style: { marginTop: 24 } }, h(A.Button, { variant: 'secondary', fullWidth: true, iconLeft: 'eye-open', onClick: openBrief }, 'Preview brief')));
}
/* Detail view as a comparison matrix (idea from the "Compare guidelines" screen). ?detail=matrix opens it by default. */
try { if (!document.getElementById('mx-css')) { const st = document.createElement('style'); st.id = 'mx-css'; st.textContent = '.mx-bar{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:16px}.mx-tg{display:inline-flex;align-items:center;gap:8px;font-size:14px;cursor:pointer}.mx-tg input{width:16px;height:16px;accent-color:var(--black,#181818)}.mx-wrap{overflow-x:auto;margin-top:24px}.mx{width:100%;border-collapse:collapse;font-size:14px}.mx th{background:var(--black,#181818);color:#fff;font-size:12px;line-height:16px;letter-spacing:.04em;text-transform:uppercase;font-weight:700;text-align:center;padding:12px 8px;white-space:nowrap;vertical-align:bottom}.mx th small{display:block;font-size:10px;font-weight:400;letter-spacing:.04em;opacity:.8;margin-top:2px}.mx th.mx-g{text-align:left;padding-left:16px;min-width:280px}.mx td{border-top:1px solid var(--gray-100,#EEF2F6);text-align:center;padding:12px 8px;vertical-align:middle}.mx td.mx-g{text-align:left;padding-left:16px}.mx tbody tr{cursor:pointer}.mx tbody tr:hover td{background:var(--gray-bg,#F8FAFC)}.mx th.mx-cur{background:var(--gray-700,#364152)}.mx td.mx-cur,.mx tbody tr:hover td.mx-cur{background:var(--gray-100,#EEF2F6)}.mx-n{display:flex;align-items:center;gap:8px}.mx-n b{font-weight:600}.mx-lock{display:inline-flex;color:var(--black,#181818)}.mx-s{display:block;margin-top:4px;color:var(--gray-600,#4B5565);font-size:13px;line-height:18px}.mx-y{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--black,#181818)}.mx-no{color:var(--gray-400,#9AA4B2)}'; document.head.appendChild(st); } } catch (e) {}
const DETAIL_MATRIX = (() => { try { return new URLSearchParams(location.search).get('detail') === 'matrix' || window.PT_DETAIL === 'matrix'; } catch (e) { return false; } })();
const MX_VIEWS = [['plp', 'PLP lateral'], ['pdp', 'PDP lateral'], ['medial', 'Medial'], ['top', 'Top'], ['bottom', 'Bottom'], ['flt', 'Front 3/4'], ['blt', 'Back 3/4'], ['d1', 'Detail 1'], ['d2', 'Detail 2']];
function Matrix({ q, go, set }) {
  const cur = q.view;
  const applies = (r, id) => r.views === 'all' || r.views.includes(id);
  const rows = pool(q).filter(r => fits(r, q) && r.type !== 'sel' && !r.onlyIf && MX_VIEWS.some(([id]) => applies(r, id)))
    .sort((a, b) => (a.type === 'hard' ? 0 : 1) - (b.type === 'hard' ? 0 : 1));
  const topics = TOPICS.filter(t => rows.some(r => r.topic === t));
  const tp = q.mxTopic && topics.includes(q.mxTopic) ? q.mxTopic : 'all';
  const shown = rows.filter(r => tp === 'all' || r.topic === tp);
  const txt = q.mxText !== false;
  return h(F, null,
    h('div', { className: 'mx-bar' },
      h(A.Tabs, { size: 'small', tabs: [{ label: 'All topics', value: 'all', count: rows.length }].concat(topics.map(t => ({ label: t, value: t, count: rows.filter(r => r.topic === t).length }))), value: tp, onChange: x => set({ mxTopic: x }) }),
      h('label', { className: 'mx-tg' }, h('input', { type: 'checkbox', checked: txt, onChange: e => set({ mxText: e.target.checked }) }), 'Show guideline text')),
    h('div', { className: 'mx-wrap' }, h('table', { className: 'mx' },
      h('thead', null, h('tr', null, h('th', { className: 'mx-g' }, 'Guideline'), MX_VIEWS.map(([id, n]) => h('th', { key: id, className: id === cur ? 'mx-cur' : undefined }, n, id === cur ? h('small', null, 'This shot') : null)))),
      h('tbody', null, shown.map(r => h('tr', { key: r.id, onClick: () => go({ g: r.id, scr: 'detail', tab: 'overview' }) },
        h('td', { className: 'mx-g' }, h('span', { className: 'mx-n' }, r.type === 'hard' ? h('span', { className: 'mx-lock', title: 'Locked: never replaced' }, LOCK(14)) : null, h('b', null, r.t)),
          txt ? h('span', { className: 'mx-s' }, r.s, ' · from ' + LV[r.lvl]) : null),
        MX_VIEWS.map(([id]) => h('td', { key: id, className: id === cur ? 'mx-cur' : undefined }, applies(r, id) ? h('span', { className: 'mx-y', 'aria-label': 'Applies' }) : h('span', { className: 'mx-no', 'aria-label': 'Does not apply' }, '–')))))))),
    h('p', { className: 'pt-meta', style: { marginTop: 16 } }, '● applies to this view   – does not apply. Locked guidelines are always sent. Click a row to open the guideline.'));
}

/* ---------- Compare: one topic across a level (idea: Christopher's "Compare guidelines" screen) ----------
   Content = the PDF rules in R only. Default = Footwear rules with no audience, division, season, sport or feature.
   An "own rule" = a rule tied to one value of the dimension. Whether it replaces or adds to the default is not in the docs (precedence open, DEC-26). */
try { if (!document.getElementById('cm-css')) { const st = document.createElement('style'); st.id = 'cm-css'; st.textContent = '.cm-ic.lk{background:var(--black);color:#fff}.cm-tabs{display:flex;gap:4px;border-bottom:1px solid var(--gray-200);margin:8px 0 24px;overflow-x:auto}.cm-tab{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}.cm-muted{color:var(--gray-400)}.cm-nb{min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--blue-500);color:#fff;font-size:11px;line-height:18px;text-align:center;font-weight:600}.cm-scroll{overflow-x:auto}.cm-tbl{min-width:min-content}.cm-tr{display:grid;column-gap:12px;align-items:start;padding:16px;border-bottom:1px dotted var(--gray-400)}.cm-th{background:var(--black);color:#fff;align-items:center;padding:14px 16px;border-bottom:0}.cm-th span{font-family:var(--font-display);font-size:16px;line-height:20px;text-transform:uppercase;letter-spacing:.04em}.cm-lab{display:flex;flex-direction:column;gap:6px;min-width:0}.cm-txt{font-size:14px;line-height:20px}.cm-a{border:0;background:none;padding:0;font:inherit;font-weight:600;text-align:left;cursor:pointer;color:var(--black)}.cm-a:hover{text-decoration:underline}.cm-img{width:88px;height:88px;background:var(--gray-100);color:var(--gray-500);display:flex;align-items:center;justify-content:center}.cm-x{width:88px;height:88px;display:flex;align-items:center;justify-content:center}.cm-x::after{content:"";width:12px;height:1px;background:var(--gray-400)}.cm-x.sm{width:20px;height:20px}.cm-legend{display:flex;gap:24px;flex-wrap:wrap;margin-top:16px;font-size:12px;color:var(--gray-600);align-items:center}.cm-legend span{display:inline-flex;align-items:center;gap:8px}.cm-row{display:flex;align-items:center;gap:12px;min-height:64px;padding:12px;width:100%;border:0;background:transparent;font:inherit;color:inherit;text-align:left;cursor:pointer}.cm-row+.cm-row{border-top:1px solid var(--gray-100)}.cm-row:hover{background:var(--gray-bg)}.cm-row[aria-pressed="true"]{background:var(--gray-100);box-shadow:inset 3px 0 0 var(--blue-500)}.cm-rm{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.cm-rn{font-size:16px;line-height:20px;font-weight:600}.cm-rt{font-size:14px;line-height:20px;color:var(--gray-700)}.cm-st{font-size:12px;color:var(--gray-600);display:flex;align-items:center;gap:6px;flex:none;white-space:nowrap}.cm-dot{width:8px;height:8px;border-radius:50%;background:var(--blue-500)}.cm-dot.off{background:var(--gray-300)}.cm-ic{width:40px;height:40px;border-radius:50%;background:var(--gray-100);display:flex;align-items:center;justify-content:center;flex:none;color:var(--gray-700)}.cm-tools{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-bottom:16px}.cm-ctl{display:flex;align-items:center;gap:24px;flex-wrap:wrap}.cm-tg{display:inline-flex;align-items:center;gap:8px;font-size:14px;cursor:pointer}.cm-tg input{width:16px;height:16px;accent-color:var(--black)}.cm-tbl{width:100%;border-collapse:collapse;font-size:14px;margin-top:16px}.cm-tbl th{background:var(--black);color:#fff;font-size:12px;letter-spacing:.04em;text-transform:uppercase;text-align:left;padding:12px 16px;white-space:nowrap}.cm-tbl td{padding:16px;border-bottom:1px solid var(--gray-100);vertical-align:top}.cm-def td{background:var(--gray-bg)}.cm-g{font-size:12px;color:var(--gray-600);text-transform:uppercase;letter-spacing:.04em}.cm-n{font-family:var(--font-display);font-size:20px;line-height:24px;font-weight:700;text-transform:uppercase;margin:4px 0 6px}.cm-tag{align-self:flex-start;display:inline-block;height:20px;padding:0 8px;border-radius:24px;font-size:11px;line-height:20px;font-weight:600;background:var(--gray-200);color:var(--gray-800)}.cm-tag.own{background:var(--blue-100);color:var(--blue-900)}.cm-also{display:block;margin-top:8px;font-size:12px;color:var(--gray-600)}.cm-rule{display:flex;flex-direction:column;gap:6px}.cm-rh{display:block}.cm-rh .cm-lk{margin-left:8px;vertical-align:-2px}.cm-rule+.cm-rule{margin-top:16px}.cm-tr.cm-in{border-bottom:1px solid var(--gray-100)}.cm-tr{background:#fff;padding-left:0!important}.cm-tr.cm-def{background:var(--gray-bg)}.cm-s1,.cm-s2{position:sticky;z-index:1;background:inherit;align-self:stretch}.cm-s1{left:0;padding-left:16px}.cm-s2{left:236px;box-shadow:12px 0 12px -12px rgba(18,25,38,.18);padding:0 16px 0 12px}.cm-tr.cm-th{background:var(--black)}.cm-tr{column-gap:0!important}.cm-tr>[role=cell]:not(.cm-s2){padding-left:12px}.cm-scroll .cm-msg{position:sticky;left:0;width:fit-content}.cm-th>span{font-size:13px!important;line-height:16px!important;letter-spacing:.02em!important;white-space:normal;align-self:center}.cm-th>span:not(.cm-s1):not(.cm-s2){padding-left:12px}.cm-nw{white-space:nowrap}.cm-rule b{font-weight:600}.cm-s{display:block;font-size:13px;line-height:18px;color:var(--gray-600)}.cm-src{color:var(--gray-600);white-space:nowrap}.cm-lk{display:inline-flex;color:var(--gray-700)}.cm-msg{display:flex;align-items:center;gap:8px;padding:16px;color:var(--gray-700)}'; document.head.appendChild(st); } } catch (e) {}
const CM_SCOPE = { pt: 'Footwear', cat: 'Football' };
const CM_DIMS = {
  sl: { label: 'Sales line', one: 'sales line', many: 'sales lines', vals: [], of: () => [], empty: 'No sales-line guidelines in the docs yet. Every sales line follows the Football default.' },
  pcat: { label: 'Product type', one: 'product type', many: 'product types', vals: PCATS.Footwear, of: r => r.pcat || [] },
  aud: { label: 'Consumer', one: 'consumer group', many: 'consumer groups', vals: ['Adult', 'Teen', 'Junior', 'Kids', 'Infant'], of: r => r.aud || [] },
  season: { label: 'Season', one: 'season', many: 'seasons', vals: ['FW26', 'SS27'], of: r => r.season ? [r.season] : [] },
  mkt: { label: 'Market', one: 'market', many: 'markets', vals: ['Japan', 'South Korea', 'Latin America'], of: r => r.local || [], empty: 'No local guidelines for Football footwear in the docs. Every market gets the global guidelines.' }
};
const CM_POOL = R.filter(r => inScope(r, CM_SCOPE));
const cmGeneric = r => !r.aud && !r.season && !r.feat && !r.onlyIf && !r.pcat && !r.local && (!r.div || r.div.includes('Football'));
const CM_ICON = { Lighting: 'star', Styling: 'sportsproduct', Crops: 'image', 'Post-production': 'image', Carousels: 'list', Details: 'search', Specs: 'text', Selection: 'filter', Casting: 'profile' };
const CM_VIEWS = [['plp', 'PLP lateral'], ['pdp', 'PDP lateral'], ['medial', 'Medial'], ['top', 'Top'], ['bottom', 'Bottom'], ['flt', 'Front 3/4'], ['blt', 'Back 3/4'], ['d1', 'Detail 1'], ['d2', 'Detail 2'], ['onmodel', 'On-model'], ['video', 'Video']];
const cmOn = (rs, id) => rs.some(r => r.views === 'all' ? !['onmodel', 'video'].includes(id) : (r.views || []).includes(id));
const cmSrc = r => r.src || (r.lvl === 'ecom' ? 'All e-com guide' : r.lvl === 'fb' ? 'FTW guide, Football' : 'FTW style guide');
function Compare({ S, set, go }) {
  const dk = S.cmDim || 'aud', D = CM_DIMS[dk], txt = true;
  const topics = Array.from(new Set(CM_POOL.map(r => r.topic)));
  const own = t => CM_POOL.filter(r => r.topic === t && D.of(r).length);
  const vals = t => D.vals.filter(v => own(t).some(r => D.of(r).includes(v)));
  const defs = t => CM_POOL.filter(r => r.topic === t && cmGeneric(r));
  const ranked = topics.slice().sort((a, b) => vals(b).length - vals(a).length);
  const tp = S.cmTopic && topics.includes(S.cmTopic) ? S.cmTopic : ranked[0];
  const hardAll = t => defs(t).length > 0 && defs(t).every(r => r.type === 'hard');
  const sum = t => { const d = defs(t); return d.length ? d.map(r => r.t === t ? r.s : r.t).join('. ') : 'No Football default in the docs.'; };
  const pick = t => () => { set({ cmTopic: t }); try { document.getElementById('cm-mx').scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} };
  const ov = vals(tp), rest = D.vals.filter(v => !ov.includes(v));
  const dRules = defs(tp);
  const groups = []; ov.forEach(v => { const rs = own(tp).filter(r => D.of(r).includes(v)); const k = rs.map(r => r.id).join(); const g = groups.find(x => x[2] === k); if (g) g[0].push(v); else groups.push([[v], rs, k]); });
  const rowsAll = [dRules].concat(ov.map(v => own(tp).filter(r => D.of(r).includes(v))));
  const slots = CM_VIEWS.filter(([id]) => rowsAll.some(rs => cmOn(rs, id)));
  const tpl = '236px 320px repeat(' + slots.length + ', 100px)';
  const RuleText = ({ rs }) => h('div', { className: 'cm-txt cm-s2', role: 'cell' }, rs.length ? rs.map(r => h('div', { key: r.id, className: 'cm-rule' },
    h('div', { className: 'cm-rh' }, h('button', { type: 'button', className: 'cm-a', title: 'Source: ' + cmSrc(r) + '. Open the guideline', onClick: () => go({ g: r.id, scr: 'detail', tab: 'overview' }) }, r.type === 'hard' ? h(F, null, r.t.split(' ').slice(0, -1).join(' ') + ' ', h('span', { className: 'cm-nw' }, r.t.split(' ').slice(-1)[0], h('span', { className: 'cm-lk', title: 'Locked: never replaced' }, LOCK(14)))) : r.t)),
    txt ? h('span', { className: 'cm-s' }, r.s) : null)) : h('span', { className: 'cm-s' }, 'Not in the docs'));
  const Cells = ({ rs }) => slots.map(([id, n]) => h('div', { key: id, role: 'cell' }, cmOn(rs, id) ? h('div', { className: 'cm-img', role: 'img', 'aria-label': n + ' reference' }, h(A.Icon, { name: 'image', size: 20 })) : h('div', { className: 'cm-x', role: 'img', 'aria-label': 'Not used' })));
  const Group = ({ rs, lab, def }) => h(F, null, (rs.length ? rs : [null]).map((r, i, all) => h('div', { key: r ? r.id : 'none', className: 'cm-tr' + (def ? ' cm-def' : '') + (i < all.length - 1 ? ' cm-in' : ''), role: 'row', style: { gridTemplateColumns: tpl } },
    i === 0 ? h(Lab, lab) : h('div', { className: 'cm-s1', role: 'rowheader', 'aria-label': lab.n }),
    h(RuleText, { rs: r ? [r] : [] }), h(Cells, { rs: r ? [r] : [] }))));
  const Lab = ({ g, n, tag, own: o, also }) => h('div', { className: 'cm-lab cm-s1', role: 'rowheader' }, h('span', { className: 'cm-g' }, g), h('span', { className: 'cm-n' }, n), h('span', { className: 'cm-tag' + (o ? ' own' : '') }, tag), also ? h('span', { className: 'cm-also' }, also) : null);
  return h(F, null,
    h(Top, { crumbs: [{ label: 'All of adidas' }, { label: 'All e-com' }, { label: 'Football' }], meta: 'Content from the FTW and on-model guides' }),
    h(Card, { title: 'Applies to all of Football', tip: 'Guidelines that apply to every Football article. Guidelines for one ' + D.one + ' are added on top. A conflict is settled by precedence, which is still open (DEC-26).', right: h(A.Button, { variant: 'secondary', size: 'small', iconLeft: 'pencil', onClick: () => go({ scr: 'add' }) }, 'Edit') },
      h('div', { className: 'pt-meta', style: { margin: '8px 0 16px' } }, topics.length + ' topics · select one to compare it below'),
      ranked.map(t => { const n = vals(t).length, lk = hardAll(t);
        return h('button', { key: t, type: 'button', className: 'cm-row', 'aria-pressed': t === tp ? 'true' : 'false', onClick: pick(t) },
          lk ? h('span', { className: 'cm-ic lk' }, LOCK(18)) : h('span', { className: 'cm-ic' }, h(A.Icon, { name: CM_ICON[t] || 'list', size: 20 })),
          h('span', { className: 'cm-rm' }, h('span', { className: 'cm-rn' }, t), h('span', { className: 'cm-rt' }, sum(t))),
          h('span', { className: 'cm-st' }, h('span', { className: n ? 'cm-dot' : 'cm-dot off' }), lk ? 'Locked' : n ? n + ' ' + (n === 1 ? D.one : D.many) + ' with own guidelines' : 'Same everywhere')); })),
    h('section', { className: 'pt-card', id: 'cm-mx' },
      h('div', { className: 'cm-tools' },
        h('div', null, h('h2', { className: 'pt-h2' }, 'Comparison matrix', h(Info, { tip: 'One topic at a time. First row: the Football default. Other rows: guidelines added for one ' + D.one + '. Same logic as the Guidelines filters.' })),
          h('div', { className: 'pt-meta', style: { marginTop: 8 } }, tp + ' across ' + D.many + ' · ' + (ov.length ? ov.length + ' of ' + D.vals.length + ' have own guidelines' : 'no own guidelines'))),
        h('div', { className: 'cm-ctl' },
          h('div', { className: 'pt-sel', style: { width: 240 } }, h(A.Select, { label: 'Compare across', size: 'small', value: dk, onChange: x => set({ cmDim: x }), options: Object.keys(CM_DIMS).map(k => ({ value: k, label: CM_DIMS[k].label })) })))),
      h('div', { role: 'tablist', className: 'aui-tabs cm-tabs', 'aria-label': 'Topic' }, ranked.map(t => { const n = vals(t).length;
        return h('button', { key: t, type: 'button', role: 'tab', className: 'aui-tab cm-tab' + (n ? '' : ' cm-muted'), 'aria-selected': t === tp ? 'true' : 'false', onClick: () => set({ cmTopic: t }) },
          hardAll(t) ? LOCK(14) : null, t, n ? h('span', { className: 'cm-nb' }, n) : null); })),
      h('div', { className: 'cm-scroll' }, h('div', { className: 'cm-tbl', role: 'table', 'aria-label': tp + ' across ' + D.many },
        h('div', { className: 'cm-tr cm-th', role: 'row', style: { gridTemplateColumns: tpl } }, h('span', { className: 'cm-s1', role: 'columnheader' }, D.label), h('span', { className: 'cm-s2', role: 'columnheader' }, 'Guideline'), slots.map(([id, n]) => h('span', { key: id, role: 'columnheader' }, n))),
        h(Group, { def: true, rs: dRules, lab: { g: 'Default', n: 'All of Football', tag: hardAll(tp) ? 'Locked' : !D.vals.length ? 'All ' + D.many : !rest.length ? 'Default' : ov.length ? 'All other ' + D.many : 'All ' + D.vals.length + ' ' + D.many, also: ov.length && rest.length ? rest.join(', ') : null } }),
        groups.map(([vs, rs]) => h(Group, { key: vs.join(), rs, lab: { g: D.label, n: vs.join(', '), tag: 'Also applies', own: true } })),
        ov.length ? null : h('div', { className: 'cm-msg' }, h(A.Icon, { name: 'info', size: 16 }), D.empty || ('No ' + D.one + ' has its own ' + tp.toLowerCase() + ' guideline in the docs. All follow the Football default.')))),
      h('div', { className: 'cm-legend' }, h('span', null, h('span', { className: 'cm-tag own' }, 'Also applies'), 'Added to the Football default for this ' + D.one), h('span', null, h('span', { className: 'cm-x sm' }), 'Not used'), h('span', null, LOCK(14), 'Locked: never replaced'))));
}
function CmMatrix({ tp, dk, go }) {
  const D = CM_DIMS[dk], txt = true;
  const topics = Array.from(new Set(CM_POOL.map(r => r.topic)));
  const own = t => CM_POOL.filter(r => r.topic === t && D.of(r).length);
  const vals = t => D.vals.filter(v => own(t).some(r => D.of(r).includes(v)));
  const defs = t => CM_POOL.filter(r => r.topic === t && cmGeneric(r));
  const ranked = topics.slice().sort((a, b) => vals(b).length - vals(a).length);
  
  const hardAll = t => defs(t).length > 0 && defs(t).every(r => r.type === 'hard');
  const sum = t => { const d = defs(t); return d.length ? d.map(r => r.t === t ? r.s : r.t).join('. ') : 'No Football default in the docs.'; };
  const pick = t => () => { set({ cmTopic: t }); try { document.getElementById('cm-mx').scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} };
  const ov = vals(tp), rest = D.vals.filter(v => !ov.includes(v));
  const dRules = defs(tp);
  const groups = []; ov.forEach(v => { const rs = own(tp).filter(r => D.of(r).includes(v)); const k = rs.map(r => r.id).join(); const g = groups.find(x => x[2] === k); if (g) g[0].push(v); else groups.push([[v], rs, k]); });
  const rowsAll = [dRules].concat(ov.map(v => own(tp).filter(r => D.of(r).includes(v))));
  const slots = CM_VIEWS.filter(([id]) => rowsAll.some(rs => cmOn(rs, id)));
  const tpl = '236px 320px repeat(' + slots.length + ', 100px)';
  const RuleText = ({ rs }) => h('div', { className: 'cm-txt cm-s2', role: 'cell' }, rs.length ? rs.map(r => h('div', { key: r.id, className: 'cm-rule' },
    h('div', { className: 'cm-rh' }, h('button', { type: 'button', className: 'cm-a', title: 'Source: ' + cmSrc(r) + '. Open the guideline', onClick: () => go({ g: r.id, scr: 'detail', tab: 'overview' }) }, r.type === 'hard' ? h(F, null, r.t.split(' ').slice(0, -1).join(' ') + ' ', h('span', { className: 'cm-nw' }, r.t.split(' ').slice(-1)[0], h('span', { className: 'cm-lk', title: 'Locked: never replaced' }, LOCK(14)))) : r.t)),
    txt ? h('span', { className: 'cm-s' }, r.s) : null)) : h('span', { className: 'cm-s' }, 'Not in the docs'));
  const Cells = ({ rs }) => slots.map(([id, n]) => h('div', { key: id, role: 'cell' }, cmOn(rs, id) ? h('div', { className: 'cm-img', role: 'img', 'aria-label': n + ' reference' }, h(A.Icon, { name: 'image', size: 20 })) : h('div', { className: 'cm-x', role: 'img', 'aria-label': 'Not used' })));
  const Group = ({ rs, lab, def }) => h(F, null, (rs.length ? rs : [null]).map((r, i, all) => h('div', { key: r ? r.id : 'none', className: 'cm-tr' + (def ? ' cm-def' : '') + (i < all.length - 1 ? ' cm-in' : ''), role: 'row', style: { gridTemplateColumns: tpl } },
    i === 0 ? h(Lab, lab) : h('div', { className: 'cm-s1', role: 'rowheader', 'aria-label': lab.n }),
    h(RuleText, { rs: r ? [r] : [] }), h(Cells, { rs: r ? [r] : [] }))));
  const Lab = ({ g, n, tag, own: o, also }) => h('div', { className: 'cm-lab cm-s1', role: 'rowheader' }, h('span', { className: 'cm-g' }, g), h('span', { className: 'cm-n' }, n), h('span', { className: 'cm-tag' + (o ? ' own' : '') }, tag), also ? h('span', { className: 'cm-also' }, also) : null);
  return h('div', { className: 'ov-mx' },
      h('div', { className: 'cm-scroll' }, h('div', { className: 'cm-tbl', role: 'table', 'aria-label': tp + ' across ' + D.many },
        h('div', { className: 'cm-tr cm-th', role: 'row', style: { gridTemplateColumns: tpl } }, h('span', { className: 'cm-s1', role: 'columnheader' }, D.label), h('span', { className: 'cm-s2', role: 'columnheader' }, 'Guideline'), slots.map(([id, n]) => h('span', { key: id, role: 'columnheader' }, n))),
        h(Group, { def: true, rs: dRules, lab: { g: 'Default', n: 'All of Football', tag: hardAll(tp) ? 'Locked' : !D.vals.length ? 'All ' + D.many : !rest.length ? 'Default' : ov.length ? 'All other ' + D.many : 'All ' + D.vals.length + ' ' + D.many, also: ov.length && rest.length ? rest.join(', ') : null } }),
        groups.map(([vs, rs]) => h(Group, { key: vs.join(), rs, lab: { g: D.label, n: vs.join(', '), tag: 'Also applies', own: true } })),
        ov.length ? null : h('div', { className: 'cm-msg' }, h(A.Icon, { name: 'info', size: 16 }), D.empty || ('No ' + D.one + ' has its own ' + tp.toLowerCase() + ' guideline in the docs. All follow the Football default.')))),
      h('div', { className: 'cm-legend' }, h('span', null, h('span', { className: 'cm-tag own' }, 'Also applies'), 'Added to the Football default for this ' + D.one), h('span', null, h('span', { className: 'cm-x sm' }), 'Not used'), h('span', null, LOCK(14), 'Locked: never replaced')));
}
/* ---------- Overview (redesign of Christopher's "Guidelines overview"): one level, topics split into
   creative guidelines vs rules, where each comes from, variations opened in place. Content = PDF rules in R. */
try { if (!document.getElementById('ov-css')) { const st = document.createElement('style'); st.id = 'ov-css'; st.textContent = '.ov-path{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 0}.ov-step{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:14px;border:1px solid var(--gray-300);font-size:13px;color:var(--gray-700)}.ov-step.cur{background:var(--black);border-color:var(--black);color:#fff}.ov-sec{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin:32px 0 0;padding-bottom:8px;border-bottom:2px solid var(--black)}.ov-sec:first-of-type{margin-top:16px}.ov-sec h3{margin:0;font-family:var(--font-display);font-size:18px;line-height:22px;text-transform:uppercase}.ov-sec p{margin:4px 0 0;font-size:13px;color:var(--gray-600)}.ov-row{border-bottom:1px solid var(--gray-100)}.ov-head{display:grid;grid-template-columns:40px minmax(200px,1.6fr) 180px minmax(220px,1fr) 32px;gap:16px;align-items:center;width:100%;min-height:72px;padding:12px 8px;border:0;background:transparent;font:inherit;color:inherit;text-align:left;cursor:pointer}.ov-head:hover{background:var(--gray-bg)}.ov-head[aria-expanded="true"]{background:var(--gray-bg)}.ov-t{display:flex;flex-direction:column;gap:4px;min-width:0}.ov-t b{font-size:16px;line-height:20px}.ov-t span{font-size:13px;line-height:18px;color:var(--gray-600);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ov-from{display:flex;flex-wrap:wrap;gap:6px}.ov-chip{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:12px;font-size:12px;font-weight:600;white-space:nowrap}.ov-in{border:1px solid var(--gray-300);color:var(--gray-700);background:#fff}.ov-own{background:var(--blue-100);color:var(--blue-900)}.ov-lk{background:transparent;color:var(--gray-700);box-shadow:none;border:0;padding-left:0}.ov-var{font-size:13px;line-height:18px;color:var(--gray-700)}.ov-var.none{color:var(--gray-500)}.ov-chev{display:flex;justify-content:center;color:var(--gray-600);transition:transform .15s}.ov-head[aria-expanded="true"] .ov-chev{transform:rotate(180deg)}.ov-body{padding:8px 8px 24px 64px;background:var(--gray-bg)}.ov-mx .cm-legend{margin-top:12px}.ov-tools{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}'; document.head.appendChild(st); } } catch (e) {}
const ovSlug = x => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function Overview({ S, set, go }) {
  const dk = S.cmDim || 'aud', D = CM_DIMS[dk];
  const open = S.ovOpen || null;
  const topics = Array.from(new Set(CM_POOL.map(r => r.topic)));
  const own = t => CM_POOL.filter(r => r.topic === t && D.of(r).length);
  const vals = t => D.vals.filter(v => own(t).some(r => D.of(r).includes(v)));
  const defs = t => CM_POOL.filter(r => r.topic === t && cmGeneric(r));
  const kind = t => CM_POOL.filter(r => r.topic === t).every(r => r.type === 'sel') ? 'rule' : 'creative';
  const from = t => { const l = Array.from(new Set(defs(t).map(r => r.lvl))); return ['ecom', 'ftw', 'fb'].filter(x => l.includes(x)); };
  const locked = t => defs(t).some(r => r.type === 'hard');
  const lockTxt = t => { const a = defs(t), n = a.filter(r => r.type === 'hard').length; return n === a.length ? 'Locked' : n + ' of ' + a.length + ' locked'; };
  const sum = t => { const d = defs(t); return d.length ? d.map(r => r.t === t ? r.s : r.t).join(' · ') : 'No Football default in the docs'; };
  const Row = ({ t }) => { const n = vals(t), isOpen = open === t, id = 'ov-' + ovSlug(t);
    return h('div', { className: 'ov-row' },
      h('button', { type: 'button', className: 'ov-head', 'aria-expanded': isOpen ? 'true' : 'false', 'aria-controls': id, onClick: () => set({ ovOpen: isOpen ? null : t, cmTopic: t }) },
        h('span', { className: 'cm-ic' + (locked(t) && from(t).length === 1 ? '' : '') }, h(A.Icon, { name: CM_ICON[t] || 'list', size: 20 })),
        h('span', { className: 'ov-t' }, h('b', null, t), h('span', null, sum(t))),
        h('span', { className: 'ov-from' }, from(t).length ? from(t).map(l => l === 'fb'
          ? h('span', { key: l, className: 'ov-chip ov-own' }, 'Football only')
          : h('span', { key: l, className: 'ov-chip ov-in', title: 'Inherited: set once for ' + LV[l] + ', applies here too' }, '↑ From ' + LV[l])) : h('span', { className: 'ov-var none' }, 'Only per ' + D.one),
          locked(t) ? h('span', { className: 'ov-chip ov-lk', title: 'Locked: fixed globally. No market, sport or consumer group can change it.' }, LOCK(12), lockTxt(t)) : null),
        h('span', { className: 'ov-var' + (n.length ? '' : ' none') }, n.length ? 'Differs for ' + n.join(', ') : 'Same for every ' + D.one),
        h('span', { className: 'ov-chev', 'aria-hidden': 'true' }, h(A.Icon, { name: 'chevron-down', size: 20 }))),
      isOpen ? h('div', { className: 'ov-body', id }, h(CmMatrix, { tp: t, dk, go })) : null); };
  const cre = topics.filter(t => kind(t) === 'creative'), rul = topics.filter(t => kind(t) === 'rule');
  return h(F, null,
    h(Top, { crumbs: [{ label: 'All e-com' }, { label: 'Footwear' }, { label: 'Football' }], meta: 'Content from the FTW and on-model guides' }),
    h(Card, { title: 'What applies to Football', tip: 'Every topic for Football, where it comes from, and where it differs. Open a topic to compare it.',
      right: h('div', { className: 'pt-sel', style: { width: 240 } }, h(A.Select, { label: 'Show differences by', size: 'small', value: dk, onChange: x => set({ cmDim: x }), options: Object.keys(CM_DIMS).map(k => ({ value: k, label: CM_DIMS[k].label })) })) },
      h('div', { className: 'ov-path', 'aria-label': 'Where guidelines come from, broad to narrow' },
        h('span', { className: 'pt-meta' }, 'Comes from, broad to narrow:'),
        h('span', { className: 'ov-step' }, 'All e-com'), h(A.Icon, { name: 'chevron-right', size: 16 }),
        h('span', { className: 'ov-step' }, 'Footwear'), h(A.Icon, { name: 'chevron-right', size: 16 }),
        h('span', { className: 'ov-step cur' }, 'Football'), h(A.Icon, { name: 'chevron-right', size: 16 }),
        h('span', { className: 'ov-step' }, D.label)),
      h('div', { className: 'ov-sec' }, h('div', null, h('h3', null, 'Creative guidelines · ' + cre.length), h('p', null, 'How it should look. Sent to the image tool.'))),
      cre.map(t => h(Row, { key: t, t })),
      h('div', { className: 'ov-sec' }, h('div', null, h('h3', null, 'Rules · ' + rul.length), h('p', null, 'What goes in: which products, talent and shots are picked. Used before generation.'))),
      rul.map(t => h(Row, { key: t, t }))));
}
function Shot({ S, go, set, openBrief }) {
  const ct = CTYPES.find(t => t.id === S.ct) || CTYPES[0];
  const v = VIEWS.find(x => x.id === S.view);
  const dv = S.dv || (DETAIL_MATRIX ? 'matrix' : 'list');
  const sw = MODE === 'main' && !(window.PT_HIDE || []).includes('matrix') ? h(A.Tabs, { size: 'small', tabs: [{ label: 'List', value: 'list' }, { label: 'Matrix', value: 'matrix' }], value: dv, onChange: x => set({ dv: x }) }) : null;
  const crumbs = h(Top, { crumbs: [{ label: S.pt, onClick: () => go({ scr: 'guides' }) }, { label: S.cat, onClick: () => go({ scr: 'level', ct: null }) }, { label: ct.med }, { label: ct.n, onClick: () => go({ scr: 'level' }) }, { label: v.n }], meta: scopeLine(S) });
  if (dv === 'matrix') return h(F, null, crumbs,
    h(Card, { title: 'Compare across views', tip: 'Each row is a guideline, each column a view. A dot means it applies to that view. The highlighted column is the shot you picked.', right: h('div', { style: { display: 'flex', gap: 16, alignItems: 'center' } }, h(A.Button, { variant: 'secondary', size: 'small', iconLeft: 'eye-open', onClick: openBrief }, 'Preview brief'), sw) }, h(Matrix, { q: S, go, set })));
  return h(F, null, crumbs,
    h('div', { className: 'pt-cols' },
      h(Card, { title: 'What applies, in order', tip: 'Locked guidelines always win. Otherwise a narrower guideline replaces a wider one on the same topic.', right: sw }, h(Applied, { q: S, go })),
      h('aside', { className: 'pt-aside' }, h(LumaCard, { q: S, openBrief }))));
}

function Detail({ S, set, go }) {
  const r = R.find(x => x.id === S.g);
  const vs = r.views === 'all' ? VIEWS.filter(x => x.t3 || x.opt).map(x => x.n) : r.views.map(id => VIEWS.find(x => x.id === id).n);
  const H = hist(r);
  return h(F, null,
    h(Top, { crumbs: (r.lvl === 'app' ? [{ label: 'Apparel', onClick: () => go({ scr: 'guides', pt: 'Apparel' }) }].concat(r.sport ? [{ label: r.sport, onClick: () => go({ scr: 'level', pt: 'Apparel', cat: r.sport, ct: null }) }] : []) : r.lvl === 'ecom' ? [{ label: 'All e-com', onClick: () => go({ scr: 'guides' }) }] : r.lvl === 'ftw' ? [{ label: 'Footwear', onClick: () => go({ scr: 'guides', pt: 'Footwear' }) }] : [{ label: 'Footwear', onClick: () => go({ scr: 'guides', pt: 'Footwear' }) }, { label: 'Football', onClick: () => go({ scr: 'level', pt: 'Footwear', cat: 'Football', ct: null }) }]).concat([{ label: r.t }]), meta: 'Topic: ' + r.topic + (MODE === 'main' ? ' · Digital · ' + r.ver + ' · ' + r.date : '') }),
    MODE === 'main' ? h(A.Tabs, { tabs: [{ label: 'Overview', value: 'overview' }, { label: 'History', value: 'history', count: H.length }], value: S.tab, onChange: x => set({ tab: x }) }) : null,
    S.tab === 'history' && MODE === 'main' ? h(Card, { title: 'Version history', right: h(A.Badge, { size: 'small', type: 'neutral' }, 'Simulated') },
      h('table', { className: 'pt-tbl' }, h('thead', null, h('tr', null, h('th', null, 'Version'), h('th', null, 'Change'), h('th', null, 'By'), h('th', null, 'Date'), h('th', null))),
        h('tbody', null, H.map(([ver, d, by, ch], i) => h('tr', { key: ver }, h('td', null, h('div', { className: 'pt-cell' }, h('span', { className: 'pt-ic' }, h(A.Icon, { name: 'history', size: 20 })), ver)), h('td', null, ch), h('td', null, by), h('td', null, d),
          h('td', { className: 'num' }, i === 0 ? h(A.Badge, { size: 'small', type: 'success' }, 'Live') : h(A.Button, { variant: 'secondary', size: 'small', iconLeft: 'undo' }, 'Restore'))))))) :
    h('div', { className: 'pt-cols' },
      h(Card, { title: 'Images', tip: 'Images are the guideline. Text supports them.' },
        r.imgs.length ? h('div', { className: 'pt-big' }, r.imgs.map(([k, role], i) => h('figure', { key: i }, h('div', { className: 'pt-imgw' }, h(Ph, { size: 32 }), h('span', { className: roleCls(role) }, role)), h('figcaption', null, role + ' · image to add'))))
          : h('div', { style: { marginTop: 16 } }, h(A.InlineMessage, { type: 'default' }, 'Text only. No reference images.')),
        h('div', { className: 'pt-lbl', style: { marginTop: 32 } }, 'Description'), h('p', { style: { margin: 0, fontSize: 16, lineHeight: '22px' } }, r.s)),
      h(Card, { title: 'Applies to' },
        h('dl', { className: 'pt-kv' }, h('dt', null, 'Type'), h('dd', null, TYPE[r.type] + (r.type === 'sel' ? ', used before generation, not sent to Luma' : ', sent to the image tool')), h('dt', null, 'Locked'), h('dd', null, isLk(r) ? 'Yes, no narrower guideline can change it' : 'No, a narrower guideline can adapt it'),
          h('dt', null, 'Level'), h('dd', null, LV[r.lvl] + (r.lvl !== 'fb' ? ' and below' : '')),
          h('dt', null, 'Markets'), h('dd', null, r.local ? r.local.join(', ') + ' · local' : 'All markets · global'),
          h('dt', null, 'Consumer'), h('dd', null, r.aud ? r.aud.join(', ') : 'All consumers'),
          r.season ? h(F, null, h('dt', null, 'Season'), h('dd', null, r.season)) : null,
          r.div ? h(F, null, h('dt', null, 'Division'), h('dd', null, r.div.join(', '))) : null,
          r.src ? h(F, null, h('dt', null, 'Source'), h('dd', null, r.src)) : null,
          r.onlyIf ? h(F, null, h('dt', null, 'Only when'), h('dd', null, r.onlyIf)) : null,
          r.not ? h(F, null, h('dt', null, 'Not for'), h('dd', null, r.not)) : null),
        h('div', { className: 'pt-lbl' }, 'Views · ' + vs.length), h('div', { className: 'pt-chips' }, vs.map(n => h(A.Tag, { key: n }, n))))));
}

function SearchRes({ S, go }) {
  const q = S.q.trim(); const rx = q ? new RegExp('\\b' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i') : null;
  const hit = R.filter(x => !rx || rx.test(x.t + ' ' + x.s + ' ' + x.topic));
  const vh = rx ? VIEWS.filter(x => rx.test(x.n)) : [];
  const grp = (t, l) => l.length ? h(F, { key: t }, h('div', { className: 'pt-grp' }, t + ' · ' + l.length), l.map(x => h(Row, { key: x.id, r: x, go, extra: 'applies to ' + (x.views === 'all' ? 'all views' : x.views.length + (x.views.length === 1 ? ' view' : ' views')) }))) : null;
  return h(Card, { title: 'Results for “' + q + '” · ' + (hit.length + vh.length), tip: 'Grouped by type, then by level' },
    ['ecom', 'ftw', 'fb'].map(l => grp('Guidelines from ' + LV[l], hit.filter(x => x.type !== 'sel' && x.lvl === l))), grp('Rules · not sent to Luma', hit.filter(x => x.type === 'sel')),
    vh.length ? h(F, null, h('div', { className: 'pt-grp' }, 'Views · ' + vh.length), h('div', { className: 'pt-grid' }, vh.map(x => h('button', { key: x.id, className: 'pt-tile', onClick: () => go({ scr: 'shot', pt: 'Footwear', cat: 'Football', ct: 'pow', view: x.id }) }, h('div', { className: 'pt-img' }, viewImg(x, 'pow') ? h('img', { src: IMG(viewImg(x, 'pow')), alt: '' }) : h(Ph, { size: 24 })), h('span', null, 'Football · ' + x.n))))) : null,
    !hit.length && !vh.length ? h('div', { style: { marginTop: 24 } }, h(A.EmptyState, { icon: 'search', title: 'No match', description: 'Try laces, lighting, details or waterproof.' })) : null);
}

function Add() {
  const [pick, setPick] = useState({ pt: 'Footwear', div: [], cat: ['Football'], ct: [], vw: [], aud: [], mk: ['All markets'], season: [], feat: [], tp: [], ty: 'Creative guideline', lk: 'No', made: [] });
  const tog = (k, x) => setPick(Object.assign({}, pick, { [k]: pick[k].includes(x) ? pick[k].filter(y => y !== x) : pick[k].concat(x) }));
  const one = (k, x) => setPick(Object.assign({}, pick, { [k]: x }));
  const f = (label, need, kids, hint) => h('div', { style: { marginTop: 24 } }, h('div', { style: { display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12, fontSize: 14, fontWeight: 500 } }, label, need ? h('span', { style: { color: 'var(--red-500)' }, 'aria-label': 'required' }, '*') : h('span', { className: 'pt-meta', style: { fontWeight: 400 } }, 'Optional'), hint ? h(Info, { tip: hint }) : null), kids);
  const om = pick.ct.some(x => /On-model|On-mannequin/.test(x));
  return h(F, null,
    h(Card, { title: 'Where it applies' },
      f('Division', true, h(Chips, { items: PTYPES, cur: pick.pt, onPick: x => setPick(Object.assign({}, pick, { pt: x, ct: [], feat: [] })) })),
      f('Sport', true, h(Chips, { items: CATS[pick.pt], cur: pick.cat, multi: true, onPick: x => tog('cat', x) })),
      f('Set-up', false, h(Chips, { items: ctFor(pick.pt).map(ctl), cur: pick.ct, multi: true, onPick: x => tog('ct', x) }), 'Empty means every set-up'),
      f('Views', false, h(Chips, { items: VIEWS.map(x => x.n), cur: pick.vw, multi: true, onPick: x => tog('vw', x) }), 'Empty means all views'),
      f('Business unit', false, h(Chips, { items: MORE_F.find(x => x[0] === 'div')[2], cur: pick.div, multi: true, onPick: x => tog('div', x) }), 'Empty means every business unit'),
      f('Consumer', false, h(Chips, { items: MAIN_F[1][2], cur: pick.aud, multi: true, onPick: x => tog('aud', x) })),
      f('Market', false, h(Chips, { items: ['All markets', 'Japan', 'South Korea', 'Latin America'], cur: pick.mk, multi: true, onPick: x => tog('mk', x) })),
      f('Season', false, h(Chips, { items: ['SS27', 'FW26'], cur: pick.season, multi: true, onPick: x => tog('season', x) }), 'Empty means every season'),
      pick.pt !== 'Apparel' ? f('Only for products with', false, h(Chips, { items: pick.pt === 'Footwear' ? FEATS : ['Reflective / glow'], cur: pick.feat, multi: true, onPick: x => tog('feat', x) }), 'Special features') : null),
    h(Card, { title: 'What to add' },
      f('Topics', true, h(Chips, { items: TOPICS.concat(om ? TOPICS_OM : []), cur: pick.tp, multi: true, onPick: x => tog('tp', x) }), 'Pick one or more. Casting, posing, hair & make-up and facial expression show for on-model set-ups.'),
      f('Type', true, h(Chips, { items: ['Creative guideline', 'Rule', 'Reference'], cur: pick.ty, onPick: x => one('ty', x) })),
      f('Lock', false, h(Chips, { items: ['No', 'Yes'], cur: pick.lk || 'No', onPick: x => one('lk', x) }), 'Yes stops narrower guidelines from replacing it'),
      f('Made with', false, h(Chips, { items: ['Photo', 'GenAI', '3D / CG'], cur: pick.made, multi: true, onPick: x => tog('made', x) }), 'Empty means all'),
      f('Reference images', true, h('div', { className: 'pt-big', style: { marginTop: 0 } }, ['Do', "Don't"].map(x => h('button', { key: x, className: 'pt-upl', type: 'button' }, h(A.Icon, { name: 'upload', size: 20 }), 'Add a ' + x + ' image'))), 'Images are the guideline. Add at least one Do image.'),
      f('Text', false, h(A.TextArea, { label: 'Text', placeholder: 'e.g. Lace ends tucked in, no knot visible', rows: 3, fullWidth: true }), 'Supports the images'),
      h('div', { style: { display: 'flex', gap: 16, marginTop: 32 } }, h(A.Button, { variant: 'secondary' }, 'Save draft'), h(A.Button, null, 'Publish'))));
}

function Brief({ q }) {
  const { v, hard, local, shared } = applyShot(q);
  return h('div', null, h('div', { className: 'pt-meta', style: { marginBottom: 16 } }, q.cat + ' · ' + v.n + ' · ' + [q.tier, q.mkt].join(' · ')),
    h('ol', { style: { paddingLeft: 20, margin: 0 } }, hard.concat(local, shared).map(r => h('li', { key: r.id, style: { marginBottom: 12 } }, h('b', null, (r.type === 'hard' ? 'Locked: ' : '') + r.t), h('div', { className: 'pt-meta' }, r.s + ' · ' + r.imgs.filter(i => i[0]).length + ' images · ' + LV[r.lvl] + ' ' + r.ver)))));
}

/* ---------- main prototype only ---------- */
function Health({ go }) {
  const fallback = CATS.Footwear.filter(c => c !== 'Football');
  const textOnly = R.filter(x => x.type !== 'sel' && !x.imgs.length);
  const gap = R.filter(x => x.imgs.length && x.imgs.some(i => !i[0]));
  return h(F, null,
    h('div', { className: 'pt-top' }, h('div', { className: 'pt-meta' }, 'Footwear · All markets'), h(A.Badge, { size: 'small', type: 'neutral' }, 'Simulated')),
    h(Tiles, { items: [['image', 'Image slot empty', gap.length], ['text', 'Text only', textOnly.length], ['sportsproduct', 'Categories on fallback', fallback.length, 'No own guidelines. Broader Footwear guidance applies.'], ['question', 'Open points', 1]] }),
    h(Card, { title: 'Image slot empty · ' + gap.length, tip: 'A Do or Don\'t image is planned but missing' }, gap.map(x => h(Row, { key: x.id, r: x, go }))),
    h(Card, { title: 'Text only · ' + textOnly.length, tip: 'No reference images at all' }, textOnly.map(x => h(Row, { key: x.id, r: x, go }))),
    h(Card, { title: 'Categories on fallback · ' + fallback.length, tip: 'Missing scope falls back to broader guidance, never to nothing' },
      h('table', { className: 'pt-tbl' }, h('thead', null, h('tr', null, h('th', null, 'Category'), h('th', null, 'Uses'), h('th', null))),
        h('tbody', null, fallback.map(c => h('tr', { key: c, className: 'go', tabIndex: 0, onClick: () => go({ scr: 'level', pt: 'Footwear', cat: c, ct: null }) },
          h('td', null, h('div', { className: 'pt-cell' }, h('span', { className: 'pt-ic' }, h(A.Icon, { name: 'sportsproduct', size: 20 })), c)), h('td', null, 'Footwear + All e-com'), h('td', { className: 'num' }, h(A.Icon, { name: 'chevron-right', size: 16 }))))))),
    h(Card, { title: 'Open points' },
      h('div', { className: 'pt-attn' }, h('span', { className: 'pt-ic' }, h(A.Icon, { name: 'question', size: 20 })), h('b', null, 'Precedence order between levels'), h('span', { className: 'pt-meta' }, 'DEC-26 · Product'), h(A.Badge, { size: 'small', type: 'attention' }, 'To discuss'))));
}

function TestReq({ S, set, go, openBrief }) {
  const q = S.rq; const up = p => set({ rq: Object.assign({}, q, p) });
  const own = q.cat === 'Football';
  const sel = (label, options, k) => h(A.Select, { label, size: 'small', options, value: q[k], onChange: x => up({ [k]: x }) });
  return h(F, null,
    h(Card, { title: 'Request', tip: 'The same inputs always return the same set' },
      h('div', { className: 'pt-form' },
        sel('Division', ['Footwear'], 'pt'), sel('Sport', CATS.Footwear, 'cat'), sel('Set-up', ctFor('Footwear').map(t => ({ value: t.id, label: ctl(t) })), 'ct'),
        sel('View', VIEWS.filter(x => !x.video).map(x => ({ value: x.id, label: x.n })), 'view'), sel('Tier', ['Tier 3', 'Tier 2', 'Tier 1'], 'tier'), sel('Market', ['All markets', 'Japan', 'South Korea', 'Latin America'], 'mkt'))),
    h('div', { className: 'pt-cols' },
      h(Card, { title: 'Applicable set', tip: 'Ordered as it is applied. Each item shows its source level and version.' },
        own ? null : h('div', { style: { marginTop: 16 } }, h(A.InlineMessage, { type: 'info' }, 'No ' + q.cat + ' guidelines yet. Falls back to Footwear and All e-com.')),
        h(Applied, { q, go, withVer: true })),
      h('aside', { className: 'pt-aside' }, h(LumaCard, { q, openBrief }))));
}

function Versions({ go }) {
  const rows = [];
  R.forEach(r => hist(r).forEach(([ver, d, by, ch], i) => rows.push({ r, ver, d, by, ch, live: i === 0 })));
  const t = s => { const [dd, mm, yy] = s.split(' '); return new Date(dd + ' ' + mm + ' ' + yy).getTime(); };
  rows.sort((a, b) => t(b.d) - t(a.d));
  return h(F, null,
    h('div', { className: 'pt-top' }, h('div', { className: 'pt-meta' }, 'Every change is kept. Restore makes a new version.'), h(A.Badge, { size: 'small', type: 'neutral' }, 'Simulated')),
    h(Card, { title: 'Recent changes · ' + rows.length },
      h('table', { className: 'pt-tbl' }, h('thead', null, h('tr', null, h('th', null, 'Guideline'), h('th', null, 'Version'), h('th', null, 'Change'), h('th', null, 'By'), h('th', null, 'Date'))),
        h('tbody', null, rows.map((x, i) => h('tr', { key: i, className: 'go', tabIndex: 0, onClick: () => go({ scr: 'detail', g: x.r.id, tab: 'history' }) },
          h('td', null, h('div', { className: 'pt-cell' }, h(Ic, { r: x.r }), h('span', null, h('b', { style: { fontWeight: 500 } }, x.r.t), h('small', null, LV[x.r.lvl])))),
          h('td', null, x.ver, ' ', x.live ? h(A.Badge, { size: 'small', type: 'success' }, 'Live') : null), h('td', null, x.ch), h('td', null, x.by), h('td', null, x.d)))))));
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));
}
