// Course à pied : allures en part de la VMA et programmes.
// Étapes : zone + durée en secondes. Zones : m marche, r récupération, f facile, s seuil, a allure visée, v VMA, c VMA courte.
const ZONES = {
  m:{ n:'Marche', p:0, c:'Très facile' }, r:{ n:'Trot de récupération', p:.55, c:'Très facile' }, f:{ n:'Footing facile', p:.66, c:'Tu peux parler' },
  s:{ n:'Seuil', p:.85, c:'Quelques mots seulement' }, a:{ n:'Allure visée', p:.88, c:'Soutenu et régulier' }, v:{ n:'VMA', p:.96, c:'Très dur' }, c:{ n:'VMA courte', p:1.02, c:'Très dur, sans sprinter' },
};
/* « f600 3x(v120 r90) f300 » */
function lireEtapes(t) {
  const out = [], one = (s, rep) => s.trim().split(/\s+/).forEach(z => { const m = z.match(/^([mrfsavc])(\d+)$/); if (!m) throw Error('étape ' + z); out.push({ z: m[1], s: +m[2], rep }); });
  for (const m of t.matchAll(/(\d+)x\(([^)]+)\)|([mrfsavc]\d+)/g)) { if (m[1]) for (let i = 1; i <= +m[1]; i++) one(m[2], i + '/' + m[1]); else one(m[3]); }
  return out;
}
const mn = s => s % 60 ? (s > 60 ? Math.floor(s / 60) + ' min ' + s % 60 : s + ' s') : s / 60 + ' min';
function direEtapes(t) {
  return [...t.matchAll(/(\d+)x\(([^)]+)\)|([mrfsavc])(\d+)/g)].map(m => {
    const un = z => { const [, a, b] = z.match(/([a-z])(\d+)/); return mn(+b) + ' ' + { m:'de marche', r:'de récupération', f:'facile', s:'au seuil', a:'à allure visée', v:'à VMA', c:'vite' }[a]; };
    if (!m[1]) return un(m[3] + m[4]); const z = m[2].trim().split(/\s+/); let k = 1; while (z[k * 2] === z[0] && z[k * 2 + 1] === z[1]) k++; return m[1] + ' fois : ' + (k > 1 ? k + ' fois ' + un(z[0]) + ' et ' + un(z[1]) + (z.length > k * 2 ? ', puis ' + z.slice(k * 2).map(un).join(', ') : '') : z.map(un).join(', ')); }).join(', puis ');
}
const C = (n, etapes, dur, sub) => ({ n, sub: sub || '', et: etapes, dur: !!dur });
const M = x => Math.round(x * 60 / 60) * 60;                      // minutes entières
const facile = (min, n) => C(n || 'Footing facile', 'f' + min * 60);
const longue = min => C('Sortie longue', 'f' + min * 60);

const DEPART = ['8x(f60 m120)','8x(f90 m120)','8x(f120 m90)','6x(f180 m90)','5x(f300 m120)','4x(f480 m120)','3x(f600 m60)','2x(f900 m60)'];
const VITE = [['Court, 30/30','2x(8x)'],['Deux minutes','v120 r105'],['Trois minutes','v180 r120']];
/* Plan généré : montée sur trois semaines, quatrième allégée, dernière semaine plus courte. Environ 80 % du temps reste facile. */
function plan(o) {
  const { n, w: T, lvl, long: [l0, l1], ef, spe, p } = o;
  return w => {
    const leger = w % 4 === 0 && w < T, fin = w === T, x = (w - 1) / (T - 1), k = leger ? .72 : fin ? .6 : 1, L = Math.round((l0 + (l1 - l0) * Math.min(1, x * 1.12)) * k / 5) * 5, E = Math.round(ef * (leger || fin ? .8 : .85 + .3 * x) / 5) * 5;
    const ch = 'f' + (lvl === 1 ? 600 : 720), rc = ' f' + (lvl === 1 ? 300 : 480), red = q => Math.max(2, Math.round(q * (leger || fin ? .6 : 1)));
    const reps = [5, 6, 7][lvl - 1], qv = [C('VMA courte', `${ch} ${red(reps + 3 + Math.floor(x * 4))}x(c30 r30) r180 ${red(reps + 2 + Math.floor(x * 4))}x(c30 r30)${rc}`, 1), C('VMA, deux minutes', `${ch} ${red(reps + Math.floor(x * 2))}x(v120 r100)${rc}`, 1), C('VMA, trois minutes', `${ch} ${red(reps - 1 + Math.floor(x * 2))}x(v180 r120)${rc}`, 1)][(w - 1) % 3];
    const sm = [6, 8, 10][lvl - 1] + Math.round(x * 6), qs = spe === 's' || x < .5 ? C('Seuil', `${ch} ${red(3)}x(s${sm * 60} r120)${rc}`, 1) : C('Allure visée', `${ch} ${red(lvl > 1 ? 4 : 3)}x(a${Math.round((p || 6) * (1 + x * .6)) * 60} r120)${rc}`, 1);
    const test = fin ? C(o.test || 'Objectif', o.testEt || `${ch} a${(o.duree || 25) * 60} r300`, 1, 'Le jour J : pars prudemment') : null;
    const ql = w % 2 ? qv : qs, s = n === 2 ? [ql, longue(L)] : n === 3 ? [ql, facile(E), longue(L)] : n === 4 ? [qv, facile(E), qs, longue(L)] : [qv, facile(E), qs, facile(E - 5), longue(L)];
    if (test) s[s.length - 1] = test; return s.map(z => ({ ...z, sub: z.sub || (leger ? 'Semaine allégée' : fin ? 'Semaine de l’objectif' : '') }));
  };
}
const COURSE = [
  { id:'c-depart', n:'De zéro à 30 minutes', lvl:1, days:3, weeks:8, goal:'Reprendre', d:'Alterner course et marche, puis courir 30 minutes d’affilée. Le bon départ après un arrêt ou avec quelques kilos en trop.',
    wk: w => [C('Course et marche', 'm300 ' + DEPART[w - 1] + ' m180'), C('Course et marche', 'm300 ' + DEPART[w - 1] + ' m180'), w < 8 ? C('Course et marche, un peu plus long', 'm300 ' + DEPART[w - 1] + ' f120 m240') : C('30 minutes sans marcher', 'm300 f1800 m240', 1, 'Le jour J')] },
  { id:'c-base2', n:'Socle d’endurance', lvl:1, days:2, weeks:8, goal:'Endurance', d:'Deux sorties tranquilles par semaine, à caser à côté de la muscu.', wk: w => [facile(25 + Math.min(15, w * 2)), longue(35 + (w % 4 ? w * 3 : 0))] },
  { id:'c-5k1', n:'5 km, premier objectif', lvl:1, days:3, weeks:8, goal:'5 km', d:'Tu cours déjà 30 minutes ? Voilà de quoi finir un 5 km avec le sourire.', wk: plan({ n:3, w:8, lvl:1, long:[35,55], ef:30, p:4, duree:30, test:'5 km' }) },
  { id:'c-5k2', n:'5 km, aller plus vite', lvl:2, days:3, weeks:8, goal:'5 km', d:'VMA, seuil et sortie longue pour battre ton temps.', wk: plan({ n:3, w:8, lvl:2, long:[50,70], ef:40, p:5, duree:24, test:'5 km' }) },
  { id:'c-5k3', n:'5 km, performance', lvl:3, days:5, weeks:10, goal:'5 km', d:'Deux séances dures, trois faciles. Pour un coureur régulier.', wk: plan({ n:5, w:10, lvl:3, long:[65,85], ef:50, p:6, duree:20, test:'5 km' }) },
  { id:'c-10k1', n:'10 km, premier objectif', lvl:1, days:3, weeks:10, goal:'10 km', d:'Monter doucement jusqu’à une heure de course.', wk: plan({ n:3, w:10, lvl:1, long:[40,75], ef:35, p:6, duree:60, test:'10 km' }) },
  { id:'c-10k2', n:'10 km, aller plus vite', lvl:2, days:4, weeks:10, goal:'10 km', d:'Une séance de VMA, une de seuil ou d’allure, deux sorties faciles.', wk: plan({ n:4, w:10, lvl:2, long:[60,90], ef:45, p:8, duree:48, test:'10 km' }) },
  { id:'c-10k3', n:'10 km, performance', lvl:3, days:5, weeks:10, goal:'10 km', d:'Gros volume facile et deux séances précises.', wk: plan({ n:5, w:10, lvl:3, long:[75,100], ef:55, p:10, duree:40, test:'10 km' }) },
  { id:'c-semi2', n:'Semi-marathon', lvl:2, days:4, weeks:12, goal:'Semi-marathon', d:'La sortie longue monte jusqu’à deux heures, avec des blocs à allure de course.', wk: plan({ n:4, w:12, lvl:2, long:[65,115], ef:50, p:11, duree:110, test:'Semi-marathon' }) },
  { id:'c-semi3', n:'Semi-marathon, performance', lvl:3, days:5, weeks:12, goal:'Semi-marathon', d:'Cinq sorties, dont deux dures, pour viser un temps.', wk: plan({ n:5, w:12, lvl:3, long:[80,125], ef:60, p:14, duree:95, test:'Semi-marathon' }) },
  { id:'c-mar2', n:'Marathon', lvl:2, days:4, weeks:16, goal:'Marathon', d:'Seize semaines pour arriver entier au départ. Il faut déjà courir trois fois par semaine.', wk: plan({ n:4, w:16, lvl:2, long:[80,170], ef:50, p:15, duree:240, test:'Marathon' }) },
  { id:'c-vma2', n:'Gagner en VMA', lvl:2, days:2, weeks:6, goal:'VMA', d:'Deux séances par semaine, une dure et une facile. Se combine bien avec trois ou quatre séances de muscu.', wk: w => [[C('VMA courte', 'f720 2x(c30 r30) 8x(c30 r30) r180 8x(c30 r30) f480', 1), C('VMA, une minute', 'f720 10x(v60 r60) f480', 1), C('VMA, deux minutes', 'f720 6x(v120 r105) f480', 1), C('VMA courte', 'f720 10x(c30 r30) f480', 1, 'Semaine allégée'), C('VMA, trois minutes', 'f720 5x(v180 r120) f480', 1), C('Test demi-Cooper', 'f900 v360 r600', 1, 'Six minutes à fond, note la distance')][w - 1], facile(w === 4 ? 30 : 35 + w * 2)] },
  { id:'c-vma3', n:'VMA, avancé', lvl:3, days:3, weeks:8, goal:'VMA', d:'Une séance de VMA, une de seuil et une sortie longue.', wk: plan({ n:4, w:8, lvl:3, long:[60,80], ef:45, spe:'s', duree:6, test:'Test demi-Cooper', testEt:'f900 v360 r600' }) },
  { id:'c-mil', n:'Épreuves physiques', lvl:2, days:3, weeks:8, goal:'Tests militaires', d:'VMA, seuil et endurance pour un test de 12 minutes, un Vameval ou un 8 km.', wk: plan({ n:3, w:8, lvl:2, long:[50,75], ef:40, spe:'s', duree:12, test:'Test de 12 minutes', testEt:'f900 a720 r600' }) },
].map(p => ({ disc: 'course', by: 'Magma', own: 1, ...p }));
COURSE.find(p => p.id === 'c-vma3').wk = (g => w => g(w).filter((_, i) => i !== 1))(COURSE.find(p => p.id === 'c-vma3').wk);
