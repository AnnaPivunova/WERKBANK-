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
  { id: 'post', ct: ['pow'], type: 'guide', lvl: 'ftw', t: 'Post-production and crops', s: 'Background, layering, shadow, retouching', views: 'all', imgs: [['shadow', 'Do']], topic: 'Post-production', ver: 'v2', date: '3 Nov 2026' },
  { id: 'light', ct: ['pow'], type: 'guide', lvl: 'ftw', t: 'Lighting', s: 'Main light for standard views, detail light (FTW guide p.53)', views: 'all', imgs: [['setup', 'Set-up'], ['light', 'Do']], topic: 'Lighting', ver: 'v1', date: '14 Oct 2026' },
  { id: 'tucked', type: 'hard', lvl: 'ftw', t: 'Lace ends tucked in, no knot visible', s: 'Every view that shows laces', views: LACED, imgs: [['laces', 'Do'], ['', "Don't"]], topic: 'Styling', ver: 'v3', date: '28 Nov 2026' },
  { id: 'cross', type: 'guide', lvl: 'ftw', t: 'Laces cross in an X', s: 'Footwear with laces', views: LACED, imgs: [['top', 'Do'], ['', "Don't"]], topic: 'Styling', not: 'Slides and laceless boots: no laces', ver: 'v2', date: '21 Nov 2026' },
  { id: 'details', ct: ['pow'], type: 'guide', lvl: 'ftw', t: 'Details: features, technology, branding, material', s: '2 detail shots for Tier 2 and 3, a 3rd if needed', views: ['d1', 'd2'], imgs: [['d1', 'Do'], ['d2', 'Do']], topic: 'Details', ver: 'v1', date: '14 Oct 2026' },
  { id: 'refl', ct: ['pow'], type: 'guide', lvl: 'ftw', t: 'Reflective and glow: black molleton', s: 'A black molleton replaces the standard background', views: ['refl'], imgs: [['refl', 'Do'], ['refl2', 'Standard']], topic: 'Lighting', onlyIf: 'Only for reflective or glow products', feat: 'Reflective / glow', ver: 'v1', date: '14 Oct 2026' },
  { id: 'wp', ct: ['pow'], type: 'guide', lvl: 'ftw', t: 'Waterproof: water drops on the toe', s: 'Only for waterproof, not water-resistant', views: ['d1', 'd2', 'wpd'], imgs: [['wp', 'Do']], topic: 'Details', onlyIf: 'Only for waterproof products', feat: 'Waterproof', ver: 'v1', date: '14 Oct 2026' },
  { id: 'right', type: 'hard', lvl: 'fb', t: 'Right shoe only', s: 'Football views, every tier', views: 'all', imgs: [['pdp', 'Do']], topic: 'Carousels', ver: 'v2', date: '30 Nov 2026' },
  { id: 'combo', ct: ['pow'], type: 'guide', lvl: 'fb', t: 'PLP lateral is a combined view', s: 'Lateral and bottom in one image', views: ['plp'], imgs: [['combo', 'Do']], topic: 'Carousels', ver: 'v1', date: '2 Nov 2026' },
  { id: 't2om', ct: ['om', 'vid'], type: 'guide', lvl: 'fb', t: 'On-model still and video: Tier 2 only', s: 'Tier 3 has no on-model content', views: ['onmodel', 'video'], imgs: [['onmodel', 'Do']], topic: 'Carousels', ver: 'v1', date: '2 Nov 2026' },
  { id: 'ball', type: 'sel', lvl: 'fb', t: 'Ball only for on-pitch articles', s: 'Article pairing', views: 'all', imgs: [], topic: 'Selection', ver: 'v1', date: '2 Nov 2026' },
  { id: 'rival', ct: ['om', 'vid'], type: 'sel', lvl: 'fb', t: 'Rival clubs never share talent', s: 'Model selection, e.g. Manchester and Liverpool', views: ['onmodel', 'video'], imgs: [], topic: 'Selection', ver: 'v1', date: '2 Nov 2026', src: 'APP on-model guide p.186' },
  /* Audience · FTW guide p.66–68 */
  { id: 'cropad', ct: ['pow'], notAud: ['Infant', 'Kids', 'Junior'], type: 'guide', lvl: 'ftw', t: 'Boots PLP crop: not centred, shadow never cut', s: '3 units whitespace from the right. Adult footwear only', views: ['plp'], imgs: [['cropad', 'Do']], topic: 'Crops', aud: ['Adult'], ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.66' },
  { id: 'plpinf', ct: ['pow'], type: 'guide', lvl: 'ftw', t: 'PLP size for infants: 12 units', s: '6 units whitespace left and right, centred', views: ['plp'], imgs: [['plpinf', 'Do']], topic: 'Crops', aud: ['Infant'], ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.67' },
  { id: 'plpkid', ct: ['pow'], type: 'guide', lvl: 'ftw', t: 'PLP size for kids: 14 units', s: '5 units whitespace left and right, centred', views: ['plp'], imgs: [['plpkid', 'Do']], topic: 'Crops', aud: ['Kids'], ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.67' },
  { id: 'plpjr', ct: ['pow'], type: 'guide', lvl: 'ftw', t: 'PLP size for juniors: 16 units', s: '4 units whitespace left and right, centred', views: ['plp'], imgs: [['plpjr', 'Do']], topic: 'Crops', aud: ['Junior'], ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.67' },
  { id: 'bootkid', ct: ['pow'], type: 'guide', lvl: 'ftw', t: 'Boots PLP for young audiences: smaller sizes', s: 'Infant boots 10 units, kids 12, juniors 14', views: ['plp'], imgs: [['bootkid', 'Do']], topic: 'Crops', aud: ['Infant', 'Kids', 'Junior'], ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.68' },
  /* Season · FTW guide p.5 and p.37 */
  { id: 'fw26om', ct: ['om', 'vid'], type: 'guide', lvl: 'ftw', t: 'FW26: Tier 2 on-model only for selected kids and infants', s: 'Adult footwear gets stills only this season', views: ['onmodel', 'video'], imgs: [['kidom', 'Do']], topic: 'Carousels', season: 'FW26', ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.5' },
  { id: 'ss27led', type: 'guide', lvl: 'ftw', t: 'SS27: LED lights get a special PLP video', s: 'Selected Tier 2 infants, kids and juniors articles', views: ['plp'], imgs: [['led', 'Do']], topic: 'Carousels', season: 'SS27', aud: ['Infant', 'Kids', 'Junior'], feat: 'LED lights', onlyIf: 'Only for products with LED lights', ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.5, p.37' },
  /* Brand / division · FTW on-model guide p.6, 9–11 · FTW guide p.48 */
  { id: 'stysp', ct: ['om', 'vid'], type: 'guide', lvl: 'ftw', t: 'Style with adidas Sport products only', s: 'Same category, e.g. running shoes with running pants', views: ['onmodel', 'video'], imgs: [['stysp', 'Do']], topic: 'Styling', div: ['Football', 'Running', 'Specialty sports', 'Outdoor (Terrex)'], ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.9' },
  { id: 'stysw', ct: ['om', 'vid'], type: 'guide', lvl: 'ftw', t: 'Style with Sportswear apparel stock', s: 'Up to 30% can be paired with jeans. Socks match the shoes', views: ['onmodel', 'video'], imgs: [['stysw', 'Do']], topic: 'Styling', div: ['Sportswear'], ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.10' },
  { id: 'styor', ct: ['om', 'vid'], type: 'guide', lvl: 'ftw', t: 'Style with Originals products only', s: 'Rolled or cuffed pants. High tops never with cropped pants', views: ['onmodel', 'video'], imgs: [['styor', 'Do']], topic: 'Styling', div: ['Originals'], ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.11' },
  { id: 'castor', ct: ['om'], type: 'guide', lvl: 'ftw', t: 'Include talents with a disability or leg prosthesis', s: 'Originals on-model stills, no video', views: ['onmodel'], imgs: [], topic: 'Casting', div: ['Originals'], ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.6' },
  { id: 'skate', type: 'guide', lvl: 'ftw', t: 'Skateboarding lacing: looser, top loop open', s: 'Tongue not cinched. Exceptions: Nora and Glenburn styles', views: LACED, imgs: [['skdo', 'Do'], ['skdont', "Don't"]], topic: 'Styling', div: ['Originals'], sport: 'Skateboarding', ver: 'v1', date: '14 Oct 2026', src: 'FTW guide p.48' },
  { id: 'castfb', ct: ['om', 'vid'], type: 'guide', lvl: 'fb', t: 'Football models: strong calves', s: 'Fit, toned musculature. Leg hair trimmed, ankles shaved', views: ['onmodel', 'video'], imgs: [['castfb', 'Do']], topic: 'Casting', ver: 'v1', date: '14 Oct 2026', src: 'FTW on-model guide p.6' },
  /* Global / local · APP on-model guide p.186 */
  { id: 'clubjp', type: 'guide', lvl: 'app', pts: ['Apparel'], sport: 'Football', t: 'Japanese clubs: cast talent who looks local', s: 'Applies to all ages, genders and brands', views: 'all', imgs: [], topic: 'Casting', local: ['Japan'], repl: 'Football talent selection',  ver: 'v1', date: '14 Oct 2026', src: 'APP on-model guide p.186' },
  { id: 'clublam', type: 'guide', lvl: 'app', pts: ['Apparel'], sport: 'Football', t: 'LAM A-clubs: cast talent who looks local or regional', s: 'Applies to all ages, genders and brands', views: 'all', imgs: [], topic: 'Casting', local: ['Latin America'], repl: 'Football talent selection',  ver: 'v1', date: '14 Oct 2026', src: 'APP on-model guide p.186' }];
const SPORTDIV = { Football: ['Football'], Running: ['Running'], Basketball: ['Specialty sports'], Motorsport: ['Specialty sports'], 'Padel & Tennis': ['Specialty sports'], Golf: ['Specialty sports'], 'Training & Yoga': ['Specialty sports'], Outdoor: ['Outdoor (Terrex)'], Skateboarding: ['Originals'] }; /* FTW guide: Football sits under Sport (p.8), skateboarding under Originals (p.48) */
const HIST = {
  tucked: [['v3', '28 Nov 2026', 'Football digital owner', 'Added a Don\'t image slot'], ['v2', '12 Nov 2026', 'Footwear digital owner', 'Locked it'], ['v1', '14 Oct 2026', 'Footwear digital owner', 'Created from the FTW guide']],
  right: [['v2', '30 Nov 2026', 'Football digital owner', 'Applies to every tier'], ['v1', '2 Nov 2026', 'Football digital owner', 'Created']],
  cross: [['v2', '21 Nov 2026', 'Footwear digital owner', 'Added "not for slides and laceless boots"'], ['v1', '14 Oct 2026', 'Footwear digital owner', 'Created from the FTW guide']],
  post: [['v2', '3 Nov 2026', 'Footwear digital owner', 'Added shadow and retouching'], ['v1', '14 Oct 2026', 'Footwear digital owner', 'Created from the FTW guide']]};
const hist = r => HIST[r.id] || [[r.ver, r.date, r.lvl === 'fb' ? 'Football digital owner' : 'Footwear digital owner', r.lvl === 'fb' ? 'Created' : 'Created from the FTW guide']];
const LV = { ecom: 'All e-com', ftw: 'Footwear', fb: 'Football', app: 'Apparel', acc: 'Accessories' };
const lvN = r => r.lvl === 'sp' ? r.sport : r.lvl === 'sl' ? r.sl : r.lvl === 'partner' ? r.partner : r.lvl === 'pil' ? r.pil : LV[r.lvl];
/* Core groups: canvas board "What repeats in the PDFs". Every guideline and rule sits in exactly one. */
const GRP = ['Views and carousel', 'Framing and crops', 'Lighting', 'Product treatment', 'Styling', 'Talent', 'Post-production', 'Tech specs'];
const GRP_T = { Specs: 'Tech specs', 'Post-production': 'Post-production', Lighting: 'Lighting', Styling: 'Styling', Details: 'Views and carousel', Carousels: 'Views and carousel', Crops: 'Framing and crops', Casting: 'Talent' };
const GRP_ID = { tucked: 'Product treatment', cross: 'Product treatment', skate: 'Product treatment', ball: 'Styling', rival: 'Talent' };
const grpOf = r => GRP_ID[r.id] || GRP_T[r.topic] || 'Styling';
/* Subject › Topic: taxonomy §2.2 and §3. Icons from the ADMIN UI kit. */
const SUBJ = [['Shot', 'image'], ['Product', 'sportsproduct'], ['Outfit', 'shoppingbag'], ['Talent', 'profile'], ['Scene', 'singlelocation']];
const STOPICS = { Shot: ['Composition', 'Lighting', 'Mood & aesthetic', 'Post-production', 'Additional people', 'Motion and edit', 'Shot selection', 'Set rules'],
  Product: ['Product treatment', 'Fit and drape', 'Branding visibility', 'Feature demonstration'], Outfit: ['Styling', 'Article pairing', 'Multi-person pairing'],
  Talent: ['Pose', 'Expression and gaze', 'Hair and make-up', 'Grooming and jewellery', 'Talent selection'], Scene: ['Background and set', 'Props', 'Effects and weather', 'Scene selection', 'Prop selection'] };
const DEC_T = ['Shot selection', 'Set rules', 'Article pairing', 'Multi-person pairing', 'Talent selection', 'Scene selection', 'Prop selection'];
const ST_T = { Crops: ['Shot', 'Composition'], Carousels: ['Shot', 'Composition'], Details: ['Shot', 'Shot selection'], Lighting: ['Shot', 'Lighting'], 'Post-production': ['Shot', 'Post-production'], Specs: ['Shot', 'Tech specs'], Styling: ['Outfit', 'Styling'], Casting: ['Talent', 'Talent selection'] };
const ST_ID = { tucked: ['Product', 'Product treatment'], cross: ['Product', 'Product treatment'], skate: ['Product', 'Product treatment'], ball: ['Outfit', 'Article pairing'], rival: ['Talent', 'Talent selection'], wp: ['Product', 'Feature demonstration'], ss27led: ['Product', 'Feature demonstration'] };
const stOf = r => ST_ID[r.id] || ST_T[r.topic] || ['Outfit', 'Styling'];
/* ---------- More guidelines from the PDFs, so every filter changes the list. Source on every entry: guide + page. ----------
   lvl: app = Apparel, acc = Accessories, sp = one sport (r.sport), sl = one sales line (r.sl), partner = one partner (r.partner).
   ct = content types it is for (pow on white, om on-model, man mannequin, lay lay-down, table on-table, vid video). st = [subject, topic]. */
const APPG = 'APP on-model guide', ACCG = 'ACC guide', FMLG = 'Flat, mannequin, lay-down guide', VIDG = 'APP video guide', FOMG = 'FTW on-model guide';
const R2 = [
  /* Apparel · all sports */
  { id: 'a_cast', type: 'guide', lvl: 'app', pts: ['Apparel'], ct: ['om', 'vid'], st: ['Talent', 'Talent selection'], t: 'Sport talent: athletic, never bodybuilder', s: 'Appears 18–24, fit and toned, real sport ability', src: APPG + ' p.6' },
  { id: 'a_hair', type: 'guide', lvl: 'app', pts: ['Apparel'], ct: ['om', 'vid'], st: ['Talent', 'Hair and make-up'], t: 'Hair styled as if mid-sport', s: 'Functional, never in the way of the move', src: APPG + ' p.11' },
  { id: 'a_expr', type: 'guide', lvl: 'app', pts: ['Apparel'], ct: ['om', 'vid'], st: ['Talent', 'Expression and gaze'], t: 'Candid confidence', s: 'Proud and focused, never arrogant', src: APPG + ' p.16' },
  { id: 'a_tattoo', type: 'hard', lvl: 'app', pts: ['Apparel'], ct: ['om', 'vid'], st: ['Talent', 'Grooming and jewellery'], t: 'No visible tattoos', s: 'Cover with make-up or retouch', src: APPG + ' p.8' },
  { id: 'a_cat', type: 'guide', lvl: 'app', pts: ['Apparel'], ct: ['om', 'vid'], st: ['Outfit', 'Styling'], t: 'Style with Sport products of the same category', s: 'Training top with training bottom. No tuck unless the style needs it', src: APPG + ' p.22' },
  { id: 'a_socks', type: 'guide', lvl: 'app', pts: ['Apparel'], ct: ['om'], st: ['Outfit', 'Styling'], t: 'Socks match the category', s: 'Not visible with long pants', src: APPG + ' p.33' },
  { id: 'a_shoes', type: 'sel', lvl: 'app', pts: ['Apparel'], ct: ['om'], st: ['Outfit', 'Article pairing'], t: 'Shoes from the same category', s: 'e.g. tennis shoes with tennis bottoms', src: APPG + ' p.32' },
  { id: 'a_views', type: 'sel', lvl: 'app', pts: ['Apparel'], ct: ['om'], st: ['Shot', 'Shot selection'], t: 'Front, back and walking view', s: 'Tier 2 and 3. Walking view is always full body', src: APPG + ' p.39' },
  { id: 'a_incl', type: 'guide', lvl: 'app', pts: ['Apparel'], ct: ['om', 'vid'], aud: ['Inclusive sizing'], st: ['Talent', 'Talent selection'], t: 'Inclusive sizing: an attitude, not a body type', s: 'Cast women who show positive energy', src: APPG + ' p.7' },
  /* Apparel · per sport */
  { id: 'a_run_sty', type: 'guide', lvl: 'sp', sport: 'Running', pts: ['Apparel'], ct: ['om'], st: ['Outfit', 'Styling'], t: 'Running: style in this order', s: 'Current range, season, category, then pillar', src: APPG + ' p.140' },
  { id: 'a_run_pose', type: 'guide', lvl: 'sp', sport: 'Running', pts: ['Apparel'], ct: ['om'], st: ['Talent', 'Pose'], t: 'Running poses: running moves, not running', s: 'Exuberant, not too serious', src: APPG + ' p.103' },
  { id: 'a_pt_polo', type: 'guide', lvl: 'sp', sport: 'Padel & Tennis', pts: ['Apparel'], ct: ['om'], st: ['Outfit', 'Styling'], t: 'Polos untucked, collar down', s: 'Top button undone. Prints with neutral solids', src: APPG + ' p.49' },
  { id: 'a_pt_only', type: 'sel', lvl: 'sp', sport: 'Padel & Tennis', pts: ['Apparel'], ct: ['om'], st: ['Outfit', 'Article pairing'], t: 'Only Padel and Tennis apparel', s: 'Never mixed with other categories', src: APPG + ' p.49' },
  { id: 'a_pt_jew', type: 'guide', lvl: 'sp', sport: 'Padel & Tennis', pts: ['Apparel'], ct: ['om'], st: ['Talent', 'Grooming and jewellery'], t: 'No jewellery', s: 'Padel and Tennis talent', src: APPG + ' p.49' },
  { id: 'a_trn_knot', type: 'guide', lvl: 'sp', sport: 'Training & Yoga', pts: ['Apparel'], ct: ['om'], st: ['Outfit', 'Styling'], t: 'Tops can be knotted', s: 'For a dynamic look. Never cover key features', src: APPG + ' p.87' },
  { id: 'a_fb_kids', type: 'guide', lvl: 'sp', sport: 'Football', pts: ['Apparel'], ct: ['om'], aud: ['Kids', 'Junior'], st: ['Outfit', 'Styling'], t: 'Kids football: fan look', s: 'Replica jersey with lifestyle bottoms', src: APPG + ' p.718' },
  { id: 'a_fb_walk', type: 'guide', lvl: 'sp', sport: 'Football', pts: ['Apparel'], ct: ['om'], st: ['Talent', 'Pose'], t: 'Football walking view: full body', s: 'Shows the performance side', src: APPG + ' p.728' },
  { id: 'a_fb_gk', type: 'sel', lvl: 'sp', sport: 'Football', pts: ['Apparel'], ct: ['om'], st: ['Outfit', 'Article pairing'], t: 'Goalkeeper gloves only with goalkeeper jerseys', s: 'Then allowed in all views', src: APPG + ' p.183' },
  { id: 'a_mot_cast', type: 'guide', lvl: 'sp', sport: 'Motorsport', pts: ['Apparel'], ct: ['om'], st: ['Talent', 'Talent selection'], t: 'Teamwear: cast the F1 driver persona', s: 'Control, precision, hunger for speed', src: APPG + ' p.309' },
  { id: 'a_mot_merc', type: 'guide', lvl: 'partner', partner: 'Mercedes', sport: 'Motorsport', pts: ['Apparel'], ct: ['om'], st: ['Product', 'Branding visibility'], t: 'Mercedes: bold pattern, modern performance', s: 'Teamwear is technical F1 wear', src: APPG + ' p.302' },
  /* Apparel · mannequin and lay-down */
  { id: 'm_fit', type: 'guide', lvl: 'app', pts: ['Apparel'], ct: ['man'], st: ['Product', 'Fit and drape'], t: 'Men’s tops straight, women’s slightly tailored', s: 'Oversized fits can be looser', src: FMLG + ' p.12' },
  { id: 'm_over', type: 'guide', lvl: 'app', pts: ['Apparel'], ct: ['man', 'lay'], st: ['Product', 'Fit and drape'], t: 'Oversized must look oversized', s: 'Never pulled or tightened at the waist', src: FMLG + ' p.36' },
  { id: 'm_approved', type: 'hard', lvl: 'app', pts: ['Apparel'], ct: ['man'], st: ['Scene', 'Background and set'], t: 'Only adidas-approved mannequins', s: 'Male, female and junior forms', src: FMLG + ' p.10' },
  { id: 'm_fb_back', type: 'sel', lvl: 'sp', sport: 'Football', pts: ['Apparel'], ct: ['man'], st: ['Shot', 'Shot selection'], t: 'Football tops: add a back view', s: 'Needed for name and number personalisation', src: FMLG + ' p.12' },
  /* Apparel · video */
  { id: 'v_len', type: 'guide', lvl: 'app', pts: ['Apparel'], ct: ['vid'], st: ['Shot', 'Motion and edit'], t: 'Video: 13–16 seconds, mobile first', s: 'Length depends on details and sport moves', src: VIDG + ' p.4' },
  /* Accessories */
  { id: 'c_bag', type: 'guide', lvl: 'acc', pts: ['Accessories'], ct: ['pow', 'table'], st: ['Product', 'Product treatment'], t: 'Bags filled as if in use', s: 'Symmetric, three-dimensional, never bulging', src: ACCG + ' p.13' },
  { id: 'c_props', type: 'guide', lvl: 'acc', pts: ['Accessories'], ct: ['pow', 'table'], st: ['Scene', 'Props'], t: 'Props show pockets and size', s: 'Use products of the same sub-brand and sport', src: ACCG + ' p.19' },
  { id: 'c_beanie', type: 'sel', lvl: 'acc', pts: ['Accessories'], ct: ['table'], st: ['Shot', 'Shot selection'], t: 'Beanies on table: 4 views', s: 'Front, back and 2 details', src: ACCG + ' p.41' },
  /* Footwear · per sport, sales line and video */
  { id: 'f_run_vid', type: 'guide', lvl: 'sp', sport: 'Running', pts: ['Footwear'], ct: ['vid'], st: ['Shot', 'Motion and edit'], t: 'Running video: show the sole cushioning', s: 'Detail 1 in slow motion while running', src: FOMG + ' p.26' },
  { id: 'f_ten_vid', type: 'guide', lvl: 'sp', sport: 'Padel & Tennis', pts: ['Footwear'], ct: ['vid'], st: ['Shot', 'Motion and edit'], t: 'Tennis video: show the sole on the serve', s: 'Detail 2 in slow motion', src: FOMG + ' p.32' },
  { id: 'f_fb_vid', type: 'guide', lvl: 'fb', pts: ['Footwear'], ct: ['vid'], st: ['Shot', 'Motion and edit'], t: 'Football video: toe-cap hits the ground', s: 'Detail 2 in slow motion, sole close up', src: FOMG + ' p.29' },
  { id: 'f_gaz', type: 'guide', lvl: 'sl', sl: 'Gazelle', sport: 'Skateboarding', pts: ['Footwear'], ct: ['om'], st: ['Outfit', 'Styling'], t: 'Gazelle: always with Originals socks', s: 'Terrace styles, like Hamburg', src: FOMG + ' p.11' },
  { id: 'f_ham', type: 'guide', lvl: 'sl', sl: 'Hamburg', sport: 'Skateboarding', pts: ['Footwear'], ct: ['om'], st: ['Outfit', 'Styling'], t: 'Hamburg: always with Originals socks', s: 'Terrace styles, like Gazelle', src: FOMG + ' p.11' },
  { id: 'f_sk_socks', type: 'guide', lvl: 'sp', sport: 'Skateboarding', pts: ['Footwear'], ct: ['om'], st: ['Outfit', 'Styling'], t: 'Skate shoes with white crew Originals socks', s: 'Laces in a natural loop', src: FOMG + ' p.11' },
  { id: 'f_kids_vid', type: 'guide', lvl: 'ftw', pts: ['Footwear'], ct: ['vid'], aud: ['Kids', 'Infant'], st: ['Talent', 'Pose'], t: 'Kids video: a parent helps put the shoe on', s: 'Kid sits on the cube, parent closes the velcro', src: FOMG + ' p.49' }
];
R2.forEach(r => { r.views = r.views || 'all'; r.imgs = r.imgs || []; r.topic = r.st[1]; r.ver = r.ver || 'v1'; r.date = r.date || '12 Dec 2026'; ST_ID[r.id] = r.st; });
R.push(...R2);
const SIC = Object.fromEntries(SUBJ);
const optL = (t, n) => h('span', { className: 'vf-ol' }, t, n != null ? h('span', { className: 'vf-optn' }, n) : null);
const EmptyNote = (t, key) => h('div', { key, className: 'vf-empty' }, h(A.Icon, { name: 'info', size: 16 }), h('span', null, t));
/* Sport tree: business unit › sport (taxonomy 4). One title on screen: Sport. */
const BUS = [['Football', ['Football']], ['Running', ['Running']], ['Specialty sports', ['Basketball', 'Motorsport', 'Padel & Tennis', 'Golf', 'Training & Yoga']], ['Outdoor (Terrex)', ['Outdoor']], ['Originals', ['Skateboarding']]];
/* Markets: Audience Builder lists. Regions: taxonomy 6.5 (which country sits where: to confirm). */
const REGIONS = [['Europe', ['Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Czechia', 'Denmark', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Ireland', 'Italy', 'Netherlands', 'Norway', 'Poland', 'Portugal', 'Romania', 'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Switzerland', 'Ukraine', 'United Kingdom']],
  ['North America', ['Canada', 'United States']], ['Latin America', ['Argentina', 'Brazil', 'Chile', 'Colombia', 'Mexico', 'Peru', 'Puerto Rico']], ['Greater China', ['Hong Kong']], ['Japan', ['Japan']], ['South Korea', ['South Korea']],
  ['Emerging Markets', ['Australia', 'Egypt', 'India', 'Indonesia', 'Israel', 'Kuwait', 'Malaysia', 'Morocco', 'New Zealand', 'Oman', 'Philippines', 'Saudi Arabia', 'Singapore', 'South Africa', 'Thailand', 'Türkiye', 'United Arab Emirates', 'Vietnam']]];
const REG_OF = {}; REGIONS.forEach(([rg, cs]) => cs.forEach(c => { REG_OF[c] = rg; }));
const LAT = REGIONS[2][1];
const DEF_MKT = 'Japan';
/* Taxonomy 5.1, 5.3, 5.7, 5.8 */
const PGROUPS = { Apparel: { Tops: ['T-shirt', 'Long sleeve', 'Polo', 'Jersey', 'Hoodie', 'Jacket', 'Vest', 'Coat', 'Sports bra', 'Base layer', 'Bath robe'], Bottoms: ['Shorts', 'Pants', 'Tights', 'Skirt'], 'Full body': ['Dress', 'Set', 'One-piece', 'Swimwear'] },
  Accessories: { Bags: ['Small bag', 'Large bag', 'Duffel', 'Racket bag', 'Golf bag', 'Trolley'], Headwear: ['Cap', 'Beanie', 'Hair band'], Socks: [], Gloves: [], Balls: [] } };
const TECH = ['Boost', 'Gore-Tex', 'Climacool', 'Clima365', 'Climaproof', 'Climawarm', 'RAIN.RDY', 'Reflective', 'Glow', 'LED', 'Velcro', 'BOA', 'Soft sole', 'Waterproof', 'Reversible', 'Back print', 'Packable'];
const TECH_MAP = { Reflective: 'Reflective / glow', Glow: 'Reflective / glow', LED: 'LED lights', Reversible: 'Two designs' };
const TIERS_BY_CH = { eCom: ['Tier 1 Campaign', 'Tier 2', 'Tier 3'], Wholesale: [] };
const mkParts = mk => { const full = REGIONS.filter(([rg, cs]) => cs.length > 1 && cs.every(c => mk.includes(c)));
  return full.map(x => x[0]).concat(mk.filter(c => !full.some(([, cs]) => cs.includes(c)))); };
const mkLabel = mk => { const p = mkParts(mk); return !p.length ? 'All' : p.length <= 2 ? p.join(' and ') : p.slice(0, 2).join(', ') + ' +' + (p.length - 2); };
/* Pillars and sales lines: taxonomy 6.2 (examples; metadata holds the full lists). */
const PILLARS = { Football: ['Team', 'Goalkeeper', 'Fanwear', 'Licensed authentic', 'Licensed replica', 'Licensed trainingwear', 'Licensed lifestyle', 'Generic trainingwear'], Running: ['Race', 'Everyday', 'Tempo training', 'adidas Runners', 'Performance culture'],
  'Training & Yoga': ['Power', 'Intensity', 'Motion', 'Optime', 'Techfit'], 'Padel & Tennis': ['Clay court', 'Hard court', 'All court', 'Padel'], Motorsport: ['Teamwear', 'Fanwear (seasonal)', 'Fanwear (race)'],
  Outdoor: ['Hiking', 'Trail running', 'Agravic', 'Xperior', 'Xploric', 'Multi', 'Alpine skiing', 'Snowboarding'] };
const PARTNERS = { Motorsport: ['Mercedes', 'Audi'] }; /* APP on-model guide p.302–306 */
const SLINES = { Football: ['Predator', 'Tiro'], Running: ['Adizero', 'Adi365'], Skateboarding: ['adicolor', 'Gazelle', 'Hamburg', 'Originals Sport'] };
const ownerOf = r => r.lvl === 'fb' ? 'Football digital owner' : r.lvl === 'app' ? 'Apparel digital owner' : 'Footwear digital owner';
const srcOf = r => r.src ? r.src.replace(/ p\..*$/, '') : 'FTW guide';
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
const facetVals = (k, S) => k === 'topic' ? TOPICS.concat(TOPICS_OM) : k === 'feat' ? FEATS : k === 'pcat' ? P(CATS[S.pt] || SPORTS) : k === 'sl' ? ['Predator'] : k === 'dtype' ? ['Features', 'Technology', 'Branding', 'Material']
  : (MAIN_F.concat(MORE_F).find(f => f[0] === k) || [])[2];
/* "Narrowed by" rules from the Facets board. A value that can't apply is greyed out with the reason, never hidden. */
const DEP = (k, v, S) =>
  k === 'aud' && v === 'Pets' && S.pt === 'Footwear' ? 'No footwear for pets'
  : k === 'aud' && ['Inclusive sizing', 'Maternity', 'Modesty'].includes(v) && !isOM(S) ? 'Only for on-model set-ups'
  : k === 'topic' && TOPICS_OM.includes(v) && !isOM(S) ? 'Only for on-model set-ups'
  : k === 'feat' && S.pt === 'Apparel' ? 'Not for apparel'
  : k === 'feat' && S.pt === 'Accessories' && v !== 'Reflective / glow' ? 'Accessories: reflective only'
  : k === 'div' && SPORTDIV[S.cat] && !SPORTDIV[S.cat].includes(v) ? S.cat + ' is ' + SPORTDIV[S.cat].join(', ') + ' only'
  : k === 'sl' && !(SLINES[S.cat] || []).includes(v) ? (S.cat ? 'Not a ' + S.cat + ' sales line' : 'Pick a business unit first')
  : k === 'dtype' && !(S.view === 'd1' || S.view === 'd2') ? 'Only for Detail 1 and Detail 2'
  : null;
const QUIET = (() => { try { return new URLSearchParams(location.search).has('quiet') || !!window.PT_QUIET || (window.PT_VARIANT || 1) === 1 || window.PT_VARIANT === 4; } catch (e) { return false; } })();
const lvlsFor = S => (!S.pt ? (S.cat === 'Football' ? ['ecom', 'ftw', 'app', 'acc', 'fb'] : ['ecom', 'ftw', 'app', 'acc']) : S.pt === 'Apparel' ? ['ecom', 'app'] : S.pt === 'Accessories' ? ['ecom', 'acc'] : S.cat === 'Football' ? ['ecom', 'ftw', 'fb'] : ['ecom', 'ftw']).concat(['sp', 'pil', 'sl', 'partner']);
const inScope = (r, S) => lvlsFor(S).includes(r.lvl) && (!r.pts || !S.pt || r.pts.includes(S.pt)) && (!r.sport || r.sport === S.cat) && (r.lvl !== 'sl' || r.sl === S.sl) && (r.lvl !== 'partner' || r.partner === S.partner) && (r.lvl !== 'pil' || r.pil === S.pil)
  && (!r.div || !SPORTDIV[S.cat] || r.div.some(d => SPORTDIV[S.cat].includes(d)));
const scopeRules = S => R.filter(r => inScope(r, S));
const countFor = (k, v, S) => scopeRules(S).filter(r => fits(r, Object.assign({}, S, { [k]: v }))).length;
const state = (k, v, S) => { const why = DEP(k, v, S); if (why) return { n: 0, off: why }; const n = countFor(k, v, S); return { n, off: n ? null : 'No guidelines yet' }; };
/* When a pick stops making sense, remove it and say so. */
const CLEARABLE = ['aud', 'topic', 'feat', 'sl', 'dtype'];
function clean(n, prev) {
  const gone = [];
  CLEARABLE.forEach(k => { const why = n[k] && DEP(k, n[k], n); if (why) { gone.push(n[k] + ' (' + why.toLowerCase() + ')'); n[k] = null; } });
  if (n.mkts) n.mkt = n.mkts.length ? mkLabel(n.mkts) : 'All markets';
  n.note = gone.length ? 'Removed ' + gone.join(', ') : (prev && prev.note && n.scr === prev.scr && n.ct === prev.ct ? prev.note : null);
  return n;
}
const RESET = { mkts: [], grp: null, gen: null, fit: null, wear: null, who: null, tier: null, aud: null, mkt: 'All markets', topic: null, scope: null, div: null, season: null, made: null, feat: null, pcat: null, sl: null, dtype: null, subj: null, tpcBy: null };
const medOf = id => { const t = CTYPES.find(x => x.id === id); return t ? (t.med === 'Imagery' ? 'Image' : t.med) : null; };
const fits = (r, S) => (!S.ct || !r.ct || r.ct.includes(S.ct)) && (!S.fmt || !r.ct || r.ct.some(c => medOf(c) === S.fmt)) && (!S.aud || !r.aud || r.aud.includes(S.aud)) && (!S.aud || !r.notAud || !r.notAud.includes(S.aud)) && (!S.subj || stOf(r)[0] === S.subj) &&  (!S.conf || S.conf === 'No') && (!S.stat || S.stat === 'Published') && (!S.grp || grpOf(r) === S.grp) && (!S.own || ownerOf(r) === S.own) && (!S.srcf || srcOf(r) === S.srcf) && (!S.topic || r.topic === S.topic) && (!S.feat || !r.feat || r.feat === (TECH_MAP[S.feat] || S.feat)) && (!S.scope || (S.scope === 'Local') === !!r.local)
  && (!r.aud || !S.aud || r.aud.includes(S.aud)) && (S.season === 'Evergreen' ? !r.season : (!r.season || !S.season || r.season === S.season)) && (!r.div || !S.div || r.div.includes(S.div))
  && (!r.local || (S.mkts && !S.mkts.length) || (S.mkts ? S.mkts.some(m => r.local.includes(m) || (r.local.includes('Latin America') && LAT.includes(m))) : (!['Japan', 'South Korea', 'Latin America'].includes(S.mkt) || r.local.includes(S.mkt))));
const scopeLine = S => [S.tier || 'All tiers', S.aud || 'All consumers', S.mkt].concat(['scope', 'div', 'season', 'made', 'topic', 'feat', 'pcat', 'sl', 'dtype'].map(k => S[k]).filter(Boolean)).join(' · ');
/* Every filter starts with an "All …" option, like Market. */
const ALL = { tier: 'All tiers', aud: 'All consumers', topic: 'All topics', scope: 'Global and local', div: 'All business units', season: 'All seasons', made: 'All methods', feat: 'All products', pcat: 'All product types', sl: 'All sales lines', dtype: 'All detail types' };
const allCount = (k, S) => scopeRules(S).filter(r => fits(r, Object.assign({}, S, { [k]: null }))).length;
/* Medium first (Imagery / Video), then content type. Video: only on-model video is in the FTW guide. */
/* Set-up by product type (board): FTW product views, on-model, video; ACC on-table / on-mannequin; APP on-mannequin / lay-down. */
const CTYPES = [{ id: 'pow', n: 'On white', icon: 'product', med: 'Imagery', pts: ['Footwear'] }, { id: 'om', n: 'On-model', icon: 'profile', med: 'Imagery', pts: ['Footwear', 'Apparel', 'Accessories'] },
  { id: 'man', n: 'On-mannequin', icon: 'profile', med: 'Imagery', pts: ['Apparel', 'Accessories'] }, { id: 'lay', n: 'Lay-down', icon: 'grid', med: 'Imagery', pts: ['Apparel'] },
  { id: 'table', n: 'On-table', icon: 'store', med: 'Imagery', pts: ['Accessories'] }, { id: 'vid', n: 'On-model', icon: 'medialibrary', med: 'Video', pts: ['Footwear', 'Apparel'] }];
const ctFor = pt => CTYPES.filter(t => !pt ? true : t.pts.includes(pt)).filter((t, i, a) => a.findIndex(x => x.id === t.id) === i);
const MEDIA = ['Imagery', 'Video'];
const ctl = t => (t.med === 'Imagery' ? 'Image' : t.med) + ' · ' + t.n;
const TYPE = { hard: 'Creative guideline', guide: 'Creative guideline', sel: 'Rule' };
/* Locked is its own flag (PRD: non-negotiable), not a type. A creative guideline or a rule can be locked. */
const isLk = r => r.type === 'hard' || !!r.lock;
const LkTag = () => h('span', { className: 'pt-lk', role: 'img', 'aria-label': 'Locked', title: 'Locked: fixed globally. No market, sport or consumer group can change it.' }, LOCK(14));
try { if (!document.getElementById('vf-css')) { const st = document.createElement('style'); st.id = 'vf-css'; st.textContent = [
'.vf-panel{width:304px;padding:24px 24px 40px;font-size:14px;line-height:20px}',
'.vf-lbl{font-size:12px;line-height:16px;letter-spacing:.06em;text-transform:uppercase;color:var(--gray-600);margin:24px 0 12px}.vf-panel>.vf-lbl:first-child{margin-top:0}',
'.vf-chips{display:flex;flex-wrap:wrap;gap:8px}',
'.vf-c{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:1px solid var(--gray-400);border-radius:16px;background:#fff;font:inherit;font-size:14px;color:var(--black);cursor:pointer;white-space:nowrap}',
'.vf-c:hover{border-color:var(--gray-600)}.vf-c.vf-on{border-color:var(--blue-500);background:var(--blue-100);font-weight:600}',
'.vf-c .vf-n{font-weight:400;font-size:12px;color:var(--gray-600)}',
'.vf-tag{font-weight:400;font-size:11px;line-height:16px;padding:0 6px;border-radius:8px;background:#fff;color:var(--gray-700)}.vf-c:not(.vf-on) .vf-tag{background:var(--gray-100)}',
'.vf-mk{padding-right:4px;cursor:default}.vf-x{width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;border:0;background:none;border-radius:12px;cursor:pointer;color:var(--gray-700)}.vf-x:hover{background:#fff}',
'.vf-add{border-color:transparent;color:var(--blue-500);padding:0 8px;font-weight:600}.vf-add:hover{border-color:transparent;background:var(--gray-bg)}.vf-add.vf-act{background:var(--blue-100)}',
'.vf-pop{margin-top:8px;border:1px solid var(--gray-300);background:#fff;box-shadow:0 8px 24px rgba(18,25,38,.12);padding:4px 0 8px}',
'.vf-pin{padding:12px 16px 4px}',
'.vf-op{display:flex;align-items:center;width:100%;height:40px;padding:0 16px;border:0;background:none;font:inherit;font-size:14px;text-align:left;cursor:pointer}.vf-op:hover{background:var(--gray-bg)}.vf-os{margin-left:auto;font-size:12px;color:var(--gray-600)}',
'.vf-gh{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--gray-600);padding:16px 16px 4px}',
'.vf-srch{display:flex;align-items:center;gap:8px;height:40px;padding:0 12px;border:1px solid var(--gray-300);background:#fff;color:var(--gray-600);margin-bottom:8px}.vf-srch input{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:14px;color:var(--black);background:none}.vf-srch:focus-within{border-color:var(--blue-500);box-shadow:0 0 0 1px var(--blue-500)}',
'.vf-seg{display:inline-flex;border:1px solid var(--gray-400)}.vf-seg button{height:32px;padding:0 20px;border:0;background:#fff;font:inherit;font-size:14px;cursor:pointer}.vf-seg button.vf-on{background:var(--black);color:#fff}',
'.vf-tree{display:flex;flex-direction:column}',
'.vf-ti{display:flex;align-items:center;gap:8px;min-height:40px;padding:0 12px;border:0;background:none;font:inherit;font-size:15px;color:var(--gray-700);text-align:left;cursor:pointer}.vf-ti:hover{background:var(--gray-bg)}',
'.vf-ti[aria-expanded="true"]:not(.vf-bu){color:var(--black);font-weight:600}.vf-ti.vf-bu{color:var(--gray-700)}.vf-ti.vf-d1{padding-left:36px}.vf-ti.vf-ct{font-size:14px;min-height:36px}.vf-ti.vf-ct.vf-d1{padding-left:36px}.vf-ti.vf-ct.vf-d2{padding-left:60px}.pt-fsplit{display:flex;flex-direction:column}.pt-fsplit .pt-fbar2{border-top:1px solid var(--gray-200)}.pt-fbl{display:flex;flex-direction:column;justify-content:center;width:150px;flex:none;font-size:14px;line-height:18px}.pt-fbl span{font-size:12px;color:var(--gray-600)}.pt-sel:not(.vf-tpm) .aui-menu-item:has(.vf-osj){font-weight:600;color:var(--gray-600);font-size:12px;letter-spacing:.06em;text-transform:uppercase}.v2t-h{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:40px minmax(0,1fr) 160px 128px 24px;gap:16px;align-items:center;padding:12px 8px;min-height:64px;border-bottom:1px solid var(--gray-100);cursor:pointer}.v2t-h:hover{background:var(--gray-50,#F7F8F9)}.v2t-h:focus-visible{box-shadow:var(--focus-ring)}.v2t-cv{display:flex;justify-content:flex-end;color:var(--gray-700)}.v2t-b{padding:0 48px 8px 56px;border-bottom:1px solid var(--gray-100)}.v2t-b .pt-r>:first-child{display:none!important}.v2t-b .pt-r{padding-left:8px!important;padding-right:0!important;display:grid!important;grid-template-columns:minmax(0,1fr) 120px 170px!important;gap:16px!important}.v2t-b .pt-r>:last-child{justify-self:end}.v2t-cmp{display:flex;justify-content:flex-end;padding:8px 8px 0}.v2t-cmp .cx-lnk{font-weight:400!important;font-size:14px!important;text-decoration:underline!important;text-decoration-color:var(--gray-400)!important;text-underline-offset:3px}.nf-panel .vf-clr,.nf-panel .vf-clr1{color:var(--black)!important}.v2-ctl{display:flex;gap:8px;align-items:center}.v2-sj{margin-top:32px}.v2-sj:first-of-type{margin-top:36px}.vf-tpm .aui-select-value,.vf-tpm .aui-select-value *{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vf-tpm .aui-menu-item{border:0!important;background:var(--white)!important;min-height:32px!important;font-weight:400!important;font-size:14px!important}.vf-tpm .aui-menu-item:hover{background:var(--gray-100)!important}.vf-tpm .aui-menu:not(:has(.vf-osj)) .vf-tp{padding-left:0!important}.vf-tpm .aui-menu:not(:has(.vf-osj)) .vf-og{padding-left:16px!important}.vf-strow .pt-sel .aui-menu{background:var(--white)!important;padding:0 0 8px!important}.vf-strow .pt-sel .aui-menu-item{border:0!important;background:var(--white);min-height:36px!important;padding:0 16px 0 12px!important;font-size:14px!important}.vf-strow .pt-sel .aui-menu-item:first-child{border-bottom:1px solid var(--gray-200)!important}.vf-strow .pt-sel .aui-menu-item:hover{background:var(--gray-100)!important}.vf-strow .pt-sel .aui-menu-item[aria-selected=true]{background:var(--blue-100)!important}.vf-tpm .aui-menu-item:has(.vf-og){min-height:28px!important;padding-top:0!important;padding-bottom:0!important}.vf-tpm .vf-og .vf-optn{color:var(--gray-500)}.vf-strow{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin:0 0 -68px;padding-top:16px;position:relative;z-index:2;pointer-events:none}.vf-strow>*{pointer-events:auto}.vf-strow .pt-sel{margin:0!important;flex:0 0 auto!important;justify-content:flex-start!important}.vf-strow .pt-sel .aui-control{border:1px solid var(--gray-300)!important;background:var(--white)!important;height:32px!important;padding:0 12px!important}.vf-hfl{display:flex;align-items:center;gap:32px}.vf-hgrp{display:flex;align-items:center;gap:8px}.vf-showing{display:flex;align-items:center;gap:12px;margin:0 0 8px;font-size:14px;color:var(--gray-700)}.vf-showing .vf-clr{color:var(--black)!important;text-decoration:underline;text-decoration-color:transparent}.vf-showing .vf-clr:hover{text-decoration-color:currentColor}.vf-sl{padding:24px 0 12px!important;margin:0!important;padding-left:0!important;line-height:16px!important}.pt-panel .vf-sl:first-child{padding-top:8px!important}.pt-panel .vf-clr,.pt-panel .vf-clr1,.pt-panel .vf-moreC{color:var(--black)!important}.pt-panel .vf-tm{text-transform:none!important;letter-spacing:0!important;font-size:13px!important;line-height:18px!important;font-weight:400!important;color:var(--gray-600)!important}.vf-reset1{margin-top:16px}.dp-lv{padding:12px 0 6px;margin:0}.dp-deep{padding-bottom:8px}.nf-o{width:100%;min-height:36px}.nf-d0{padding-left:12px}.nf-d1{padding-left:36px}.nf-d2{padding-left:60px}.nf-ck{width:16px;flex:none;display:inline-flex;color:var(--black)}.nf-l{flex:1;min-width:0}.nf-on{color:var(--black);font-weight:600}.nf-sub{font-size:12px;color:var(--gray-600)}.nf-lv{padding-left:36px}.nf-off .vf-st{color:var(--gray-400);cursor:default}.nf-need{margin:16px 0 0;font-size:13px;color:var(--gray-600)}.nf-reset{margin-top:16px}.nf-panel .vf-sec .vf-body{padding-top:4px}.vf-ti.vf-ct .vf-n{margin-left:auto;font-size:12px;color:var(--gray-600)}',
'.vf-tm{font-size:12px;line-height:16px;letter-spacing:.06em;text-transform:uppercase;color:var(--gray-600);padding:12px 12px 4px}.vf-tm.vf-d1{padding-left:36px}.vf-tm.vf-d2{padding-left:60px}',
'.vf-moreC{border-color:transparent;color:var(--blue-500);padding:0 8px}.vf-moreC:hover{border-color:transparent;text-decoration:none;background:var(--gray-bg)}',
'.vf-ti[aria-current="true"]{background:var(--blue-100);box-shadow:inset 3px 0 0 var(--blue-500);color:var(--black);font-weight:600}',
'.vf-cnt{display:inline-block;min-width:20px;height:20px;line-height:20px;padding:0 6px;box-sizing:border-box;border-radius:10px;background:var(--gray-100);color:var(--gray-700);font-size:12px;font-weight:400;text-align:center}',
'.vf-chv{flex:none;color:var(--gray-700);transition:transform .15s}.vf-chv.vf-dn{transform:rotate(90deg)}',
'.vf-rf{display:flex;align-items:center;gap:12px;margin-top:32px;padding-top:24px;border-top:1px solid var(--gray-200)}.vf-sim{margin-left:auto;font-size:12px;padding:0 8px;border-radius:10px;background:var(--gray-100);color:var(--gray-700)}',
'.vf-clr{margin-left:auto;border:0;background:none;padding:0;font:inherit;font-size:13px;color:var(--blue-500);cursor:pointer}',
'.vf-sec{border-bottom:1px solid var(--gray-100);padding:12px 0 16px}.vf-rf+.vf-sec,.vf-rf+div+.vf-sec{padding-top:16px}',
'.vf-sh{display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;padding:0;font:inherit;cursor:pointer;text-align:left;min-height:28px}',
'.vf-st{font-size:15px;font-weight:600;color:var(--black)}.vf-val{margin-left:auto;font-size:13px;color:var(--gray-600);max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vf-sh>.vf-chv{margin-left:auto}.vf-val+.vf-chv{margin-left:0}',

'.vf-body{margin-top:12px}',
'.vf-more{display:flex;align-items:center;gap:8px;width:100%;margin-top:16px;border:0;background:none;padding:0;font:inherit;font-size:15px;font-weight:600;cursor:pointer;min-height:28px}.vf-more .vf-chv{margin-left:4px}',
'.vf-morebody{margin-top:8px}',
'.vf-gs{position:relative;width:440px}.vf-gs .vf-srch{margin:0;height:36px}.vf-gpop{position:absolute;top:40px;left:0;right:0;z-index:30;margin:0;max-height:480px;overflow:auto}',
'.dt-tabs .aui-tabs{background:transparent!important;box-shadow:none!important;border-bottom:1px solid var(--gray-200)!important}.dt-tabs .aui-tab{background:transparent!important}.dt-tabs .aui-numbadge{background:var(--gray-200)!important;color:var(--gray-700)!important}.dt-tabs+*{margin-top:24px}.pt-th .pt-ph,.pt-big .pt-ph{display:flex!important;align-items:center;justify-content:center;color:var(--gray-500);cursor:default}.c5-off{color:var(--gray-400)!important;cursor:default;display:flex;justify-content:space-between}.c5-soon{font-size:12px;color:var(--gray-400)}.vf-ti.vf-d2{padding-left:60px}.vf-tm.c5-lv.vf-d1{padding-left:60px}.vf-tm.c5-lv.vf-d2{padding-left:84px}.vy-list{margin-top:8px}.vy-m{display:grid;grid-template-columns:auto 128px;align-items:center;gap:16px}.vy-m .vx-tag{justify-self:start}.vy-r{display:grid;grid-template-columns:140px minmax(0,1fr) auto 56px;gap:16px;align-items:center;min-height:72px;padding:12px 0;border-top:1px solid var(--gray-100)}.vy-r:first-child{border-top:0}.vy-g{font-size:14px;font-weight:600;color:var(--black);display:flex;flex-direction:column;gap:2px}.vy-g small{font-size:13px;font-weight:400;color:var(--gray-600)}.vy-t{display:flex;flex-direction:column;gap:2px;min-width:0}.vy-t b,.vy-lnk{font-size:14px;font-weight:600;color:var(--black)}.vy-lnk{all:unset;cursor:pointer;font-size:14px;font-weight:600;text-decoration:underline;text-decoration-color:var(--gray-300);text-underline-offset:3px}.vy-lnk:hover{text-decoration-color:currentColor}.vy-lnk:focus-visible{box-shadow:var(--focus-ring)}.vy-t span{font-size:13px;color:var(--gray-600)}.vy-from{font-size:13px;color:var(--gray-600)}.vy-r.mut .vy-g{font-weight:400;color:var(--gray-600)}.vy-r.mut .vy-t span{color:var(--gray-500)}.vy-r .cx-im img{width:56px;height:56px;object-fit:contain;display:block}.tp-inc{margin:4px 0 0;font-size:14px;color:var(--gray-600)}.tp-sec{margin-top:32px}.tp-sec:first-of-type{margin-top:16px}.tp-sh{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding-bottom:12px;border-bottom:1px solid var(--gray-200)}.tp-sh h3{margin:0;font-size:16px;line-height:22px;font-weight:700}.tp-g{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:start;padding:16px 0;border-bottom:1px solid var(--gray-100)}.tp-g:last-child{border-bottom:0}.tp-txt{display:flex;flex-direction:column;gap:4px;min-width:0}.tp-txt b{font-size:14px;font-weight:600}.tp-txt>span{font-size:14px;color:var(--gray-700)}.tp-txt .tp-if{font-size:13px;color:var(--gray-600)}.tp-open{align-self:flex-start;margin-top:8px;font-size:13px!important;font-weight:400!important}.tp-repl,.tp-miss{margin:12px 0 0;font-size:13px;color:var(--gray-600)}.tp-miss{margin-top:32px;padding-top:16px;border-top:1px solid var(--gray-100)}.c5-more{display:block;font-size:12px;color:var(--gray-500);margin-top:2px}.vx-r{grid-template-columns:120px minmax(0,1fr) auto 56px!important;align-items:center}.vx-h{padding:0 0 12px!important;border-bottom:1px solid var(--gray-200)!important;font-size:12px!important;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--gray-600)}.vx-from{font-size:13px;color:var(--gray-600)}.vx-me{font-size:12px!important;color:var(--black)!important;font-weight:600}.vx-r .vx-g span{white-space:nowrap}.vx-r.me{background:#F8FAFC!important;box-shadow:-12px 0 0 #F8FAFC,12px 0 0 #F8FAFC!important;padding-left:0!important}.vx-r .cx-im img{width:56px;height:56px;object-fit:contain}.br-ctx{font-size:13px;color:var(--gray-600);margin-bottom:8px}.br-l{list-style:none;margin:0;padding:0}.br-i{display:grid;grid-template-columns:minmax(0,1fr) 140px 72px;gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--gray-100)}.br-i:last-child{border-bottom:0}.br-i>div{display:flex;flex-direction:column;gap:2px;min-width:0}.br-i b{font-size:14px;font-weight:600}.br-i b .pt-lk{display:inline-flex;vertical-align:-2px;margin-left:6px}.br-i>div>span,.br-m{font-size:13px;color:var(--gray-600)}.br-m{text-align:right}.sb-steps{list-style:none;margin:16px 0 0;padding:0;position:relative}.sb-steps:before{content:"";position:absolute;left:11px;top:12px;bottom:12px;width:1px;background:var(--gray-400);z-index:0}.sb-steps li{position:relative;display:flex;align-items:center;gap:16px;padding:8px 0;font-size:14px}.sb-steps .pt-step{flex:none;position:relative;z-index:1}.sb-steps .sb-det span:last-child{font-weight:600}.ap-sec{margin-top:24px}.ap-sec:first-child{margin-top:8px}.ap-sec>.pt-grp{margin:0;padding:0 0 12px;min-height:24px;border-bottom:1px solid var(--gray-200)}.ap-sec>.vf-empty{padding:12px 0;margin:0}.ap-sec>.pt-r{margin-top:0!important;border-top:0!important;border-bottom:1px solid var(--gray-100)!important}.ap-sec>.pt-r:last-child{border-bottom:0!important}.vf-field .vf-ot{flex:1;text-align:left}.vf-field.vf-act{border-color:var(--black)!important;box-shadow:none!important}.vf-ot{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-right:12px}.vf-os{flex:none}.vf-all{color:var(--blue-500);border-top:1px solid var(--gray-100);margin-top:4px}',
'.vf-sh .vf-st{border:0;background:none;padding:0;font:inherit;font-size:15px;font-weight:600;color:var(--black);cursor:pointer;text-align:left}',
'.vf-sp2{margin-left:auto}.vf-val{margin-left:auto}.vf-clr1{border:0;background:none;padding:0 4px;font:inherit;font-size:13px;color:var(--blue-500);cursor:pointer}',
'.vf-tg{border:0;background:none;padding:4px;margin-right:-4px;display:inline-flex;cursor:pointer;color:var(--gray-700)}',
'.vf-plist{max-height:360px;overflow:auto}',
'.vf-cb{display:flex;align-items:center;gap:12px;min-height:40px;padding:0 16px;font-size:14px;cursor:pointer}.vf-cb:hover{background:var(--gray-bg)}.vf-cb input{width:18px;height:18px;margin:0;accent-color:var(--black);flex:none}',
'.vf-banner{margin:16px 0 8px}.vf-picked{font-weight:600}.vf-sec{position:relative}.vf-sec .vf-pop{position:absolute;left:0;width:360px;z-index:40}.vf-sp{width:16px;flex:none}.vf-one{cursor:default}.vf-rh.vf-on1{background:var(--blue-100)}',
'.vf-rh{display:flex;align-items:center;gap:12px;min-height:40px;padding:0 16px}.vf-rh:hover{background:var(--gray-bg)}',
'.vf-rt{flex:1;min-width:0;display:flex;align-items:center;gap:8px;border:0;background:none;padding:0;font:inherit;font-size:14px;text-align:left;cursor:pointer;min-height:40px}.vf-rt .vf-os{margin-left:4px}',
'.vf-ra{flex:none;border:0;background:none;padding:0;font:inherit;font-size:13px;color:var(--blue-500);cursor:pointer}',
'.vf-rb .vf-cb{padding-left:46px}.vf-rl{flex:1;min-width:0;display:flex;align-items:center;gap:12px;min-height:40px;cursor:pointer;font-size:14px}.vf-rl input{width:18px;height:18px;margin:0;accent-color:var(--black);flex:none}.vf-rc{font-size:12px;color:var(--gray-600)}',
'.vf-pf{display:flex;align-items:center;gap:16px;padding:12px 16px 4px;border-top:1px solid var(--gray-100);margin-top:4px}.vf-pf .vf-clr{margin-left:auto}.vf-pf .vf-os{margin-left:0}',
'.vf-plain{text-transform:none;letter-spacing:0}',
'.vf-field{display:flex;align-items:center;gap:8px;width:100%;height:40px;padding:0 12px;border:1px solid var(--gray-400);background:#fff;font:inherit;font-size:14px;color:var(--black);cursor:pointer;text-align:left}.vf-field:hover{border-color:var(--gray-600)}.vf-field .vf-ph{color:var(--gray-500)}.vf-field.vf-act{border-color:var(--blue-500);box-shadow:0 0 0 1px var(--blue-500)}.vf-field .vf-n{margin-left:auto;font-size:12px;color:var(--gray-600)}',
'.vf-glob{border-bottom:1px solid var(--gray-100)}.vf-glob input{accent-color:var(--black)}',
'.vf-from{width:128px;flex:none;margin-left:24px;font-size:13px;color:var(--gray-600);white-space:nowrap}',
'.pt-top nav,.pt-top ol,.pt-top li,.pt-top a,.pt-top button{white-space:nowrap}.pt-top>.pt-meta{text-align:right;min-width:0}',
'.vf-repl{display:block;margin-top:2px;font-size:13px;color:var(--gray-700)}',
'.vf-empty{display:flex;align-items:center;gap:8px;padding:12px 0;font-size:14px;color:var(--gray-700)}.vf-empty svg{color:var(--gray-600);flex:none}',
'.vf-sj{margin-top:40px}.vf-banner+.vf-sj,.vf-empty+.vf-sj{margin-top:24px}',
'.vf-sjh{display:flex;align-items:center;gap:12px;padding:0 8px 12px;border-bottom:1px solid var(--gray-200);font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}.vf-sjh svg{width:40px;flex:none;color:var(--gray-700)}.vf-sjh .vf-n{font-weight:400;color:var(--gray-600);letter-spacing:0;text-transform:none}',
'.aui-menu-item:has(.vf-tp){font-weight:600}.aui-menu-item:has(.vf-og){border-top-color:transparent!important;padding-top:6px!important;padding-bottom:6px!important}.vf-og{padding-left:14px!important;margin-left:6px;box-shadow:inset 1px 0 0 var(--gray-300);font-size:13px;color:var(--gray-600)}.aui-select-value .vf-og{box-shadow:none;margin-left:0}.aui-select-value .vf-tp{font-weight:400}',
'.vf-ttabs{padding:8px 0 0 52px;border-bottom:1px solid var(--gray-100)}.vf-ttabs .aui-tabs{border-bottom:0}.vf-gtabs{display:flex;gap:16px;padding:10px 0 12px}.vf-gt{all:unset;cursor:pointer;font-size:13px;color:var(--gray-600)}.vf-gt span{margin-left:4px;font-size:12px;color:var(--gray-500)}.vf-gt.on{color:var(--gray-900);font-weight:600;text-decoration:underline;text-underline-offset:6px}.vf-gt:hover{color:var(--gray-900)}.vf-gt:focus-visible{box-shadow:var(--focus-ring)}',
'.vf-og{padding-left:16px;color:var(--gray-700)}.vf-og.off{color:var(--gray-400)}.vf-ogp{display:none}.aui-select-value .vf-og{padding-left:0;color:inherit;gap:4px}.aui-select-value .vf-ogp{display:inline}.aui-menu-item[aria-disabled=true]{cursor:default}',
'.vf-ol{display:flex;align-items:center;gap:16px;width:100%}.vf-optn{margin-left:auto;color:var(--gray-600);font-size:12px}.aui-select-value .vf-optn{display:none}',
'.vf-tsel .aui-menu-item:not([aria-selected=true])::before,.pt-sel .aui-menu-item:not([aria-selected=true])::before{content:"";width:16px;flex:none}.vf-tsel .aui-menu-check,.pt-sel .aui-menu-check{flex:none;order:-1;width:16px!important;min-width:16px;height:16px;margin:0!important}.vf-tsel .aui-menu-item,.pt-sel .aui-menu-item{gap:12px!important}',
'.aui-msg-info{background:var(--blue-100)!important;color:var(--gray-900)!important;border-color:transparent!important;font-weight:400!important}.aui-msg-info .aui-icon{color:var(--blue-500)!important;fill:var(--blue-500)!important}.aui-msg-info b,.aui-msg-info strong{font-weight:400!important}',
'.vf-fbar{gap:16px 24px!important;align-items:flex-end!important;padding:16px 32px 20px!important}.vf-bsel{display:flex;flex-direction:column;gap:2px;min-width:0}.vf-blbl{font-size:12px;line-height:16px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--gray-600);padding-left:8px}.vf-bsel .vf-tsel{margin-left:0}.vf-bhint{font-size:13px;line-height:32px;color:var(--gray-600);padding-left:8px}.vf-bact{display:flex;align-items:center;gap:24px;height:24px;flex-basis:100%;padding-left:8px}.vf-bmore{width:auto!important;padding:0!important;border:0!important}.vf-fbar .vf-tsel .aui-menu{left:0!important;right:auto!important}',
'.pt-fbar .pt-sel .aui-control{height:32px!important;border:1px solid var(--gray-300)!important;background:var(--white)!important;padding:0 12px!important}.pt-fbar .pt-sel .aui-control:hover{background:var(--gray-100)!important}.pt-fbar .pt-sel .aui-control:focus-within,.pt-fbar .pt-sel .aui-control:has([aria-expanded=true]){box-shadow:var(--focus-ring)!important;background:var(--white)!important}.pt-fbar .pt-sel .aui-select-value{flex:1!important}.pt-fbar .pt-sel .aui-menu{left:0!important;right:auto!important}',
'.vf-bact2{display:flex;align-items:center;gap:8px;margin-left:auto;height:32px}.vf-bact2 .aui-button,.vf-bact2 button{margin:0}.vf-bact2>:last-child{margin-right:-8px}',
'.vf-lvh{padding-left:8px!important;min-height:40px}',
'.vf-hint{font-size:13px;line-height:18px;color:var(--gray-600)}',
'.vf-tsel{margin-left:auto;width:220px;text-transform:none;letter-spacing:0;font-weight:400}.vf-one{margin-left:auto;text-transform:none;letter-spacing:0;font-weight:400;font-size:13px;color:var(--gray-600)}.vf-sjh{min-height:40px}',
'.vf-tph{display:flex;align-items:center;gap:8px;margin:20px 0 0;padding:0 8px 4px 60px;font-size:14px;line-height:20px;font-weight:600;color:var(--gray-700)}.vf-dt{font-size:11px;font-weight:400;padding:0 6px;border-radius:8px;background:var(--gray-100);color:var(--gray-700)}',
'.pt-rt{gap:2px!important}.pt-rt b{font-size:14px!important;line-height:20px!important;font-weight:600!important}.pt-rt>span{font-size:13px!important;line-height:18px!important}.pt-r{min-height:64px!important}',
'.vf-sj .pt-r{border:0!important;border-bottom:1px solid var(--gray-100)!important}.vf-sj .pt-r:last-child,.vf-sj .pt-r:has(+.vf-tph){border-bottom:0!important}.vf-sj .vf-tph+.pt-r{padding-top:8px}',
'/* Type scale: page title 28 caps · card title 18/600 · caps label 12/600 · item 14/600 · control 14/400 · meta 13/400 */',
'.pt-h2{font-size:16px!important;line-height:22px!important;font-weight:600!important}.aui-header-title{font-size:22px!important;line-height:28px!important}.pt-grid{margin-top:40px!important}.pt-tile>span:last-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.vf-lbl,.pt-lbl{font-size:12px!important;line-height:16px!important;font-weight:600!important;letter-spacing:.06em!important;color:var(--gray-600)!important}',
'.vf-sjh{font-size:12px!important;line-height:16px!important;letter-spacing:.06em!important;color:var(--gray-900)}.vf-sjh .vf-n{font-size:13px}',
'.vf-st,.vf-more,.vf-more *{font-size:14px!important;color:var(--black)!important}.vf-ti{font-size:14px!important}',
'.vf-tsel .aui-control,.pt-sel .aui-control{min-height:32px!important;height:32px!important;padding:0 8px!important;gap:6px!important;border:1px solid transparent!important;background:transparent!important;box-shadow:none!important}',
'.vf-tsel .aui-control:hover,.pt-sel .aui-control:hover{background:var(--gray-bg)!important}',
'.vf-tsel .aui-control:focus-within,.pt-sel .aui-control:focus-within,.vf-tsel .aui-control:has([aria-expanded=true]),.pt-sel .aui-control:has([aria-expanded=true]){border-color:transparent!important;box-shadow:var(--focus-ring)!important;background:var(--white)!important}',
'.vf-tsel .aui-select-value,.pt-sel .aui-select-value{font-size:13px!important;flex:none!important}.vf-tsel .aui-control svg,.pt-sel .aui-control svg{width:14px;height:14px;color:var(--black);fill:var(--black)}.vf-tsel .aui-select-value,.pt-sel .aui-select-value{color:var(--black)!important}',
'.vf-tsel .aui-menu,.pt-sel .aui-menu{left:auto!important;right:0!important;min-width:100%;width:max-content;max-height:320px}.vf-tsel .aui-menu-item,.pt-sel .aui-menu-item{font-size:13px!important;min-height:36px!important;padding:0 12px!important;border-bottom-color:var(--gray-200)!important;gap:16px!important}.vf-tsel .aui-menu-item:hover,.pt-sel .aui-menu-item:hover{background:var(--gray-100)!important}.vf-tsel .aui-menu-item[aria-selected=true],.pt-sel .aui-menu-item[aria-selected=true]{background:var(--blue-100)!important}',
'.vf-tsel{width:auto!important;margin-left:auto}.pt-sel{width:auto!important}',
'.vf-sjh{padding-bottom:16px!important;padding-right:0!important;border-bottom-color:var(--gray-100)!important}.vf-sjh+.pt-r{margin-top:8px}',
'.vf-banner [class*="aui-inline"],.vf-banner [class*="aui-message"],.vf-banner>div{background:var(--blue-100)!important;border-color:transparent!important;color:var(--gray-900)!important}.vf-banner svg{color:var(--blue-500)!important;fill:var(--blue-500)!important}.vf-banner b,.vf-banner strong{font-weight:400!important;color:var(--gray-900)!important}.vf-banner *{color:var(--gray-900)}',
'.pt-detail .pt-rt>span,.pt-rt>span{font-size:13px!important;line-height:18px!important}',
'.pt-card>p{font-size:14px!important;line-height:22px!important}.aui-tab{font-size:14px!important}',
'.pt-th img.pt-thimg{object-fit:contain;background:#EEF0F0}.pt-big:has(.pt-bigimg){display:flex!important;flex-wrap:wrap;gap:16px}.pt-big:has(.pt-bigimg) figure{flex:0 1 auto;max-width:100%}.pt-big:has(.pt-bigimg) figure:not(:has(.pt-bigimg)){width:200px}.pt-big:has(.pt-bigimg) figure:not(:has(.pt-bigimg)) .pt-imgw{height:200px!important;background:var(--gray-100)!important}.pt-big .pt-imgw:has(.pt-bigimg){height:auto!important;background:none!important}.pt-big img.pt-bigimg{height:200px!important;width:auto!important;max-width:100%;object-fit:contain!important;display:block;background:#fff}.pt-big .pt-imgw{background:#EBEFEF}.pt-zoom{all:unset;display:block;width:100%;height:100%;cursor:zoom-in}.pt-zoom:focus-visible{box-shadow:var(--focus-ring)}.pt-th img.pt-thimg{object-fit:contain!important;object-position:center!important;background:#EBEFEF}.pt-lb{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;transition:background .2s}.pt-lb .pt-lbimg{width:100%;height:100%;object-fit:contain;display:block}.pt-lbtop{position:absolute;top:24px;left:24px;display:flex;align-items:center;gap:8px}.pt-lb .pt-lbb{background:var(--white);color:var(--black)}.pt-lb .pt-lbb:hover{background:var(--gray-100)}.pt-lbtag{background:var(--white);color:var(--gray-900);font-size:14px;line-height:20px;padding:10px 12px;max-width:50vw}.pt-lb .pt-lbprev,.pt-lb .pt-lbnext{position:absolute;top:50%;margin-top:-20px}.pt-lb .pt-lbprev{left:24px}.pt-lb .pt-lbnext{right:24px}.pt-lbs{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);display:flex;gap:8px;max-width:calc(100vw - 48px);overflow-x:auto}.pt-lbs button{all:unset;cursor:pointer;width:64px;height:64px;box-sizing:border-box;border:1px solid var(--gray-300);background:var(--white);flex:0 0 auto}.pt-lbs button.on{border:2px solid var(--black);box-shadow:0 0 0 2px var(--white)}.pt-lbs button:focus-visible{box-shadow:var(--focus-ring)}.pt-lbs img{width:100%;height:100%;object-fit:cover;display:block}',
'.vf-tpm .aui-select-value{flex:1!important;justify-content:flex-start!important;text-align:left!important}.vf-tpm .aui-menu{width:360px!important;min-width:360px!important;max-height:440px!important;left:auto!important;right:0!important;padding:0 0 8px!important}.vf-strow .pt-sel .aui-menu{left:auto!important;right:0!important;margin-top:4px}.vf-tpm .aui-menu-item{padding:0 16px 0 12px!important;gap:8px!important;min-height:36px!important;border:0!important;color:var(--black)!important;font-size:14px!important;font-weight:400!important}.vf-tpm .aui-menu-item{justify-content:flex-start!important}.vf-tpm .aui-menu-label{flex:1!important;min-width:0;text-align:left!important}.vf-tpm .vf-ol{white-space:normal!important}.vf-tpm .vf-ol{display:flex!important;align-items:center;width:100%;min-width:0;gap:12px;font-size:14px!important;box-shadow:none!important;margin:0!important}.vf-tpm .vf-optn{margin-left:auto;font-size:12px!important;font-weight:400!important;color:var(--gray-500)!important;letter-spacing:0!important;text-transform:none!important}.vf-tpm .aui-menu-item:first-child{border-bottom:1px solid var(--gray-200)!important}.vf-tpm .aui-menu-item:has(.vf-osj){min-height:44px!important;padding-top:8px!important;border-top:1px solid var(--gray-200)!important;cursor:pointer}.vf-tpm .aui-menu-item:has(.vf-osj)::before{display:block!important}.vf-tpm .aui-menu-item:first-child+.aui-menu-item:has(.vf-osj){border-top:0!important}.vf-tpm .vf-osj{font-size:14px!important;line-height:20px;font-weight:700!important;letter-spacing:.04em;text-transform:uppercase;color:var(--black)!important}.vf-tpm .vf-tp{padding-left:16px!important;font-weight:400!important;color:var(--black)!important}.vf-tpm .aui-menu-item:has(.vf-og){min-height:32px!important;padding-top:0!important;padding-bottom:0!important}.vf-tpm .vf-og{padding-left:32px!important;color:var(--gray-600)!important;font-weight:400!important}.vf-tpm .aui-menu-item:hover{background:var(--gray-100)!important}.vf-tpm .aui-menu:not(:has(.vf-osj)) .vf-tp{padding-left:0!important}.vf-tpm .aui-menu:not(:has(.vf-osj)) .vf-og{padding-left:16px!important}.vf-strow .pt-sel .aui-menu{background:var(--white)!important;padding:0 0 8px!important}.vf-strow .pt-sel .aui-menu-item{border:0!important;background:var(--white);min-height:36px!important;padding:0 16px 0 12px!important;font-size:14px!important}.vf-strow .pt-sel .aui-menu-item:first-child{border-bottom:1px solid var(--gray-200)!important}.vf-strow .pt-sel .aui-menu-item:hover{background:var(--gray-100)!important}.vf-strow .pt-sel .aui-menu-item[aria-selected=true]{background:var(--blue-100)!important}.vf-tpm .aui-menu-item[aria-selected=true]{background:var(--blue-100)!important}.vf-tpm .aui-menu-item[aria-selected=true] .vf-og{color:var(--black)!important}.vf-tpm .aui-select-value .vf-og,.vf-tpm .aui-select-value .vf-ol,.vf-tpm .aui-select-value .vf-tp{padding-left:0!important;gap:4px!important;color:var(--black)!important;display:inline!important}.vf-tpm .aui-select-value .vf-optn{display:none!important}.vf-tpm .aui-select-value .vf-ogp{display:inline!important;color:var(--gray-600)}.v2-leg{display:flex;gap:20px;margin:-8px 0 8px;font-size:13px;color:var(--gray-700)}.v2-leg span{display:inline-flex;align-items:center;gap:6px}.v2-leg i{width:10px;height:10px;border-radius:50%;display:inline-block}.v2-list .pt-ic{background:var(--blue-100)!important;color:var(--blue-700)!important}.v2-list .pt-ic.sel{background:var(--yellow-100)!important;color:var(--yellow-700)!important}.v2t-h{grid-template-columns:40px minmax(0,1fr) 120px 170px 24px!important}.v2t-var{font-size:13px;color:var(--gray-700);display:flex;gap:6px;align-items:center;white-space:nowrap}.v2t-var.none{color:var(--gray-500)}.v2t-var .cx-lnk{all:unset;cursor:pointer;color:var(--black);font-weight:600;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--gray-400)}.v2t-var .cx-lnk:hover{text-decoration-color:currentColor}.v2t-var .cx-lnk:focus-visible{box-shadow:var(--focus-ring)}',
'.c5-gh{display:flex;align-items:center;gap:8px;padding:8px 0;font-size:12px;line-height:16px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--gray-900)}.c5-gh .vf-clr1{margin-left:auto}.c5-gh2{margin-top:24px;padding-top:24px;border-top:1px solid var(--gray-200)}.c5-sec .vf-val{margin-left:auto;max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.c5-sp{width:16px;flex:none}.vf-ti.c5-ti{width:100%;box-sizing:border-box}.vf-ti.c5-ti[aria-current=true]{color:var(--black);font-weight:600;background:var(--gray-100)}.vf-ti.vf-d3{padding-left:84px}.c5-lv{padding-top:8px}.c5-hits{display:flex;flex-direction:column;margin-top:8px}.c5-panel .vf-srch{margin-bottom:8px}.c5-path{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:-8px 0 16px;font-size:14px;color:var(--gray-700)}.c5-k{font-size:13px;color:var(--gray-600);margin-right:4px}.c5-here{color:var(--black);font-weight:700}.c5-sep{color:var(--gray-400)}.c5-o{padding-left:12px;border-left:1px solid var(--gray-300);color:var(--black)}.c5-colh{display:grid;grid-template-columns:40px minmax(0,1fr) 120px 170px 24px;gap:16px;padding:24px 8px 0;font-size:12px;line-height:16px;color:var(--gray-600)}.c5-titles .pt-r .pt-rt>span,.c5-titles .pt-r .pt-th{display:none!important}.c5-titles .pt-r{min-height:48px!important;padding-top:8px!important;padding-bottom:8px!important}.c5-titles .pt-rt b{font-weight:500}.c5-cvr .vf-chv{transform:none!important}.c5-dr{position:fixed;top:64px;right:0;bottom:0;width:520px;max-width:100vw;background:#fff;box-shadow:-8px 0 24px rgba(10,13,18,.12);z-index:7;overflow:auto;padding:24px 32px 48px;box-sizing:border-box}.c5-drh{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}.c5-drh h3{margin:4px 0 0;font-size:20px;line-height:26px}.c5-dr .pt-r{grid-template-columns:minmax(0,1fr) auto 64px!important;gap:16px!important}.c5-dr .pt-r>.pt-ic{display:none}',
'.vf-srch:focus-within{border-color:var(--black)!important;box-shadow:none!important}.vf-panel .vf-sec{border-bottom:0!important;padding:16px 0 8px!important}.vf-panel .c5-gh2{border-top:0}',
'.c5-sh .vf-st{margin-right:auto}.c5-sh{cursor:pointer}.c5-sh .vf-tg{display:flex;color:var(--gray-700)}',
'.c5-t .v2t-h{grid-template-columns:40px minmax(0,1fr) 160px 88px!important}.c5-colh{grid-template-columns:40px minmax(0,1fr) 160px 88px!important}.c5-t .v2t-b{padding-right:24px!important}.c5-colh{padding-right:32px!important}.c5-t .v2t-b .pt-r{grid-template-columns:minmax(0,1fr) 160px 72px!important}',
'.sg-rules{display:flex;flex-wrap:wrap;gap:8px 24px;margin:-8px 0 24px;padding:0;list-style:none;font-size:14px;color:var(--gray-700)}.sg-rules li{display:flex;align-items:center;gap:8px}.sg-rules li::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--gray-500)}',
'.c5-note{margin:-12px 0 8px;font-size:14px;line-height:20px;color:var(--gray-600)}',
'@media (prefers-reduced-motion:reduce){.vf-chv{transition:none}}'].join(''); document.head.appendChild(st); } } catch (e) {}
try { if (!document.getElementById('lk-css')) { const st = document.createElement('style'); st.id = 'lk-css'; st.textContent = '.pt-lk{display:inline-flex;align-items:center;margin-left:6px;color:var(--gray-700);vertical-align:-1px}.pt-lk svg{flex:none}.pt-ic,.pt-ic.sel,.pt-ic.hard{background:var(--gray-100)!important;color:var(--gray-700)!important;box-shadow:none!important}.pt-r .pt-th{min-width:120px;justify-content:flex-end}.pt-r>.pt-th{margin-left:16px}'; document.head.appendChild(st); } } catch (e) {}
/* Real PDF images only where they match: Product on white, football boots. Everything else is a grey placeholder. */
const NOTFB = ['refl', 'wpd'];
const imgOk = k => k && (!CUR.cat || IMGSP[k] === 'any' || IMGSP[k] === CUR.cat) ? k : null;
const viewImg = v => imgOk(v.img || null); // real PDF images; blank when the photo shows another sport
/* Full-screen image viewer (adidas.com PDP pattern, ADMIN UI V3.1 controls).
   Background takes the photo's own edge colour, so the image has no visible left and right edges. */
const edgeColor = img => { try { const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 4, 4, 0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; return 'rgb(' + d[0] + ',' + d[1] + ',' + d[2] + ')'; } catch (e) { return '#EBEFEF'; } };
const Viewer = ({ list, start, close }) => {
  const [i, setI] = React.useState(start); const [bg, setBg] = React.useState('#EBEFEF'); const n = list.length; const go = k => setI((k + n) % n);
  React.useEffect(() => { const key = e => { if (e.key === 'Escape') close(); if (n > 1 && e.key === 'ArrowLeft') go(i - 1); if (n > 1 && e.key === 'ArrowRight') go(i + 1); }; document.addEventListener('keydown', key); return () => document.removeEventListener('keydown', key); }, [i]);
  const it = list[i];
  return h('div', { className: 'pt-lb', role: 'dialog', 'aria-modal': 'true', 'aria-label': it.cap, style: { background: bg } },
    h('img', { className: 'pt-lbimg', src: it.src.replace(/^img\//, 'img/hd/'), alt: it.cap, onLoad: e => setBg(edgeColor(e.target)) }),
    h('div', { className: 'pt-lbtop' }, h(A.IconButton, { icon: 'close', label: 'Close', className: 'pt-lbb', autoFocus: true, onClick: close }), h('span', { className: 'pt-lbtag' }, it.cap)),
    n > 1 ? h(F, null,
      h(A.IconButton, { icon: 'chevron-left', label: 'Previous image', className: 'pt-lbb pt-lbprev', onClick: () => go(i - 1) }),
      h(A.IconButton, { icon: 'chevron-right', label: 'Next image', className: 'pt-lbb pt-lbnext', onClick: () => go(i + 1) }),
      h('div', { className: 'pt-lbs' }, list.map((t, k) => h('button', { key: k, type: 'button', className: k === i ? 'on' : '', 'aria-label': 'Show image ' + (k + 1) + ': ' + t.cap, 'aria-current': k === i ? 'true' : undefined, onClick: () => go(k) }, h('img', { src: t.src, alt: '' }))))) : null);
};
const openLb = (src, cap, list) => { list = (list && list.length ? list : [{ src, cap }]); const start = Math.max(0, list.findIndex(x => x.src === src));
  const prev = document.activeElement; const d = document.createElement('div'); document.body.appendChild(d); document.body.style.overflow = 'hidden';
  const root = ReactDOM.createRoot(d); const close = () => { root.unmount(); d.remove(); document.body.style.overflow = ''; if (prev && prev.focus) prev.focus(); };
  root.render(h(Viewer, { list, start, close })); };
const pool = q => scopeRules(Object.assign({ pt: 'Footwear' }, q));
const missing = R.filter(r => r.type !== 'sel' && (!r.imgs.length || r.imgs.some(i => !i[0])));

/* ---------- small pieces ---------- */
const Ic = ({ r }) => r.type === 'sel' ? h('span', { className: 'pt-ic sel', title: 'Rule: picks products, talent or shots' }, h(A.Icon, { name: 'gear', size: 20 }))
  : isVid(r) ? h('span', { className: 'pt-ic', title: 'Video guideline · ' + stOf(r).join(' › ') }, VIDI(20))
  : h('span', { className: 'pt-ic', title: 'Creative guideline · ' + stOf(r).join(' › ') }, h(A.Icon, { name: stOf(r)[1] === 'Lighting' ? 'light' : SIC[stOf(r)[0]], size: 20 }));
const roleCls = r => r === 'Do' ? 'pt-role pt-do' : r === "Don't" ? 'pt-role pt-dont' : 'pt-role';
const VIDI = (z = 20) => h('svg', { width: z, height: z, viewBox: '0 0 32 32', fill: 'none', stroke: 'currentColor', strokeWidth: 1, 'aria-hidden': true }, h('rect', { x: 5.5, y: 8.5, width: 21, height: 15 }), h('path', { d: 'M13.5 12 L20 16 L13.5 20 Z', strokeLinejoin: 'round' }));
const isVid = r => !!(r && r.ct && r.ct.length && r.ct.every(c => c === 'vid'));
const Ph = ({ size = 20, vid }) => h('div', { className: 'pt-ph', role: 'img', 'aria-label': vid ? 'Video to add' : 'Image to add' }, vid ? VIDI(size) : h(A.Icon, { name: 'image', size }));
let CUR = {};
/* What each example photo shows (from the PDFs). With a sport picked, a photo of another sport is left blank: no image beats a wrong one. */
const IMGSP = { setup: 'any' };
['blt', 'bottom', 'castfb', 'combo', 'd1', 'd2', 'flt', 'laces', 'light', 'medial', 'onmodel', 'pdp', 'plp', 'shadow', 'top', 't2pdp'].forEach(k => IMGSP[k] = 'Football');
['refl', 'refl2'].forEach(k => IMGSP[k] = 'Running'); ['stysp'].forEach(k => IMGSP[k] = 'Basketball'); ['wp', 'cropad', 'bkinf', 'bkjr', 'bkkid', 'bootkid'].forEach(k => IMGSP[k] = 'Outdoor');
['plpinf', 'plpjr', 'plpkid', 'skdo', 'skdont', 'led', 'styor', 'kidom'].forEach(k => IMGSP[k] = 'Skateboarding'); IMGSP.stysw = 'Sportswear';
const imgsFor = r => r.imgs.map(([k, role]) => [imgOk(k) || '', role]); /* wrong-sport or missing photo → grey placeholder */
const Thumbs = ({ r }) => h('div', { className: 'pt-th' }, (r.imgs.length ? imgsFor(r) : [['', '']]).map(([k, role], i) => h('figure', { key: i }, k ? h(F, null, h('img', { src: IMG(k), alt: role, className: 'pt-thimg' }), h('span', { className: roleCls(role) }, role)) : h(Ph, { vid: isVid(r) }))));
const Row = ({ r, extra, go }) => h('button', { className: 'pt-r', onClick: () => go({ g: r.id, scr: 'detail', tab: 'overview' }) },
  h(Ic, { r }), h('span', { className: 'pt-rt' }, h('b', null, r.t, isLk(r) ? h(LkTag) : null), h('span', null, r.s, extra ? ' · ' : '', extra ? h('strong', null, extra) : null), VARN[r.id] && !CUR.aud && CUR.v !== 5 ? h('span', { className: 'c5-more' }, '+ ' + VARN[r.id]) : null, r.repl && r.local ? h('span', { className: 'vf-repl' }, r.local.join(', ') + ' version · replaces "' + r.repl + '"') : null),
  h('span', { className: 'vf-from' }, 'from ' + lvN(r)), h(Thumbs, { r }));
const Chips = ({ items, cur, onPick, multi, stat }) => h('div', { className: 'pt-chips' }, items.map(it => {
  const v = it.v || it, on = multi ? (cur || []).includes(v) : cur === v, st = stat ? stat(v) : null, off = st && st.off && !on;
  if (off) return null; /* options you can't pick are removed, not greyed */
  return h(A.Pill, { key: v, size: 'small', icon: it.icon || (on ? 'check' : undefined), selected: on, disabled: off || undefined, title: off ? v + ': ' + st.off : undefined, className: off ? 'pt-off' : undefined, onClick: () => { if (!off) onPick(v); } },
    v, st ? h('span', { className: 'pt-cnt' }, st.n) : null);
}));
const Tiles = ({ items }) => h('section', { className: 'pt-tiles' }, items.map(([icon, l, v, tip]) => h('div', { className: 'pt-tl', key: l },
  h('span', { className: 'pt-ic' }, icon === 'lock' ? LOCK(20) : h(A.Icon, { name: icon, size: 20 })),
  h('div', null, h('div', { className: 'pt-tl-l' }, l, tip ? h(Info, { tip }) : null), h('div', { className: 'pt-tl-v' }, v)))));
const Card = ({ title, tip, right, children }) => h('section', { className: 'pt-card' },
  h('div', { className: 'pt-head' }, h('h2', { className: 'pt-h2' }, title, tip ? h(Info, { tip }) : null), right || null), children);
/* One breadcrumb path for every page: All e-com › division › sport › pillar/partner › sales line › Image/Video › type › page. */
const pathCrumbs = (S, go, tail) => { const ct = S.ct && CTYPES.find(t => t.id === S.ct);
  return [{ label: 'All e-com', onClick: () => go({ scr: 'guides', pt: null, cat: null, ct: null, sl: null, pil: null, partner: null }) },
    S.pt && { label: S.pt, onClick: () => go({ scr: 'guides', cat: null, ct: null, sl: null, pil: null, partner: null }) },
    S.cat && { label: S.cat, onClick: () => go({ scr: 'level', ct: null, sl: null, pil: null, partner: null }) },
    S.partner && { label: S.partner }, S.pil && { label: S.pil }, S.sl && { label: S.sl },
    ct && { label: ct.med === 'Imagery' ? 'Image' : ct.med }, ct && { label: ct.n, onClick: tail ? () => go({ scr: S.cat ? 'level' : 'guides' }) : undefined }].concat(tail ? [{ label: tail }] : []).filter(Boolean); };
const detailCrumbs = (r, go) => { const pt = r.lvl === 'ftw' || r.lvl === 'fb' ? 'Footwear' : r.lvl === 'app' ? 'Apparel' : r.lvl === 'acc' ? 'Accessories' : (r.pts || [])[0];
  const sp = r.lvl === 'fb' ? 'Football' : ['sp', 'sl', 'partner', 'pil'].includes(r.lvl) ? r.sport : null;
  return [{ label: 'All e-com', onClick: () => go({ scr: 'guides', pt: null, cat: null, ct: null }) }, r.lvl !== 'ecom' && pt && { label: pt, onClick: () => go({ scr: 'guides', pt, cat: null, ct: null }) },
    sp && { label: sp, onClick: () => go({ scr: 'level', pt: pt || null, cat: sp, ct: null }) }, r.lvl === 'sl' && { label: r.sl }, r.lvl === 'partner' && { label: r.partner }, r.lvl === 'pil' && { label: r.pil }, { label: r.t }].filter(Boolean); };
const Top = ({ crumbs, meta }) => h('div', { className: 'pt-top' }, h(A.Breadcrumb, { items: crumbs.filter(c => c && c.label), maxItems: 99 }), meta ? h('div', { className: 'pt-meta' }, meta) : null);

/* ---------- app ---------- */
/* ---------- V5 · Christopher's side panel (Werkbank dashboard ideas, board N1 "Variant A") in the clean look ----------
   Data and resolution logic follow his board: one row per topic, the narrowest guideline wins, later in the order wins.
   Changes vs his board: nothing picked at the start, one panel style, "Comes from" said in words, real images where we have them. */
const CV = (() => {
  const L = a => a.map(x => typeof x === 'string' ? { label: x } : x);
  const CONTENT = [{ label: 'Product presentation', kids: [{ label: 'Photo', kids: L(['Standard', 'Flat', 'On model', 'In situ']) }, { label: 'Video', kids: L(['On model', '360']) }] }, { label: 'Campaign', kids: L(['Photo', 'Video']) }];
  const MARKET = [{ label: 'EU', kids: L(['Germany', 'France', 'UK', 'Spain', 'Italy']) }, { label: 'LAM', kids: L(['Brazil', 'Mexico', 'Argentina']) }, { label: 'NAM', kids: L(['US', 'Canada']) }, { label: 'EM', kids: L(['Turkey', 'India', 'South Africa']) }, { label: 'JP', kids: L(['Japan']) }, { label: 'KR', kids: L(['Korea']) }];
  const PROD = [{ label: 'Footwear', kids: [{ label: 'Boots', kids: L(['Firm-ground', 'Soft-ground', 'Artificial-ground']) }, { label: 'Shoes', kids: L(['Turf', 'Indoor', 'Running']) }, { label: 'Sandals', kids: L(['Slides']) }] },
    { label: 'Apparel', kids: [{ label: 'Tops', kids: L(['T-shirt', 'Jersey', 'Hoodie', 'Jacket']) }, { label: 'Bottoms', kids: L(['Shorts', 'Pants', 'Tights']) }] },
    { label: 'Accessories', kids: [{ label: 'Equipment', kids: L(['Balls', 'Gloves']) }, { label: 'Bags & socks', kids: L(['Bags', 'Socks']) }] }];
  const BIZ = [{ label: 'Performance', kids: [{ label: 'Football', kids: [{ label: 'Control', kids: L(['Predator']) }, { label: 'Speed', kids: L(['F50']) }, { label: 'Touch', kids: L(['Copa']) }, { label: 'Teamwear', kids: L(['Tiro']) }] },
    { label: 'Running', kids: [{ label: 'Race', kids: L(['Adizero']) }, { label: 'Everyday', kids: L(['Supernova']) }] }] },
    { label: 'Lifestyle', kids: [{ label: 'Sportswear', kids: [{ label: 'Classics', kids: L(['Samba', 'Gazelle']) }] }] },
    { label: 'Outdoor', kids: [{ label: 'Hiking', kids: [{ label: 'Trail', kids: L(['Terrex']) }] }] }];
  const TECH = ['Gore-Tex', 'Reflective', 'LED', 'Primeknit'];
  const TYPES = [['cg', 'Creative'], ['dc', 'Decision'], ['va', 'Validation']];
  const SUBJECTS = ['Foundation', 'Shot', 'Product', 'Outfit', 'Talent', 'Scene'];
  const T = (id, label, subj, grp, inc, when) => ({ id, label, subj, grp, inc, when });
  const TOPICS = [
    T('brand', 'Brand integrity', 'Foundation', 'cg', 'No competitor branding in frame'), T('setcons', 'Set consistency', 'Foundation', 'cg', 'One colour grade per set; same light and weather'), T('genai', 'GenAI behaviour', 'Foundation', 'cg', 'Product and talent 1:1 to references; no invented features, logos or text', 'genai'),
    T('comp', 'Composition', 'Shot', 'cg', 'Crop, placement, whitespace, camera angle, lens, focus'), T('light', 'Lighting', 'Shot', 'cg', 'Set-up, shadow, exposure, special light'), T('mood', 'Mood & aesthetic', 'Shot', 'cg', 'Attitude, colour and grade, moment'),
    T('post', 'Post-production', 'Shot', 'cg', 'Shadow and clean-up, colour fidelity, skin, compositing'), T('people', 'Additional people', 'Shot', 'cg', 'Count, arrangement, overlap'), T('motion', 'Motion and edit', 'Shot', 'cg', 'Camera move, speed, beats', 'video'),
    T('shot', 'Shot selection', 'Shot', 'dc', 'Required, optional and conditional views; detail count'), T('setrules', 'Set rules', 'Shot', 'dc', 'Same outfit, talent and scene across the set; shot limits'), T('outcheck', 'Output check', 'Shot', 'va', 'Scene matches the brief; no frames or white space'),
    T('treat', 'Product treatment', 'Product', 'cg', 'Closures, laces, fill, straps, trims'), T('fit', 'Fit and drape', 'Product', 'cg', 'True fit, wrinkles, symmetry'), T('brandvis', 'Branding visibility', 'Product', 'cg', 'Logo orientation; hero never covered'),
    T('feature', 'Feature demonstration', 'Product', 'cg', 'How a feature is shown: dial closure, sole flex, LED on'), T('accuracy', 'Product accuracy', 'Product', 'va', 'Brand mark, spelling, colour and silhouette match'),
    T('styling', 'Styling', 'Outfit', 'cg', 'Tuck, layering, hem, socks, garment state'), T('pair', 'Article pairing', 'Outfit', 'dc', 'Outfit slots, colour limits, mandatory companions'), T('multi', 'Multi-person pairing', 'Outfit', 'dc', 'Outfit rules across people'),
    T('pose', 'Pose', 'Talent', 'cg', 'Stance, arms and hands, product interaction, sport move'), T('movement', 'Movement', 'Talent', 'cg', 'One gesture then settle; tempo', 'video'), T('expr', 'Expression and gaze', 'Talent', 'cg', 'Expression, gaze, head and chin'),
    T('hair', 'Hair and make-up', 'Talent', 'cg', 'Hair, headwear, make-up, skin'), T('groom', 'Grooming and jewellery', 'Talent', 'cg', 'Body hair, nails, jewellery'), T('model', 'Talent selection', 'Talent', 'dc', 'Casting profile, count, exclusivity'), T('identity', 'Identity accuracy', 'Talent', 'va', 'Same person as the references; never beautified'),
    T('bg', 'Background and set', 'Scene', 'cg', 'Background tone, set, location, no readable signs'), T('props', 'Props', 'Scene', 'cg', 'Third-party props: allowed, handling, no text'), T('fx', 'Effects and weather', 'Scene', 'cg', 'Water drops, wind, weather'),
    T('scenesel', 'Scene selection', 'Scene', 'dc', 'Allowed scenes'), T('propsel', 'Prop selection', 'Scene', 'dc', 'Allowed third-party props')];
  /* Real images we have, per topic (prototype only). Others show an empty image slot. */
  const PIC = { comp: ['cropad', 'plpkid', 'plp'], light: ['setup', 'light', 'shadow'], post: ['shadow', 'medial'], shot: ['plp', 'pdp', 'd1'], treat: ['laces', 'top', 'skdo'], styling: ['stysp', 'stysw', 'styor'], model: ['castfb', 'onmodel', 'kidom'], feature: ['refl', 'wp', 'led'], pose: ['onmodel', 'kidom'], pair: ['stysp', 'combo'], brandvis: ['d2', 'top'], fx: ['wp'], movement: ['kidom'] };
  const g = (sum, imgs, x) => Object.assign({ sum, imgs }, x || {});
  const G = {
    ecom: { brand: g('No competitor branding in frame.', ['In frame', 'Avoid'], { locked: true }), setcons: g('One colour grade per set. Same light and weather. Warm and cool never mixed.', ['Grade', 'Light', 'Weather'], { locked: true }), genai: g('Product and talent 1:1 to references. No invented features, logos or text.', ['Reference', 'Result', 'Avoid'], { locked: true }),
      comp: g('Product centred, 10% margin, horizon at hip height.', ['Framing', 'Margin', 'Crop']), light: g('Soft daylight from top left. No hard shadows.', ['Set-up', 'Shadow', 'Result']), mood: g('Bright and energetic. Neutral colours, no filters.', ['Mood', 'Colour']),
      post: g('Clean shadows, true product colour, natural skin.', ['Shadow', 'Colour']), people: g('At most 2 additional people, never overlapping the hero product.', ['Count', 'Overlap']), motion: g('Slow camera moves, still background, nothing new revealed.', ['Camera move', 'Beat']),
      shot: g('Front, 3/4, side, back and one detail.', ['Front', '3/4', 'Detail']), setrules: g('Same outfit, talent and scene across the set.', ['Outfit', 'Talent', 'Scene']), outcheck: g('Scene matches the brief. No frames or white space.', ['Pass', 'Major']),
      treat: g('Closures done up, laces tucked in, straps flat.', ['Laces', 'Closures', 'Straps']), fit: g('True fit. No unwanted wrinkles, symmetric drape.', ['Fit', 'Wrinkles']), brandvis: g('Logo upright and readable. Hero never covered.', ['Logo', 'Hero']),
      feature: g('One feature per detail view, e.g. sole flex or dial closure.', ['Reflective', 'Water', 'LED on']), accuracy: g('Brand mark count and shape, spelling, colour and silhouette match the product.', ['Brand mark', 'Colour']),
      styling: g('Tuck and layer as in the styling guide. Clean hems, socks visible.', ['Sport', 'Sportswear', 'Originals']), pair: g('Pair with neutral basics. No competitor brands in shot.', ['Top + bottom', 'Shoes']), multi: g('Outfits of several people never clash in colour or brand.', ['Two people', 'Group']),
      pose: g('Relaxed, natural stance. Hands visible, no crossed arms.', ['Stance', 'Walking']), movement: g('One gesture, then settle. Calm breathing.', ['Gesture']), expr: g('Natural expression, gaze slightly off camera.', ['Expression', 'Gaze']),
      hair: g('Natural hair and make-up. Hair kept clear of the product.', ['Hair', 'Make-up']), groom: g('Minimal jewellery. Natural marks kept.', ['Nails', 'Jewellery']), model: g('Mixed casting. Natural hair and make-up.', ['Casting', 'Styling', 'Pose']), identity: g('Same person as the references. Skin tone and build kept.', ['Reference', 'Result']),
      bg: g('Seamless light grey, no readable signs.', ['Background', 'Avoid']), props: g('Third-party props only without text, never covering the hero.', ['Allowed', 'Avoid']), fx: g('No effects unless a narrower guideline asks for them.', ['Dry']), scenesel: g('Studio or approved outdoor locations only.', ['Studio', 'Street']), propsel: g('Allowed props: ball, bench, cones.', ['Ball', 'Bench', 'Cones']) },
    'biz:Football': { shot: g('Front packshot first, then 3/4, side and detail.', ['Front', '3/4', 'Side']), model: g('Athletic, player-like build. Mixed casting.', ['Casting', 'Styling', 'Pose']), comp: g('Product fills 80% of the frame. Ball allowed as a prop.', ['Framing', 'With ball', 'Crop']), pair: g('Boots with matching socks and shin guards from the same season.', ['Boots + socks', 'Full kit']) },
    'biz:Predator': { shot: g('Sole plate first (the hero feature), then front and 3/4.', ['Sole plate', 'Front', '3/4']), light: g('Hard spot from the side. Dark grey background allowed.', ['Set-up', 'Shadow', 'Result']), pose: g('Strike pose, weight on the standing leg.', ['Strike', 'Standing leg']), pair: g('Pair with Predator gloves when hands are in shot.', ['Boots + gloves', 'Full look']) },
    'biz:F50': { light: g('Daylight plus a rim light for the speed cage texture.', ['Set-up', 'Rim', 'Result']) },
    'prod:Firm-ground': { shot: g('Side first, then front, back and sole plate.', ['Side', 'Front', 'Sole plate']), comp: g('Boot tilted 15°, studs visible, on grass edge.', ['Tilt', 'Studs', 'Grass edge']) },
    'prod:Jersey': { shot: g('Front, back with name and number, crest detail.', ['Front', 'Back', 'Crest']), pose: g('Arms slightly away from the body, print visible.', ['Front pose', 'Back pose']), pair: g('Always with the shorts and socks of the same kit.', ['Full kit', 'Socks']) },
    'con:Kids': { pose: g('Playful, natural movement. No strike or tackle poses.', ['Play', 'Run']) },
    'tech:Gore-Tex': { light: g('Overcast and wet. Rain must be visible in the light.', ['Set-up', 'Rain']), fx: g('Rain must be visible. Water drops on the upper, puddle allowed.', ['Rain set', 'Drops']) },
    'tech:Reflective': { light: g('Add one dark shot with flash so the reflective parts light up.', ['Daylight', 'Flash', 'Result']) },
    'mkt:Japan': { model: g('Local casting where possible. Talent approved by the Japan market team.', ['Casting', 'Approval']) }
  };
  /* Topic icons: Christopher's line icons (24px, stroke). */
  const IP = { brand: 'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z', setcons: 'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5', genai: 'M12 3v4 M12 17v4 M3 12h4 M17 12h4 M6.5 6.5L9 9 M15 15l2.5 2.5 M17.5 6.5L15 9 M9 15l-2.5 2.5', comp: 'M4 4h16v16H4z M4 10h16 M4 14h16 M10 4v16 M14 4v16',
    light: 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M12 2v2 M12 20v2 M2 12h2 M20 12h2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M19.1 4.9l-1.4 1.4 M6.3 17.7l-1.4 1.4', mood: 'M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.5 0-.8-.5-1.2-.5-2 0-.8.7-1.5 1.5-1.5H17a4 4 0 0 0 4-4c0-5-4-9-9-9z', post: 'M4 20l10-10 M14 10l3-3 3 3-3 3z M6 4v3 M4.5 5.5h3', people: 'M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7z M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5 M16 4.5a3.5 3.5 0 0 1 0 6.5',
    motion: 'M3 6h12v12H3z M15 10l6-3v10l-6-3', shot: 'M3 7h4l2-2h6l2 2h4v12H3z M12 10a3 3 0 1 0 0 6a3 3 0 1 0 0-6z', setrules: 'M9 6h11 M9 12h11 M9 18h11 M4 6l1 1 2-2 M4 12l1 1 2-2 M4 18l1 1 2-2', outcheck: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z',
    treat: 'M3 17V9h4l2 3 4 1 6 2a2 2 0 0 1 2 2v1H3z', fit: 'M8 3L3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c0 2-1.8 3-4 3S8 5 8 3z', brandvis: 'M3 12V4h8l10 10-8 8z M7.5 7.5h.01', feature: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14z M21 21l-5-5 M11 8v6 M8 11h6', accuracy: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M8 12l3 3 5-6',
    styling: 'M10 5a2 2 0 1 1 2 2v1 M12 8L3 15h18z', pair: 'M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1 M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1', multi: 'M7 4a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M17 4a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M3 20v-5a4 4 0 0 1 8 0v5 M13 20v-5a4 4 0 0 1 8 0v5',
    pose: 'M12 3a2 2 0 1 0 0 4a2 2 0 1 0 0-4z M6 10l6-1 6 1 M12 9v6 M12 15l-3 6 M12 15l3 6', movement: 'M14 3a2 2 0 1 0 0 4a2 2 0 1 0 0-4z M6 12l3-3 4 1 2 3 3 1 M9 21l3-5-2-3', expr: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M8.5 14.5c1 1 2.2 1.5 3.5 1.5s2.5-.5 3.5-1.5 M9 9.5h.01 M15 9.5h.01', hair: 'M6 3.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M6 15.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z M8 7.5L20 18 M8 16.5L20 6',
    groom: 'M6 3h12l3 6-9 12L3 9z M3 9h18', model: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M4 21c.8-4 4-6 8-6s7.2 2 8 6', identity: 'M3 5h18v14H3z M8 9a2 2 0 1 0 0 4a2 2 0 1 0 0-4z M14 10h4 M14 14h4', bg: 'M3 4h18v16H3z M3 16l5-5 4 4 3-3 6 6',
    props: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7l4 3-1.5 4.5h-5L8 10z', fx: 'M7 15a4 4 0 0 1-.5-8A6 6 0 0 1 18 8a3.5 3.5 0 0 1 0 7z M8 18l-1 2 M12 18l-1 2 M16 18l-1 2', scenesel: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z M12 7.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z', propsel: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5L12 12l8-4.5 M12 12v9' };
  return { CONTENT, MARKET, PROD, BIZ, TECH, TYPES, SUBJECTS, TOPICS, PIC, G, IP };
})();
const CVS = { cProd: [], cBiz: [], cMkt: [], cSeason: null, cMethod: null, cContent: [], cTech: [], cGen: null, cAge: null, cFit: null, cTypes: [], cSubj: [], cOpen: {}, cQ: {}, cRow: {}, cFold: {}, cDraft: {} };
const cv = (S, k) => S[k] === undefined ? CVS[k] : S[k];
const TIcon = ({ t }) => h('span', { className: 'cv-ic cv-' + t.grp, title: { cg: 'Creative guideline', dc: 'Decision', va: 'Validation' }[t.grp] },
  h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: CV.IP[t.id] || '' })));
const UPARR = h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: 'M7 17L17 7 M9 7h8v8' }));

/* The scope chain: broad -> narrow, the later one wins. Market comes last. */
function cvChain(S) {
  const prod = cv(S, 'cProd'), biz = cv(S, 'cBiz'), tech = cv(S, 'cTech'), mkt = cv(S, 'cMkt');
  const ch = [{ id: 'ecom', label: 'All e-com', kind: 'root' }];
  if (prod[0]) ch.push({ id: 'prod:' + prod[0], label: prod[0], kind: 'division' });
  biz.forEach((b, i) => ch.push({ id: 'biz:' + b, label: b, kind: ['bu', 'sport', 'pillar', 'sl'][i] }));
  if (prod[1]) ch.push({ id: 'prod:' + prod[1], label: prod[1], kind: 'group' });
  if (prod[2]) ch.push({ id: 'prod:' + prod[2], label: prod[2], kind: 'type' });
  [cv(S, 'cGen'), cv(S, 'cAge'), cv(S, 'cFit')].filter(Boolean).forEach(c => ch.push({ id: 'con:' + c, label: c, kind: 'consumer' }));
  CV.TECH.filter(t => tech.includes(t)).forEach(t => ch.push({ id: 'tech:' + t, label: t, kind: 'tech' }));
  if (mkt.length) ch.push({ id: 'mkt:' + mkt[mkt.length - 1], label: mkt[mkt.length - 1], kind: 'market' });
  return ch;
}
/* One topic: which level's guideline wins here, which ones it overrules, and where it is locked. */
function cvResolve(S, t, chain) {
  let win = null, lockedAt = null; const beaten = [], steps = [];
  chain.forEach(c => {
    const gg = CV.G[c.id] && CV.G[c.id][t.id];
    if (!gg) { steps.push({ c, st: 'none' }); return; }
    if (lockedAt) { steps.push({ c, st: 'blocked' }); return; }
    if (win) { beaten.push(win.c.label); steps.forEach(s => { if (s.st === 'win') s.st = 'over'; }); }
    win = { c, g: gg }; steps.push({ c, st: 'win' });
    if (gg.locked) lockedAt = c;
  });
  const scope = chain.filter(c => c.kind !== 'market'), here = scope[scope.length - 1];
  const draft = !!cv(S, 'cDraft')[here.id + '|' + t.id] && !lockedAt;
  const st = lockedAt ? 'lock' : draft ? 'draft' : win.c.kind === 'market' ? 'mkt' : win.c.id === here.id ? 'own' : 'inh';
  return { t, win, beaten, steps, here, st, draft, locked: !!lockedAt };
}
const cvSrc = (x) => {
  const w = x.win.c.label, here = x.here.label;
  return {
    lock: ['Locked', w, 'Applies to everything below. No one can change it.'],
    own: ['Own', w, x.here.kind === 'root' ? 'The base guideline for all of e-com.' : 'Written for ' + here + '.'],
    inh: ['Inherited', w, 'No ' + here + ' version, so ' + w + ' applies.'],
    mkt: ['Market', w, 'Adapted for ' + w + '. Replaces the global one there.'],
    draft: ['Draft', here, 'Draft for ' + here + '. Not published yet.']
  }[x.st];
};
const SrcPill = ({ x, sub }) => {
  const [kind, label, tip] = cvSrc(x);
  const path = x.steps.filter(s => s.st !== 'none').map(s => s.c.label).join(' › ');
  return h('span', { className: 'cv-src' },
    h(A.Tooltip, { content: tip + (path ? ' Order: ' + path + '.' : ''), position: 'bottom' },
      h('span', { className: 'cv-pill cv-p-' + x.st, tabIndex: 0 }, x.st === 'lock' ? LOCK(14) : x.st === 'inh' ? UPARR : h('i', { 'aria-hidden': true }), h('span', null, label))),
    sub === false ? null : h('span', { className: 'cv-sub' }, kind === 'Own' ? (x.here.kind === 'root' ? 'Base guideline' : 'Own') : kind));
};

/* ---------- panel ---------- */
function CvTree({ tree, path, onSet, q }) {
  const flat = (ns, pre, out) => { ns.forEach(n => { const p = pre.concat([n.label]); out.push(p); if (n.kids) flat(n.kids, p, out); }); return out; };
  if (q) {
    const hits = flat(tree, [], []).filter(p => p[p.length - 1].toLowerCase().includes(q)).slice(0, 30);
    if (!hits.length) return h('div', { className: 'cv-none' }, 'No matches');
    return h('div', { role: 'list' }, hits.map(p => h('button', { key: p.join('/'), type: 'button', className: 'vf-ti cv-hit', 'aria-current': JSON.stringify(p) === JSON.stringify(path) ? 'true' : 'false', onClick: () => onSet(p) },
      h('span', null, p.slice(0, -1).map(x => h('span', { key: x, className: 'cv-hp' }, x + ' › ')), h('b', null, p[p.length - 1])))));
  }
  const rows = [];
  const walk = (ns, d) => ns.forEach(n => {
    const inPath = path[d] === n.label, sel = inPath && path.length === d + 1;
    rows.push(h('button', { key: d + n.label, type: 'button', className: 'vf-ti cv-d' + d + (sel ? ' cv-sel' : inPath ? ' cv-path' : ''), 'aria-pressed': sel, 'aria-expanded': n.kids ? inPath : undefined,
      onClick: () => onSet(sel ? path.slice(0, d) : path.slice(0, d).concat([n.label])) }, n.kids ? CHV(inPath) : h('span', { className: 'cv-sp' }), h('span', null, n.label)));
    if (inPath && n.kids) walk(n.kids, d + 1);
  });
  walk(tree, 0);
  return h('div', { role: 'tree' }, rows);
}
function CPanel({ S, set }) {
  const open = cv(S, 'cOpen'), Q = cv(S, 'cQ');
  const tog = k => set({ cOpen: Object.assign({}, open, { [k]: !open[k] }) });
  const last = (p, d) => p.length ? p[p.length - 1] : d;
  const many = (a) => !a.length ? 'All' : a.length > 2 ? a[0] + ' +' + (a.length - 1) : a.join(', ');
  const ctl = (k, label, value, clear, body, search) => {
    const isOpen = !!open[k], q = (Q[k] || '').trim().toLowerCase();
    return h('div', { key: k, className: 'cv-ctl' + (isOpen ? ' cv-open' : '') },
      h('button', { type: 'button', className: 'cv-row', 'aria-expanded': isOpen, onClick: () => tog(k) },
        h('span', { className: 'cv-rl' }, label), h('span', { className: 'cv-rv' + (value === 'All' ? '' : ' cv-set') }, value), CHV(isOpen)),
      isOpen ? h('div', { className: 'cv-body' },
        search ? h('div', { className: 'cv-sch' }, SRCH(Q[k] || '', 'Search ' + label.toLowerCase(), v => set({ cQ: Object.assign({}, Q, { [k]: v }) }), 'Search ' + label.toLowerCase())) : null,
        body(q),
        clear ? h('button', { type: 'button', className: 'vf-clr1 cv-clr', onClick: clear }, 'Clear') : null) : null);
  };
  const chipsOne = (k, vals) => q => h(VChips, { items: vals.filter(v => !q || v.toLowerCase().includes(q)), cur: cv(S, k), onPick: v => set({ [k]: cv(S, k) === v ? null : v }) });
  const chipsMany = (k, vals, lab) => q => h('div', { className: 'vf-chips' }, vals.filter(v => !q || (lab ? lab(v) : v).toLowerCase().includes(q)).map(v => {
    const cur = cv(S, k), on = cur.includes(v);
    return h('button', { key: v, type: 'button', className: 'vf-c' + (on ? ' vf-on' : ''), 'aria-pressed': on, onClick: () => set({ [k]: on ? cur.filter(x => x !== v) : cur.concat([v]) }) }, lab ? lab(v) : v);
  }));
  const tree = (k, data) => q => h(CvTree, { tree: data, path: cv(S, k), q, onSet: p => set({ [k]: p, cQ: Object.assign({}, Q, { [k]: '' }) }) });
  const prod = cv(S, 'cProd'), biz = cv(S, 'cBiz'), mkt = cv(S, 'cMkt'), con = cv(S, 'cContent'), tech = cv(S, 'cTech'), types = cv(S, 'cTypes'), subj = cv(S, 'cSubj');
  const cons = [cv(S, 'cGen'), cv(S, 'cAge'), cv(S, 'cFit')].filter(Boolean);
  const tyL = v => CV.TYPES.find(x => x[0] === v)[1];
  const filt = [
    ctl('types', 'Type', types.length ? types.map(tyL).join(', ') : 'All', types.length ? () => set({ cTypes: [] }) : null, chipsMany('cTypes', CV.TYPES.map(x => x[0]), tyL)),
    ctl('subj', 'Subject', many(subj), subj.length ? () => set({ cSubj: [] }) : null, chipsMany('cSubj', CV.SUBJECTS))];
  const scope = [
    ctl('prod', 'Product', last(prod, 'All'), prod.length ? () => set({ cProd: [] }) : null, tree('cProd', CV.PROD), true),
    ctl('biz', 'Business unit', last(biz, 'All'), biz.length ? () => set({ cBiz: [] }) : null, tree('cBiz', CV.BIZ), true),
    ctl('mkt', 'Market', last(mkt, 'All'), mkt.length ? () => set({ cMkt: [] }) : null, tree('cMkt', CV.MARKET), true),
    ctl('season', 'Season', cv(S, 'cSeason') || 'All', cv(S, 'cSeason') ? () => set({ cSeason: null }) : null, chipsOne('cSeason', ['SS27', 'FW27'])),
    ctl('cons', 'Consumer', cons.join(' · ') || 'All', cons.length ? () => set({ cGen: null, cAge: null, cFit: null }) : null, () => h(F, null,
      h('div', { className: 'vf-tm vf-sl' }, 'Gender'), h(VChips, { items: ['Women', 'Men', 'Unisex'], cur: cv(S, 'cGen'), onPick: v => set({ cGen: cv(S, 'cGen') === v ? null : v }) }),
      h('div', { className: 'vf-tm vf-sl' }, 'Age group'), h(VChips, { items: ['Adult', 'Teen', 'Junior', 'Kids', 'Infant'], cur: cv(S, 'cAge'), onPick: v => set({ cAge: cv(S, 'cAge') === v ? null : v }) }),
      h('div', { className: 'vf-tm vf-sl' }, 'Fit and wearer'), h(VChips, { items: ['Inclusive sizing', 'Maternity', 'Modesty', 'Adaptive'], cur: cv(S, 'cFit'), onPick: v => set({ cFit: cv(S, 'cFit') === v ? null : v }) }))),
    ctl('cont', 'Content', con.length ? con.slice(-2).join(' · ') : 'All', con.length ? () => set({ cContent: [] }) : null, tree('cContent', CV.CONTENT)),
    ctl('tech', 'Technology', many(tech), tech.length ? () => set({ cTech: [] }) : null, chipsMany('cTech', CV.TECH)),
    ctl('meth', 'Production', cv(S, 'cMethod') || 'All', cv(S, 'cMethod') ? () => set({ cMethod: null }) : null, chipsOne('cMethod', ['Studio shoot', 'GenAI', 'CGI/3D']))];
  const anyScope = prod.length || biz.length || mkt.length || cv(S, 'cSeason') || cons.length || con.length || tech.length || cv(S, 'cMethod');
  return h('aside', { className: 'pt-panel vf-panel cv-panel', 'aria-label': 'Narrow down guidelines' },
    h('div', { className: 'cv-gh' }, h('span', null, 'Filter'), h(Info, { tip: 'Hides guidelines by type or subject.' }), types.length || subj.length ? h('button', { type: 'button', className: 'vf-clr1', onClick: () => set({ cTypes: [], cSubj: [] }) }, 'Clear') : null), filt,
    h('div', { className: 'cv-gh cv-gh2' }, h('span', null, 'Scope'), h(Info, { tip: 'Changes which guideline applies and where it comes from. It never hides a topic.' }), anyScope ? h('button', { type: 'button', className: 'vf-clr1', onClick: () => set({ cProd: [], cBiz: [], cMkt: [], cSeason: null, cGen: null, cAge: null, cFit: null, cContent: [], cTech: [], cMethod: null }) }, 'Clear') : null), scope);
}

/* ---------- list ---------- */
function CList({ S, go, set }) {
  const chain = cvChain(S), rows0 = CV.TOPICS.map(t => cvResolve(S, t, chain));
  const con = cv(S, 'cContent'), meth = cv(S, 'cMethod'), types = cv(S, 'cTypes'), subj = cv(S, 'cSubj'), openR = cv(S, 'cRow'), fold = cv(S, 'cFold');
  const vis = rows0.filter(x => (x.t.when !== 'video' || con[1] === 'Video') && (x.t.when !== 'genai' || !meth || meth === 'GenAI') && (!types.length || types.includes(x.t.grp)) && (!subj.length || subj.includes(x.t.subj)));
  const scopeC = chain.filter(c => c.kind !== 'market'), here = scopeC[scopeC.length - 1];
  const mk = cv(S, 'cMkt'), country = mk.length ? mk[mk.length - 1] : null;
  const ORD = { cg: 0, dc: 1, va: 2 };
  const varsOf = t => [['biz:', 'sales line', ['Predator', 'F50', 'Copa', 'Tiro']], ['prod:', 'product type', ['Firm-ground', 'Jersey']]].map(([pre, by, xs]) => [by, xs.filter(x => CV.G[pre + x] && CV.G[pre + x][t.id] && !chain.some(c => c.id === pre + x))]).filter(x => x[1].length);
  const row = x => {
    const t = x.t, isOpen = !!openR[t.id], vs = varsOf(t), canCustom = !x.locked && x.st === 'inh';
    const tg = () => set({ cRow: Object.assign({}, openR, { [t.id]: !isOpen }) });
    return h('div', { key: t.id, className: 'cv-item' + (isOpen ? ' cv-item-open' : '') },
      h('div', { role: 'button', tabIndex: 0, className: 'v2t-h cv-h', 'aria-expanded': isOpen, onClick: tg, onKeyDown: e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tg(); } } },
        h(TIcon, { t }), h('span', { className: 'vf-tt' }, h('b', null, t.label), h('span', { className: 'pt-meta' }, t.inc)),
        h(SrcPill, { x }), h('span', { className: 'v2t-cv' }, CHV(isOpen))),
      isOpen ? h('div', { className: 'cv-b' },
        h('p', { className: 'cv-sum' }, x.win.g.sum),
        h('div', { className: 'cv-thumbs' }, x.win.g.imgs.map((n, i) => { const k = (CV.PIC[t.id] || [])[i]; return h('figure', { key: i }, k ? h('img', { src: IMG(k), alt: n, onClick: () => openLb(IMG(k), n, (CV.PIC[t.id] || []).map((k, j) => ({ src: IMG(k), cap: x.win.g.imgs[j] || '' }))) }) : h(Ph), h('figcaption', null, n)); })),
        x.beaten.length ? h('div', { className: 'cv-note' }, UPARR, 'Replaces ' + x.beaten.join(' and ') + ', which comes earlier in the order') : null,
        vs.length && !x.locked ? h('div', { className: 'cv-note' }, h(A.Icon, { name: 'list', size: 14 }), 'Varies by ' + vs.map(v => v[0] + ': ' + v[1].join(', ')).join(' · ')) : null,
        h('div', { className: 'cv-acts' },
          h(A.Button, { size: 'small', variant: 'secondary', iconRight: 'chevron-right', onClick: () => go({ scr: 'cdetail', cg: t.id, ctab: 'guide' }) }, 'View full guideline'),
          vs.length && !x.locked ? h(A.Button, { size: 'small', variant: 'tertiary', onClick: () => go({ scr: 'cdetail', cg: t.id, ctab: 'cmp' }) }, 'Compare variations') : null,
          canCustom ? h(A.Button, { size: 'small', variant: 'tertiary', iconLeft: 'pencil', onClick: () => set({ cDraft: Object.assign({}, cv(S, 'cDraft'), { [here.id + '|' + t.id]: true }) }) }, 'Customise for ' + here.label) : null)) : null);
  };
  const groups = CV.SUBJECTS.map(sj => [sj, vis.filter(x => x.t.subj === sj).sort((a, b) => ORD[a.t.grp] - ORD[b.t.grp])]).filter(g => g[1].length);
  const techWins = vis.filter(x => x.win.c.kind === 'tech' && !x.locked);
  const cnt = k => vis.filter(x => x.st === k).length;
  return h(Card, { title: 'Guidelines · ' + vis.length, tip: 'Every scope shows the same topics. Each topic shows the narrowest guideline that exists. Order, broad to narrow: All e-com, division, business unit, sport, pillar, sales line, product group, product type, consumer, technology, then market. The later one wins.' },
    h('div', { className: 'cv-scope' }, h('span', { className: 'cv-k' }, 'Showing'), chain.map((c, i) => h(F, { key: c.id }, i ? h('span', { className: 'cv-sep', 'aria-hidden': true }, '›') : null, h('span', { className: i === chain.length - 1 ? 'cv-here' : '' }, c.label)))),
    h('div', { className: 'cv-leg' },
      h('span', { className: 'cv-lg' }, h('span', { className: 'cv-k' }, 'Type'), CV.TYPES.map(([k, l]) => h('span', { key: k, className: 'cv-li' }, h('i', { className: 'cv-dot cv-' + k }), l))),
      h('span', { className: 'cv-lg' }, h('span', { className: 'cv-k' }, 'Comes from'), [['own', 'Own · ' + cnt('own')], ['inh', 'Inherited · ' + cnt('inh')], ['lock', 'Locked · ' + cnt('lock')]].concat(cnt('mkt') ? [['mkt', 'Market · ' + cnt('mkt')]] : []).map(([k, l]) => h('span', { key: k, className: 'cv-li' }, h('i', { className: 'cv-sw cv-p-' + k }), l)))),
    country && !CV.G['mkt:' + country] ? h('div', { className: 'cv-ban' }, h(A.InlineMessage, { type: 'info' }, 'No local guidelines for ' + country + '. Global guidelines apply.')) : null,
    cv(S, 'cSeason') === 'FW27' ? h('div', { className: 'cv-ban' }, h(A.InlineMessage, { type: 'info' }, 'FW27 starts as a copy of SS27. No FW27 changes yet.')) : null,
    techWins.length ? h('div', { className: 'cv-ban' }, h(A.InlineMessage, { type: 'warning' }, techWins[0].win.c.label + ' replaces ' + techWins.map(x => x.t.label).join(', ') + '. Technology comes late in the order, so it wins.')) : null,
    vis.length ? null : EmptyNote('No topics match these filters.'),
    h('div', { className: 'cv-colh' }, h('span'), h('span', null, 'Topic'), h('span', null, 'Comes from'), h('span')),
    groups.map(([sj, xs]) => {
      const shut = !!fold[sj];
      return h('section', { key: sj, className: 'v2-sec cv-sec' },
        h('button', { type: 'button', className: 'vf-sjh cv-gb', 'aria-expanded': !shut, onClick: () => set({ cFold: Object.assign({}, fold, { [sj]: !shut }) }) }, h('span', null, sj), h('span', { className: 'vf-n' }, xs.length), h('span', { className: 'cv-gch' }, CHV(!shut))),
        shut ? null : xs.map(row));
    }));
}

/* ---------- detail ---------- */
function CDetail({ S, go, set }) {
  const t = CV.TOPICS.find(x => x.id === S.cg) || CV.TOPICS[3], chain = cvChain(S), x = cvResolve(S, t, chain);
  const tab = S.ctab || 'guide';
  const pics = CV.PIC[t.id] || [];
  const covers = t.inc.split(/[;:]/).map(s => s.trim()).filter(Boolean);
  const stack = h(Card, { title: 'Where it comes from', tip: 'The levels in your scope, broad to narrow. The last guideline wins, unless a level above locks it.' },
    h('ol', { className: 'cv-stack' }, x.steps.map((s, i) => h('li', { key: s.c.id, className: 'cv-st cv-st-' + s.st },
      h('span', { className: 'cv-n' }, i + 1),
      h('span', { className: 'cv-stt' }, h('b', null, s.c.label), h('span', { className: 'pt-meta' }, { win: x.locked ? 'Locked here. Applies to everything below' : 'This guideline applies', over: 'Has one, replaced by a narrower level', none: 'No guideline for ' + t.label.toLowerCase(), blocked: 'Can\u2019t change it: locked above' }[s.st]))))),
    x.locked || x.st === 'own' ? null : h('div', { style: { marginTop: 16 } }, h(A.Button, { size: 'small', variant: 'secondary', iconLeft: 'pencil', onClick: () => set({ cDraft: Object.assign({}, cv(S, 'cDraft'), { [x.here.id + '|' + t.id]: true }) }) }, 'Customise for ' + x.here.label)));
  const guide = h('div', { className: 'cv-dgrid' },
    h('div', { className: 'cv-dcol' },
      h(Card, { title: 'Guideline' },
        h('p', { className: 'cv-lead' }, x.win.g.sum),
        h('div', { className: 'cv-refs' }, x.win.g.imgs.map((n, i) => h('figure', { key: i }, pics[i] ? h('img', { src: IMG(pics[i]), alt: n, onClick: () => openLb(IMG(pics[i]), n, pics.map((k, j) => ({ src: IMG(k), cap: x.win.g.imgs[j] || '' }))) }) : h(Ph, { size: 24 }), h('figcaption', null, n))))),
      h(Card, { title: 'What it covers' }, h('ul', { className: 'cv-cov' }, covers.map(c => h('li', { key: c }, c.charAt(0).toUpperCase() + c.slice(1)))))),
    h('div', { className: 'cv-dcol' }, stack,
      h(Card, { title: 'Details' }, h('dl', { className: 'cv-kv' }, [['Type', { cg: 'Creative guideline', dc: 'Decision', va: 'Validation' }[t.grp]], ['Subject', t.subj], ['Status', x.draft ? 'Draft' : 'Published'], ['Owner', x.win.c.kind === 'root' ? 'Brand e-com team' : x.win.c.label + ' digital owner']].map(([k, v]) => h(F, { key: k }, h('dt', null, k), h('dd', null, v)))))));
  /* Compare: the default and every variation that exists for this topic, side by side. */
  const dims = [['sl', 'Sales line', 'biz:', ['Predator', 'F50', 'Copa', 'Tiro']], ['pt', 'Product type', 'prod:', ['Firm-ground', 'Jersey']], ['tech', 'Technology', 'tech:', CV.TECH], ['age', 'Age group', 'con:', ['Kids']]];
  const dim = dims.find(d => d[0] === (S.cdim || 'sl'));
  const base = x.steps.filter(s => s.st !== 'none').slice(-1)[0];
  const vrows = dim[3].map(v => [v, CV.G[dim[2] + v] && CV.G[dim[2] + v][t.id]]);
  const cmp = h(Card, { title: 'Compare variations', right: h('div', { className: 'cv-dimsel' }, h(A.Select, { size: 'small', 'aria-label': 'Compare by', value: dim[0], onChange: v => set({ cdim: v }), options: dims.map(d => ({ value: d[0], label: 'By ' + d[1].toLowerCase() })) })) },
    x.locked ? h(A.InlineMessage, { type: 'info' }, 'Locked at ' + x.win.c.label + '. No variations are allowed.') :
    h('div', { className: 'cv-cmp', role: 'table' },
      h('div', { className: 'cv-cr cv-ch', role: 'row' }, h('span', { role: 'columnheader' }, dim[1]), h('span', { role: 'columnheader' }, 'Guideline'), h('span', { role: 'columnheader' }, 'Images')),
      h('div', { className: 'cv-cr cv-def', role: 'row' }, h('span', { role: 'rowheader' }, h('b', null, 'Default'), h('span', { className: 'pt-meta' }, 'from ' + base.c.label)), h('span', null, x.win.g.sum), h('span', { className: 'cv-mini' }, pics.slice(0, 3).map(k => h('img', { key: k, src: IMG(k), alt: '' })))),
      vrows.map(([v, gg]) => h('div', { key: v, className: 'cv-cr' + (gg ? '' : ' cv-cr-none'), role: 'row' }, h('span', { role: 'rowheader' }, h('b', null, v), gg ? h('span', { className: 'vx-tag' }, 'Replaces default') : null),
        h('span', null, gg ? gg.sum : 'Uses the default'), h('span', { className: 'cv-mini' }, gg ? gg.imgs.slice(0, 3).map((n, i) => h('span', { key: i, className: 'cv-mph', title: n }, h(A.Icon, { name: 'image', size: 16 }))) : null)))));
  return h(F, null,
    h('div', { className: 'cv-dhead' }, h(TIcon, { t }), h('div', { className: 'vf-tt' }, h('span', { className: 'pt-meta' }, t.subj + ' · ' + { cg: 'Creative guideline', dc: 'Decision', va: 'Validation' }[t.grp]), h('span', { className: 'cv-dsc' }, h(SrcPill, { x }), h('span', { className: 'pt-meta' }, cvSrc(x)[2])))),
    h(A.Tabs, { size: 'small', tabs: [{ label: 'Guideline', value: 'guide' }, { label: 'Compare variations', value: 'cmp' }], value: tab, onChange: v => set({ ctab: v }) }),
    tab === 'cmp' ? cmp : guide);
}
const CV_CSS = '.vf-fs{padding:8px 0 8px}.vf-fs .vf-srch{width:100%}.vf-fsr{display:flex;flex-direction:column;margin-top:8px}.vf-fsr .vf-op{width:100%}.cv-h .vf-tt{display:flex;flex-direction:column;gap:2px;min-width:0}.cv-h .vf-tt b{font-size:15px;line-height:20px;font-weight:600}.cv-gb{display:flex!important;align-items:center;gap:12px}.cv-gb .vf-n{margin-left:0}.vf-ti.cv-d0,.vf-ti.cv-d1,.vf-ti.cv-d2,.vf-ti.cv-d3{width:100%;box-sizing:border-box}.cv-dimsel{width:200px}.cv-dimsel .aui-field,.cv-dimsel .aui-select-trigger{width:100%;min-width:0;box-sizing:border-box}.cv-dhead .vf-tt{display:flex;flex-direction:column}' + '.cv-panel{padding-top:8px}.cv-gh{display:flex;align-items:center;gap:8px;padding:16px 0 8px;font-size:12px;line-height:16px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--gray-900)}.cv-gh .vf-clr1{margin-left:auto}.cv-gh2{margin-top:16px;border-top:1px solid var(--gray-200);padding-top:24px}'
 + '.cv-ctl{border-bottom:1px solid var(--gray-100)}.cv-row{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:8px;min-height:48px;padding:0 4px;cursor:pointer}.cv-row:hover{background:var(--gray-bg)}.cv-row:focus-visible{box-shadow:var(--focus-ring)}'
 + '.cv-rl{flex:1;font-size:15px;font-weight:600;color:var(--black)}.cv-rv{max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;color:var(--gray-600)}.cv-rv.cv-set{color:var(--blue-700);font-weight:600}'
 + '.cv-body{padding:0 0 16px}.cv-sch{padding:4px 0 8px}.cv-clr{display:block;margin-top:8px}.cv-none{padding:8px 12px;font-size:14px;color:var(--gray-600)}'
 + '.vf-ti.cv-d0{padding-left:4px}.vf-ti.cv-d1{padding-left:24px}.vf-ti.cv-d2{padding-left:44px}.vf-ti.cv-d3{padding-left:64px}.cv-sp{width:16px;flex:none}.vf-ti.cv-path{color:var(--black);font-weight:600}.vf-ti.cv-sel{background:var(--blue-100);color:var(--blue-900);font-weight:600;box-shadow:inset 2px 0 0 var(--blue-500)}.vf-ti.cv-hit{width:100%;padding-left:8px}.cv-hp{color:var(--gray-600)}'
 + '.cv-ic{flex:none;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--black)}.cv-ic.cv-cg,.cv-dot.cv-cg{background:var(--blue-100)}.cv-ic.cv-dc,.cv-dot.cv-dc{background:var(--yellow-100)}.cv-ic.cv-va,.cv-dot.cv-va{background:var(--green-100)}'
 + '.cv-dot{width:12px;height:12px;border-radius:50%;display:inline-block}.cv-dot.cv-cg{box-shadow:inset 0 0 0 1px var(--blue-300)}.cv-dot.cv-dc{box-shadow:inset 0 0 0 1px var(--yellow-700)}.cv-dot.cv-va{box-shadow:inset 0 0 0 1px var(--green-700)}'
 + '.cv-scope{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:14px;color:var(--gray-700);margin-top:-8px}.cv-here{color:var(--black);font-weight:700}.cv-sep{color:var(--gray-400)}.cv-k{font-size:13px;color:var(--gray-600);margin-right:4px}'
 + '.cv-leg{display:flex;flex-wrap:wrap;gap:8px 32px;margin:16px 0 8px;font-size:13px;color:var(--gray-700)}.cv-lg{display:flex;align-items:center;flex-wrap:wrap;gap:16px}.cv-li{display:inline-flex;align-items:center;gap:6px}.cv-sw{width:20px;height:12px;border-radius:12px;display:inline-block}'
 + '.cv-ban{margin:8px 0}.cv-colh{display:grid;grid-template-columns:40px minmax(0,1fr) 220px 24px;gap:16px;padding:24px 8px 8px;font-size:12px;line-height:16px;color:var(--gray-600)}'
 + '.v2t-h.cv-h{grid-template-columns:40px minmax(0,1fr) 220px 24px!important}.cv-item-open{background:var(--gray-bg)}.cv-item-open .v2t-h{border-bottom:0}'
 + '.cv-src{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0}.cv-sub{font-size:12px;line-height:16px;color:var(--gray-600)}'
 + '.cv-pill{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 10px;border-radius:24px;font-size:13px;font-weight:600;white-space:nowrap;max-width:100%;cursor:default}.cv-pill:focus-visible{box-shadow:var(--focus-ring);outline:0}.cv-pill i{width:8px;height:8px;border-radius:50%;background:currentColor;flex:none}'
 + '.cv-p-own{background:var(--blue-100);color:var(--blue-900)}.cv-p-inh{background:#fff;color:var(--gray-700);box-shadow:inset 0 0 0 1px var(--gray-300)}.cv-p-lock{background:var(--black);color:#fff}.cv-p-mkt{background:var(--green-100);color:var(--green-900)}.cv-p-draft{background:var(--yellow-100);color:var(--yellow-900)}'
 + '.cv-sw.cv-p-own{background:var(--blue-200)}.cv-sw.cv-p-lock{background:var(--black)}'
 + '.cv-b{padding:0 48px 24px 64px;border-bottom:1px solid var(--gray-100);display:flex;flex-direction:column;gap:16px}.cv-sum{margin:0;font-size:15px;line-height:22px;color:var(--gray-900)}'
 + '.cv-thumbs{display:flex;gap:12px;flex-wrap:wrap}.cv-thumbs figure,.cv-refs figure{margin:0;display:flex;flex-direction:column;gap:6px}.cv-thumbs img,.cv-thumbs .pt-ph{width:120px;height:120px;object-fit:cover;background:var(--gray-100);cursor:zoom-in}.cv-thumbs figcaption,.cv-refs figcaption{font-size:12px;color:var(--gray-600)}'
 + '.cv-note{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--gray-700)}.cv-acts{display:flex;gap:8px;flex-wrap:wrap}'
 + '.cv-gb{all:unset;box-sizing:border-box;width:100%;cursor:pointer;margin-top:32px}.cv-gb:focus-visible{box-shadow:var(--focus-ring)}.cv-gch{margin-left:auto;display:flex;color:var(--gray-700)}.cv-gch .vf-chv{transform:rotate(-90deg)}.cv-gch .vf-chv.vf-dn{transform:rotate(90deg)}'
 + '.cv-dhead{display:flex;align-items:center;gap:16px}.cv-dsc{display:flex;align-items:center;gap:12px;margin-top:6px}.cv-dsc .cv-src{flex-direction:row;align-items:center}.cv-dsc .cv-sub{display:none}'
 + '.cv-dgrid{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:32px;align-items:start}.cv-dcol{display:flex;flex-direction:column;gap:32px;min-width:0}.cv-lead{margin:0 0 24px;font-size:16px;line-height:24px}'
 + '.cv-refs{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px}.cv-refs img,.cv-refs .pt-ph{width:100%;aspect-ratio:1;object-fit:cover;background:var(--gray-100);cursor:zoom-in}.cv-cov{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px;font-size:15px;line-height:22px}'
 + '.cv-kv{display:grid;grid-template-columns:96px 1fr;gap:12px 16px;margin:0;font-size:14px}.cv-kv dt{color:var(--gray-600)}.cv-kv dd{margin:0}'
 + '.cv-stack{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}.cv-st{position:relative;display:flex;gap:12px;padding-bottom:20px}.cv-st:not(:last-child)::before{content:"";position:absolute;left:13px;top:28px;bottom:0;width:2px;background:var(--gray-200)}'
 + '.cv-n{flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;background:var(--gray-100);color:var(--gray-600)}.cv-st-win .cv-n{background:var(--black);color:#fff}.cv-st-over .cv-n{background:#fff;box-shadow:inset 0 0 0 1px var(--gray-400);color:var(--gray-700)}'
 + '.cv-stt{display:flex;flex-direction:column;gap:2px;padding-top:4px}.cv-st-none b,.cv-st-blocked b{color:var(--gray-600);font-weight:500}'
 + '.cv-cmp{display:flex;flex-direction:column}.cv-cr{display:grid;grid-template-columns:200px minmax(0,1fr) 220px;gap:16px;padding:16px 8px;border-bottom:1px solid var(--gray-100);align-items:start;font-size:14px;line-height:20px}.cv-cr>span:first-child{display:flex;flex-direction:column;gap:4px;align-items:flex-start}'
 + '.cv-ch{font-size:12px;color:var(--gray-600);padding-top:0}.cv-def{background:var(--gray-bg)}.cv-cr-none{color:var(--gray-600)}.cv-mini{display:flex;gap:8px}.cv-mini img,.cv-mph{width:64px;height:64px;object-fit:cover;background:var(--gray-100);display:flex;align-items:center;justify-content:center;color:var(--gray-500)}'
 + '@media (max-width:1250px){.cv-dgrid{grid-template-columns:1fr}.v2t-h.cv-h,.cv-colh{grid-template-columns:40px minmax(0,1fr) 180px 24px!important}}';

(() => { const st = document.createElement('style'); st.textContent = CV_CSS; document.head.appendChild(st); })();

/* V2 · side panel (Christopher's board N1, "Variant A"): his filters 1:1 in his order, in the V1 look.
   Filter: Type, Subject. Scope: Season, Market, Production, Content, Product, Business unit, Technology, Consumer.
   Values come from the guideline PDFs (same data and engine as V1). A value with no guidelines here is not shown. */
function CSec({ S, set, k, title, value, onClear, children }) {
  const open = !!(S.copen || {})[k];
  const tog = () => set({ copen: Object.assign({}, S.copen, { [k]: !open }) });
  return h('section', { className: 'vf-sec c5-sec' },
    h('div', { className: 'vf-sh c5-sh', onClick: tog },
      h('button', { type: 'button', className: 'vf-st', 'aria-expanded': open, onClick: e => { e.stopPropagation(); tog(); } }, title),
      open && onClear ? null : h('span', { className: 'vf-val' }, value || 'All'),
      onClear ? h('button', { type: 'button', className: 'vf-clr1', onClick: e => { e.stopPropagation(); onClear(); } }, 'Clear') : null,
      h('span', { className: 'vf-tg', 'aria-hidden': true }, CHV(open))),
    open ? h('div', { className: 'vf-body' }, children) : null);
}
function CPanel5({ S, go, set }) {
  const n = q => nIn(S, q);
  const has = (k, v) => S[k] === v || n({ [k]: v }) > 0;
  const chips = (k, vals) => h(VChips, { items: vals.filter(v => !DEP(k, v, S) && has(k, v)), cur: S[k], onPick: v => set({ [k]: S[k] === v ? null : v }) });
  const sub = t => h('div', { className: 'vf-tm vf-sl' }, t);
  const node = (key, label, d, on, open, kids, pick) => h('button', { key, type: 'button', className: 'vf-ti vf-d' + d + ' c5-ti' + (kids ? '' : ' c5-leaf'), 'aria-expanded': kids ? open : undefined, 'aria-current': on ? 'true' : 'false', onClick: pick }, kids ? CHV(open) : h('span', { className: 'c5-sp' }), h('span', null, label));
  const q = k => ((S.cq || {})[k] || '').trim().toLowerCase();
  const srch = (k, ph) => SRCH((S.cq || {})[k] || '', ph, v => set({ cq: Object.assign({}, S.cq, { [k]: v }) }), ph);
  const hits = (k, list) => list.filter(x => x[0].toLowerCase().includes(q(k))).slice(0, 12).map(x => h('button', { key: x[1] + x[0], type: 'button', className: 'vf-op', onClick: () => { x[2](); } }, h('span', { className: 'vf-ot' }, x[0]), h('span', { className: 'vf-os' }, x[1])));
  const clrQ = k => ({ cq: Object.assign({}, S.cq, { [k]: '' }) });

  /* Filter */
  const types = [['guide', 'Creative'], ['sel', 'Decision']].filter(([v]) => S.show === v || R.some(r => (v === 'sel') === (r.type === 'sel') && inScope(r, S) && fits(r, S)));
  const typeSec = h(CSec, { S, set, k: 'type', title: 'Type', value: S.show && S.show !== 'all' ? (S.show === 'sel' ? 'Decision' : 'Creative') : null, onClear: S.show && S.show !== 'all' ? () => set({ show: 'all' }) : null },
    h(VChips, { items: types.map(x => x[1]), cur: S.show === 'sel' ? 'Decision' : S.show === 'guide' ? 'Creative' : null, onPick: v => { const val = v === 'Decision' ? 'sel' : 'guide'; set({ show: S.show === val ? 'all' : val }); } }));
  const subjSec = h(CSec, { S, set, k: 'subj', title: 'Subject', value: S.subj, onClear: S.subj ? () => set({ subj: null, tpcBy: {} }) : null },
    h(VChips, { items: SUBJ.map(x => x[0]).filter(x => S.subj === x || nIn(S, { subj: x }) > 0), cur: S.subj, onPick: v => set({ subj: S.subj === v ? null : v, tpcBy: {} }) }));

  /* Scope */
  const season = h(CSec, { S, set, k: 'season', title: 'Season', value: S.season, onClear: S.season ? () => set({ season: null }) : null }, chips('season', ['SS27', 'FW26', 'Evergreen']));
  const market = h(MarketF, { S, set });
  const prodM = h(CSec, { S, set, k: 'made', title: 'Production', value: S.made, onClear: S.made ? () => set({ made: null }) : null }, chips('made', ['Studio shoot', 'GenAI', 'CGI/3D']));
  /* Content: Category › Format › Content type */
  const cts = ctFor(S.pt);
  const ctN = S.ct ? (cts.find(t => t.id === S.ct) || {}).n : null;
  const fmtOf = t => t.med === 'Video' ? 'Video' : 'Photo';
  const fmts = ['Photo', 'Video'].filter(f => cts.some(t => fmtOf(t) === f));
  const curF = S.ct ? fmtOf(cts.find(t => t.id === S.ct) || {}) : (S.cfmt || null);
  const content = h(CSec, { S, set, k: 'cont', title: 'Content', value: S.ct ? 'Product presentation › ' + curF + ' › ' + ctN : S.cfmt ? 'Product presentation › ' + S.cfmt : S.ccat ? 'Product presentation' : null, onClear: S.ct || S.cfmt || S.ccat ? () => go({ ct: null, cfmt: null, ccat: null, scr: S.cat ? 'level' : 'guides' }) : null },
    h('div', { className: 'vf-tree', role: 'tree' },
      node('pp', 'Product presentation', 0, !!S.ccat && !S.cfmt && !S.ct, !!S.ccat || !!S.ct, true, () => set(S.ccat || S.ct ? { ccat: null, cfmt: null, ct: null } : { ccat: true })),
      S.ccat || S.ct ? fmts.map(f => h(F, { key: f }, node('f' + f, f, 1, curF === f && !S.ct, curF === f, true, () => go(curF === f ? { cfmt: null, ct: null, ccat: true, scr: S.cat ? 'level' : 'guides' } : { cfmt: f, ct: null, ccat: true, med: f === 'Video' ? 'Video' : 'Image', scr: S.cat ? 'level' : 'guides' })),
        curF === f ? cts.filter(t => fmtOf(t) === f && (S.ct === t.id || n({ ct: t.id }) > 0)).map(t => node('t' + t.id, t.n, 2, S.ct === t.id, false, false, () => go(S.ct === t.id ? { ct: null, scr: S.cat ? 'level' : 'guides' } : { ct: t.id, cfmt: f, ccat: true, med: t.med === 'Video' ? 'Video' : 'Image', scr: S.cat ? 'level' : 'guides' }))) : null)) : null), h('div', { className: 'vf-ti vf-d0 c5-ti c5-leaf c5-off', title: 'No campaign guidelines in the library yet' }, h('span', null, 'Campaign'), h('span', { className: 'c5-soon' }, 'No guidelines yet')));
  /* Product: Division › Product group › Product type */
  const pickPt = (pt, ex) => { const keepC = S.cat && CATS[pt].includes(S.cat), keepT = S.ct && ctFor(pt).some(t => t.id === S.ct); go(Object.assign(S.pt === pt && !ex ? { pt: null, pgrp: null, pcat: null, scr: S.cat ? 'level' : 'guides' } : { pt, pgrp: null, pcat: null, cat: keepC ? S.cat : null, ct: keepC && keepT ? S.ct : null, scr: keepC ? 'level' : 'guides' }, ex || {})); };
  const pIdx = [].concat(...PTYPES.map(p => [[p.v, 'Division', () => pickPt(p.v, clrQ('prod'))]].concat(
    PGROUPS[p.v] ? Object.keys(PGROUPS[p.v]).flatMap(g => [[g, p.v, () => go(Object.assign({ pt: p.v, pgrp: g, pcat: null }, clrQ('prod')))]].concat(PGROUPS[p.v][g].map(t => [t, p.v + ' › ' + g, () => go(Object.assign({ pt: p.v, pgrp: g, pcat: t }, clrQ('prod')))]))) : PCATS[p.v].map(t => [t, p.v, () => go(Object.assign({ pt: p.v, pcat: t }, clrQ('prod')))]))));
  const product = h(CSec, { S, set, k: 'prod', title: 'Product', value: [S.pt, S.pgrp, S.pcat].filter(Boolean).slice(-1)[0], onClear: S.pt ? () => go({ pt: null, pgrp: null, pcat: null, scr: S.cat ? 'level' : 'guides' }) : null },
    srch('prod', 'Search product'),
    q('prod') ? h('div', { className: 'c5-hits' }, hits('prod', pIdx)) :
    h('div', { className: 'vf-tree', role: 'tree' }, PTYPES.map(p => p.v).map(pt => h(F, { key: pt }, node(pt, pt, 0, S.pt === pt && !S.pgrp && !S.pcat, S.pt === pt, true, () => pickPt(pt)),
      S.pt === pt ? (PGROUPS[pt] ? Object.keys(PGROUPS[pt]).map(g => h(F, { key: g }, node('g' + g, g, 1, S.pgrp === g && !S.pcat, S.pgrp === g, true, () => set({ pgrp: S.pgrp === g ? null : g, pcat: null })),
        S.pgrp === g ? PGROUPS[pt][g].map(t => node('t' + t, t, 2, S.pcat === t, false, false, () => set({ pcat: S.pcat === t ? null : t }))) : null))
        : PCATS[pt].map(t => node('t' + t, t, 1, S.pcat === t, false, false, () => set({ pcat: S.pcat === t ? null : t })))) : null))));
  /* Business unit: Business unit › Sport › Pillar › Sales line */
  const sportPick = (c, ex) => go(Object.assign(S.cat === c && !ex ? { cat: null, pil: null, sl: null, partner: null, scr: 'guides' } : { cat: c, pil: null, sl: null, partner: null, scr: 'level' }, ex || {}));
  const bus = BUS.map(([b, ss]) => [b, ss.filter(x => (S.pt ? (CATS[S.pt] || SPORTS) : SPORTS).includes(x))]).filter(x => x[1].length);
  const bIdx = [].concat(...bus.map(([b, ss]) => ss.flatMap(c => [[c, b === c ? 'Business unit' : b, () => sportPick(c, clrQ('biz'))]].concat((PILLARS[c] || []).map(x => [x, c + ' · Pillar', () => go(Object.assign({ cat: c, pil: x, sl: null, scr: 'level' }, clrQ('biz')))]), (SLINES[c] || []).map(x => [x, c + ' · Sales line', () => go(Object.assign({ cat: c, sl: x, scr: 'level' }, clrQ('biz')))])))));
  const kids = (c, d) => S.cat === c ? h(F, null,
    PARTNERS[c] ? h(F, null, h('div', { className: 'vf-tm c5-lv vf-d' + d }, 'Partner'), PARTNERS[c].map(x => node('r' + x, x, d, S.partner === x, false, false, () => set({ partner: S.partner === x ? null : x })))) : null,
    PILLARS[c] ? h(F, null, h('div', { className: 'vf-tm c5-lv vf-d' + d }, 'Pillar'), PILLARS[c].map(x => node('p' + x, x, d, S.pil === x, false, false, () => set({ pil: S.pil === x ? null : x })))) : null,
    SLINES[c] ? h(F, null, h('div', { className: 'vf-tm c5-lv vf-d' + d }, 'Sales line'), SLINES[c].map(x => node('s' + x, x, d, S.sl === x, false, false, () => set({ sl: S.sl === x ? null : x })))) : null) : null;
  const business = h(CSec, { S, set, k: 'biz', title: 'Business unit', value: [S.cat, S.partner, S.pil, S.sl].filter(Boolean).slice(-1)[0], onClear: S.cat ? () => go({ cat: null, pil: null, sl: null, partner: null, scr: 'guides' }) : null },
    srch('biz', 'Search business unit'),
    q('biz') ? h('div', { className: 'c5-hits' }, hits('biz', bIdx)) :
    h('div', { className: 'vf-tree', role: 'tree' }, bus.map(([b, ss]) => {
      if (ss.length === 1 && ss[0] === b) return h(F, { key: b }, node(b, b, 0, S.cat === b, S.cat === b && !!(PILLARS[b] || SLINES[b] || PARTNERS[b]), !!(PILLARS[b] || SLINES[b] || PARTNERS[b]), () => sportPick(b)), kids(b, 1));
      const openB = ss.includes(S.cat) || (S.c5bu || {})[b];
      return h(F, { key: b }, node(b, b, 0, false, !!openB, true, () => set({ c5bu: Object.assign({}, S.c5bu, { [b]: !openB }) })),
        openB ? ss.map(c => h(F, { key: c }, node(c, c, 1, S.cat === c, S.cat === c && !!(PILLARS[c] || SLINES[c] || PARTNERS[c]), !!(PILLARS[c] || SLINES[c] || PARTNERS[c]), () => sportPick(c)), kids(c, 2))) : null);
    })));
  const dyn = S.cat ? [['partner', 'Partner', PARTNERS[S.cat]], ['pil', 'Pillar', PILLARS[S.cat]], ['sl', 'Sales line', SLINES[S.cat]]].filter(x => x[2]).map(([k, t, vals]) =>
    h(CSec, { key: k, S, set, k: 'dyn' + k, title: t, value: S[k], onClear: S[k] ? () => set({ [k]: null }) : null }, h(VChips, { items: vals, cur: S[k], max: 6, open: (S.exp || {})[k], onMore: () => set({ exp: Object.assign({}, S.exp, { [k]: !(S.exp || {})[k] }) }), onPick: v => set({ [k]: S[k] === v ? null : v }) }))) : null;
  const tech = h(CSec, { S, set, k: 'feat', title: 'Technology', value: S.feat, onClear: S.feat ? () => set({ feat: null }) : null }, chips('feat', TECH));
  const cons = h(CSec, { S, set, k: 'cons', title: 'Consumer', value: [S.gen, S.aud, S.wear].filter(Boolean).join(' · '), onClear: S.gen || S.aud || S.wear ? () => set({ gen: null, aud: null, wear: null }) : null },
    sub('Gender'), chips('gen', ['Women', 'Men', 'Unisex']), sub('Age group'), chips('aud', ['Adult', 'Teen', 'Junior', 'Kids', 'Infant']), sub('Fit and wearer'), chips('wear', ['Inclusive sizing', 'Maternity', 'Modesty', 'Adaptive']));
  const anyF = (S.show && S.show !== 'all') || S.subj;
  const anyS = S.season || (S.mkts || []).length || S.made || S.ct || S.cfmt || S.ccat || S.pt || S.cat || S.feat || S.gen || S.aud || S.wear;
  return h('aside', { className: 'pt-panel vf-panel c5-panel', 'aria-label': 'Narrow down guidelines' },
    h('div', { className: 'c5-gh' }, h('span', null, 'Scope'), h(Info, { tip: 'Sets where guidelines come from: what applies to this product, sport, market and consumer.' }), anyS ? h('button', { type: 'button', className: 'vf-clr1', onClick: () => go(Object.assign({}, RESET, { closed: S.closed, copen: S.copen, show: S.show, subj: S.subj, pt: null, cat: null, ct: null, cfmt: null, ccat: null, pil: null, sl: null, pgrp: null, pcat: null, chan: null, gen: null, wear: null, scr: 'guides' })) }, 'Clear') : null),
    season, market, prodM, content, product, business, tech, cons); /* Christopher's order: Season, Market, Production, Content, Product, Business unit, Technology, Consumer */
}

function App() {
  const hash = location.hash.slice(1);
  const FIXED = +window.PT_VARIANT || 0;
  const test = FIXED > 0 || /^test-v[123]$/.test(hash);
  const init = { v: FIXED || (/v[123]$/.test(hash) ? +hash.slice(-1) : 1), scr: MODE === 'test' ? 'guides' : 'home', pt: null, cat: null, ct: null, view: null, g: null, q: '', show: 'all', more: false, mkts: [], grp: null, gen: null, fit: null, wear: null, who: null, med: 'Image', closed: {}, sq: '', addOpen: false, aq: '', tier: null, aud: null, mkt: 'All markets', topic: null, div: null, season: null, made: null, feat: null, pcat: null, sl: null, dtype: null, tab: 'overview', rq: { pt: 'Footwear', cat: 'Football', ct: 'pow', view: 'pdp', tier: 'Tier 3', mkt: 'All markets' } };
  if (FIXED === 5) init.closed = { mkt: true };
  const [S, setS] = useState(init);
  CUR = S;
  const hist = useRef([]);
  const [brief, setBrief] = useState(false);
  const [proto, setProto] = useState(false);
  const go = p => { hist.current.push(S); setS(clean(Object.assign({}, S, p, { note: null }), null)); window.scrollTo(0, 0); };
  window.__ptGo = go; /* test hook */
  const set = p => setS(clean(Object.assign({}, S, p), S));
  const back = () => { const p = hist.current.pop(); if (p) setS(p); };
  const onG = ['guides', 'level', 'shot', 'detail', 'topic', 'shotov', 'cdetail'].includes(S.scr);
  /* Each screen gets its own URL so Maze can track click paths. Only on the hosted build (window.PT_URLS). */
  React.useEffect(() => {
    if (!window.PT_URLS) return;
    const slug = x => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const key = [S.scr, S.scr === 'detail' ? S.g : S.scr === 'cdetail' ? S.cg : '', slug(S.pt), slug(S.cat), S.ct || '', S.scr === 'shot' ? S.view : ''].filter(Boolean).join('/');
    try { history.replaceState(null, '', location.pathname + '?s=' + key); } catch (e) {}
  }, [S.scr, S.pt, S.cat, S.ct, S.view, S.g, S.cg]);

  const nav = MODE === 'test'
    ? [{ title: 'Library', items: [{ label: 'Guidelines', value: 'guides', icon: 'list' }] }]
    : [{ title: 'Library', items: [{ label: 'Home', value: 'home', icon: 'grid' }, { label: 'Guidelines', value: 'guides', icon: 'list' }, { label: 'Library health', value: 'health', icon: 'stats' }] },
       { title: 'Work', items: [{ label: 'Test a request', value: 'test', icon: 'search' }, { label: 'Versions', value: 'versions', icon: 'history' }] }];
  const r = R.find(x => x.id === S.g);
  const ct = S.ct && CTYPES.find(t => t.id === S.ct);
  const v = S.view && VIEWS.find(x => x.id === S.view);
  const title = { home: 'Home', guides: S.pt || 'Guidelines', level: (S.cat || '') + (ct ? ' · ' + ctl(ct) : ''), shot: (S.cat || '') + ' · ' + (v ? v.n : ''), detail: r ? r.t : '', topic: S.tpn || '', cdetail: (CV.TOPICS.find(x => x.id === S.cg) || {}).label || '', search: 'Search', add: 'Add guidelines', health: 'Library health', test: 'Test a request', versions: 'Versions' }[S.scr];
  const badge = S.scr === 'detail' && r ? h(F, null, h(A.Badge, { size: 'small', type: 'neutral' }, TYPE[r.type]), isLk(r) ? h(LkTag) : null) : null;
  const canBack = hist.current.length > 0 && !['home', 'health', 'test', 'versions'].includes(S.scr);

  return h('div', { className: 'pt-app' },
    h('div', { className: 'pt-side' }, h(A.SideMenuNav, { sections: nav, current: onG ? 'guides' : S.scr, collapsed: onG || S.scr === 'search' || S.scr === 'add', onCollapse: () => {}, user: { name: 'Digital owner' }, onNavigate: x => { hist.current = []; setS(Object.assign({}, S, { scr: x, cat: null, ct: null })); } })),
    h('div', { className: 'pt-main' },
      h('div', { className: 'pt-hdr' }, h(A.Header, { title, badge, onBack: canBack ? back : null, backLabel: 'Back',
        actions: h(F, null, S.mkts ? h(GSearch, { S, go, set }) : h('div', { style: { width: 400 } }, h(A.Search, { key: S.scr + S.q, defaultValue: S.q, placeholder: 'Search guidelines, e.g. laces, technology', 'aria-label': 'Search guidelines', size: 'small', fullWidth: true, onSubmit: q => go({ q, scr: 'search' }) })),
          S.scr === 'add' ? null : h(A.Button, { iconLeft: 'plus', size: 'small', onClick: () => go({ scr: 'add' }) }, 'Add guidelines')) })),
      onG && S.v === 2 ? h(FilterBar, { S, go, set }) : null,
      onG && S.v === 3 ? h(TabsBar, { S, go, set }) : null,
      h('div', { className: 'pt-row' },
        onG && S.v === 1 ? h(TreePanel, { S, go, set }) : null,
        onG && S.v === 4 ? h(NestPanel, { S, go, set }) : null,
        onG && S.v === 5 ? h(CPanel5, { S, go, set }) : null,
        h('main', { className: 'pt-body' }, h(Screen, { S, go, set, openBrief: () => setBrief(true) })))),
    test ? null : h('div', { className: 'pt-proto' },
      proto ? h('div', { className: 'pt-proto-panel', role: 'dialog', 'aria-label': 'Prototype settings' }, h('h3', null, 'Prototype settings'),
        h('div', { className: 'pt-meta' }, 'Navigation variant'),
        h(Chips, { items: ['V1 Tree + chips', 'V2 Filter bar', 'V3 Tabs'], cur: ['V1 Tree + chips', 'V2 Filter bar', 'V3 Tabs'][S.v - 1], onPick: x => set({ v: +x[1] }) })) : null,
      h('button', { type: 'button', 'aria-label': 'Prototype settings', 'aria-expanded': proto, onClick: () => setProto(!proto) }, h(A.Icon, { name: proto ? 'close' : 'filter', size: 20 }))),
    h(A.Modal, { open: brief, onClose: () => setBrief(false), title: 'Brief for Luma', size: 'large' }, brief ? h(Brief, { q: S.scr === 'test' ? S.rq : S }) : null));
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
const CHV = open => h('svg', { className: 'vf-chv' + (open ? ' vf-dn' : ''), width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, 'aria-hidden': true }, h('path', { d: 'M9 6l6 6-6 6' }));
const SRCH = (value, ph, onChange, label) => h('label', { className: 'vf-srch' }, h(A.Icon, { name: 'search', size: 16 }), h('input', { value, placeholder: ph, 'aria-label': label || ph, onChange: e => onChange(e.target.value) }));
const nIn = (S, patch) => { const Q = Object.assign({}, S, QUIET && !('subj' in patch) ? { subj: null } : null, patch); return scopeRules(Q).filter(r => fits(r, Q)).length; }; /* quiet: left counts ignore Show only */
function VChips({ items, cur, onPick, n, tag, max, open, onMore }) {
  const lim = max && !open && items.length > max ? max - 1 : items.length;
  const vis = items.filter((v, i) => i < lim || (Array.isArray(cur) ? cur.includes(v) : cur === v));
  const hidden = items.length - vis.length;
  return h('div', { className: 'vf-chips' }, vis.map(v => {
    const on = Array.isArray(cur) ? cur.includes(v) : cur === v;
    return h('button', { key: v, type: 'button', className: 'vf-c' + (on ? ' vf-on' : ''), 'aria-pressed': on, onClick: () => onPick(v) },
      on ? h(A.Icon, { name: 'check', size: 14 }) : null, h('span', null, v), tag && tag[v] ? h('span', { className: 'vf-tag' }, tag[v]) : null, n ? h('span', { className: 'vf-n' }, n(v)) : null);
  }), hidden > 0 ? h('button', { type: 'button', className: 'vf-c vf-moreC', onClick: onMore }, '+' + hidden + ' more') : open && max && items.length > max ? h('button', { type: 'button', className: 'vf-c vf-moreC', onClick: onMore }, 'Show less') : null);
}
function Sec({ S, set, k, title, value, tip, onClear, children }) {
  const open = !S.closed[k];
  const tog = () => set({ closed: Object.assign({}, S.closed, { [k]: open }) });
  return h('section', { className: 'vf-sec' },
    h('div', { className: 'vf-sh' },
      h('button', { type: 'button', className: 'vf-st', 'aria-expanded': open, onClick: tog }, title), tip ? h(Info, { tip }) : null,
      !open && value ? h('span', { className: 'vf-val' }, value) : h('span', { className: 'vf-sp2' }),
      onClear ? h('button', { type: 'button', className: 'vf-clr1', onClick: onClear }, 'Clear') : null,
      h('button', { type: 'button', className: 'vf-tg', 'aria-label': (open ? 'Close ' : 'Open ') + title, 'aria-expanded': open, onClick: tog }, CHV(open))),
    open ? h('div', { className: 'vf-body' }, children) : null);
}
/* Facet with values: only values with guidelines here; the current pick always stays. */
function Facet({ S, set, k, title, all, vals, tip, tag, always }) {
  const cnt = v => nIn(S, { [k]: v });
  const keep = vals.filter(v => !DEP(k, v, S) && (always || S[k] === v || cnt(v) > 0));
  if (keep.length < 2 && !S[k]) return null;
  const V1P = (window.PT_VARIANT || 1) === 1; /* V1: no "All" chip and no chip counts; nothing picked = all */
  const items = all && !V1P ? [all].concat(keep) : keep;
  return h(Sec, { S, set, k, title, tip, value: S[k] || (V1P ? 'All' : all), onClear: S[k] ? () => set({ [k]: null }) : null },
    h(VChips, { items, cur: S[k] || (V1P ? null : all), tag, max: 6, open: (S.exp || {})[k], onMore: () => set({ exp: Object.assign({}, S.exp, { [k]: !(S.exp || {})[k] }) }), n: V1P ? null : v => v === all ? nIn(S, { [k]: null }) : cnt(v), onPick: v => set({ [k]: v === all || v === S[k] ? null : v }) }));
}
function MarketF({ S, set }) {
  const mk = S.mkts || [];
  const q = (S.aq || '').trim().toLowerCase();
  const tog = c => { const m0 = mk.filter(x => x !== 'Global'); set({ mkts: m0.includes(c) ? m0.filter(x => x !== c) : m0.concat([c]) }); };
  const recent = [DEF_MKT, 'South Korea', 'Brazil'];
  const box = (c, sub) => h('label', { key: c, className: 'vf-cb' }, h('input', { type: 'checkbox', checked: mk.includes(c), onChange: () => tog(c) }), h('span', { className: 'vf-ot' }, c), sub ? h('span', { className: 'vf-os' }, sub) : null);
  const openR = S.openReg || {};
  const region = ([rg, cs]) => {
    const n = cs.filter(c => mk.includes(c)).length, open = !!openR[rg], all = n === cs.length;
    const toggleAll = () => set({ mkts: all ? mk.filter(c => !cs.includes(c)) : mk.concat(cs.filter(c => !mk.includes(c))) });
    return h('div', { key: rg, className: 'vf-reg' },
      h('div', { className: 'vf-rh' },
        h('label', { className: 'vf-rl' }, h('input', { type: 'checkbox', checked: all, ref: el => { if (el) el.indeterminate = n > 0 && !all; }, onChange: toggleAll, 'aria-label': (all ? 'Clear ' : 'Select all of ') + rg }),
          h('span', { className: 'vf-ot' }, cs[0] === rg || cs.length > 1 ? rg : rg + ' · ' + cs[0]), cs.length > 1 ? h('span', { className: 'vf-rc' }, n && !all ? n + ' of ' + cs.length : cs.length) : null),
        cs.length > 1 ? h('button', { type: 'button', className: 'vf-tg', 'aria-expanded': open, 'aria-label': (open ? 'Close ' : 'Open ') + rg, onClick: () => set({ openReg: Object.assign({}, openR, { [rg]: !open }) }) }, CHV(open)) : null),
      open && cs.length > 1 ? h('div', { className: 'vf-rb' }, cs.map(c => box(c))) : null);
  };
  const hits = q ? Object.keys(REG_OF).filter(c => c.toLowerCase().includes(q)).slice(0, 10) : [];
  return h(Sec, { S, set, k: 'mkt', title: 'Market', tip: 'Global: what every market gets. A market adds its own guidelines on top. No market selected: you see global and every market.', value: mkLabel(mk), onClear: mk.length ? () => set({ mkts: [] }) : null },
    h('button', { type: 'button', className: 'vf-field' + (S.addOpen ? ' vf-act' : ''), 'aria-expanded': !!S.addOpen, 'aria-haspopup': 'dialog', onClick: () => set({ addOpen: !S.addOpen, aq: '' }) },
      h('span', { className: 'vf-ot' + (mk.length ? '' : ' vf-ph') }, mkLabel(mk)), h(A.Icon, { name: S.addOpen ? 'chevron-up' : 'chevron-down', size: 16 })),
    mk.length ? (() => {
      const parts = mkParts(mk), showAll = (S.exp || {}).mkt, vis = showAll || parts.length <= 3 ? parts : parts.slice(0, 2);
      const rm = x => { const rg = REGIONS.find(r => r[0] === x && r[1].length > 1); set({ mkts: rg ? mk.filter(c => !rg[1].includes(c)) : mk.filter(c => c !== x) }); };
      return h('div', { className: 'vf-chips', style: { marginTop: 8 } }, vis.map(x => h('span', { key: x, className: 'vf-c vf-on vf-mk' }, h('span', null, x), h('button', { type: 'button', className: 'vf-x', 'aria-label': 'Remove ' + x, onClick: () => rm(x) }, h(A.Icon, { name: 'close', size: 12 })))),
        parts.length > 3 ? h('button', { type: 'button', className: 'vf-c vf-moreC', onClick: () => set({ exp: Object.assign({}, S.exp, { mkt: !showAll }) }) }, showAll ? 'Show less' : '+' + (parts.length - 2) + ' more') : null);
    })() : null,
    S.addOpen ? h('div', { className: 'vf-pop', role: 'dialog', 'aria-label': 'Choose markets' },
      h('div', { className: 'vf-pin' }, SRCH(S.aq || '', 'Find a market', x => set({ aq: x }), 'Find a market')),
      h('div', { className: 'vf-plist' }, q ? (hits.length ? hits.map(c => box(c, REG_OF[c])) : h('div', { className: 'vf-gh vf-plain' }, 'No market called "' + S.aq + '"'))
        : h(F, null, h('div', { className: 'vf-gh' }, 'Recent'), recent.map(c => box(c, REG_OF[c] === c ? null : REG_OF[c])), h('div', { className: 'vf-gh' }, 'By region'),
          h('div', { className: 'vf-rh' }, h('label', { className: 'vf-rl' }, h('input', { type: 'checkbox', checked: mk.includes('Global'), onChange: () => set({ mkts: mk.includes('Global') ? [] : ['Global'] }) }), h('span', { className: 'vf-ot' }, 'Global'))),
          REGIONS.filter(r => r[1].length > 1).map(region), REGIONS.filter(r => r[1].length === 1).map(region))),
      h('div', { className: 'vf-pf' }, h('span', { className: 'vf-os' }, mk.includes('Global') ? 'Global only' : mk.length ? mk.length + ' selected' : 'No market selected'), mk.length ? h('button', { type: 'button', className: 'vf-clr', onClick: () => set({ mkts: [] }) }, 'Clear all') : null,
        h(A.Button, { size: 'small', onClick: () => set({ addOpen: false, aq: '' }) }, 'Done'))) : null);
}
/* One search for everything: filter values, guidelines and rules. */
function GSearch({ S, go, set }) {
  const q = (S.gq || '').trim().toLowerCase();
  const FIDX = [].concat(
    PTYPES.map(x => [x.v, 'Division', { pt: x.v, cat: null, ct: null, med: 'Image', scr: 'guides' }, 'go']),
    SPORTS.map(c => [c, 'Sport', { cat: c, scr: 'level' }, 'go']),
    CTYPES.map(t => [t.n + (t.med === 'Video' ? ' video' : ''), 'Content type · ' + t.pts.join(', '), { pt: t.pts.includes(S.pt) ? S.pt : t.pts[0], ct: t.id, med: t.med === 'Video' ? 'Video' : 'Image', scr: S.cat ? 'level' : 'guides' }, 'go']),
    Object.keys(REG_OF).map(c => [c, 'Market', null, 'mkt']),
    ['SS27', 'FW26'].map(v => [v, 'Season', { season: v }]), ['Women', 'Men', 'Unisex'].map(v => [v, 'Gender', { gen: v }]),
    ['Adult', 'Teen', 'Junior', 'Kids', 'Infant'].map(v => [v, 'Age group', { aud: v }]), GRP.map(v => [v, 'Core group', { grp: v }]),
    ['Tier 1', 'Tier 2', 'Tier 3'].map(v => [v, 'Tier', { tier: v }]), FEATS.map(v => [v, 'Technology and feature', { feat: v, more: true }]));
  const hit = (txt) => txt.toLowerCase().includes(q);
  const f = q ? FIDX.filter(x => hit(x[0])).slice(0, 5) : [];
  const g = q ? R.filter(r => r.type !== 'sel' && hit(r.t + ' ' + r.s)).slice(0, 4) : [];
  const rl = q ? R.filter(r => r.type === 'sel' && hit(r.t + ' ' + r.s)).slice(0, 3) : [];
  const close = { gq: '', gOpen: false };
  const mk = S.mkts || [];
  const apply = x => x[3] === 'mkt' ? set(Object.assign({ mkts: mk.includes(x[0]) ? mk : mk.concat([x[0]]) }, close)) : x[3] === 'go' ? go(Object.assign({}, x[2], close)) : set(Object.assign({}, x[2], close));
  const opt = (key, a, b, onClick) => h('button', { key, type: 'button', className: 'vf-op', onClick }, h('span', { className: 'vf-ot' }, a), h('span', { className: 'vf-os' }, b));
  return h('div', { className: 'vf-gs' }, SRCH(S.gq || '', 'Search guidelines, rules and filters', v => set({ gq: v, gOpen: true }), 'Search guidelines, rules and filters'),
    q && S.gOpen ? h('div', { className: 'vf-pop vf-gpop', role: 'listbox' },
      f.length ? h(F, null, h('div', { className: 'vf-gh' }, 'Filters'), f.map(x => opt(x[1] + x[0], x[0], x[1], () => apply(x)))) : null,
      g.length ? h(F, null, h('div', { className: 'vf-gh' }, 'Guidelines'), g.map(r => opt(r.id, r.t, 'from ' + lvN(r), () => go(Object.assign({ g: r.id, scr: 'detail', tab: 'overview' }, close))))) : null,
      rl.length ? h(F, null, h('div', { className: 'vf-gh' }, 'Rules'), rl.map(r => opt(r.id, r.t, 'from ' + lvN(r), () => go(Object.assign({ g: r.id, scr: 'detail', tab: 'overview' }, close))))) : null,
      f.length || g.length || rl.length ? h('button', { type: 'button', className: 'vf-op vf-all', onClick: () => go(Object.assign({ q: S.gq, scr: 'search' }, close)) }, 'See all results for "' + S.gq + '"')
        : h('div', { className: 'vf-gh', style: { textTransform: 'none', letterSpacing: 0 } }, 'Nothing found for "' + S.gq + '". Try laces, Japan or Kids.')) : null);
}
/* V1: one search box at the top of the filter panel. Finds any filter value and applies it. */
function FSearch({ S, go, set }) {
  const q = (S.fq || '').trim().toLowerCase();
  const mk = S.mkts || [];
  const IDX = [].concat(
    PTYPES.map(x => [x.v, 'Product division', ['go', { pt: x.v, cat: null, ct: null, med: 'Image', scr: 'guides' }]]),
    BUS.map(([b]) => b).filter(b => BUS.find(x => x[0] === b)[1].length > 1).map(b => [b, 'Business unit', ['set', { buShut: Object.assign({}, S.buShut, { [b]: false }) }]]),
    SPORTS.map(c => [c, 'Business unit · ' + (BUS.find(x => x[1].includes(c)) || [''])[0], ['go', { cat: c, ct: null, med: 'Image', scr: 'level' }]]),
    Object.keys(PILLARS).flatMap(c => PILLARS[c].map(v => [v, 'Pillar · ' + c, ['go', { cat: c, pil: v, more: true, scr: 'level' }]])),
    Object.keys(SLINES).flatMap(c => SLINES[c].map(v => [v, 'Sales line · ' + c, ['go', { cat: c, sl: v, more: true, scr: 'level' }]])),
    Object.keys(REG_OF).map(c => [c, 'Market' + (REG_OF[c] !== c ? ' · ' + REG_OF[c] : ''), ['set', { mkts: mk.includes(c) ? mk : mk.filter(x => x !== 'Global').concat([c]) }]]),
    ['SS27', 'FW26', 'Evergreen'].map(v => [v, 'Season', ['set', { season: v }]]),
    ['Women', 'Men', 'Unisex'].map(v => [v, 'Consumer · Gender', ['set', { gen: v }]]),
    ['Adult', 'Teen', 'Junior', 'Kids', 'Infant'].map(v => [v, 'Consumer · Age group', ['set', { aud: v }]]),
    ['Inclusive sizing', 'Maternity', 'Modesty', 'Adaptive'].map(v => [v, 'Consumer · Fit and wearer', ['set', { wear: v }]]),
    ['eCom', 'Wholesale'].map(v => [v, 'Content · Channel', ['set', { chan: v, tier: null }]]),
    ['Tier 1', 'Tier 2', 'Tier 3'].map(v => [v, 'Content · Tier', ['set', { chan: 'eCom', tier: v }]]),
    TECH.filter(v => !DEP('feat', v, S)).map(v => [v, 'Technology and feature', ['set', { feat: v }]]),
    ['Studio shoot', 'GenAI', 'CGI/3D'].map(v => [v, 'Production method', ['set', { made: v }]]));
  const st = x => x[0].toLowerCase().startsWith(q) ? 0 : x[0].toLowerCase().includes(q) ? 1 : 2;
  const hits = q ? IDX.filter(x => x[0].toLowerCase().includes(q) || (q.length > 2 && x[1].toLowerCase().includes(q))).sort((a, b) => st(a) - st(b)).slice(0, 12) : [];
  return h('div', { className: 'vf-fs' }, SRCH(S.fq || '', 'Search filters', v => set({ fq: v }), 'Search filters'),
    q ? h('div', { className: 'vf-fsr', role: 'list', 'aria-label': 'Matching filters' }, hits.length ? hits.map(x => h('button', { key: x[1] + x[0], type: 'button', className: 'vf-op', role: 'listitem', onClick: () => (x[2][0] === 'go' ? go : set)(Object.assign({}, x[2][1], { fq: '' })) }, h('span', { className: 'vf-ot' }, x[0]), h('span', { className: 'vf-os' }, x[1])))
      : h('div', { className: 'vf-hint' }, 'No filter called "' + S.fq + '". Try Kids, Japan or Tier 2.')) : null);
}
const BUTREE = (() => { try { return new URLSearchParams(location.search).get('bu') === 'tree'; } catch (e) { return false; } })();
function TreePanel({ S, go, set }) {
  const cts = ctFor(S.pt), hasVid = cts.some(t => t.med === 'Video');
  const med = hasVid ? (S.med || 'Image') : 'Image';
  const ctShown = cts.filter(t => (t.med === 'Video') === (med === 'Video'));
  const q = (S.sq || '').trim().toLowerCase();
  const bus = BUS.map(([b, ss]) => [b, ss.filter(x => (CATS[S.pt] || SPORTS).includes(x) && (!q || x.toLowerCase().includes(q) || b.toLowerCase().includes(q)))]).filter(x => x[1].length);
  const sportBtn = (c, l2) => {
    const sel = c === S.cat, d = l2 ? 1 : 0;
    return h(F, { key: c },
      h('button', { type: 'button', className: 'vf-ti vf-d' + d, 'aria-expanded': BUTREE && SLINES[c] ? sel : undefined, 'aria-current': sel && !(BUTREE && S.sl) ? 'true' : 'false', onClick: () => go(sel ? { cat: null, sl: null, pil: null, partner: null, scr: 'guides' } : { cat: c, sl: null, pil: null, partner: null, scr: 'level' }) }, BUTREE && SLINES[c] ? CHV(sel) : h('span', { className: 'c5-sp' }), h('span', null, c)),
      sel && BUTREE && SLINES[c] ? SLINES[c].map(x => h('button', { key: x, type: 'button', className: 'vf-ti vf-ct vf-d' + (d + 2), 'aria-current': S.sl === x ? 'true' : 'false', onClick: () => set({ sl: S.sl === x ? null : x }) }, x)) : null);
  };
  const om = isOM(S);
  return h('aside', { className: 'pt-panel vf-panel', 'aria-label': 'Browse and refine' },
    h(FSearch, { S, go, set }),
    (S.fq || '').trim() ? null : h(F, null,
    h(Sec, { S, set, k: 'pdiv', title: 'Product division', value: S.pt || 'All', onClear: S.pt ? () => go({ pt: null, scr: S.cat ? 'level' : 'guides' }) : null },
    h(VChips, { items: PTYPES.map(x => x.v), cur: S.pt, onPick: x => { const keep = S.cat && (x === S.pt || CATS[x].includes(S.cat)); go(x === S.pt ? { pt: null, scr: S.cat ? 'level' : 'guides' } : { pt: x, cat: keep ? S.cat : null, ct: keep ? S.ct : null, med: 'Image', scr: keep ? 'level' : 'guides' }); } })),
    h(Sec, { S, set, k: 'bunit', title: 'Business unit', value: S.cat ? S.cat + (BUTREE && S.sl ? ' › ' + S.sl : '') : 'All', onClear: S.cat ? () => go({ cat: null, sl: null, pil: null, scr: 'guides' }) : null },
    h('div', { className: 'vf-tree', role: 'tree' }, bus.map(([b, ss]) => {
      if (ss.length === 1) return sportBtn(ss[0]);
      const shut = (S.buShut || {})[b] && !ss.includes(S.cat);
      return h(F, { key: b }, h('button', { type: 'button', className: 'vf-ti vf-bu', 'aria-expanded': !shut, onClick: () => set({ buShut: Object.assign({}, S.buShut, { [b]: !shut }) }) }, CHV(!shut), h('span', null, b)),
        shut ? null : ss.map(c => sportBtn(c, true)));
    }))),
    /* Dynamic next levels: they show once a business unit is picked, with only the values that apply to it (APP on-model guide: pillars per sport, p.126, 183, 302). */
    S.cat && !BUTREE ? [['partner', 'Partner', PARTNERS[S.cat]], ['pil', 'Pillar', PILLARS[S.cat]], ['sl', 'Sales line', SLINES[S.cat]]].filter(x => x[2]).map(([k, t, vals]) =>
      h(Sec, { key: k, S, set, k: 'dyn' + k, title: t, value: S[k] || 'All', onClear: S[k] ? () => set({ [k]: null }) : null }, h(VChips, { items: vals, cur: S[k], max: 6, open: (S.exp || {})[k], onMore: () => set({ exp: Object.assign({}, S.exp, { [k]: !(S.exp || {})[k] }) }), onPick: v => set({ [k]: S[k] === v ? null : v }) }))) : null,
    (() => { const all = ctFor(S.pt), fm = t => t.med === 'Video' ? 'Video' : 'Image', fmts = ['Image', 'Video'].filter(f => all.some(t => fm(t) === f));
      const types = all.filter(t => !S.fmt || fm(t) === S.fmt), cur = S.ct && all.find(t => t.id === S.ct);
      const lab = t => t.n + (fm(t) === 'Video' && !S.fmt ? ' video' : '');
      return h(Sec, { S, set, k: 'ctsec', title: 'Content type', tip: 'Image or video first, then the type. The types depend on the product division.', value: [S.fmt, cur ? cur.n : null].filter(Boolean).join(' · ') || 'All', onClear: S.fmt || S.ct ? () => go({ fmt: null, ct: null, scr: S.cat ? 'level' : 'guides' }) : null },
        h('div', { className: 'vf-tm vf-sl' }, 'Image or video'), h(VChips, { items: fmts, cur: S.fmt, onPick: v => go({ fmt: S.fmt === v ? null : v, ct: cur && fm(cur) !== v ? null : S.ct, scr: S.cat ? 'level' : 'guides' }) }),
        h('div', { className: 'vf-tm vf-sl' }, 'Type'), h(VChips, { items: types.map(lab), cur: cur ? lab(cur) : null, onPick: v => { const t = types.find(x => lab(x) === v); go(S.ct === t.id ? { ct: null, scr: S.cat ? 'level' : 'guides' } : { ct: t.id, med: fm(t), scr: S.cat ? 'level' : 'guides' }); } })); })(),
    S.note ? h('div', { style: { margin: '8px 0' } }, h(A.InlineMessage, { type: 'info' }, S.note)) : null,
    h(MarketF, { S, set }),
    h(Facet, { S, set, k: 'season', title: 'Season', all: 'All', vals: ['SS27', 'FW26', 'Evergreen'], tip: 'Evergreen: no season. It applies in every season.' }),
    h(Sec, { S, set, k: 'cons', title: 'Consumer', value: [S.gen, S.aud, S.wear].filter(Boolean).join(' · ') || 'All', onClear: S.gen || S.aud || S.wear ? () => set({ gen: null, aud: null, wear: null }) : null },
      h('div', { className: 'vf-tm vf-sl' }, 'Gender'), h(VChips, { items: ['Women', 'Men', 'Unisex'], cur: S.gen, onPick: v => set({ gen: S.gen === v ? null : v }) }),
      h('div', { className: 'vf-tm vf-sl' }, 'Age group'), h(VChips, { items: ['Adult', 'Teen', 'Junior', 'Kids', 'Infant'].filter(v => S.aud === v || nIn(S, { aud: v }) > 0), cur: S.aud, onPick: v => set({ aud: S.aud === v ? null : v }) }),
      om ? h(F, null, h('div', { className: 'vf-tm vf-sl' }, 'Fit and wearer'), h(VChips, { items: ['Inclusive sizing', 'Maternity', 'Modesty', 'Adaptive'], cur: S.wear, onPick: v => set({ wear: S.wear === v ? null : v }) })) : null),
    QUIET ? null : h(Sec, { S, set, k: 'subj', title: 'Subject', tip: 'What a guideline is about: Shot, Product, Outfit, Talent or Scene.', value: S.subj || 'All', onClear: S.subj ? () => set({ subj: null, tpc: null }) : null },
      h(VChips, { items: ['All'].concat(SUBJ.map(x => x[0]).filter(x => S.subj === x || nIn(S, { subj: x, tpc: null }) > 0)), cur: S.subj || 'All', n: v => nIn(S, { subj: v === 'All' ? null : v, tpc: null }), onPick: v => set({ subj: v === 'All' || v === S.subj ? null : v, tpc: null }) })),
    /* Topic: same state as the dropdown in each subject header (S.tpcBy). Shows once a subject is picked. */
    QUIET ? null : (() => {
      const tb = S.tpcBy || {}, cur = S.subj ? (tb[S.subj] || 'all') : null;
      const pool0 = scopeRules(S).filter(r => fits(r, S));
      const tops = S.subj ? STOPICS[S.subj].concat(['Tech specs']).map(t => [t, pool0.filter(r => stOf(r)[1] === t).length]).filter(x => x[1] || x[0] === cur) : [];
      return h(Sec, { S, set, k: 'tpcSec', title: 'Topic', tip: 'Topics belong to one subject. Pick a subject first. Same choice as the topic dropdown in the list.', value: !S.subj ? '–' : cur === 'all' ? 'All' : cur, onClear: S.subj && cur !== 'all' ? () => set({ tpcBy: Object.assign({}, tb, { [S.subj]: 'all' }) }) : null },
        !S.subj ? h('div', { className: 'vf-hint' }, 'Pick a subject to see its topics.')
          : h(VChips, { items: ['All'].concat(tops.map(x => x[0])), cur: cur === 'all' ? 'All' : cur, n: v => v === 'All' ? pool0.length : (tops.find(x => x[0] === v) || [0, 0])[1], onPick: v => set({ tpcBy: Object.assign({}, tb, { [S.subj]: v === 'All' || v === cur ? 'all' : v }) }) }));
    })(),
    h(Sec, { S, set, k: 'cont', title: 'Content', value: [S.chan, S.tier].filter(Boolean).join(' · ') || 'All', onClear: S.chan || S.tier ? () => set({ chan: null, tier: null }) : null },
      h('div', { className: 'vf-tm vf-sl' }, 'Channel'), h(VChips, { items: ['eCom', 'Wholesale'], cur: S.chan, onPick: v => set({ chan: S.chan === v ? null : v, tier: null }) }),
      S.chan === 'eCom' ? h(F, null, h('div', { className: 'vf-tm vf-sl' }, 'Tier'), h(VChips, { items: ['Tier 3', 'Tier 2', 'Tier 1'], cur: S.tier, onPick: v => set({ tier: S.tier === v ? null : v }) })) : null),
    h(Facet, { S, set, k: 'feat', title: 'Technology and feature', all: 'All', vals: TECH }),
    h(Facet, { S, set, k: 'made', title: 'Production method', all: 'All', vals: ['Studio shoot', 'GenAI', 'CGI/3D'] }),
    (() => {
      const mf = [


        PGROUPS[S.pt] ? h(Facet, { key: 'pgrp', S, set, k: 'pgrp', title: 'Product group', all: 'All', vals: Object.keys(PGROUPS[S.pt]) }) : null,
        !S.pt ? null : h(Facet, { key: 'pcat', S, set, k: 'pcat', title: 'Product type', all: 'All', vals: S.pt === 'Footwear' ? ['Shoes', 'Boots', 'Sandals', 'Slippers'] : S.pgrp ? PGROUPS[S.pt][S.pgrp] : [].concat(...Object.values(PGROUPS[S.pt] || {})) }),
        S.pt === 'Apparel' && om ? h(Facet, { key: 'fit', S, set, k: 'fit', title: 'Fit', all: 'All', vals: ['Fitted', 'Skinny', 'Relaxed', 'Baggy', 'Oversized'] }) : null,
        h(Facet, { key: 'conf', S, set, k: 'conf', title: 'Confidential', all: 'All', vals: ['No', 'Yes'], always: true, tip: 'Confidential guidelines are only visible to people with access.' }),
        h(Facet, { key: 'own', S, set, k: 'own', title: 'Owner', all: 'All', vals: ['Footwear digital owner', 'Football digital owner', 'Apparel digital owner'] }),
        h(Facet, { key: 'srcf', S, set, k: 'srcf', title: 'Source guide', all: 'All', vals: ['FTW guide', 'FTW on-model guide', 'APP on-model guide'] }),
        h(Facet, { key: 'stat', S, set, k: 'stat', title: 'Status', all: 'All', vals: ['Published', 'Draft'] }),
        S.pt !== 'Footwear' ? h(Facet, { key: 'who', S, set, k: 'who', title: 'People or pets', all: 'All', vals: ['People', 'Pets'] }) : null].filter(Boolean);
      return h(F, null, h('button', { type: 'button', className: 'vf-more', 'aria-expanded': !!S.more, onClick: () => set({ more: !S.more }) }, h('span', null, 'More filters'), h('span', { className: 'vf-cnt' }, mf.length), CHV(S.more)),
        S.more ? h('div', { className: 'vf-morebody' }, mf) : null,
        h('button', { type: 'button', className: 'vf-clr vf-reset1', onClick: () => go(Object.assign({}, RESET, { closed: S.closed, addOpen: false, pt: null, cat: null, ct: null, fmt: null, sl: null, pil: null, chan: null, gen: null, wear: null, scr: 'guides' })) }, 'Reset filters'));
    })()));
}

/* V4 (Christopher's taxonomy, Confluence "Guidelines Library | Taxonomy" §5): 8 scope dimensions, each a nested list.
   One pick per level; a child shows once its parent is picked. Counts use the same filters as the list title. */

/* V1: the 8 scope dimensions from the taxonomy (Confluence §5) as layer 1, in the V1 look (chips and a tree).
   Each dimension's next level shows once its parent is picked. Nothing is picked at the start. */
function DimPanel({ S, go, set }) {
  const n = q => nIn(S, q), CNT = { aud: 1, season: 1, feat: 1 };
  const lv = t => h('div', { className: 'vf-tm dp-lv' }, t);
  const chips = (k, vals, extra) => h(VChips, { items: vals.filter(v => !DEP(k, v, S) && (S[k] === v || n({ [k]: v }) > 0)), cur: S[k], n: CNT[k] ? v => n({ [k]: v }) : null, onPick: v => set(Object.assign({ [k]: S[k] === v ? null : v }, extra || {})) });
  const sec = (k, title, tip, value, onClear, ...body) => h(Sec, { S, set, k: 'dp-' + k, title, tip, value, onClear }, ...body);
  const lvlFit = S.cat ? 'level' : 'guides';
  /* 1 Product: Product division › Product group › Product type */
  const pickPt = x => { const keep = S.cat && (x === S.pt || CATS[x].includes(S.cat)); go(x === S.pt ? { pt: null, pgrp: null, pcat: null, scr: lvlFit } : { pt: x, pgrp: null, pcat: null, cat: keep ? S.cat : null, ct: keep ? S.ct : null, med: 'Image', scr: keep ? 'level' : 'guides' }); };
  const prod = sec('prod', 'Product', 'Product division › Product group › Product type.', [S.pt, S.pgrp, S.pcat].filter(Boolean).join(' › ') || 'All', S.pt ? () => go({ pt: null, pgrp: null, pcat: null, scr: lvlFit }) : null,
    lv('Product division'), h(VChips, { items: PTYPES.map(x => x.v), cur: S.pt, n: v => n({ pt: v, cat: S.cat && CATS[v].includes(S.cat) ? S.cat : null }), onPick: pickPt }),
    S.pt && PGROUPS[S.pt] ? h(F, null, lv('Product group'), h(VChips, { items: Object.keys(PGROUPS[S.pt]), cur: S.pgrp, onPick: g => set({ pgrp: S.pgrp === g ? null : g, pcat: null }) })) : null,
    S.pt && (S.pt === 'Footwear' || S.pgrp) ? h(F, null, lv('Product type'), h(VChips, { items: S.pt === 'Footwear' ? PCATS.Footwear : PGROUPS[S.pt][S.pgrp], cur: S.pcat, onPick: t => set({ pcat: S.pcat === t ? null : t }) })) : null);
  /* 2 Business: Business unit › Sport › Pillar › Sales line (tree, as before) */
  const sportPick = c => go(S.cat === c ? { cat: null, ct: null, pil: null, sl: null, scr: 'guides' } : { cat: c, pil: null, sl: null, scr: 'level' });
  const bus = BUS.map(([b, ss]) => [b, ss.filter(x => (S.pt ? CATS[S.pt] : SPORTS).includes(x))]).filter(x => x[1].length);
  const row = (key, label, on, cnt, pick, d) => h('button', { key, type: 'button', className: 'vf-ti nf-o nf-d' + d + (on ? ' nf-on' : ''), 'aria-pressed': on, onClick: pick }, h('span', { className: 'nf-ck', 'aria-hidden': 'true' }, on ? h(A.Icon, { name: 'check', size: 14 }) : null), h('span', { className: 'nf-l' }, label), cnt != null ? h('span', { className: 'vf-n' }, cnt) : null);
  const deeper = (c, d) => S.cat === c ? h('div', { className: 'dp-deep', style: { paddingLeft: 12 + d * 24 } },
    PILLARS[c] ? h(F, null, lv('Pillar'), h(VChips, { items: PILLARS[c], cur: S.pil, onPick: x => set({ pil: S.pil === x ? null : x, sl: null }) })) : null,
    SLINES[c] ? h(F, null, lv('Sales line'), h(VChips, { items: SLINES[c], cur: S.sl, onPick: x => set({ sl: S.sl === x ? null : x }) })) : null) : null;
  const busS = sec('bus', 'Business', 'Business unit › Sport › Pillar › Sales line.', [S.cat, S.pil, S.sl].filter(Boolean).join(' › ') || 'All', S.cat ? () => go({ cat: null, ct: null, pil: null, sl: null, scr: 'guides' }) : null,
    bus.map(([b, ss]) => { const one = ss.length === 1 && ss[0] === b;
      if (one) return h(F, { key: b }, row(b, b, S.cat === b, n({ cat: b }), () => sportPick(b), 0), deeper(b, 1));
      const openB = ss.includes(S.cat) || (S.nfOpen || {})[b];
      return h(F, { key: b }, h('button', { type: 'button', className: 'vf-ti vf-bu nf-o nf-d0', 'aria-expanded': !!openB, onClick: () => set({ nfOpen: Object.assign({}, S.nfOpen, { [b]: !openB }) }) }, CHV(!!openB), h('span', null, b)),
        openB ? ss.map(c => h(F, { key: c }, row(c, c, S.cat === c, n({ cat: c }), () => sportPick(c), 1), deeper(c, 2))) : null); }));
  /* 3 Content: Channel › Tier › Content type */
  const cts = ctFor(S.pt).filter(t => S.ct === t.id || n({ ct: t.id }) > 0), ctL = t => t.med === 'Video' ? t.n + ' video' : t.n;
  const cont = sec('cont', 'Content', 'Channel › Tier › Content type.', [S.chan, S.tier, S.ct ? ctL(cts.find(t => t.id === S.ct) || { n: '' }) : null].filter(Boolean).join(' › ') || 'All', S.chan || S.tier || S.ct ? () => go({ chan: null, tier: null, ct: null, scr: lvlFit }) : null,
    lv('Channel'), h(VChips, { items: ['eCom', 'Wholesale'], cur: S.chan, onPick: c => go({ chan: S.chan === c ? null : c, tier: null, ct: null, scr: lvlFit }) }),
    S.chan === 'eCom' ? h(F, null, lv('Tier'), h(VChips, { items: ['Tier 3', 'Tier 2', 'Tier 1'], cur: S.tier, onPick: t => go({ tier: S.tier === t ? null : t, ct: null, scr: lvlFit }) })) : null,
    S.tier ? h(F, null, lv('Content type'), h(VChips, { items: cts.map(ctL), cur: S.ct ? ctL(cts.find(t => t.id === S.ct) || { n: '' }) : null, n: l => n({ ct: (cts.find(t => ctL(t) === l) || {}).id }), onPick: l => { const t = cts.find(x => ctL(x) === l); go({ ct: S.ct === t.id ? null : t.id, med: t.med === 'Video' ? 'Video' : 'Image', scr: lvlFit }); } })) : null);
  /* 4 Consumer: Gender · Age group · Fit and wearer */
  const cons = sec('cons', 'Consumer', 'Gender · Age group · Fit and wearer.', [S.gen, S.aud, S.wear].filter(Boolean).join(' · ') || 'All', S.gen || S.aud || S.wear ? () => set({ gen: null, aud: null, wear: null }) : null,
    lv('Gender'), chips('gen', ['Women', 'Men', 'Unisex']), lv('Age group'), chips('aud', ['Adult', 'Teen', 'Junior', 'Kids', 'Infant']), lv('Fit and wearer'), chips('wear', ['Inclusive sizing', 'Maternity', 'Modesty', 'Adaptive']));
  const one = (k, title, tip, vals) => sec(k, title, tip, S[k] || 'All', S[k] ? () => set({ [k]: null }) : null, chips(k, vals));
  return h('aside', { className: 'pt-panel vf-panel dp-panel', 'aria-label': 'Filters' },
    prod, busS, cont, cons, h(MarketF, { S, set }),
    one('season', 'Season', 'Flat, newest first. Evergreen: no season.', ['SS27', 'FW26', 'Evergreen']),
    one('feat', 'Technology and feature', 'Cuts across every division and business unit.', FEATS),
    one('made', 'Production method', 'Empty means all methods.', ['Studio shoot', 'GenAI', 'CGI/3D']),
    h('button', { type: 'button', className: 'vf-clr nf-reset', onClick: () => go(Object.assign({}, RESET, { closed: S.closed, pt: null, cat: null, ct: null, pil: null, sl: null, chan: null, gen: null, wear: null, pgrp: null, pcat: null, scr: 'guides' })) }, 'Reset filters'));
}
function NestPanel({ S, go, set }) {
  const n = q => nIn(S, q);
  const opt = (key, label, on, cnt, pick, d, sub) => h('button', { key, type: 'button', className: 'vf-ti nf-o nf-d' + (d || 0) + (on ? ' nf-on' : ''), 'aria-pressed': on, onClick: pick },
    h('span', { className: 'nf-ck', 'aria-hidden': 'true' }, on ? h(A.Icon, { name: 'check', size: 14 }) : null), h('span', { className: 'nf-l' }, label), sub ? h('span', { className: 'nf-sub' }, sub) : null, cnt != null ? h('span', { className: 'vf-n' }, cnt) : null);
  const lvl = t => h('div', { className: 'vf-tm nf-lv' }, t);
  const CNT = { aud: 1, season: 1, feat: 1 }; /* counts only where the prototype data really filters */
  const flat = (k, vals, d) => vals.filter(v => !DEP(k, v, S) && (S[k] === v || n({ [k]: v }) > 0)).map(v => opt(k + v, v, S[k] === v, CNT[k] ? n({ [k]: v }) : null, () => set({ [k]: S[k] === v ? null : v }), d || 0));
  const need = h('p', { className: 'nf-need' }, 'Pick a product division first.');
  const sec = (k, title, tip, value, onClear, ...body) => h(Sec, { S, set, k: 'nf-' + k, title, tip, value, onClear }, ...body);
  const pts = PTYPES.map(p => p.v);
  /* 1 Product: Division › Group › Type */
  const prod = sec('prod', 'Product', 'Product division › Product group › Product type.', [S.pt, S.pgrp, S.pcat].filter(Boolean).join(' › ') || null, S.pt ? () => go({ pt: null, pgrp: null, pcat: null, cat: null, ct: null, scr: 'guides' }) : null,
    pts.map(pt => h(F, { key: pt }, opt(pt, pt, S.pt === pt, n({ pt, pgrp: null, pcat: null, cat: S.cat && CATS[pt].includes(S.cat) ? S.cat : null }), () => { const keepC = S.cat && (!S.pt || S.pt === pt ? true : CATS[pt].includes(S.cat)), keepT = S.ct && ctFor(S.pt === pt ? null : pt).some(t => t.id === S.ct); go(S.pt === pt ? { pt: null, pgrp: null, pcat: null, scr: S.cat ? 'level' : 'guides' } : { pt, pgrp: null, pcat: null, cat: keepC ? S.cat : null, ct: keepC && keepT ? S.ct : null, scr: keepC ? 'level' : 'guides' }); }, 0),
      S.pt === pt ? (PGROUPS[pt] ? Object.keys(PGROUPS[pt]).map(g => h(F, { key: g }, opt('g' + g, g, S.pgrp === g, null, () => set({ pgrp: S.pgrp === g ? null : g, pcat: null }), 1),
        S.pgrp === g ? PGROUPS[pt][g].map(t => opt('t' + t, t, S.pcat === t, null, () => set({ pcat: S.pcat === t ? null : t }), 2)) : null))
        : PCATS[pt].map(t => opt('t' + t, t, S.pcat === t, null, () => set({ pcat: S.pcat === t ? null : t }), 1))) : null)));
  /* 2 Business: Business unit › Sport › Pillar › Sales line */
  const sportPick = c => go(S.cat === c ? { cat: null, ct: null, pil: null, sl: null, scr: 'guides' } : { cat: c, ct: null, pil: null, sl: null, scr: 'level' });
  const bus = BUS.map(([b, ss]) => [b, ss.filter(x => (S.pt ? (CATS[S.pt] || SPORTS) : SPORTS).includes(x))]).filter(x => x[1].length);
  const busB = sec('bus', 'Business', 'Business unit › Sport › Pillar › Sales line.', [S.cat, S.pil, S.sl].filter(Boolean).join(' › ') || null, S.cat ? () => go({ cat: null, ct: null, pil: null, sl: null, scr: 'guides' }) : null,
    bus.map(([b, ss]) => { const one = ss.length === 1 && ss[0] === b; const kids = c => S.cat === c ? h(F, null,
        PILLARS[c] ? h(F, null, lvl('Pillar'), PILLARS[c].map(x => opt('p' + x, x, S.pil === x, null, () => set({ pil: S.pil === x ? null : x }), one ? 1 : 2))) : null,
        SLINES[c] ? h(F, null, lvl('Sales line'), SLINES[c].map(x => opt('s' + x, x, S.sl === x, null, () => set({ sl: S.sl === x ? null : x }), one ? 1 : 2))) : null) : null;
      if (one) return h(F, { key: b }, opt(b, b, S.cat === b, n({ cat: b, ct: null }), () => sportPick(b), 0), kids(b));
      const openB = ss.includes(S.cat) || (S.nfOpen || {})[b];
      return h(F, { key: b }, h('button', { type: 'button', className: 'vf-ti vf-bu nf-o', 'aria-expanded': !!openB, onClick: () => set({ nfOpen: Object.assign({}, S.nfOpen, { [b]: !openB }) }) }, CHV(!!openB), h('span', null, b)),
        openB ? ss.map(c => h(F, { key: c }, opt(c, c, S.cat === c, n({ cat: c, ct: null }), () => sportPick(c), 1), kids(c))) : null); }));
  /* 3 Content: Channel › Tier › Content type */
  const cts = ctFor(S.pt).filter(t => S.ct === t.id || n({ ct: t.id }) > 0);
  const content = sec('cont', 'Content', 'Channel › Tier › Content type.', [S.chan, S.tier, S.ct ? (cts.find(t => t.id === S.ct) || {}).n : null].filter(Boolean).join(' › ') || null, S.chan || S.tier || S.ct ? () => go({ chan: null, tier: null, ct: null, scr: S.cat ? 'level' : 'guides' }) : null,
    ['eCom', 'Wholesale'].map(c => h(F, { key: c }, opt(c, c, S.chan === c, null, () => go({ chan: S.chan === c ? null : c, tier: null, ct: null, scr: S.cat ? 'level' : 'guides' }), 0),
      S.chan === c ? (c === 'eCom' ? ['Tier 3', 'Tier 2', 'Tier 1'] : []).map(t => h(F, { key: t }, opt(t, t, S.tier === t, null, () => go({ tier: S.tier === t ? null : t, ct: null, scr: S.cat ? 'level' : 'guides' }), 1),
        S.tier === t ? cts.map(ct => opt(ct.id, ct.n, S.ct === ct.id, n({ ct: ct.id }), () => go({ ct: S.ct === ct.id ? null : ct.id, med: ct.med === 'Video' ? 'Video' : 'Image', scr: S.cat ? 'level' : 'guides' }), 2, ct.med === 'Video' ? 'Video' : null)) : null)) : null)));
  /* 4 Consumer: Gender · Age group · Fit and wearer */
  const cons = sec('cons', 'Consumer', 'Gender · Age group · Fit and wearer.', [S.gen, S.aud, S.wear].filter(Boolean).join(' · ') || null, S.gen || S.aud || S.wear ? () => set({ gen: null, aud: null, wear: null }) : null,
    lvl('Gender'), flat('gen', ['Women', 'Men', 'Unisex']), lvl('Age group'), flat('aud', ['Adult', 'Teen', 'Junior', 'Kids', 'Infant']), lvl('Fit and wearer'), flat('wear', ['Inclusive sizing', 'Maternity', 'Modesty', 'Adaptive']));
  const one = (k, title, tip, vals) => sec(k, title, tip, S[k], S[k] ? () => set({ [k]: null }) : null, flat(k, vals));
  return h('aside', { className: 'pt-panel vf-panel nf-panel', 'aria-label': 'Filters' }, h('div', { className: 'vf-lbl' }, 'Filters'),
    prod, busB, content, cons, h(MarketF, { S, set }),
    one('season', 'Season', 'Flat, newest first. Evergreen: no season.', ['SS27', 'FW26', 'Evergreen']),
    one('feat', 'Technology and feature', 'Cuts across every division and business unit.', FEATS),
    one('made', 'Production method', 'Empty means all methods.', ['Studio shoot', 'GenAI', 'CGI/3D']),
    S.pt ? h('button', { type: 'button', className: 'vf-clr nf-reset', onClick: () => go(Object.assign({}, RESET, { closed: S.closed, pt: S.pt, cat: null, ct: null, pil: null, sl: null, chan: null, gen: null, wear: null, scr: 'guides' })) }, 'Reset filters') : null);
}
function TreePanelOld({ S, go, set }) {
  return h('aside', { className: 'pt-panel', 'aria-label': 'Browse' },
    h('div', { className: 'pt-lbl', style: { marginTop: 0 } }, 'Division'),
    h(Chips, { items: PTYPES, cur: S.pt, onPick: x => go({ pt: x, cat: null, ct: null, scr: 'guides' }) }),
    h('div', { className: 'pt-lbl' }, 'Sport · set-up'),
    h('div', { className: 'pt-tree', role: 'tree' }, (CATS[S.pt] || SPORTS).map(c => h(F, { key: c },
      h('button', { 'aria-current': c === S.cat && !S.ct ? 'true' : 'false', onClick: () => go({ cat: c, ct: null, scr: 'level' }) }, h(A.Icon, { name: c === S.cat ? 'chevron-down' : 'chevron-right', size: 16 }), c),
      c === S.cat ? MEDIA.filter(m => ctFor(S.pt).some(t => t.med === m)).map(m => h(F, { key: m }, h('div', { className: 'pt-tree-med' }, m), ctFor(S.pt).filter(t => t.med === m).map(t => h('button', { key: t.id, className: 'l3', 'aria-current': S.ct === t.id ? 'true' : 'false', onClick: () => go({ ct: t.id, scr: 'level' }) }, t.n)))) : null))),
    h('div', { className: 'pt-lbl' }, h('span', null, 'Refine'), h(A.Button, { variant: 'tertiary', size: 'mini', onClick: () => set(RESET) }, 'Clear all')),
    h(Refine, { S, set }));
}
function FilterBar({ S, go, set }) {
  /* V2: same facets and logic as V1, as one bar of quiet dropdowns. Counts only inside the open menu. */
  const n = q => { const T = Object.assign({}, S, q); return scopeRules(T).filter(r => fits(r, T)).length; };
  const dd = (key, label, options, value, onChange, disabled) => h('div', { key, className: 'pt-sel vf-bfield', style: { width: 170 } }, h(A.Select, { label, size: 'small', options, value: value == null ? '' : value, onChange, disabled }));
  const fac = (k, label, all, vals) => { vals = vals.filter(v => !DEP(k, v, S)); return !vals.some(v => S[k] === v || n({ [k]: v }) > 0) ? null : dd(k, label, (all ? [{ value: '', label: optL('All', n({ [k]: null })) }] : []).concat(vals.filter(v => S[k] === v || n({ [k]: v }) > 0).map(v => ({ value: v, label: optL(v, n({ [k]: v })) }))), S[k] || (all ? '' : vals[0]), v => set({ [k]: v || null })); };
  const om = S.ct === 'om' || S.ct === 'vid';
  const tb = S.tpcBy || {}, curT = S.subj ? (tb[S.subj] || 'all') : '';
  const pool0 = scopeRules(S).filter(r => fits(r, S));
  const mk = S.mkts && S.mkts.length ? S.mkts[0] : '';
  const main = [
    dd('pt', 'Division', [{ value: '', label: optL('All', null) }].concat(PTYPES.map(p => ({ value: p.v, label: optL(p.v, n({ pt: p.v, cat: S.cat && CATS[p.v].includes(S.cat) ? S.cat : null })) }))), S.pt || '', x => { const keep = S.cat && (!x || CATS[x].includes(S.cat)); go({ pt: x || null, cat: keep ? S.cat : null, ct: keep ? S.ct : null, scr: keep ? 'level' : 'guides' }); }),
    dd('cat', 'Sport', [{ value: '', label: optL('All', n({ cat: null, ct: null })) }].concat((CATS[S.pt] || SPORTS).filter(c => S.cat === c || n({ cat: c, ct: null }) > 0).map(c => ({ value: c, label: optL(c, n({ cat: c, ct: null })) }))), S.cat || '', x => go(x ? { cat: x, ct: null, scr: 'level' } : { cat: null, ct: null, scr: 'guides' })),
    dd('ct', 'Content type', [{ value: '', label: optL('All', n({ ct: null })) }].concat(ctFor(S.pt).filter(t => S.ct === t.id || n({ ct: t.id }) > 0).map(t => ({ value: t.id, label: optL((t.med === 'Imagery' ? 'Image' : t.med) + ' · ' + t.n, n({ ct: t.id })) }))), S.ct || '', x => go({ ct: x || null, scr: S.cat ? 'level' : 'guides' })),
    dd('mkt', 'Market', [{ value: '', label: optL('All', null) }, { value: 'Global', label: optL('Global only', null) }].concat([].concat(...REGIONS.map(r => r[1])).map(c => ({ value: c, label: optL(c, null) }))), mk, x => set({ mkts: x ? [x] : [] })),
    fac('season', 'Season', 'All seasons', ['SS27', 'FW26', 'Evergreen']),
    fac('gen', 'Gender', 'All', ['Women', 'Men', 'Unisex']),
    fac('aud', 'Age group', 'All', ['Adult', 'Teen', 'Junior', 'Kids', 'Infant']),
    dd('subj', 'Subject', [{ value: '', label: optL('All', nIn(S, { subj: null })) }].concat(SUBJ.map(x => x[0]).filter(x => S.subj === x || nIn(S, { subj: x }) > 0).map(x => ({ value: x, label: optL(x, nIn(S, { subj: x })) }))), S.subj || '', x => set({ subj: x || null })),
    S.subj ? dd('tpc', 'Topic', [{ value: 'all', label: optL('All', pool0.length) }].concat(STOPICS[S.subj].concat(['Tech specs']).map(t => [t, pool0.filter(r => stOf(r)[1] === t).length]).filter(x => x[1]).map(([t, c]) => ({ value: t, label: optL(t, c) }))), curT, x => set({ tpcBy: Object.assign({}, tb, { [S.subj]: x }) }))
      : null,
    fac('chan', 'Channel', 'All', ['eCom', 'Wholesale']),
    S.chan === 'Wholesale' ? null : fac('tier', 'Tier', 'All tiers', ['Tier 3', 'Tier 2', 'Tier 1'])];
  const more = [
    S.pt === 'Apparel' && om ? fac('fit', 'Fit', 'All', ['Fitted', 'Skinny', 'Relaxed', 'Baggy', 'Oversized']) : null,
    om ? fac('wear', 'Wearer', 'All', ['Inclusive sizing', 'Maternity', 'Modesty', 'Adaptive']) : null,
    PILLARS[S.cat] ? fac('pil', 'Pillar', 'All', PILLARS[S.cat]) : null,
    SLINES[S.cat] ? fac('sl', 'Sales line', 'All', SLINES[S.cat]) : null,
    PGROUPS[S.pt] ? fac('pgrp', 'Product group', 'All', Object.keys(PGROUPS[S.pt])) : null,
    !S.pt ? null : fac('pcat', 'Product type', 'All', S.pt === 'Footwear' ? ['Shoes', 'Boots', 'Sandals', 'Slippers'] : S.pgrp ? PGROUPS[S.pt][S.pgrp] : [].concat(...Object.values(PGROUPS[S.pt] || {}))),
    fac('feat', 'Technology and feature', 'All', TECH),
    fac('made', 'Production method', 'All', ['Studio shoot', 'GenAI', 'CGI/3D']),
    fac('conf', 'Confidential', 'All', ['No', 'Yes']),
    fac('own', 'Owner', 'All', ['Footwear digital owner', 'Football digital owner', 'Apparel digital owner']),
    fac('srcf', 'Source guide', 'All', ['FTW guide', 'FTW on-model guide', 'APP on-model guide']),
    fac('stat', 'Status', 'All', ['Published', 'Draft']),
    S.pt !== 'Footwear' ? fac('who', 'People or pets', 'All', ['People', 'Pets']) : null].filter(Boolean);
  const SPLIT = !!window.PT_SPLIT, isShow = e => e && (e.key === 'subj' || e.key === 'tpc');
  if (SPLIT) return h('div', { className: 'pt-fsplit' },
    h('div', { className: 'pt-fbar', role: 'group', 'aria-label': 'Applies to' }, h('div', { className: 'pt-fbl' }, h('b', null, 'Applies to'), h('span', null, 'Changes which guidelines apply')),
      main.filter(e => e && !isShow(e)), S.more ? more : null,
      h('div', { className: 'vf-bact2' },
        h(A.Button, { variant: 'tertiary', size: 'small', iconRight: S.more ? 'chevron-up' : 'chevron-down', onClick: () => set({ more: !S.more }) }, (S.more ? 'Fewer filters' : 'More filters') + ' · ' + more.length),
        h(A.Button, { variant: 'tertiary', size: 'small', onClick: () => set(Object.assign({}, RESET, { closed: S.closed, pt: S.pt })) }, 'Reset filters'))),
    h('div', { className: 'pt-fbar pt-fbar2', role: 'group', 'aria-label': 'Show only' }, h('div', { className: 'pt-fbl' }, h('b', null, 'Show only'), h('span', null, 'Hides the rest, rules stay')), main.filter(isShow)));
  return h('div', { className: 'pt-fbar', role: 'group', 'aria-label': 'Filters' },
    main, S.more ? more : null,
    h('div', { className: 'vf-bact2' },
      h(A.Button, { variant: 'tertiary', size: 'small', iconRight: S.more ? 'chevron-up' : 'chevron-down', onClick: () => set({ more: !S.more }) }, (S.more ? 'Fewer filters' : 'More filters') + ' · ' + more.length),
      h(A.Button, { variant: 'tertiary', size: 'small', onClick: () => set(Object.assign({}, RESET, { closed: S.closed })) }, 'Reset filters')));
}
function TabsBar({ S, go, set }) {
  return h('div', { className: 'pt-tabsbar' },
    h(A.Tabs, { tabs: PTYPES.map(p => ({ label: p.v, value: p.v, icon: p.icon })), value: S.pt, onChange: x => go({ pt: x, cat: null, ct: null, scr: 'guides' }) }),
    h('div', { style: { padding: '16px 0 8px' } }, h(Chips, { items: (CATS[S.pt] || SPORTS), cur: S.cat, onPick: x => go({ cat: x, ct: null, scr: 'level' }) })),
    h('div', { className: 'pt-fbar', style: { padding: '8px 0 16px', border: 0 } }, h(RefineSelects, { S, set })));
}

/* ---------- screens ---------- */
/* ---------- Compare (only in the compare prototype: window.PT_CMP) ----------
   Facts: FTW guide p.66-67 (adult boots crop, infant / kids / junior PLP sizes). Shot Overview Guide p.5 (Football T3 vs T2). */
const CMPX = { cropad: { by: 'Age group', rows: [['Default', 'Adult and all others', 'cropad', 'cropad', ''], ['Infant', '', 'plpinf', 'plpinf', 'Replaces default'], ['Kids', '', 'plpkid', 'plpkid', 'Replaces default'], ['Junior', '', 'plpjr', 'plpjr', 'Replaces default'], ['Teen', '', null, null, '']] },
  t2om: { by: 'Tier', shotov: true } };
const CmpRow = ({ r, go }) => {
  const [open, setOpen] = useState(false); const c = CMPX[r.id];
  if (!window.PT_CMP || !c || true) return h(Row, { r, go }); /* compare moved into the rule's own page */
  const n = c.shotov ? 1 : c.rows.filter(x => x[4]).length;
  return h('div', { className: 'cx-w' + (open ? ' open' : '') }, h(Row, { r, go }),
    h('button', { type: 'button', className: 'cx-tog', 'aria-expanded': c.shotov ? undefined : open, onClick: () => c.shotov ? go({ scr: 'shotov' }) : setOpen(!open) },
      'Differs by ' + c.by + ' · ' + n, h(A.Icon, { name: c.shotov ? 'arrow-right' : open ? 'chevron-up' : 'chevron-down', size: 16 })),
    open && !c.shotov ? h('div', { className: 'cx-exp' }, c.rows.map(([g, note, img, rid, tag]) => {
      const x = rid && R.find(y => y.id === rid);
      return h('div', { key: g, className: 'cx-g' + (x ? '' : ' mut') }, h('span', { className: 'cx-gn' }, h('b', null, g), note ? h('i', null, note) : null),
        h('span', { className: 'cx-gt' }, x ? h(F, null, h('b', null, x.t), h('span', null, x.s)) : 'Uses default'),
        h('span', { className: 'cx-tag' }, tag ? h(A.Badge, { size: 'small', type: 'info' }, tag) : null),
        imgOk(img) ? h('button', { type: 'button', className: 'cx-im', 'aria-label': 'Open ' + g + ' image full size', onClick: () => openLb(IMG(img), g + ' · ' + x.t) }, h('img', { src: IMG(img), alt: '' })) : h('span', { className: 'cx-im none' }));
    })) : null);
};
if (!R.some(x => x.id === 'shotsel')) R.push({ id: 'shotsel', type: 'sel', lvl: 'ftw', t: 'Shot selection: which shots to take', s: '9 shots by default. Tier and technology can add shots', views: 'all', imgs: [['plp', 'Do'], ['d1', 'Do']], topic: 'Shot selection', ver: 'v1', date: '14 Oct 2026', src: 'Shot Overview Guide p.4-5' });
ST_ID.shotsel = ['Shot', 'Shot selection'];
const TINC = { Composition: 'Crop, placement, camera angle, focus', Lighting: 'Set-up, shadow, exposure, special light', 'Mood & aesthetic': 'Attitude, colour and grade, moment', 'Post-production': 'Clean-up, colour, skin, compositing', 'Additional people': 'Count, arrangement, differentiation', 'Motion and edit': 'Camera move, speed, beats', 'Shot selection': 'Required, optional and conditional views', 'Set rules': 'Same across the set, shot limits', 'Product treatment': 'Closures, laces, fill, straps', 'Fit and drape': 'True fit, wrinkles, symmetry', 'Branding visibility': 'Logo orientation, hero never covered', 'Feature demonstration': 'How a feature is shown', Styling: 'Tuck, layering, hem and socks, garment state', 'Article pairing': 'Outfit slots, colour limits, companions', 'Multi-person pairing': 'Outfit rules across people', Pose: 'Pose mode, stance, hands, product interaction', 'Expression and gaze': 'Expression, gaze, head and chin', 'Hair and make-up': 'Hair, headwear, make-up', 'Grooming and jewellery': 'Body hair, nails, jewellery', 'Talent selection': 'Casting profile, count, exclusivity', 'Background and set': 'Background tone, set, location', Props: 'Non-adidas props: handling, branding', 'Effects and weather': 'Water drops, wind, weather', 'Scene selection': 'Allowed scenes', 'Prop selection': 'Allowed non-adidas props', 'Tech specs': 'Size and format' };
/* V1: a guideline's variations (e.g. PLP size by age group) fold into its default row, so the list stays scannable. */
const VARN = {};
const foldVar = (list, off) => { if (off) return list; const ids = new Set(list.map(x => x.id)), drop = new Set();
  for (const k in CMPX) { const c = CMPX[k]; if (!c.rows) continue; const fam = c.rows.map(x => x[3]).filter(Boolean), def = fam[0];
    if (!ids.has(def)) continue; const others = fam.slice(1).filter(i => ids.has(i)); others.forEach(i => drop.add(i));
    VARN[def] = others.length ? others.length + (others.length === 1 ? ' variation' : ' variations') + ' by ' + c.by.toLowerCase() : null; }
  return list.filter(x => !drop.has(x.id)); };
const cmpOf = id => { for (const k in CMPX) { const c = CMPX[k]; if (k === id || (c.rows && c.rows.some(x => x[3] === id))) return c; } return null; };
/* One Variations tab for every rule that has variations (compare prototype). Same header, same "Compare by", same neutral tags. */
const VTag = ({ t }) => t ? h('span', { className: 'vx-tag' }, t) : null;
const VHead = ({ axes, ax, set }) => h('div', { className: 'vx-hd' }, h('span', { className: 'vx-l' }, 'Compare by'),
  axes.length > 1 ? h('div', { className: 'pt-sel vf-tsel cx-ax' }, h(A.Select, { 'aria-label': 'Compare by', size: 'small', value: ax, onChange: v => set({ vax: v }), options: axes.map(k => ({ value: k, label: k })) })) : h('span', { className: 'vx-one' }, ax));
/* V2: a topic is one guideline. Its parts (sections) show on the topic page, each with its own "from". Section names: TGRP (Taxonomy, Christopher's N3). Which guideline sits in which part is ASSUMED. */
const ordL5 = l => ({ ecom: 0, ftw: 1, app: 1, acc: 1, fb: 2, sp: 2, pil: 3, sl: 4, partner: 4 })[l] || 0;
const partsOf = (t, rs) => { const names = TGRP[t] || [], m = new Map();
  rs.slice().sort((a, b) => ordL5(a.lvl) - ordL5(b.lvl)).forEach(x => { const k = (names.length && TG_ID[x.id]) || (names.length ? 'General' : x.t); m.set(k, (m.get(k) || []).concat([x])); });
  const ord = names.concat(['General']); return Array.from(m.entries()).sort((a, b) => (ord.indexOf(a[0]) + 1 || 99) - (ord.indexOf(b[0]) + 1 || 99)); };
const TopicRow5 = ({ t, rs, go }) => { const deep = rs.reduce((a, x) => ordL5(x.lvl) > ordL5(a.lvl) ? x : a, rs[0]), lk = rs.every(isLk), n = partsOf(t, rs).length, lv = [...new Set(rs.slice().sort((a, b) => ordL5(b.lvl) - ordL5(a.lvl)).map(x => lvN(x)))];
  const open = () => go({ scr: 'topic', tpn: t, tids: rs.map(x => x.id) });
  return h('div', { className: 'v2t c5-t' }, h('div', { role: 'button', tabIndex: 0, className: 'v2t-h', 'aria-label': 'Open ' + t, onClick: open, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } } },
    h(Ic, { r: rs.find(x => x.type !== 'sel') || rs[0] }), h('span', { className: 'pt-rt' }, h('b', null, t, lk ? h(LkTag) : null), h('span', null, TGRP[t] ? partsOf(t, rs).map(p => p[0]).join(' · ') : deep.t + (n > 1 ? ' · ' + n + ' parts' : ''))),
    h('span', { className: 'vf-from' }, 'from ' + lv.join(', ')), h('span', { className: 'v2t-cv c5-cvr' }, CHV(false)))); };
function TopicPage({ S, go }) {
  const t = S.tpn, rs = (S.tids || []).map(id => R.find(x => x.id === id)).filter(Boolean);
  if (!rs.length) return EmptyNote('No guidelines for this topic.');
  const parts = partsOf(t, rs), miss = (TGRP[t] || []).filter(n => !parts.some(p => p[0] === n));
  return h(F, null, h(Top, { crumbs: pathCrumbs(S, go, t), meta: stOf(rs[0])[0] + (TINC[t] ? ' · ' + TINC[t] : '') }),
    h(Card, { title: 'Parts · ' + parts.length, tip: 'One guideline per topic. Each part says which level it comes from. A narrower level can replace one part and keep the rest.' },
      parts.map(([name, xs]) => { const win = xs.reduce((a, x) => ordL5(x.lvl) >= ordL5(a.lvl) ? x : a, xs[0]), old = xs.filter(x => x !== win && ordL5(x.lvl) < ordL5(win.lvl));
        return h('section', { key: name, className: 'tp-sec' },
          h('div', { className: 'tp-sh' }, h('h3', null, name), h('span', { className: 'vy-from' }, 'from ' + lvN(win))),
          xs.filter(x => !old.includes(x)).map(x => h('div', { key: x.id, className: 'tp-g' },
            h('div', { className: 'tp-txt' }, h('b', null, x.t, isLk(x) ? h(LkTag) : null), h('span', null, x.s), x.onlyIf ? h('span', { className: 'tp-if' }, x.onlyIf) : null,
              h('button', { type: 'button', className: 'vy-lnk tp-open', onClick: () => go({ scr: 'detail', g: x.id }) }, 'Open guideline')),
            h(Thumbs, { r: x }))),
          old.length ? h('p', { className: 'tp-repl' }, 'Replaces the ' + [...new Set(old.map(lvN))].join(', ') + ' version of this part') : null); }),
      miss.length ? h('p', { className: 'tp-miss' }, 'No guideline yet for: ' + miss.join(', ')) : null));
}
const OtherGroups = ({ r, c, go }) => h(Card, { title: 'Variations by ' + c.by.toLowerCase() },
  h('div', { className: 'vy-list', role: 'table', 'aria-label': 'Variations by ' + c.by.toLowerCase() },
    c.rows.map(([g, note, img, rid, tag]) => {
    const x = rid && R.find(y => y.id === rid); const me = rid === r.id; const rel = x ? (g === 'Default' ? 'Default' : tag || 'Replaces default') : 'Uses default';
    return h('div', { key: g, role: 'row', className: 'vy-r' + (x ? '' : ' mut'), 'aria-current': me ? 'true' : undefined },
      h('div', { className: 'vy-g', role: 'cell' }, g, note ? h('small', null, note) : null),
      h('div', { className: 'vy-t', role: 'cell' }, x ? h(F, null, me ? h('b', null, x.t) : h('button', { type: 'button', className: 'vy-lnk', onClick: () => go({ scr: 'detail', g: rid, tab: 'others' }) }, x.t), h('span', null, x.s)) : h('span', null, 'Same as default')),
      h('div', { className: 'vy-m', role: 'cell' }, x ? h('span', { className: 'vy-from' }, 'from ' + (lvN(x) || '')) : null, h(VTag, { t: rel })),
      h('div', { role: 'cell' }, imgOk(img) ? h('button', { type: 'button', className: 'cx-im', 'aria-label': 'Open ' + g + ' image full size', onClick: () => openLb(IMG(img), g + ' · ' + x.t) }, h('img', { src: IMG(img), alt: '' })) : null));
  })));
/* Variations tab (compare prototype only). Facts: Shot Overview Guide p.4-5: Tier 2 adds on-model still + video; Reflective / glow adds lateral reflective + detail 4. */
const VCOLS = [['plp', 'PLP lateral', 'plp'], ['pdp', 'PDP lateral', 'pdp'], ['medial', 'Side medial', 'medial'], ['top', 'Top', 'top'], ['bottom', 'Bottom', 'bottom'], ['flt', 'Front lateral top', 'flt'], ['blt', 'Back lateral top', 'blt'], ['d1', 'Detail 1', 'd1'], ['d2', 'Detail 2', 'd2'], ['onmodel', 'On-model still', 'onmodel'], ['video', 'On-model video', null], ['refl', 'Lateral reflective', 'refl'], ['d4', 'Detail 4 reflective', 'refl2']];
const BASE = ['plp', 'pdp', 'medial', 'top', 'bottom', 'flt', 'blt', 'd1', 'd2'];
const VAX = { Tier: { word: 'tiers', rows: [['Tier 3', 'Default', BASE], ['Tier 2', 'Adds to default', BASE.concat(['onmodel', 'video'])], ['Tier 1', '', null]] },
  Technology: { word: 'technologies', rows: [['No technology', 'Default', BASE], ['Reflective / glow', 'Adds to default', BASE.concat(['refl', 'd4'])]] } };

/* Topic groups (compare prototype). Group names: Taxonomy section 3, "Includes". Which guideline sits in which group is ASSUMED (not tagged in the data yet). */
const TGRP = { Composition: ['Crop', 'Placement and whitespace', 'Camera angle', 'Lens and focal length', 'Depth and perspective', 'Focus', 'Across the carousel'],
  Lighting: ['Set-up', 'Shadow on set', 'Exposure and evenness', 'Special light'],
  'Post-production': ['Shadow and clean-up', 'Colour fidelity', 'Skin and body', 'Compositing'],
  'Shot selection': ['Required, optional and conditional views', 'Detail count and bucket', 'Feature views'],
  'Product treatment': ['Closures', 'Laces and strings', 'Fill', 'Straps and trims'] };
const TG_ID = { cropad: 'Crop', plpinf: 'Crop', plpkid: 'Crop', plpjr: 'Crop', bootkid: 'Crop', right: 'Across the carousel', combo: 'Across the carousel', t2om: 'Across the carousel', fw26om: 'Across the carousel', ss27led: 'Across the carousel',
  light: 'Set-up', refl: 'Special light', post: 'Shadow and clean-up', details: 'Detail count and bucket', shotsel: 'Required, optional and conditional views', tucked: 'Laces and strings', cross: 'Laces and strings', skate: 'Laces and strings' };
const TV = window.PT_CMP ? (new URLSearchParams(location.search).get('tv') || 'groups') : 'flat'; /* topic variant for the final test: flat | groups | tabs */
const tpL = (t, n, strong) => h('span', { className: 'vf-ol' + (strong ? ' vf-tp' : '') }, t, h('span', { className: 'vf-optn' }, n));
const grpL = (t, g, n) => h('span', { className: 'vf-ol vf-og' + (n ? '' : ' off') }, h('span', { className: 'vf-ogp' }, t + ' · '), g, h('span', { className: 'vf-optn' }, n || '–'));
const Variations = ({ S, set }) => {
  const ax = VAX[S.vax] ? S.vax : 'Tier', A0 = VAX[ax];
  const on = A0.rows.filter(x => x[2]);
  const def = on[0][2];
  const all = VCOLS.filter(c => on.some(x => x[2].includes(c[0])));
  const cols = all.filter(c => !def.includes(c[0])).concat(all.filter(c => def.includes(c[0]))); /* shots that differ first, so they never hide behind a scroll */
  const cell = (c, row) => row[2].includes(c[0]) ? (def.includes(c[0]) ? h(A.Icon, { name: 'check', size: 16 }) : h('b', { className: 'vx-add' }, 'Added')) : h('span', { className: 'vx-no' }, '–');
  return h(Card, { title: 'Variations', right: h(VHead, { axes: Object.keys(VAX), ax, set }) },
    h('div', { className: 'cx-tbl' }, h('table', { className: 'vx-tb' },
      h('thead', null, h('tr', null, h('th', { className: 'vx-c1' }, ax), cols.map(c => h('th', { key: c[0] },
        h('button', { type: 'button', className: 'vx-th', 'aria-label': 'Open ' + c[1] + ' full size', disabled: !c[2], onClick: () => c[2] && openLb(IMG(c[2]), c[1], cols.filter(z => z[2]).map(z => ({ src: IMG(z[2]), cap: z[1] }))) }, c[2] ? h('img', { src: IMG(c[2]), alt: '' }) : h(Ph, { size: 18 })), h('span', null, c[1]))))),
      h('tbody', null, A0.rows.map(row => h('tr', { key: row[0], className: row[2] ? '' : 'mut' }, h('td', { className: 'vx-c1' }, h('b', null, row[0]), h(VTag, { t: row[1] })),
        row[2] ? cols.map(c => h('td', { key: c[0] }, cell(c, row))) : h('td', { colSpan: cols.length, className: 'vx-ud' }, 'Same shots as the default')))))));
};
const SOV = ['plp', 'pdp', 'medial', 'top', 'bottom', 'flt', 'blt', 'd1', 'd2', 'onmodel', 'video'];
function ShotOv({ S, go }) {
  const vs = SOV.map(id => VIEWS.find(v => v.id === id));
  const tiers = [['Tier 3', 'Tier level 180', v => v.t3 === 1], ['Tier 2', 'Tier level 1880', () => true]];
  const diff = v => tiers.map(t => t[2](v)).some((x, i, a) => x !== a[0]);
  const cell = (v, on) => h('div', { className: 'cx-sc' + (diff(v) ? ' df' : '') }, !on ? h('span', { className: 'cx-x' }, 'Not used')
    : imgOk(v.img) ? h('button', { type: 'button', className: 'cx-sim', 'aria-label': 'Open ' + v.n + ' full size', onClick: () => openLb(IMG(v.img), v.n) }, h('img', { src: IMG(v.img), alt: v.n })) : h('div', { className: 'cx-sim' }, h(Ph, { size: 20 })));
  return h(F, null,
    h(Top, { crumbs: [{ label: 'All e-com', onClick: () => go({ scr: 'guides', cat: null, ct: null }) }, { label: 'Footwear', onClick: () => go({ scr: 'guides', cat: null, ct: null }) }, { label: 'Football', onClick: () => go({ scr: 'level', cat: 'Football', ct: null }) }, { label: 'Shot overview' }], meta: 'Shot selection · from the library' }),
    h(Card, { title: 'Shot overview · Football boots', tip: 'Which shots to take for each tier. Built from the Shot selection rules in the library. Highlighted columns differ between tiers.' },
      h('p', { className: 'cx-sub' }, 'Differs in 2 shots: On-model still and Video. Tier 2 only.'),
      h('div', { className: 'cx-tbl' },
        h('div', { className: 'cx-tr cx-th' }, h('div', { className: 'cx-t1' }, 'Tier'), vs.map(v => h('div', { key: v.id, className: 'cx-sc' + (diff(v) ? ' df' : '') }, v.n))),
        tiers.map(([n, sub, f]) => h('div', { key: n, className: 'cx-tr' }, h('div', { className: 'cx-t1' }, h('b', null, n), h('span', null, sub)), vs.map(v => h(F, { key: v.id }, cell(v, f(v))))))),
      h('div', { className: 'cx-leg' }, h('span', { className: 'cx-key' }), 'Differs between tiers · Tier 1 is not in the Shot Overview Guide')));
}
try { if (!document.getElementById('cx-css')) { const st = document.createElement('style'); st.id = 'cx-css'; st.textContent = [
'.cx-w{border-bottom:1px solid var(--gray-100)}.cx-w>.pt-r{border-bottom:0!important}.cx-tog{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:4px;margin:-4px 0 12px 64px;font-size:13px;color:var(--gray-900)}.cx-tog:hover{text-decoration:underline}.cx-tog:focus-visible{box-shadow:var(--focus-ring)}',
'.cx-exp{margin:0 8px 16px 64px;background:var(--gray-50);padding:4px 16px}.cx-g{display:flex;align-items:center;gap:16px;padding:10px 0;border-bottom:1px solid var(--gray-200);font-size:13px}.cx-g:last-child{border-bottom:0}.cx-g.mut{color:var(--gray-600)}',
'.cx-gn{width:200px;flex:none;display:flex;flex-direction:column}.cx-gn b{font-weight:600}.cx-gn i,.cx-gt span{font-style:normal;font-size:12px;color:var(--gray-600)}.cx-gt{flex:1;display:flex;flex-direction:column;gap:2px}.cx-gt b{font-weight:600}.cx-tag{width:130px;flex:none;text-align:right}',
'.cx-im{all:unset;width:56px;height:56px;flex:none;cursor:zoom-in;background:#EEF0F0}.cx-im img{width:56px;height:56px;object-fit:cover;display:block}.cx-im.none{cursor:default;background:none}.cx-im:focus-visible,.cx-sim:focus-visible{box-shadow:var(--focus-ring)}',
'.cx-sub{margin:8px 0 0!important;font-size:14px;color:var(--gray-700)}.cx-tbl{overflow-x:auto;margin-top:16px}.cx-tr{display:flex;gap:3px;align-items:center;padding:12px 0;border-bottom:1px solid var(--gray-100);min-width:max-content}.cx-th{font-size:12px;font-weight:600;color:var(--gray-700);align-items:flex-end}',
'.cx-t1{width:100px;flex:none;display:flex;flex-direction:column;font-size:14px}.cx-t1 span{font-size:12px;color:var(--gray-600)}.cx-t1 b{font-weight:600}.cx-sc{width:72px;font-size:11px;flex:none;display:flex;justify-content:center;text-align:center;padding:4px 0}.cx-sc.df{background:var(--blue-100)}',
'.cx-sim{all:unset;width:64px;height:64px;cursor:zoom-in;background:#EEF0F0;display:block}.cx-sim img{width:64px;height:64px;object-fit:cover;display:block}.cx-x{width:64px;height:64px;text-align:center;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--gray-600);border:1px dashed var(--gray-300)}',
'.cx-in{margin:16px 0 0!important;padding:0!important;background:none!important}.cx-g.me{background:var(--gray-50);box-shadow:-12px 0 0 var(--gray-50),12px 0 0 var(--gray-50)}.cx-lnk{all:unset;cursor:pointer;font-weight:600;color:var(--gray-900);text-decoration:underline;text-decoration-color:transparent;text-underline-offset:3px}.cx-lnk:hover{text-decoration-color:currentColor}.cx-lnk:focus-visible{box-shadow:var(--focus-ring)}.cx-im img{object-fit:contain!important;background:#EBEFEF}',
'.cx-axw{display:flex;align-items:center;gap:4px}.cx-axl{font-size:13px;color:var(--gray-600)}.cx-ax{width:auto!important;margin-left:0!important}.cx-key{border:1px solid var(--blue-300,#B2CCFF)}.cx-key2{display:flex;align-items:center;gap:6px;margin-top:4px!important}.cx-tr.mut{color:var(--gray-600)}.cx-tr.mut b{font-weight:400}.cx-ud{font-size:13px;color:var(--gray-600)}',
'.vx-hd{display:flex;align-items:center;gap:6px;font-size:13px}.vx-l{color:var(--gray-600)}.vx-one{color:var(--gray-900);padding:0 8px}',
'.vx-tag{display:inline-block;font-size:12px;line-height:20px;padding:0 8px;border-radius:10px;background:var(--gray-100);color:var(--gray-700);white-space:nowrap}',
'.vx-list{margin-top:16px}.vx-r{display:grid;grid-template-columns:minmax(120px,180px) minmax(0,1fr) auto 56px;gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--gray-100);font-size:13px}.vx-r:last-child{border-bottom:0}',
'.vx-g,.vx-t{display:flex;flex-direction:column;gap:2px;min-width:0}.vx-g b,.vx-t b{font-weight:600;font-size:14px}.vx-g span,.vx-t span{color:var(--gray-600)}.vx-r.mut{color:var(--gray-600)}.vx-r.mut b{font-weight:400}.vx-r.me{background:var(--gray-50);box-shadow:-12px 0 0 var(--gray-50),12px 0 0 var(--gray-50)}',
'.vx-tb{border-collapse:collapse;margin-top:16px;min-width:100%}.vx-tb th{vertical-align:top;padding:0 4px 12px;font-size:12px;font-weight:600;color:var(--gray-700);text-align:center;width:72px}.vx-tb th span{display:block;margin-top:6px;line-height:16px}',
'.vx-tb th.vx-c1,.vx-tb td.vx-c1{text-align:left;width:130px;padding-left:0}.vx-tb th.vx-c1{vertical-align:bottom;font-size:13px;color:var(--gray-900)}.vx-th{all:unset;display:block;width:64px;height:64px;margin:0 auto;background:#EBEFEF;cursor:zoom-in}.vx-th img{width:64px;height:64px;object-fit:contain;display:block}.vx-th:focus-visible{box-shadow:var(--focus-ring)}.vx-th:disabled{cursor:default;display:flex;align-items:center;justify-content:center}',
'.vx-tb td{border-top:1px solid var(--gray-100);padding:14px 4px;text-align:center;font-size:13px;height:28px}.vx-tb td.vx-c1 b{display:block;font-weight:600;font-size:14px;margin-bottom:4px}.vx-tb tr.mut td{color:var(--gray-600)}.vx-tb tr.mut b{font-weight:400}.vx-tb td.vx-ud{text-align:left}.vx-add{font-weight:600}.vx-no{color:var(--gray-400)}',
'.cx-leg{display:flex;align-items:center;gap:8px;margin-top:12px;font-size:13px;color:var(--gray-700)}.cx-key{width:14px;height:14px;background:var(--blue-100)}.cx-ovl{all:unset;cursor:pointer;font-size:13px;color:var(--gray-900);text-decoration:underline;text-underline-offset:3px;text-transform:none;letter-spacing:0;font-weight:400;margin-left:12px}.cx-ovl:hover{text-decoration:underline}'].join(''); document.head.appendChild(st); } } catch (e) {}

function Screen(p) {
  const f = { home: Home, guides: Guides, level: Level, shot: Shot, detail: Detail, topic: TopicPage, shotov: ShotOv, search: SearchRes, add: Add, health: Health, test: TestReq, versions: Versions }[p.S.scr];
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
  const diff = (CATS[S.pt] || SPORTS).filter(c => sportOwn(S.pt, c).length), same = (CATS[S.pt] || SPORTS).filter(c => !sportOwn(S.pt, c).length);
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
  if (!S.pt) return h(F, null, h(Top, { crumbs: [{ label: 'All e-com' }] }), h(Applies, { S, set, go, lvls: lvlsFor(Object.assign({}, S, { cat: null })), title: 'Applies to all of e-com' }));
  return h(F, null,
    h(Top, { crumbs: pathCrumbs(S, go) }),
    h(ShotGrid, { S, set, go }),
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
  const glOnly = !!(S.mkts && S.mkts.includes('Global'));
  const mkA = S.mkts ? (S.mkts.length && !glOnly ? S.mkts : null) : (MK.includes(S.mkt) ? [S.mkt] : null);
  const mk = mkA ? (S.mkts ? mkLabel(mkA) : mkA.join(', ')) : null;
  const anyMk = !!(S.mkts && !S.mkts.length); /* no market picked = every market */
  const inMk = x => x.local && (anyMk || (mkA && mkA.some(m => x.local.includes(m) || (x.local.includes('Latin America') && LAT.includes(m)))));
  const locM = mk ? loc.filter(inMk) : loc;

  const tpOk = x => { const [sj, tp] = stOf(x), t = (S.tpcBy || {})[sj], g = (S.grpBy || {})[sj]; return !t || t === 'all' || (tp === t && (!g || TG_ID[x.id] === g)); };
  const allL = S.mkts ? all.filter(x => (!x.local || inMk(x)) && tpOk(x)) : all; /* one pool: the type counts match the list */
  const tabs = h('div', { style: { marginTop: 16 } }, h(A.Tabs, { size: 'small', tabs: [{ label: 'Global · ' + glob.length, value: 'global' }, { label: 'Local · ' + loc.length, value: 'local' }], value: gl, onChange: x => set({ gl: x }) }));
  const showSel = h('div', { className: 'pt-sel', style: { width: 200 } }, h(A.Select, { label: S.mkts ? undefined : 'Show', 'aria-label': 'Show', size: 'small', value: S.show, onChange: x => set({ show: x }), options: [{ value: 'all', label: optL(QUIET || S.v === 5 ? 'All types' : 'All', allL.length) }, { value: 'guide', label: optL('Creative guidelines', allL.filter(x => x.type !== 'sel').length) }, { value: 'sel', label: optL('Rules', allL.filter(x => x.type === 'sel').length) }] }));
  const nC = mkA ? mkA.length : 0;
  const where = anyMk ? 'in all markets' : !mkA ? 'globally' : nC === 1 ? 'in ' + mkA[0] : 'in ' + nC + ' markets';
  const whereTip = nC > 1 ? mkParts(mkA).join(', ') + '. ' : '';
  if (S.mkts) {
    const rows = foldVar(list.filter(x => !x.local || inMk(x)), S.v === 5);
    const hasLoc = rows.some(inMk);
    const bySubj = SUBJ.map(([sj, ic]) => [sj, ic, rows.filter(x => stOf(x)[0] === sj)]).filter(x => x[2].length);
    if (window.PT_LIST === 'level') {
      /* Variant A: grouped by where a guideline comes from (old V1 logic). Topic from the side panel filters the rows. */
      const tpc = S.subj ? (S.tpcBy || {})[S.subj] : null;
      const rowsA = rows.filter(x => !tpc || tpc === 'all' || stOf(x)[1] === tpc);
      const locA = rowsA.filter(inMk);
      const byLvl = lvls.slice().reverse().map(l => [l, rowsA.filter(x => x.lvl === l && !inMk(x))]).filter(x => x[1].length);
      const head = (t, n) => h('div', { className: 'vf-sjh vf-lvh' }, h('span', null, t), h('span', { className: 'vf-n' }, n));
      return h(Card, { title: 'Applies ' + where + ' · ' + rowsA.length, tip: whereTip + 'Grouped by where each guideline comes from: the narrowest level first. A market version replaces one global guideline in that market.', right: showSel },
        mk && !locA.length ? h('div', { className: 'vf-banner' }, h(A.InlineMessage, { type: 'info' }, (nC === 1 ? 'No local guidelines for ' + mkA[0] : 'No local guidelines for these ' + nC + ' markets') + '. Global guidelines apply.')) : null,
        locA.length ? h('section', { className: 'vf-sj' }, head((nC === 1 ? mkA[0] : 'Market') + ' version', locA.length), locA.map(x => h(Row, { key: x.id, r: x, go }))) : null,
        byLvl.length ? byLvl.map(([l, rs]) => h('section', { key: l, className: 'vf-sj' }, head(l === lvls[lvls.length - 1] ? LV[l] + ' only' : 'From ' + LV[l], rs.length), rs.map(x => h(Row, { key: x.id, r: x, go }))))
          : EmptyNote('No guidelines for these filters.'));
    }
    const SPL = !!window.PT_SPLIT || QUIET, tbS = S.tpcBy || {}, tpS = S.subj && tbS[S.subj] && tbS[S.subj] !== 'all' ? tbS[S.subj] : null;
    const rowsAS = SPL ? R.filter(x => lvls.includes(x.lvl) && inScope(x, S) && fits(x, Object.assign({}, S, { subj: null })) && (!x.local || inMk(x))).filter(x => S.show === 'sel' ? x.type === 'sel' : S.show === 'guide' ? x.type !== 'sel' : true) : rows, totAll = rowsAS.length, nSj = sj => rowsAS.filter(x => stOf(x)[0] === sj).length;
    const shownN = rows.filter(x => !tpS || stOf(x)[1] === tpS).length;
    if (S.v === 4 || S.v === 5) {
      const V5 = S.v === 5, RM = V5 ? (new URLSearchParams(location.search).get('row') || 'a') : 'a';
      /* V2 (Christopher): one row per topic, grouped by subject. A topic opens to its guidelines. */
      const tbT = S.tpcBy || {}, ordL = l => ({ ecom: 0, ftw: 1, app: 1, acc: 1, fb: 2, sp: 2, pil: 3, sl: 4, partner: 4 })[l] || 0;
      const grpsT = SUBJ.map(([sj, ic]) => { const rs = rows.filter(x => stOf(x)[0] === sj && (!tbT[sj] || tbT[sj] === 'all' || stOf(x)[1] === tbT[sj]));
        const tps = Array.from(new Set(rs.map(x => stOf(x)[1]))).map(t => [t, rs.filter(x => stOf(x)[1] === t)]).sort((a, b) => { const o = STOPICS[sj].concat(['Tech specs']); return o.indexOf(a[0]) - o.indexOf(b[0]); }); return [sj, ic, tps]; }).filter(g => g[2].length);
      const varCell = vr => { if (!vr) return h('span', { className: 'v2t-var none' }, 'No variations');
        const c = cmpOf(vr.id), n = c && c.rows ? c.rows.filter(x => x[2] && x[0] !== 'Default').length : 0, by = vr.id === 'shotsel' ? 'tier' : (c && c.by ? c.by.toLowerCase() : '');
        return h('span', { className: 'v2t-var' }, h('span', null, (n ? n + ' by ' : 'By ') + by), h('span', { 'aria-hidden': true }, '·'), h('button', { type: 'button', className: 'cx-lnk', onClick: e => { e.stopPropagation(); go({ scr: 'detail', g: vr.id, tab: vr.id === 'shotsel' ? 'vars' : 'others' }); } }, 'Compare')); };
      const topicRow = ([t, rs]) => { if (V5) return h(TopicRow5, { key: t, t, rs, go });
        const open = RM === 'c' ? S.c5dr === t : !!(S.tOpen || {})[t], deep = rs.reduce((a, x) => ordL(x.lvl) > ordL(a.lvl) ? x : a, rs[0]), lk = rs.every(isLk), vr = rs.find(x => x.id === 'shotsel' || cmpOf(x.id));
        return h('div', { key: t, className: 'v2t' + (open ? ' v2t-on' : '') + (V5 ? ' c5-t' : '') },
          h('div', { role: 'button', tabIndex: 0, className: 'v2t-h', 'aria-expanded': open, onClick: () => RM === 'c' ? set({ c5dr: open ? null : t }) : set({ tOpen: Object.assign({}, S.tOpen, { [t]: !open }) }), onKeyDown: e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); RM === 'c' ? set({ c5dr: open ? null : t }) : set({ tOpen: Object.assign({}, S.tOpen, { [t]: !open }) }); } } },
            h(Ic, { r: rs.every(x => x.type === 'sel') ? rs[0] : (rs.find(x => x.type !== 'sel') || rs[0]) }), h('span', { className: 'pt-rt' }, h('b', null, t, lk ? h(LkTag) : null), h('span', null, V5 ? deep.t : (TINC[t] ? TINC[t] + ' · ' : '') + rs.length + (rs.length === 1 ? ' guideline' : ' guidelines')), V5 && rs.length > 1 ? h('span', { className: 'c5-more' }, (rs.length - 1) + ' more from ' + [...new Set(rs.filter(x => x !== deep).map(x => lvN(x)))].join(', ')) : null),
            h('span', { className: 'vf-from' }, V5 ? 'from ' + lvN(deep) : 'from ' + [...new Set(rs.map(x => lvN(x)))].join(', ')), (V5 ? null : varCell(vr)), h('span', { className: 'v2t-cv' + (RM === 'c' ? ' c5-cvr' : '') }, CHV(RM === 'c' ? false : open))),
          open && RM !== 'c' ? h('div', { className: 'v2t-b' + (RM === 'b' ? ' c5-titles' : '') },
            rs.slice().sort((a, b) => ordL(b.lvl) - ordL(a.lvl)).map(x => h(Row, { key: x.id, r: x, go }))) : null); };
      const nT = grpsT.reduce((a, g) => a + g[2].length, 0), nG = g => g[2].reduce((a, t) => a + t[1].length, 0), nList = grpsT.reduce((a, g) => a + nG(g), 0);
      const subjSelT = h('div', { className: 'pt-sel vf-tsel', style: { width: 170 } }, h(A.Select, { 'aria-label': 'Subject', size: 'small', value: S.subj || '', onChange: x => set({ subj: x || null, tpcBy: {} }), options: [{ value: '', label: optL('All subjects', null) }].concat(SUBJ.map(x => x[0]).filter(x => S.subj === x || rows.some(y => stOf(y)[0] === x) || nIn(S, { subj: x }) > 0).map(x => ({ value: x, label: optL(x, null) }))) }));
      const path = [['All e-com', true], [S.pt], [S.pgrp], [S.pcat], [S.cat], [S.pil], [S.sl]].filter(x => x[0] && x[0] !== true ? true : x[1]).map(x => x[0]);
      const SPEC = { aud: r => r.aud, season: r => r.season, feat: r => r.feat };
      const gen5 = [['partner', S.partner], ['pil', S.pil], ['sl', S.sl], ['gen', S.gen], ['aud', S.aud], ['wear', S.wear], ['season', S.season], ['made', S.made], ['feat', S.feat]].filter(x => x[1] && !(SPEC[x[0]] && rows.some(SPEC[x[0]]))).map(x => x[1]);
      const drT = RM === 'c' && S.c5dr ? grpsT.flatMap(g => g[2]).find(x => x[0] === S.c5dr) : null;
      return h(Card, { title: (V5 ? 'Guidelines' : 'Applies ' + where) + ' · ' + nList, tip: whereTip + 'One row per topic. Open a topic to see its guidelines.' + (V5 ? ' “From” says which level a guideline comes from: All e-com is the broadest, then division, business unit and sport. A narrower one wins.' : ''), right: h('div', { className: 'v2-ctl' }, subjSelT, showSel) },
        V5 && gen5.length ? h('p', { className: 'c5-note' }, 'No guidelines just for ' + gen5.join(', ') + ' yet. The general ones apply.') : null,
        drT ? h('div', { className: 'c5-dr', role: 'dialog', 'aria-label': drT[0] }, h('div', { className: 'c5-drh' }, h('div', null, h('div', { className: 'pt-meta' }, stOf(drT[1][0])[0]), h('h3', null, drT[0])), h(A.IconButton, { icon: 'close', label: 'Close', size: 'small', onClick: () => set({ c5dr: null }) })),
          h('p', { className: 'pt-meta' }, (TINC[drT[0]] || '') + ' · ' + drT[1].length + (drT[1].length === 1 ? ' guideline' : ' guidelines')), drT[1].map(x => h(Row, { key: x.id, r: x, go }))) : null,

        mk && !hasLoc ? h('div', { className: 'vf-banner' }, h(A.InlineMessage, { type: 'info' }, (nC === 1 ? 'No local guidelines for ' + mkA[0] : 'No local guidelines for these ' + nC + ' markets') + '. Global guidelines apply.')) : null,
        V5 ? null : h('div', { className: 'v2-leg', 'aria-label': 'Colour key' }, h('span', null, h('i', { style: { background: 'var(--blue-500)' } }), 'Creative guideline'), h('span', null, h('i', { style: { background: 'var(--yellow-700)' } }), 'Rule')),

        grpsT.length ? h('div', { className: 'v2-list' }, grpsT.map(([sj, ic, tps]) => h('section', { key: sj, className: 'vf-sj v2-sj' }, h('div', { className: 'vf-sjh' }, h(A.Icon, { name: ic, size: 20 }), h('span', null, sj), h('span', { className: 'vf-n' }, nG([sj, ic, tps]))), tps.map(topicRow))))
          : EmptyNote('No guidelines for these filters.'));
    }
    const subjSel = QUIET ? h('div', { className: 'pt-sel vf-tsel', style: { width: 170 } }, h(A.Select, { 'aria-label': 'Subject', size: 'small', value: S.subj || '', onChange: x => set({ subj: x || null, tpcBy: {}, grpBy: {} }), options: [{ value: '', label: optL('All subjects', totAll) }].concat(SUBJ.map(x => x[0]).filter(x => S.subj === x || nSj(x) > 0).map(x => ({ value: x, label: optL(x, nSj(x)) }))) })) : null;
    /* Topic depends on Subject: it shows next to it once a subject is picked, with that subject's topics only */
    /* Topic: always there. With no subject it lists every topic under its subject; picking a topic also picks its subject. */
    const tpcSel = QUIET ? (() => { const tb = S.tpcBy || {}, gb = S.grpBy || {};
      const sjs = (S.subj ? [S.subj] : SUBJ.map(x => x[0])).map(sj => { const rsS = rows.filter(x => stOf(x)[0] === sj); return [sj, rsS, (STOPICS[sj].concat(['Tech specs'])).map(t => [t, rsS.filter(x => stOf(x)[1] === t)]).filter(x => x[1].length)]; }).filter(x => x[2].length);
      const cs = S.subj, cur = cs && tb[cs] && tb[cs] !== 'all' ? tb[cs] : null, gcur = cur && TV !== 'flat' && TGRP[cur] && TGRP[cur].includes(gb[cs]) ? gb[cs] : null;
      const gopts = (sj, t, xs) => { if (TV === 'flat' || !TGRP[t]) return []; const gs = TGRP[t].map(g => [g, xs.filter(x => TG_ID[x.id] === g).length]).filter(x => x[1]); return gs.length > 1 ? gs.map(([g, k]) => ({ value: sj + '|' + t + '::' + g, label: grpL(t, g, k) })) : []; };
      const opts = [{ value: 'all', label: optL('All topics', S.subj ? (sjs[0] ? sjs[0][1].length : 0) : rows.length) }].concat(sjs.flatMap(([sj, rsS, tps]) => (S.subj ? [] : [{ value: 'subj|' + sj, label: h('span', { className: 'vf-osj' }, sj) }]).concat(tps.flatMap(([t, xs]) => [{ value: sj + '|' + t, label: tpL(t, xs.length, true) }].concat(gopts(sj, t, xs))))));
      return h('div', { className: 'pt-sel vf-tsel vf-tpm', style: { width: 220 } }, h(A.Select, { 'aria-label': 'Topic', size: 'small', value: cur ? cs + '|' + cur + (gcur ? '::' + gcur : '') : 'all', options: opts,
        onChange: v => { if (v === 'all') return set({ tpcBy: Object.assign({}, tb, cs ? { [cs]: 'all' } : {}), grpBy: Object.assign({}, gb, cs ? { [cs]: null } : {}) });
          const [sj, rest] = String(v).split('|'); if (sj === 'subj') return set({ subj: rest });
          const [t, g] = rest.split('::'); set({ subj: sj, tpcBy: Object.assign({}, tb, { [sj]: t }), grpBy: Object.assign({}, gb, { [sj]: g || null }) }); } })); })() : null;
    const shownIn = rs => { const tb = S.tpcBy || {}, gb = S.grpBy || {}, sj = stOf(rs[0])[0], tps = (STOPICS[sj].concat(['Tech specs'])).map(t => [t, rs.filter(x => stOf(x)[1] === t)]).filter(x => x[1].length);
      const cur = tps.some(x => x[0] === tb[sj]) ? tb[sj] : 'all', gcur = TV !== 'flat' && cur !== 'all' && TGRP[cur] && TGRP[cur].includes(gb[sj]) ? gb[sj] : null;
      return cur === 'all' ? tps.flatMap(x => x[1]) : rs.filter(x => stOf(x)[1] === cur && (!gcur || TG_ID[x.id] === gcur)); };
    const nShown = bySubj.reduce((a, g) => a + shownIn(g[2]).length, 0);
    return h(Card, { title: 'Applies ' + where + ' · ' + nShown, right: showSel, tip: whereTip + 'Every guideline that applies here. Each row says the level it comes from: All e-com, the division or the sport. A market version replaces the global one in that market.' },
      (() => { const own = [S.partner, S.pil, S.sl].filter(Boolean); return own.length ? h('p', { className: 'c5-note' }, 'No guidelines just for ' + own.join(' › ') + ' yet. ' + S.cat + ' and broader guidelines apply.') : null; })(),
      SPL && !QUIET && S.subj ? h('p', { className: 'vf-showing' }, h('span', null, 'Showing ' + nShown + ' of ' + totAll + ' · only ' + S.subj + (tpS ? ' › ' + tpS : '')), h('button', { type: 'button', className: 'vf-clr', onClick: () => set({ subj: null }) }, 'Show all')) : null,
      mk && !hasLoc ? h('div', { className: 'vf-banner' }, h(A.InlineMessage, { type: 'info' }, h('b', null, (nC === 1 ? 'No local guidelines for ' + mkA[0] : 'No local guidelines for these ' + nC + ' markets') + '.'), ' Global guidelines apply.')) : null,
      QUIET ? h('div', { className: 'vf-strow', role: 'group', 'aria-label': 'Subject and topic' }, subjSel, tpcSel) : null,
      bySubj.length ? bySubj.map(([sj, ic, rs]) => {
        const tps = (STOPICS[sj].concat(['Tech specs'])).map(t => [t, rs.filter(x => stOf(x)[1] === t)]).filter(x => x[1].length);
        const tb = S.tpcBy || {}, cur = tps.some(x => x[0] === tb[sj]) ? tb[sj] : 'all';
        const gb = S.grpBy || {}, gcur = TV !== 'flat' && cur !== 'all' && TGRP[cur] && TGRP[cur].includes(gb[sj]) ? gb[sj] : null;
        const shown = shownIn(rs);
        const gopts = (t, xs) => { if (TV === 'flat' || !TGRP[t]) return []; const gs = TGRP[t].map(g => [g, xs.filter(x => TG_ID[x.id] === g).length]).filter(x => x[1]); /* only groups with guidelines, and only when there are 2+ to choose from */ return gs.length > 1 ? gs.map(([g, n]) => ({ value: t + '::' + g, label: grpL(t, g, n) })) : []; };
        const pick = tps.length > 1 ? h('div', { className: 'pt-sel vf-tsel' }, h(A.Select, { 'aria-label': sj + ' topic', size: 'small', value: gcur ? cur + '::' + gcur : cur,
          onChange: v => { const [t, g] = String(v).split('::'); set({ tpcBy: Object.assign({}, tb, { [sj]: t }), grpBy: Object.assign({}, gb, { [sj]: g || null }) }); },
          options: [{ value: 'all', label: optL('All topics', rs.length) }].concat(tps.flatMap(([t, xs]) => [{ value: t, label: TV === 'groups' ? tpL(t, xs.length, true) : optL(t, xs.length) }].concat(gopts(t, xs)))) })) : h('span', { className: 'vf-one' }, tps[0][0]);
        const setT = (t, g) => set({ tpcBy: Object.assign({}, tb, { [sj]: t }), grpBy: Object.assign({}, gb, { [sj]: g || null }) });
        const curG = cur !== 'all' ? gopts(cur, rs.filter(x => stOf(x)[1] === cur)) : [];
        const tabsRow = TV === 'tabs' && tps.length > 1 ? h('div', { className: 'vf-ttabs' }, h(A.Tabs, { size: 'small', tabs: [{ label: 'All', value: 'all', count: rs.length }].concat(tps.map(([t, xs]) => ({ label: t, value: t, count: xs.length }))), value: cur, onChange: t => setT(t) }),
          curG.length ? h('div', { className: 'vf-gtabs', role: 'group', 'aria-label': cur + ' groups' }, [['', 'All', rs.filter(x => stOf(x)[1] === cur).length]].concat(curG.map(o => { const g = o.value.split('::')[1]; return [g, g, rs.filter(x => stOf(x)[1] === cur && TG_ID[x.id] === g).length]; })).map(([g, l, n]) =>
            h('button', { key: l, type: 'button', className: 'vf-gt' + ((gcur || '') === g ? ' on' : ''), 'aria-pressed': (gcur || '') === g, onClick: () => setT(cur, g) }, l, h('span', null, n)))) : null) : null;
        return h('section', { key: sj, className: 'vf-sj' }, h('div', { className: 'vf-sjh' }, h(A.Icon, { name: ic, size: 20 }), h('span', null, sj), h('span', { className: 'vf-n' }, shown.length), TV === 'tabs' || window.PT_SPLIT || QUIET ? null : pick), tabsRow,
          shown.map(x => h(CmpRow, { key: x.id, r: x, go })));
      }) : EmptyNote('No guidelines for these filters.'));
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

/* Shot grid: only where the Shot Overview guide has a shot list for this division and content type (eCom_ShotOverview_Guide_V04.pdf: Footwear on white). The list itself is the rule for the group. */
function ShotGrid({ S, set, go }) {
  const ct = S.ct && CTYPES.find(t => t.id === S.ct);
  if (ct && ct.id === 'vid' && S.pt === 'Footwear') return h(Storyboard, { S });
  const views = !ct ? [] : ct.id === 'vid' ? VIEWS.filter(x => x.video) : ct.id === 'om' && S.pt === 'Footwear' ? VIEWS.filter(x => x.id === 'onmodel') : ct.id === 'pow' ? VIEWS.filter(x => !x.video && x.id !== 'onmodel') : [];
  if (!ct || !views.length) return null;
  const fb = S.cat === 'Football';
  const rules = ['Right shoe', fb ? 'PLP is a combined view' : null, 'Pair shot only for different left and right designs', 'Reflective view only for reflective or glow'].filter(Boolean);
  return h(Card, { title: 'Shot grid', tip: 'The shots to deliver for this group and tier. Pick a shot to see the guidelines for it.',
      right: S.mkts && S.v !== 5 ? null : h(A.Tabs, { size: 'small', tabs: [{ label: 'Tier 3', value: 'Tier 3' }, { label: 'Tier 2', value: 'Tier 2' }], value: S.tier || 'Tier 3', onChange: x => set({ tier: x }) }) },
    h('ul', { className: 'sg-rules', 'aria-label': 'Rules for this grid' }, rules.map(x => h('li', { key: x }, x))),
    h('div', { className: 'pt-grid' }, views.map(x => { const no = !x.t3 && !x.opt && (S.tier || 'Tier 3') === 'Tier 3';
      return h('button', { key: x.id, className: 'pt-tile', 'aria-disabled': no ? 'true' : undefined, onClick: () => { if (!no) go({ view: x.id, scr: 'shot' }); } },
        h('div', { className: 'pt-img' }, viewImg(x, S.ct) ? h('img', { src: IMG(viewImg(x, S.ct)), alt: '' }) : h(Ph, { size: 24 })),
        h('span', null, x.n, x.opt ? ' · if any' : '', no ? ' · Tier 2 only' : '')); })));
}
const SB_FB = ['Steps in to the mark', 'Stands, right foot slightly turned', 'Turns to the left', 'Detail 1 in slow motion: a step, close up', 'Wide shot: steps in from the left', 'Side pose', 'Turns back', 'Detail 2 in slow motion: toe-cap hits the ground, sole close up', 'Wide shot: walks out'];
const SB_RUN = ['Steps in to the mark', 'Stands, right foot slightly turned', 'Turns to the left', 'Detail 1 in slow motion: runs, sole cushioning close up', 'Wide shot: steps in from the left', 'Side pose', 'Turns back', 'Detail 2 in slow motion: starts to run, sole close up', 'Wide shot: runs out'];
function Storyboard({ S }) {
  const fb = S.cat === 'Football', steps = fb ? SB_FB : SB_RUN;
  return h(Card, { title: 'Video storyboard', tip: 'One video per article, not a set of shots. Source: FTW on-model photo and video guide, ' + (fb ? 'Football storyboard p.29' : 'Running storyboard p.26') + ', specs p.70.' },
    h('ul', { className: 'sg-rules', 'aria-label': 'Rules for this video' }, ['Tier 2 only', 'Cropped at the knee, except the 2 detail close ups', 'About 13 seconds, end frame loops to the start', 'MP4, 1920 × 1080, 25 fps, no sound'].map(x => h('li', { key: x }, x))),
    fb ? null : h('p', { className: 'c5-note' }, 'Example storyboard. The details to show depend on the sport.'),
    h('ol', { className: 'sb-steps' }, steps.map((x, i) => h('li', { key: i, className: /^Detail/.test(x) ? 'sb-det' : '' }, h('span', { className: 'pt-step' }, i + 1), h('span', null, x)))));
}
function Level({ S, set, go }) {
  const ct = S.ct && CTYPES.find(t => t.id === S.ct);
  const crumbs = pathCrumbs(S, go);
  const own = scopeRules(S).some(r => r.sport === S.cat || (S.cat === 'Football' && r.lvl === 'fb'));
  return h(F, null,
    h(Top, { crumbs, meta: S.v === 5 ? null : scopeLine(S) }),
    own ? null : h(A.InlineMessage, { type: 'info' }, 'No ' + S.cat + ' guidelines yet. ' + (S.pt ? S.pt + ' and All e-com guidelines apply.' : 'The broader guidelines apply.')),
    !ct && !S.mkts ? h(Card, { title: 'Set-up', tip: 'Pick imagery or video, then the set-up' },
      MEDIA.filter(m => ctFor(S.pt).some(t => t.med === m)).map(m => h(F, { key: m }, h('div', { className: 'pt-grp', style: { marginTop: m === 'Imagery' ? 16 : 32 } }, m), h('div', { className: 'pt-cts', style: { marginTop: 0 } }, ctFor(S.pt).filter(t => t.med === m).map(t => h('button', { key: t.id, className: 'pt-ct', onClick: () => go({ ct: t.id }) }, h('span', { className: 'pt-ic' }, h(A.Icon, { name: t.icon, size: 20 })), h('span', null, h('b', null, t.n)))))))) : null,
    h(ShotGrid, { S, set, go }),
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
  const step = (n, t, c) => h('div', { className: 'pt-grp' }, h('span', { className: 'pt-step' }, n), t + (c != null ? ' · ' + c : ''));
  const locR = q.mkts && q.mkts.length ? pool(q).filter(r => r.local && fits(r, q)) : [];
  const mkTxt = q.mkts ? (q.mkts.length ? mkLabel(q.mkts) : null) : (q.mkt === 'All markets' ? null : q.mkt);
  const row = x => h(Row, { key: x.id, r: x, go, extra: withVer ? x.ver : null });
  const sec = (k, head, body) => h('section', { key: k, className: 'ap-sec' }, head, body);
  return h(F, null,
    sec(1, step(1, 'Locked · always sent', hard.length), hard.length ? hard.map(row) : EmptyNote('No locked guidelines for this view.')),
    sec(2, step(2, 'This view only', local.length), local.length ? local.map(row) : EmptyNote('No guidelines for this view only.')),
    sec(3, step(3, 'All views · shared', shared.length), shared.length ? shared.map(row) : EmptyNote('No shared guidelines.')),
    sec(4, step(4, 'Market version', locR.length), locR.length ? locR.map(row) : EmptyNote(mkTxt ? 'No local guidelines for ' + mkTxt + '. Global guidelines apply.' : 'Global only. Pick a market to see its local guidelines.')),
    sec(5, h('div', { className: 'pt-grp' }, h('span', { className: 'pt-step off' }, h(A.Icon, { name: 'close', size: 12 })), 'Not applied here, and why · ' + notA.length),
      notA.length ? notA.map(x => h(Row, { key: x.id, r: x, go, extra: why(x) })) : EmptyNote('Nothing left out.')));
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
function Shot({ S, go, openBrief }) {
  const ct = CTYPES.find(t => t.id === S.ct) || CTYPES[0];
  const v = VIEWS.find(x => x.id === S.view);
  return h(F, null,
    h(Top, { crumbs: pathCrumbs(S, go, v.n), meta: scopeLine(S) }),
    h('div', { className: 'pt-cols' },
      h(Card, { title: 'What applies, in order', tip: 'Locked guidelines always win. Otherwise a narrower guideline replaces a wider one on the same topic.' }, h(Applied, { q: S, go })),
      h('aside', { className: 'pt-aside' }, h(LumaCard, { q: S, openBrief }))));
}

function Detail({ S, set, go }) {
  const r = R.find(x => x.id === S.g);
  const vs = r.views === 'all' ? VIEWS.filter(x => x.t3 || x.opt).map(x => x.n) : r.views.map(id => VIEWS.find(x => x.id === id).n);
  const H = hist(r);
  const cg = cmpOf(r.id);
  return h(F, null,
    h(Top, { crumbs: detailCrumbs(r, go), meta: 'Topic: ' + r.topic + (MODE === 'main' ? ' · Digital · ' + r.ver + ' · ' + r.date : '') }),
    MODE === 'main' ? h('div', { className: 'dt-tabs' }, h(A.Tabs, { tabs: [{ label: 'Overview', value: 'overview' }].concat(r.id === 'shotsel' ? [{ label: 'Variations', value: 'vars', count: 2 }] : []).concat(cg && !cg.shotov ? [{ label: 'Variations', value: 'others', count: cg.rows.filter(x => x[3]).length - 1 }] : []).concat([{ label: 'History', value: 'history', count: H.length }]), value: S.tab, onChange: x => set({ tab: x }) })) : null,
    S.tab === 'vars' && r.id === 'shotsel' ? h(Variations, { S, set }) :
    S.tab === 'others' && cg && !cg.shotov ? h(OtherGroups, { r, c: cg, go }) :
    S.tab === 'history' && MODE === 'main' ? h(Card, { title: 'Version history', right: h(A.Badge, { size: 'small', type: 'neutral' }, 'Simulated') },
      h('table', { className: 'pt-tbl' }, h('thead', null, h('tr', null, h('th', null, 'Version'), h('th', null, 'Change'), h('th', null, 'By'), h('th', null, 'Date'), h('th', null))),
        h('tbody', null, H.map(([ver, d, by, ch], i) => h('tr', { key: ver }, h('td', null, h('div', { className: 'pt-cell' }, h('span', { className: 'pt-ic' }, h(A.Icon, { name: 'history', size: 20 })), ver)), h('td', null, ch), h('td', null, by), h('td', null, d),
          h('td', { className: 'num' }, i === 0 ? h(A.Badge, { size: 'small', type: 'success' }, 'Live') : h(A.Button, { variant: 'secondary', size: 'small', iconLeft: 'undo' }, 'Restore'))))))) :
    h('div', { className: 'pt-cols' },
      h(Card, { title: 'Images', tip: 'Images are the guideline. Text supports them.' },
        r.imgs.length ? h('div', { className: 'pt-big' }, imgsFor(r).map(([k, role], i) => h('figure', { key: i }, h('div', { className: 'pt-imgw' }, k ? h('button', { type: 'button', className: 'pt-zoom', 'aria-label': 'Open ' + role + ' image full size', onClick: () => openLb(IMG(k), role + ' · ' + r.t, r.imgs.filter(z => z[0]).map(z => ({ src: IMG(z[0]), cap: z[1] + ' · ' + r.t }))) }, h('img', { src: IMG(k), alt: role + ' example', className: 'pt-bigimg' })) : h(Ph, { size: 32, vid: isVid(r) }), h('span', { className: roleCls(role) }, role)), k ? null : h('figcaption', null, role + ' · image to add'))))
          : h('div', { style: { marginTop: 16 } }, h('p', { className: 'c5-note' }, r.imgs.length && CUR.cat ? 'No example image for ' + CUR.cat + ' in the guide.' : 'Text only. No reference images.')),
        h('div', { className: 'pt-lbl', style: { marginTop: 32 } }, 'Description'), h('p', { style: { margin: 0, fontSize: 16, lineHeight: '22px' } }, r.s)),
      h(Card, { title: 'Applies to' },
        h('dl', { className: 'pt-kv' }, h('dt', null, 'Type'), h('dd', null, TYPE[r.type] + (r.type === 'sel' ? ', used before generation, not sent to Luma' : ', sent to the image tool')), h('dt', null, 'Locked'), h('dd', null, isLk(r) ? 'Yes, no narrower guideline can change it' : 'No, a narrower guideline can adapt it'),
          h('dt', null, 'Level'), h('dd', null, lvN(r) + (r.lvl !== 'fb' ? ' and below' : '')), r.ct ? h(F, null, h('dt', null, 'Content type'), h('dd', null, r.ct.map(c => { const t = CTYPES.find(x => x.id === c); return t ? medOf(c) + ' · ' + t.n : c; }).join(', '))) : null, r.src ? h(F, null, h('dt', null, 'Source'), h('dd', null, r.src)) : null,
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
  const n = r => r.imgs.filter(i => i[0]).length;
  const item = r => h('li', { key: r.id, className: 'br-i' },
    h('div', null, h('b', null, r.t, r.type === 'hard' ? h(LkTag) : null), h('span', null, r.s)),
    h('span', { className: 'br-m' }, 'from ' + lvN(r) + ' · ' + r.ver), h('span', { className: 'br-m' }, n(r) ? n(r) + (n(r) === 1 ? ' image' : ' images') : 'Text only'));
  const sec = (k, t, rs) => rs.length ? h('section', { key: k, className: 'ap-sec' }, h('div', { className: 'pt-grp' }, h('span', { className: 'pt-step' }, k), t + ' · ' + rs.length), h('ol', { className: 'br-l' }, rs.map(item))) : null;
  return h('div', { className: 'br' }, h('div', { className: 'br-ctx' }, [q.cat, v.n, q.tier || 'All tiers', q.mkt].filter(Boolean).join(' · ')),
    sec(1, 'Locked · always sent', hard), sec(2, 'This view only', local), sec(3, 'All views · shared', shared));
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
          h('td', null, h('div', { className: 'pt-cell' }, h(Ic, { r: x.r }), h('span', null, h('b', { style: { fontWeight: 500 } }, x.r.t), h('small', null, lvN(x.r))))),
          h('td', null, x.ver, ' ', x.live ? h(A.Badge, { size: 'small', type: 'success' }, 'Live') : null), h('td', null, x.ch), h('td', null, x.by), h('td', null, x.d)))))));
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));
}
