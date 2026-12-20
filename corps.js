// Magma, développée par Loïc REHEL. Tous droits réservés.
// Corps dessiné : volumes, vêtements, muscles colorés selon le mouvement.
const PEAU = '#dca27d', PEAU2 = '#b77f5e', OMB = '#8a5238', MAILLOT = '#4a5a86', MAILLOT2 = '#36436a', SHORT = '#1d2749', SHORT2 = '#151c37', CHEV = '#2c1f1a', CHAUS = '#2a3354', SEM = '#f3f5fa', ROUGE = '#f0402f', ROUGE2 = '#ffb52e';
/* muscles : quad, isch, fess, adduc, moll, abdo, obl, lomb, dors, trap, pec, delt, biceps, triceps, avbras */
const MUS = { quad: 'Quadriceps', isch: 'Ischios', fess: 'Fessiers', adduc: 'Adducteurs', moll: 'Mollets', abdo: 'Abdos', obl: 'Obliques', lomb: 'Bas du dos', dors: 'Grand dorsal', trap: 'Trapèzes', pec: 'Pectoraux', delt: 'Épaules', biceps: 'Biceps', triceps: 'Triceps', avbras: 'Avant-bras' };
const MG = { Jambes: 'quad1 fess.6 isch.3 adduc.3', Ischios: 'isch1 fess.6 lomb.4', Fessiers: 'fess1 isch.5', Mollets: 'moll1', Dos: 'dors1 trap.6 biceps.5 avbras.3', Pectoraux: 'pec1 triceps.5 delt.5', Épaules: 'delt1 triceps.4 trap.3', Biceps: 'biceps1 avbras.4', Triceps: 'triceps1', 'Avant-bras': 'avbras1', Abdos: 'abdo1 obl.5', 'Corps entier': 'quad.7 fess.6 delt.5 abdo.5 dors.3', Cardio: 'quad.6 moll.5 fess.4 isch.4' };
const MX = {}; // exceptions
for (const l of `dl sdl hex defdl rack kbdl|lomb1 isch.8 fess.8 trap.6 quad.5 avbras.5
rdl dbrdl rdl1 ebrdl slrdl gm|isch1 fess.7 lomb.6
lext|quad1
lcurl nord lglide|isch1
adduc|adduc1
abduc ebwalk cabk|fess1
lats|adduc.8 quad.8 fess.6
lat clat eblat frt|delt1 trap.3
rear face ebface|delt1 trap.7
up|delt1 trap.8 biceps.3
shrug|trap1 avbras.4
row pend trow mrow srow crow csdb drow kbr aus rrow ebrow towel door|dors1 trap.8 biceps.5 delt.3
pull dbpo|dors1 triceps.3 abdo.3
hang wrist|avbras1 dors.3
scap|trap1 dors.6 avbras.4
cgb bdip cpsh|triceps1 pec.6 delt.3
dip rdip|pec.9 triceps.9 delt.4
fly cfly peck|pec1 delt.3
hyper sup|lomb1 fess.5 isch.4
bird|lomb.7 fess.6 abdo.6
side suit|obl1 abdo.5
copen|adduc1 obl.8
pall wood rtw|obl1 abdo.6
leg kne ktb|abdo1 obl.4 avbras.4
farm|avbras1 trap.8 abdo.4 quad.3
sandc|abdo.6 biceps.6 trap.5 quad.4
tib|moll.6
power cl hp|quad.7 fess.7 trap.8 lomb.6 isch.5 avbras.4
sn psn dbsn kbsn cj devil|fess.7 quad.7 delt.8 trap.7 lomb.5
jerk|delt.9 triceps.6 quad.6
thr dbthr wb|quad.9 fess.7 delt.8 triceps.5
ohs|quad.9 delt.7 fess.6 trap.5
kbs|fess1 isch.8 lomb.5
kbc|fess.7 biceps.5 trap.5 quad.5
tgu|delt.8 abdo.7 fess.5 quad.4
burp bdj bbj|pec.6 quad.7 triceps.5 abdo.4 moll.4
jj hk rope1 du|moll.9 quad.4 delt.3
bj jsq|quad.9 fess.7 moll.6
slam|abdo.8 dors.7 delt.5
spush|quad1 fess.8 moll.6
spull|dors.9 quad.7 biceps.5 avbras.5
sand|quad1 fess.9 isch.4 trap.3
mu|dors.9 pec.7 triceps.7 biceps.5
rope|dors1 biceps.8 avbras.8 abdo.4
hsw wallw|delt1 triceps.6 abdo.5 trap.5
bear climb|abdo.8 delt.6 quad.5
crow1|dors.8 quad.8 isch.5 lomb.4 biceps.4
cski|dors.9 triceps.7 abdo.8
cair|quad.8 fess.4 delt.4 moll.3
cbike|quad1 fess.5 moll.4
ctap|moll.8 isch.6 quad.6 fess.5
cesc|quad.8 fess.8 moll.6`.split('\n')) { const [k, v] = l.split('|'); k.split(' ').forEach(c => MX[c] = v); }
const lireM = t => Object.fromEntries((t || '').split(' ').filter(Boolean).map(x => { const m = x.match(/^([a-z]+)([\d.]+)$/); return [m[1], +m[2]]; }));
const memoM = {}, muscles = c => memoM[c] ||= lireM(MX[c] || MG[EXOS[c]?.[4]]);
const ZG = { a: 'quad.8 isch.8', b: 'moll1', h: 'fess1', t: 'abdo.8 lomb.6 dors.5', u: 'delt.9 triceps.6', f: 'avbras1', '*': '' }; // gestes : zone principale

/* contour lissé d'un membre : largeurs devant et derrière le long de l'os */
function lisse(P) { const n = P.length, f = v => v.toFixed(1); let d = `M${f(P[0][0])} ${f(P[0][1])}`; for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; } return d + 'Z'; }
function membre(A, B, prof, sens = 1, cv = 0) { // prof : [position, devant, derrière]
  const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = uy * sens, ny = -ux * sens, pt = (s, w) => { const c = s > 0 && s < 1 ? cv * 4 * s * (1 - s) : 0; return [A[0] + dx * s + nx * (w - c), A[1] + dy * s + ny * (w - c)]; };
  return lisse([...prof.map(([s, f]) => pt(s, f)), ...prof.slice().reverse().map(([s, , b]) => pt(s, -b))]); }
const CUI = [[-.12, 5, 6.5], [.08, 8.6, 9.4], [.35, 9.2, 8], [.7, 7, 5.8], [.95, 5.6, 4.8], [1.08, 4, 3.5]], TIB = [[-.08, 4.2, 3.6], [.06, 5.4, 4.8], [.3, 4.4, 8], [.6, 3.4, 5.4], [.92, 2.9, 3], [1.05, 2.4, 2.4]], BRA = [[-.16, 4, 4], [.04, 6.4, 6.2], [.4, 5.4, 5.8], [.8, 4, 4.2], [1.06, 3, 3.2]], AVB = [[-.08, 3.2, 3.2], [.2, 4.9, 4.2], [.6, 3.5, 3.2], [1, 2.4, 2.4]], TRO = [[-.12, 6, 7], [.02, 8.6, 11], [.3, 7.6, 7.2], [.55, 9.6, 8], [.8, 12, 10.2], [.98, 9.4, 9], [1.08, 5, 6]];
const pa = (d, c, o = '') => `<path d="${d}" fill="${c}" ${o}/>`, teinte = v => v >= .75 ? ROUGE : v >= .35 ? ROUGE2 : '';
const tache = (A, B, prof, v, sens, cv) => { const c = teinte(v); return c ? pa(membre(A, B, prof, sens, cv), c, 'opacity=".93"') : ''; };
function tete2(p, d, flip, face) { // profil ou face
  const T = `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${(d + 90).toFixed(1)}) scale(${flip ? -1 : 1} 1)`;
  if (face) return `<g transform="${T}"><path d="M-4 5h8v10h-8Z" fill="${PEAU2}"/><ellipse rx="8" ry="10" fill="${face === 2 ? CHEV : PEAU}"/><ellipse cx="-8" cy="1" rx="1.700" ry="2.700" fill="${PEAU2}"/><ellipse cx="8" cy="1" rx="1.700" ry="2.700" fill="${PEAU2}"/>${face === 2 ? `<path d="M-6 5c3 5 9 5 12 0l-1 4c-3 3-7 3-10 0Z" fill="${PEAU2}"/>` : `<path d="M-8.400 0C-10-9-5-12.500 0-12.500S10-9 8.400 0C7.500-5 4-6.500 0-6.500S-7.500-5-8.400 0Z" fill="${CHEV}"/><path d="M-4.500-.800h3M1.500-.800h3M-2 5.200c1.300.8 2.700.8 4 0" stroke="${OMB}" stroke-width="1.100" fill="none"/>`}</g>`;
  return `<g transform="${T}"><path d="M-5.500 4 2.500 6 3 16h-9Z" fill="${PEAU2}"/><path d="M-7.500 1C-9-8-4-12.500 1.500-12c5.500.5 7 4.500 6.700 7.500L10.200-.500c.1 1.100-1 1.300-1.600 1.500l-.2 3.500c-.2 2-1.900 3-4.400 3.300l-4 .7L-5 6Z" fill="${PEAU}"/><path d="M-8.400 3.500c-2.600-11.500 2.600-17.600 9.900-17.200 5.600.4 8 4 7.300 7.200C5-8 1.800-8 .8-5 .2-2-1.700-1-2.800 1.500-3.900 4.600-6.400 5.600-8.400 3.500Z" fill="${CHEV}"/><ellipse cx="-1" cy=".500" rx="1.800" ry="2.500" fill="${PEAU2}"/><path d="M5.500-2.300h2" stroke="${OMB}" stroke-width="1.200"/></g>`; }
const chaus = (p, a, flip, loin) => `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${a.toFixed(1)}) scale(1 ${flip ? -1 : 1})"><path d="M-4.800-4.500C-6.200 0-6.200 2.500-5 3.200H13c2.200 0 2-2.600-1-3.700L5-3.600 3.500-5.500Z" fill="${loin ? '#1c2340' : CHAUS}"/><path d="M-5.400 2.400h19c.4 1.500-.2 2.300-1.600 2.300H-4.200c-1.200 0-1.600-1-1.200-2.300Z" fill="${loin ? '#b9bfd0' : SEM}"/></g>`, main = (p, loin) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.900" fill="${loin ? PEAU2 : PEAU}"/>`;
const DOSF = new Set('lcurl r_tire'.split(' ')), POINTE = new Set('e_cobra superman p_nage e_pigeon nord e_enfant e_chat oiseauc e_fil r_genou r_etir crunchp roue e_grenouille e_fente e_chev r_tire'.split(' ')), ASSISB = new Set('tirage'.split(' '));
function jambe2(h, k, p, M, o) { // o : { loin, flip, pied }
  const S = o.flip ? -1 : 1, c = o.loin ? PEAU2 : PEAU; let r = pa(membre(k, p, TIB, S), c) + (o.loin ? '' : tache(k, p, [[.04, -2.500, 4.400], [.3, -1.500, 7.600], [.58, -1, 4.800]], M.moll, S)) + chaus(p, o.pied, o.flip, o.loin) + pa(membre(h, k, CUI, S), c);
  if (!o.loin) { const cut = [h[0] + (k[0] - h[0]) * .52, h[1] + (k[1] - h[1]) * .52]; r += pa(membre(h, k, [[.5, 9.200, 8.200], [.62, 8.800, 7.800], [.98, 5.400, 4.500]].map(x => x), S), OMB, 'opacity=".0"') + pa(membre(h, cut, [[-.28, 6, 8], [.1, 9.800, 10.800], [.6, 10.400, 10], [1, 10.200, 9.400]], S), SHORT)
    + tache(h, k, [[.1, 8.600, -1.500], [.4, 9, -1], [.72, 6.800, -1], [.94, 5, -1.500]], M.quad, S) + tache(h, k, [[.16, -1.200, 8.600], [.42, -1, 8], [.75, -1, 5.200], [.95, -2, 4]], M.isch, S) + tache(h, k, [[.12, 2.500, 2], [.4, 2.800, 2], [.7, 1.500, 1.200]], M.adduc >= .8 ? M.adduc : 0, S); }
  else r += pa(membre(h, [h[0] + (k[0] - h[0]) * .52, h[1] + (k[1] - h[1]) * .52], [[-.2, 6, 8], [.1, 9.600, 10.400], [.6, 10, 9.600], [1, 9.800, 9]], S), SHORT2); return r; }
function bras2(s, c, m, M, o) { const S = o.flip ? -1 : 1, k = o.loin ? PEAU2 : PEAU; return pa(membre(c, m, AVB, S), k) + (o.loin ? '' : tache(c, m, [[.04, 3.600, 3.200], [.25, 4.300, 3.600], [.7, 2.400, 2.200]], M.avbras, S)) + main(m, o.loin) + pa(membre(s, c, BRA, S), k) + (o.loin ? pa(membre(s, c, [[-.2, 4.600, 4.600], [.05, 7, 6.800], [.36, 6.200, 6.400]], S), MAILLOT2) : pa(membre(s, c, [[-.2, 4.600, 4.600], [.05, 7, 6.800], [.36, 6.200, 6.400]], S), MAILLOT) + tache(s, c, [[-.12, 4.600, 4.600], [.06, 6.600, 6.400], [.34, 4.800, 4.800], [.46, 1, 1]], M.delt, S) + tache(s, c, [[.36, 5, -.800], [.56, 5.200, -.600], [.86, 3.200, -.800]], M.biceps, S) + tache(s, c, [[.26, -.800, 5.600], [.52, -.600, 5.600], [.86, -.800, 3.600]], M.triceps, S)); }
function tronc2(h, s, M, flip, cv) { const S = flip ? -1 : 1, T = [s[0], s[1]]; // buste de profil ; devant = +90° par rapport au sens hanche -> épaule
  const g = (p, c, o) => pa(membre(h, T, p, -S, -cv), c, o), t = (p, v) => { const c = teinte(v); return c ? g(p, c, 'opacity=".93"') : ''; };
  return g(TRO, MAILLOT) + g([[-.08, -3, 7], [.1, -4, 9.800], [.4, -2, 6.600], [.8, -5, 9.400], [1, -5, 7.500]], MAILLOT2, 'opacity=".55"') + g([[-.2, 7, 8.500], [-.02, 9.400, 11.400], [.1, 9, 10.400], [.17, 8.600, 9.300]], SHORT)
    + t([[.2, 7.200, -2], [.4, 7.800, -2.500], [.56, 8.800, -3]], M.abdo) + t([[.22, 1.500, 4], [.42, 1.500, 4.500], [.55, 1, 4]], M.obl) + t([[.6, 9.800, -3.500], [.76, 11.600, -3], [.93, 9.600, -3]], M.pec) + t([[.16, -3.500, 8], [.34, -3, 6.600], [.46, -3, 6.600]], M.lomb) + t([[.42, -1, 7], [.62, 0, 8.400], [.82, -2, 9.400]], M.dors) + t([[.8, -4, 9.600], [.95, -2, 8.600], [1.06, -1, 5.600]], M.trap) + t([[-.16, -1, 7.800], [-.02, -1, 11], [.12, -2, 9.800]], M.fess); }
/* vue de face ou de dos */
function corpsFace(o) { const { cx, ys, H, px, nq, D, G, JD, JG, M, dos, tl, assis, sh = 0 } = o, f = v => v.toFixed(1), l = (A, B, prof, c, s = 1) => pa(membre(A, B, prof, s), c), ta = (A, B, prof, v, s) => tache(A, B, prof, v, s), k = tl < 30 ? .5 : 1;
  const jb = (j, s) => l(j[1], j[2], [[-.08, 4, 4], [.08, 5.200, 5.200], [.32, 6, 6.400], [.65, 4, 4.200], [.95, 3, 3], [1.05, 2.600, 2.600]], PEAU, s) + (dos ? ta(j[1], j[2], [[.04, 4.200, 4.200], [.3, 5.400, 5.800], [.56, 3.600, 3.800]], M.moll, s) : '') + `<g transform="translate(${f(j[2][0])} ${f(j[2][1])})"><path d="M-4.600-4.500h9.200l1.400 6.400c.2 1.400-.4 2-1.600 2H-4.400c-1.200 0-1.800-.6-1.600-2Z" fill="${CHAUS}"/><path d="M-6 2.200H6c.3 1.600-.3 2.500-1.600 2.500h-8.800c-1.300 0-1.900-.9-1.600-2.500Z" fill="${SEM}"/></g>` + l(j[0], j[1], [[-.1, 6, 6], [.1, 8.600, 8.400], [.4, 8.600, 8], [.8, 6, 5.800], [1.05, 4.400, 4.400]], PEAU, s) + l(j[0], [j[0][0] + (j[1][0] - j[0][0]) * (assis ? 1 : .5), j[0][1] + (j[1][1] - j[0][1]) * (assis ? 1 : .5)], [[-.3, 7, 7], [.1, 10, 9.400], [.7, 10, 9], [1, 9.800, 9]], SHORT, s) + (dos ? ta(j[0], j[1], [[.2, 6.800, 6.200], [.45, 7, 6.400], [.85, 4, 3.800]], M.isch, s) : ta(j[0], j[1], [[.12, 7.600, 3], [.4, 7.800, 4], [.75, 5.400, 4.600], [.94, 3.400, 3.400]], M.quad, s) + ta(j[0], j[1], [[.04, -1.500, 8], [.3, -2.500, 7.800], [.6, -3, 6]], M.adduc, s));
  const X = (x, y) => `${f(cx + x + px * (1 - (y - ys) / (H - ys || 1)))} ${f(y)}`, ep = ys - 1 + sh, w = 17, ta2 = (v, d) => { const c = teinte(v); return c ? d.map(q => `<path d="${q}" fill="${c}" opacity=".93"/>`).join('') : ''; }, y = q => ys + (H - ys) * q, sym = fn => [fn(1), fn(-1)];
  const tronc = `<path d="M${X(-5, ep - 5)}L${X(-w, ep)}C${X(-w - 1, y(.3))} ${X(-13.500, y(.5))} ${X(-11, y(.68))}L${X(-13, y(1.04))}H${f(cx + 13)}L${X(11, y(.68))}C${X(13.500, y(.5))} ${X(w + 1, y(.3))} ${X(w, ep)}L${X(5, ep - 5)}Z" fill="${dos ? MAILLOT2 : MAILLOT}"/><path d="M${X(-12.300, y(.86))}L${X(12.300, y(.86))}L${f(cx + 15)} ${f(y(1.12))}H${f(cx + 1)}L${f(cx)} ${f(y(1.08))}L${f(cx - 1)} ${f(y(1.12))}H${f(cx - 15)}Z" fill="${SHORT}"/>`;
  const mu = dos ? ta2(M.trap, sym(s => `M${X(0, ep - 8 * k)}L${X(s * 4, ep - 5 * k)}L${X(s * 15, y(.04))}L${X(s * 5, y(.2))}L${X(0, y(.5))}Z`)) + ta2(M.dors, sym(s => `M${X(s * 5.500, y(.24))}C${X(s * 11, y(.18))} ${X(s * 16, y(.16))} ${X(s * 16.500, y(.24))}C${X(s * 16, y(.42))} ${X(s * 12, y(.58))} ${X(s * 9, y(.68))}L${X(s * 2, y(.78))}Z`)) + ta2(M.lomb, sym(s => `M${X(s * 1, y(.56))}L${X(s * 6, y(.74))}L${X(s * 5, y(.88))}H${f(cx + s)}Z`)) + ta2(M.fess, sym(s => `M${X(s * .8, y(.92))}C${X(s * 8, y(.86))} ${X(s * 14, y(.94))} ${X(s * 13.500, y(1.1))}C${X(s * 12, y(1.26))} ${X(s * 2, y(1.26))} ${X(s * .8, y(1.16))}Z`))
    : ta2(M.pec, sym(s => `M${X(s * .8, y(.12))}C${X(s * 6, y(.04))} ${X(s * 13, y(.06))} ${X(s * 14.500, y(.14))}C${X(s * 14, y(.3))} ${X(s * 8, y(.4))} ${X(s * .8, y(.34))}Z`)) + ta2(M.abdo, [0, 1, 2].flatMap(i => sym(s => `M${X(s * .7, y(.42 + i * .145))}L${X(s * 5.200, y(.41 + i * .145))}L${X(s * 5, y(.535 + i * .145))}L${X(s * .7, y(.545 + i * .145))}Z`))) + ta2(M.obl, sym(s => `M${X(s * 6.500, y(.46))}L${X(s * 11.500, y(.5))}L${X(s * 10, y(.68))}L${X(s * 10.500, y(.84))}L${X(s * 6.200, y(.84))}Z`)) + ta2(M.trap, sym(s => `M${X(s * 4, ep - 6 * k)}L${X(s * 13, y(-.02))}L${X(s * 4.500, y(.03))}Z`));
  const ba = (a, s) => l(a[1], a[2], AVB, PEAU, s) + ta(a[1], a[2], [[.04, 3.600, 3.200], [.25, 4.300, 3.600], [.7, 2.400, 2.200]], M.avbras, s) + main(a[2]) + l(a[0], a[1], BRA, PEAU, s) + l(a[0], a[1], [[-.22, 4.800, 4.800], [.05, 7, 6.800], [.36, 6.200, 6.200]], dos ? MAILLOT2 : MAILLOT, s) + ta(a[0], a[1], [[-.16, 4.800, 4.800], [.06, 6.600, 6.400], [.32, 5, 4.800], [.44, 1, 1]], M.delt, s) + (dos ? ta(a[0], a[1], [[.28, 4.600, 4.600], [.55, 4.600, 4.800], [.88, 3, 3]], M.triceps, s) : ta(a[0], a[1], [[.38, 4.200, 4], [.58, 4.400, 4.400], [.86, 2.800, 2.800]], M.biceps, s));
  return jb(JD, 1) + jb(JG, -1) + tronc + mu + tete2([cx + px + 20 * Math.sin(rad(nq)), ys + 2 - 20 * Math.cos(rad(nq)) + (tl < 30 ? 6 : 0)], nq - 90, 0, dos ? 2 : 1) + ba(D, 1) + ba(G, -1); }
