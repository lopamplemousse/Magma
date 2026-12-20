// Magma, développée par Loïc REHEL. Tous droits réservés.
// Machines dessinées : bâtis, colonnes de poids, câbles et leviers qui bougent avec le mouvement.
const BA = 'light-dark(#8b95b0,#66718f)', BA2 = 'light-dark(#b9c1d4,#465070)', NO = 'light-dark(#262d49,#10152a)', COU = 'light-dark(#39436a,#2a3356)', AC = 'light-dark(#aeb7cb,#aab2c8)', BOIS = '#c99a63', BOIS2 = '#a97b48';
const mr = (x, y, w, h, c = BA, r = 2) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" fill="${c}"/>`, mt = (a, b, w = 5, c = BA) => LI(a, b, c, w), mc = (p, r, c = NO, c2 = '') => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}" fill="${c}" ${c2 ? `stroke="${c2}" stroke-width="1.6"` : ''}/>`;
const poulie = p => mc(p, 5.5, NO, AC) + mc(p, 1.6, AC), coussin = (a, b, w = 9) => mt(a, b, w, NO) + mt([a[0] - .6, a[1] - 1.6], [b[0] - .6, b[1] - 1.6], w * .45, COU);
const pile = (x, y, h, l) => { const n = 9, e = h / n, up = 4; let s = mr(x - 2, y - 46, 2.5, h + 46, BA2) + mr(x + 21.5, y - 46, 2.5, h + 46, BA2); for (let i = 0; i < n; i++) { const d = i < up ? -l : 0; s += mr(x, y + i * e + d, 22, e - 1.4, i < up ? '#4a5478' : NO, 1.5); } return mt([x + 11, y - l], [x + 11, y - 44], 1.6, AC) + s + mr(x + 8, y + 1.2 - l, 6, 2.4, AC, 1); }; // la part soulevée suit le mouvement
const tour = (x, y0, l, p, m, lo) => mr(x + 26, -40, 5, 180, BA) + mr(x - 8, -40, 5, 180, BA) + mr(x - 8, -40, 39, 5, BA) + mr(x - 12, 136, 48, 5, BA) + pile(x, 70, 66, l) + poulie(p) + mt(p, m, 1.8, 'light-dark(#3b4464,#c6cde0)');
const trou = (x, y0, y1) => Array.from({ length: Math.floor((y1 - y0) / 9) }, (_, i) => mc([x, y0 + i * 9], 1, BA2)).join('');
const M3 = { // clé : (J, t) -> [derrière le corps, devant le corps]
  cage: J => [mr(46, -36, 6, 176, BA) + trou(49, -28, 130) + mr(142, -36, 6, 176, BA2) + mr(46, -38, 102, 6, BA) + mr(40, 136, 116, 5, BA) + mr(49, 112, 96, 4, BA2) + mr(52, 18, 10, 4, NO), ''],
  supp: J => [mr(34, -10, 6, 150, BA) + trou(37, -4, 130) + mr(26, 136, 40, 5, BA) + mr(40, 20, 10, 4, NO) + mr(48, 14, 4, 8, NO), ''],
  smith: (J, t, x) => [mr(x - 22, -38, 6, 178, BA) + mr(x + 34, -38, 6, 178, BA2) + mr(x - 22, -40, 62, 6, BA) + mr(x - 28, 136, 78, 5, BA) + mr(x - 1.5, -36, 3, 172, AC) + Array.from({ length: 10 }, (_, i) => mr(x - 17, -18 + i * 15, 5, 2.4, NO)).join(''), ''],
  bancb: J => [coussin([44, 110], [126, 110], 10) + mr(56, 114, 5, 26) + mr(112, 114, 5, 26) + mr(50, 137, 74, 4) + mr(46, 50, 5, 90, BA) + trou(48.500, 56, 130) + mr(49, 52, 12, 4, NO) + mr(58, 46, 3.500, 9, NO), ''],
  banc: J => [coussin([44, 110], [126, 110], 10) + mr(56, 114, 5, 26) + mr(112, 114, 5, 26) + mr(50, 137, 74, 4), ''],
  bincl: J => { const h = J.h, a = va([h[0] - 8, h[1] + 8], -150, 62), x = a[0] - 4; return [mr(x - 8, 20, 5, 120, BA) + mr(x - 6, 26, 12, 4, NO) + mt([h[0] - 14, h[1] + 14], [h[0] - 30, 138], 5) + mt([a[0] + 22, a[1] + 16], [a[0] + 18, 138], 5) + mr(40, 136, 90, 5) + coussin([h[0] - 4, h[1] + 10], [h[0] + 17, h[1] + 10]) + coussin([h[0] - 8, h[1] + 7], a, 9), '']; },
  bincl2: J => { const h = J.h, a = va([h[0] - 8, h[1] + 8], -150, 60); return [mt([h[0] + 2, h[1] + 14], [h[0] + 2, 138], 5) + mt([a[0] + 22, a[1] + 16], [a[0] + 24, 138], 5) + mr(48, 136, 78, 5) + coussin([h[0] - 4, h[1] + 10], [h[0] + 17, h[1] + 10]) + coussin([h[0] - 8, h[1] + 7], a, 9), '']; },
  bdecl: J => [mt([66, 112], [66, 138], 5) + mt([118, 98], [124, 138], 5) + mr(54, 136, 86, 5) + mr(48, 36, 5, 104, BA) + mr(50, 44, 12, 4, NO) + coussin([54, 114], [124, 94], 9) + mc([J.p[0] - 8, J.p[1] - 14], 5, NO, COU), ''],
  presse45: (J, t) => { const p = J.p, d = -42, q = va(p, d, 12), u = va(q, d - 90, 30), v = va(q, d + 90, 22), w = va(q, d, 14), g0 = [104, 124], g1 = va(g0, d, 108), bas = va(g0, d + 90, 10); return [mr(30, 136, 150, 5) + mt(g0, g1, 6, BA) + mt(bas, va(bas, d, 104), 5, BA2) + mt(g1, [g1[0] - 4, 138], 6, BA) + mt([104, 128], [60, 138], 5) + coussin(va(J.h, 100, 11), va(va(J.h, 100, 11), -150, 60), 10) + coussin([J.h[0] - 4, J.h[1] + 12], [J.h[0] + 16, J.h[1] + 12], 8), mt(q, w, 6, BA) + `<g transform="translate(${n1(w[0] + 6)} ${n1(w[1] - 6)})"><circle r="17" fill="${NO}"/><circle r="11" fill="none" stroke="#4a5478" stroke-width="1.2"/><circle r="4" fill="${AC}"/></g>` + mt(u, v, 7, BA) + mt(va(u, d + 180, 2.5), va(v, d + 180, 2.5), 2, NO)]; },
  hackm: (J, t) => { const a = -115, q = va(J.h, a + 180 + 0, 0), top = va(J.s, a, 22), g0 = va([J.h[0], J.h[1]], 155, 15), d = 65; const r0 = [112, 138], r1 = va(r0, -115, 178); return [mr(60, 136, 110, 5) + mt(r0, r1, 6, BA) + mt(r1, [r1[0] - 6, 138], 5, BA2) + mt([126, 132], [160, 140], 8, NO) + mt([160, 140], [166, 118], 5, BA) + coussin(va(J.h, 155, 13), va(J.s, 155, 12), 10) + `<g transform="translate(${n1(va(J.s, 155, 24)[0])} ${n1(va(J.s, 155, 24)[1] + 8)})"><circle r="15" fill="${NO}"/><circle r="9" fill="none" stroke="#4a5478" stroke-width="1.2"/><circle r="3.5" fill="${AC}"/></g>`, coussin(va(J.s, -70, 11), va(J.s, -10, 12), 7) + mt(va(J.s, -10, 12), va(J.s, 30, 22), 3, BA)]; },
  extm: (J, t) => [pile(18, 74, 62, 4 + 22 * t) + mr(12, 26, 34, 5) + mr(10, 136, 120, 5) + mt([46, 110], [J.k[0] - 4, 110], 5) + mt([40, 130], [J.h[0] + 4, 138], 4, BA2) + coussin([J.h[0] - 10, J.h[1] + 12], [J.k[0] - 5, J.k[1] + 11], 10) + coussin([J.h[0] - 15, J.h[1] + 4], va([J.h[0] - 15, J.h[1] + 4], -100, 54), 9) + mr(J.k[0] - 8, J.k[1] + 6, 5, 138 - J.k[1]), mt(J.k, va(J.p, -90 + (J.p[0] > J.k[0] + 20 ? 0 : 90), 0), 4, AC) + mc(J.k, 5, BA, NO) + (q => mc(q, 7, NO, COU))([J.p[0] + 5 * Math.cos(rad(-90 + 84 * (1 - t))), J.p[1] - 7 * Math.cos(rad(84 * (1 - t)))])],
  curlm: (J, t) => [pile(166, 74, 62, 4 + 20 * t) + mr(160, 26, 34, 5) + mr(30, 136, 164, 5) + mr(54, 116, 5, 22) + mr(120, 116, 5, 22) + mt([124, 130], [166, 130], 4, BA2) + coussin([J.s[0] - 6, 113], [J.h[0] + 22, 113], 10), mt(J.k, J.p, 4, AC) + mc(J.k, 5, BA, NO) + mc(va(J.p, 4 - 98 * t - 90, 10), 7, NO, COU)],
  mollm: (J, t) => [mr(30, -30, 6, 170) + mr(26, 136, 60, 5) + pile(12, 60, 74, 4 + 12 * t) + mt([33, J.s[1] - 12], [J.s[0] + 4, J.s[1] - 10], 5) + mr(98, 141, 46, 7, NO), coussin([J.s[0] - 9, J.s[1] - 9], [J.s[0] + 9, J.s[1] - 9], 8) + mt([J.s[0] + 8, J.s[1] - 8], [J.s[0] + 26, J.s[1] + 2], 3)],
  mollam: (J, t) => [mr(60, 136, 110, 5) + mr(J.h[0] - 2, J.h[1] + 14, 5, 136 - J.h[1]) + coussin([J.h[0] - 10, J.h[1] + 12], [J.h[0] + 14, J.h[1] + 12], 9) + mr(118, 139, 34, 6, NO) + mt([160, 138], [160, 88], 5, BA2), mt([160, 92], [J.k[0] - 8, J.k[1] - 13], 5) + coussin([J.k[0] - 13, J.k[1] - 11], [J.k[0] + 7, J.k[1] - 11], 8) + disque([146, (J.k[1] + 92) / 2 - 16], 13) + mt([J.k[0] + 2, J.k[1] - 14], [J.k[0] + 2, J.k[1] - 28], 3, AC)],
  adm: (J, t, o) => [mr(62, 22, 5, 116) + mr(133, 22, 5, 116) + mr(62, 20, 76, 5) + pile(89, 36, 60, 6 + 16 * (o ? t : t)) + coussin([84, 52], [84, 96], 0) + mr(80, 46, 40, 58, NO, 8) + mr(84, 50, 32, 50, COU, 6), [1, -1].map(m => { const k = m > 0 ? J.JD[1] : J.JG[1]; return mt([100 + m * 8, 124], [k[0] + m * (o ? 12 : -10), k[1] + 12], 4) + `<g transform="translate(${n1(k[0] + m * (o ? 12 : -9))} ${n1(k[1] + 2)})"><rect x="-4" y="-11" width="8" height="22" rx="4" fill="${NO}"/><rect x="-2.4" y="-9" width="3" height="18" rx="1.5" fill="${COU}"/></g>`; }).join('')],
  pecm: (J, t) => [pile(14, 66, 70, 4 + 22 * t) + mr(8, -20, 5, 160) + mr(42, -20, 5, 160) + mr(8, -22, 110, 5) + mr(8, 136, 120, 5) + mr(J.h[0] - 2, J.h[1] + 14, 6, 124 - J.h[1]) + coussin([J.h[0] - 10, J.h[1] + 12], [J.h[0] + 18, J.h[1] + 12], 10) + coussin([J.h[0] - 15, J.h[1] + 4], va([J.h[0] - 15, J.h[1] + 4], -95, 58), 10), mt([112, -18], [J.m[0] + 8, J.m[1] - 10], 4) + mt([J.m[0] + 8, J.m[1] - 10], [J.m[0] + 2, J.m[1]], 4) + mr(J.m[0] - 2, J.m[1] - 8, 5, 16, NO, 2.5)],
  peckm: (J, t) => [mr(60, -8, 80, 5) + mr(60, -8, 5, 146) + mr(135, -8, 5, 146) + pile(89, 30, 40, 4 + 18 * t) + mr(82, 44, 36, 60, NO, 8) + mr(86, 48, 28, 52, COU, 6), [1, -1].map(m => { const a = m > 0 ? J.D : J.G, x = a[1][0] + m * 1, y0 = a[2][1], y1 = a[1][1]; return mt([100 + m * 38, -5], [x + m * 6, y0 - 6], 3.5) + `<rect x="${n1(x + (m > 0 ? -9 : 4))}" y="${n1(y0 - 3)}" width="5" height="${n1(y1 - y0 + 6)}" rx="2.500" fill="${NO}"/>`; }).join('')],
  epm: (J, t) => [mr(44, -38, 5, 178) + mr(151, -38, 5, 178) + mr(44, -40, 112, 5) + mr(36, 136, 128, 5) + mr(82, 44, 36, 66, NO, 8) + mr(86, 48, 28, 58, COU, 6) + pile(14, 62, 74, 4 + 24 * t), [1, -1].map(m => { const h = m > 0 ? J.D[2] : J.G[2]; return mt([100 + m * 53, h[1] - 2], [h[0] - m * 4, h[1]], 4) + mr(h[0] - 6, h[1] - 2.500, 12, 5, NO, 2.5); }).join('')],
  tirm: (J, t, o) => { const y = (J.D[2][1] + J.G[2][1]) / 2; return [mr(66, -40, 5, 180) + mr(129, -40, 5, 180) + mr(60, -42, 80, 6) + mr(56, 136, 88, 5) + pile(89, 26, 70, 4 + 26 * t) + mt([100, -34], [100, y - 8], 1.8, AC) + poulie([100, -34]), (o ? mt([92, y - 4], [100, y - 12], 3, AC) + mt([108, y - 4], [100, y - 12], 3, AC) : mt([J.G[2][0] - 14, y + 4], [J.G[2][0], y], 3.5, NO) + mt([J.G[2][0], y], [J.D[2][0], y], 3.5, AC) + mt([J.D[2][0], y], [J.D[2][0] + 14, y + 4], 3.5, NO) + mt([100, y], [100, y - 10], 2.5, AC)) + mr(74, J.H + 1, 52, 8, NO, 4)]; },
  rowm: (J, t) => [tour(158, 0, 4 + 24 * t, [152, 112], J.m) + mt([60, 128], [156, 128], 6) + mr(62, 130, 5, 10) + coussin([J.h[0] - 14, J.h[1] + 13], [J.h[0] + 26, J.h[1] + 13], 10) + mt([J.p[0] + 9, J.p[1] - 14], [J.p[0] + 16, J.p[1] + 10], 5, NO), mt([J.m[0] - 1, J.m[1] - 7], [J.m[0] - 1, J.m[1] + 7], 3, NO)],
  rowm2: (J, t) => [pile(162, 70, 66, 4 + 22 * t) + mr(156, -10, 5, 150) + mr(190, -10, 5, 150) + mr(130, -12, 65, 5) + mr(46, 136, 150, 5) + mr(J.h[0] - 2, J.h[1] + 14, 6, 124 - J.h[1]) + coussin([J.h[0] - 14, J.h[1] + 12], [J.h[0] + 14, J.h[1] + 12], 10), coussin([J.x + 17, 60], [J.x + 15, 92], 10) + mt([J.x + 22, 76], [158, 90], 5) + mt([146, -8], [J.m[0] + 6, J.m[1] - 2], 4) + mr(J.m[0] - 2, J.m[1] - 7, 5, 14, NO, 2.5)],
  tbar: (J, t) => [mr(4, 130, 12, 10, NO) + mt([10, 134], [J.m[0] + 14, J.m[1] + 4], 4, AC), disque([J.m[0] + 10, J.m[1] + 4], 17) + mt([J.m[0] - 7, J.m[1]], [J.m[0] + 7, J.m[1]], 4, NO)],
  rowap: J => { const a = va(J.s, 80, 14), b = va(J.h, 60, 15); return [mt([104, 92], [112, 138], 5) + mt([92, 108], [80, 138], 5) + mr(70, 136, 56, 5) + coussin([a[0] - 2, a[1]], [b[0] + 4, b[1]], 9), '']; },
  cab: (J, t, y) => [tour(162, 0, 4 + 22 * t, [154, y], J.m), ''], cabc: (J, t, y) => [tour(162, 0, 4 + 22 * t, [154, y], J.m), mt([J.m[0], J.m[1]], [J.m[0] - 3, J.m[1] + 11], 3, BOIS2) + mt([J.m[0], J.m[1]], [J.m[0] + 4, J.m[1] + 10], 3, BOIS)],
  cabg: (J, t, y) => [`<g transform="translate(200 0) scale(-1 1)">${mr(188, -40, 5, 180) + mr(154, -40, 5, 180) + mr(154, -40, 39, 5) + mr(150, 136, 48, 5) + pile(162, 70, 66, 4 + 12 * t)}</g>` + poulie([46, y]) + mt([46, y], J.m, 1.8, 'light-dark(#3b4464,#c6cde0)'), ''],
  cabp: (J, t) => [tour(162, 0, 4 + 20 * t, [154, 132], J.p), mr(J.p[0] - 5, J.p[1] - 5, 10, 6, NO, 2)], cabb: (J, t) => [tour(162, 0, 4 + 22 * t, [154, 132], J.m), mt([J.m[0] - 7, J.m[1]], [J.m[0] + 7, J.m[1]], 3.5, AC)],
  vis: (J, t, y) => [[6, 190].map((x, i) => mr(x - 2, -40, 5, 180) + pile(i ? 176 : 0, 74, 62, 4 + 20 * t)).join('') + mr(4, -42, 192, 5) + [[14, y], [186, y]].map((p, i) => poulie(p) + mt(p, (i ? J.D : J.G)[2], 1.8, 'light-dark(#3b4464,#c6cde0)')).join(''), ''],
  clat1: (J, t) => [mr(2, -40, 5, 180) + pile(8, 74, 62, 4 + 20 * t) + mr(0, 136, 42, 5) + poulie([38, 130]) + mt([38, 130], J.D[2], 1.8, 'light-dark(#3b4464,#c6cde0)'), ''],
  wood1: (J, t) => [mr(2, -40, 5, 180) + pile(8, 74, 62, 4 + 20 * t) + mr(0, -42, 42, 5) + poulie([38, -30]) + mt([38, -30], J.D[2], 1.8, 'light-dark(#3b4464,#c6cde0)'), ''],
  rigs: J => [mr(30, -4, 7, 220) + mr(30, -4, 80, 6) + mc(J.m, 4.5, BA, NO), mc([J.m[0], J.m[1]], 3, NO)], rig: J => [mr(34, 1.500, 132, 6, BA, 3) + mr(34, 1.500, 5, 180) + mr(161, 1.500, 5, 180), ''], bandt: J => ['', mt([114, 6], [J.JD[2][0] + 4, J.JD[2][1] + 4], 3, ROUGE) + mt([114, 6], [J.JD[2][0] - 5, J.JD[2][1] + 4], 3, ROUGE)], lest: J => ['', mt([100, J.H + 4], [100, J.H + 34], 2, AC) + disque([100, J.H + 42], 15)],
  dipst: J => [mr(60, 84, 78, 5, AC, 2.5) + mr(62, 86, 5, 54) + mr(130, 86, 5, 54) + mr(52, 136, 96, 5) + mt([64, 120], [132, 120], 4, BA2), mr(92, 82, 24, 6, NO, 3)], ann: J => [mt([J.m[0] + 2, -170], [J.m[0], J.m[1] - 8], 3, NO), `<circle cx="${n1(J.m[0])}" cy="${n1(J.m[1])}" r="8" fill="none" stroke="${BOIS}" stroke-width="3.5"/>`],
  lomb45: J => [mr(44, 136, 92, 5) + mt([60, 138], [104, 92], 6) + mt([54, 130], [40, 104], 4) + coussin([84, 98], [106, 92], 13) + coussin([J.p[0] - 2, J.p[1] - 10], [J.p[0] + 8, J.p[1] - 2], 7), ''],
  ramm: (J, t) => [mt([14, 122], [172, 116], 6, AC) + mt([16, 124], [16, 140], 5) + mt([166, 118], [176, 140], 5) + mr(8, 138, 20, 4, NO) + mr(160, 138, 30, 4, NO) + mc([176, 98], 19, NO, BA) + mc([176, 98], 12, COU) + [0, 60, 120].map(a => mt(va([176, 98], a + t * 300, 11), va([176, 98], a + 180 + t * 300, 11), 1.2, BA)).join('') + mt([170, 82], [150, 56], 4) + mr(140, 44, 14, 14, NO, 2) + mr(142, 46, 10, 7, '#8fb4e8', 1) + mr(J.h[0] - 13, J.h[1] + 10, 26, 6, NO, 3) + mt([152, 100], [146, 122], 6, NO) + mt(J.m, [160, 92], 1.6, AC), mt([J.m[0], J.m[1] - 7], [J.m[0], J.m[1] + 7], 4, NO)],
  skim: (J, t) => [mr(160, -42, 10, 180, BA, 3) + mr(128, 137, 60, 5, NO) + mc([165, -22], 17, NO, BA) + mc([165, -22], 10, COU) + mr(150, 34, 12, 14, NO, 2) + mr(151, 36, 8, 7, '#8fb4e8', 1) + mt([156, -14], J.m, 1.6, AC) + mt([158, -10], J.m2, 1.4, BA2), mr(J.m[0] - 5, J.m[1] - 2, 10, 5, NO, 2)],
  airb: (J, t) => [mr(50, 136, 130, 5, NO) + mt([62, 138], [84, 92], 5) + mt([84, 96], [104, 118], 5) + mc([146, 106], 31, 'light-dark(#e9ecf4,#1b2340)', BA) + Array.from({ length: 12 }, (_, i) => mt(va([146, 106], i * 30 + t * 260, 8), va([146, 106], i * 30 + t * 260 + 9, 28), 2.4, BA2)).join('') + mc([146, 106], 6, NO) + coussin([J.h[0] - 13, J.h[1] + 11], [J.h[0] + 9, J.h[1] + 11], 7) + mt([J.h[0] - 1, J.h[1] + 14], [84, 98], 5) + mt([122, 112], J.m2, 4, BA2) + mc([98, 120], 8, NO, BA), mt([122, 112], J.m, 4) + mr(J.m[0] - 6, J.m[1] - 3, 11, 6, NO, 3)],
  ergb: (J, t) => [mr(52, 136, 120, 5, NO) + mt([66, 138], [84, 92], 5) + mt([84, 98], [146, 112], 5) + mt([146, 112], [132, 60], 5) + mt([146, 112], [158, 138], 5) + mc([146, 112], 20, NO, BA) + mc([146, 112], 13, COU) + [0, 60, 120].map(a => mt(va([146, 112], a + t * 300, 12), va([146, 112], a + 180 + t * 300, 12), 1.2, BA)).join('') + coussin([J.h[0] - 13, J.h[1] + 11], [J.h[0] + 9, J.h[1] + 11], 7) + mt([J.h[0] - 1, J.h[1] + 14], [84, 98], 5) + mr(134, 36, 13, 14, NO, 2) + mr(136, 38, 9, 7, '#8fb4e8', 1) + mt([132, 60], [140, 50], 3) + mc([98, 120], 8, NO, BA), mt([132, 62], J.m, 4, NO)],
  tapm: (J, t) => [mr(20, 136, 152, 9, NO, 4) + mr(26, 135, 136, 3, '#4a5478', 1.5) + mt([164, 136], [172, 50], 6) + mr(150, 42, 32, 12, NO, 4) + mr(156, 44, 16, 6, '#8fb4e8', 1) + mt([134, 78], [168, 76], 4, NO), ''],
  escm: (J, t) => [mr(36, 139, 150, 5, NO) + [0, 1, 2, 3].map(i => mr(62 + i * 25, 133 - i * 13 + 13 * t, 34, 5, NO, 1.5) + mr(62 + i * 25, 138 - i * 13 + 13 * t, 30, 9, BA2, 1)).join('') + mt([160, 140], [176, 34], 6) + mt([78, 62], [172, 44], 4, NO) + mt([78, 62], [72, 138], 4) + mr(162, 26, 26, 13, NO, 3) + mr(167, 28, 14, 7, '#8fb4e8', 1), ''],
  trp: J => { const x = J.m[0]; return [mr(x - 6, 131, 52, 7, NO, 3) + mt([x - 4, 138], [x + 48, 138], 4, AC) + mt([x + 2, 132], [x - 1, 34], 5) + mt([x + 34, 132], [x + 34, 92], 5) + mr(x + 19, 112, 30, 6, NO, 2) + mr(x + 19, 105, 30, 6, '#4a5478', 2) + mr(x + 19, 119, 30, 6, NO, 2) + mr(x + 19, 126, 30, 5, '#4a5478', 2), '']; },
  trt: J => [mr(156, 131, 42, 7, NO, 3) + mt([158, 138], [198, 138], 4, AC) + mt([178, 132], [178, 96], 5) + mr(163, 112, 30, 6, NO, 2) + mr(163, 119, 30, 6, '#4a5478', 2) + mr(163, 126, 30, 5, NO, 2) + mt(J.m, [158, 130], 3.5, BOIS2), mt(J.m, va(J.m, 100, 16), 3.5, BOIS2)],
  caiss: (J, t, o) => { const [x, y, w] = o; return [`<rect x="${x}" y="${y}" width="${w}" height="${SOL - y}" rx="2" fill="${BOIS}"/><path d="M${x + 4} ${y + 4}H${x + w - 4}V${SOL - 4}H${x + 4}Z" fill="none" stroke="${BOIS2}" stroke-width="1.6"/><path d="M${x + w / 2 - 6} ${(y + SOL) / 2}h12" stroke="${BOIS2}" stroke-width="4"/>`, '']; },
  porte: J => [mr(168, 4, 8, 136, BOIS2, 1) + mr(176, 4, 22, 136, BOIS, 1) + mc([172, 92], 4, AC) + mt(J.m, [170, 92], 5, 'light-dark(#e7ebf4,#c9d2ea)'), ''], bande: (J, t, y) => [mr(172, -10, 6, 150) + mt([174, y], J.m, 3, ROUGE), ''], bandg: (J, t, y) => [mr(20, -10, 6, 150) + mt([24, y], J.m, 3, ROUGE), ''],
  pup: J => { const a = va(J.s, 78, 15), b = va(a, 43, 34); return [coussin([J.h[0] - 12, J.h[1] + 12], [J.h[0] + 14, J.h[1] + 12], 9) + mr(J.h[0] - 1, J.h[1] + 14, 5, 138 - J.h[1]) + mt([a[0] + 14, a[1] + 12], [a[0] + 14, 138], 6) + mr(64, 136, 74, 5) + coussin(a, b, 9), '']; },
  bancp: (J, t, o) => { const [x, w, y = 112] = o; return [coussin([x, y], [x + w, y], 9) + mr(x + 6, y + 3, 5, 137 - y) + mr(x + w - 10, y + 3, 5, 137 - y) + mr(x, 137, w, 4), '']; },
  siegi: (J, t, a) => [coussin([J.h[0] - 4, J.h[1] + 12], [J.h[0] + 17, J.h[1] + 12], 9) + mr(J.h[0] + 2, J.h[1] + 15, 5, 124 - J.h[1]) + mt([J.h[0] - 16, J.h[1] + 4], [J.h[0] - 22, 138], 5) + mr(J.h[0] - 32, 136, 66, 5) + coussin([J.h[0] - 12, J.h[1] + 6], va([J.h[0] - 12, J.h[1] + 6], a, 60), 9), ''],
  coinm: J => [mr(176, 128, 18, 12, NO, 2) + mt([184, 134], J.m, 4, AC), disque(va(J.m, 60, 22), 13)],
  murb: J => [mr(150, -44, 12, 184, 'light-dark(#d9deea,#2a3252)', 1) + mc([156, -6], 9, ROUGE) + mc([156, -6], 5, '#fff'), ''], hexb: J => [ `<ellipse cx="${n1(J.m[0])}" cy="${n1(J.m[1] + 2)}" rx="27" ry="5" fill="none" stroke="${AC}" stroke-width="3.5"/>`, disque([J.m[0], J.m[1] + 3], 16) + mt([J.m[0] - 8, J.m[1] - 1], [J.m[0] + 8, J.m[1] - 1], 4, AC)],
};
/* quelle machine pour quel mouvement ; « fond » remplace le décor simple */
const MACH = {};
for (const l of `sq psq zer fsq ohs|cage
box|cage;caiss,36;112;30
smsq|smith,90
bp pbp cgb|bancb
smbp|smith,74;banc
dbp fly dbpo skull|banc
ibp|bincl
idb|bincl2
decl|bdecl
press|presse45
hack|hackm
lext|extm
lcurl|curlm
calf|mollm
scalf|mollam
adduc|adm,0
abduc|adm,1
mpress|pecm
peck|peckm
mohp|epm
tir|tirm
cltir|tirm,1
srow|rowm
mrow|rowm2
trow|tbar
crow csdb|rowap
tri|cab,-28
corde|cabc,-28
face|cabc,20
pull|cab,-30
crunch|cabc,-30
pall|cabg,62
cabk|cabp
cacurl|cabb
cfly|vis,-20
clat|clat1
wood|wood1
pu cu npu hang scap|rig
apu|rig;bandt
wpu|rig;lest
dip|dipst
rdip rrow mu|ann
leg kne ktb|rigs
hyper|lomb45
crow1|ramm
cski|skim
cair|airb
cbike|ergb
ctap|tapm
cesc|escm
spush|trp
spull|trt
bj bbj|caiss,106;106;46
stepup|caiss,104;110;42
ipsh|caiss,134;112;44
dpsh|caiss,8;98;40
bulg bbulg|bancp,26;36
bdip|bancp,42;38;110
ht dbht|bancp,24;44;115
drow kbr|bancp,116;54
ccurl wrist|bancp,46;46;120
copen|bancp,128;46;124
icurl|siegi,-122
pcurl|pup
door|porte
ebrow|bande,84
ebface|bande,30
ebtri|bande,-20
ebpress|bandg,44
ebtir|bandh
land|coinm
wb|murb
hex|hexb`.split('\n')) { const [k, v] = l.split('|'); k.split(' ').forEach(c => MACH[c] = v.split(';').reduce((a, x) => { if (/^[a-z]/i.test(x)) a.push([x]); else a.at(-1)[0] += ';' + x; return a; }, []).map(([x]) => { const i = x.indexOf(','); return i < 0 ? [x] : [x.slice(0, i), ...(p => p.length > 1 ? [p] : p)(x.slice(i + 1).split(';').map(Number))]; })); }
M3.bandh = J => [mr(60, -42, 80, 6) + mt([100, -38], J.D[2], 3, ROUGE) + mt([100, -38], J.G[2], 3, ROUGE), ''];
const machine = (c, J, t) => { const L = MACH[c]; if (!L) return null; J.x ??= J.s?.[0] ?? 100; const r = ['', '']; for (const [k, o] of L) { const [a, b] = M3[k](J, t, o); r[0] += a; r[1] += b; } return r; };
const SANSB = new Set('tir cltir ebtir mohp trow hex cbike cair'.split(' ')); // pas de barre dessinée en plus
