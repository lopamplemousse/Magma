// Magma, par lopamplemousse. Tous droits réservés.
// Les vingt programmes de musculation : méthodes connues, séances et titres d'origine. Les anciens restent lisibles pour les plans en cours.
const ALIAS_ = { reneg: ['Rowing renégat', 'bench', .2, 2, 'Dos', 'par haltère', 'drow', 'renegade row'], revcr: ['Crunch inversé', 0, 0, 0, 'Abdos', '', 'leg', 'reverse crunch'],
  sldl: ['Soulevé de terre jambes tendues', 'squat', .62, 2.5, 'Ischios', '', 'rdl', 'stiff leg deadlift'], pcalf: ['Mollets à la presse', 'squat', 1.2, 5, 'Mollets', '', 'calf', 'leg press calf raise'],
  dbdl: ['Soulevé de terre haltères', 'dead', .3, 2, 'Dos', 'par haltère', 'dbrdl', 'dumbbell deadlift'] };
for (const [c, [n, r, f, i, g, u, a, en]] of Object.entries(ALIAS_)) { EXOS[c] = [n, r, f, i, g, u || undefined]; if (FIG[a]) FIG[c] = FIG[a]; if (MX[a]) MX[c] = MX[a]; if (BESOIN[a]) BESOIN[c] = BESOIN[a]; EN[c] = en; }
MUSCU.forEach(p => p.cache = 1);
const sem531 = w => [['%65x5/75x5/85x5+', 65], ['%70x3/80x3/90x3+', 70], ['%75x5/85x3/95x1+', 75], ['%40x5/50x5/60x5', 40]][(w - 1) % 4];
const METHODES = [
  { id:'g-sl', n:'StrongLifts 5×5', by:'StrongLifts', lvl:1, days:3, weeks:12, goal:'Force',
    d:'Deux séances qui alternent, trois fois par semaine. Cinq séries de cinq sur les grands mouvements, et 2,5 kg de plus à chaque séance réussie.',
    wk: tourne([S('Séance A','sq 5x5 150;bp 5x5 150;row 5x5 150'), S('Séance B','sq 5x5 150;ohp 5x5 150;dl 1x5 150')],3) },
  { id:'g-gzclp', n:'GZCLP', by:'Cody LeFever', lvl:1, days:3, weeks:12, goal:'Force',
    d:'Un mouvement lourd, un mouvement de volume et un exercice léger par séance, sur quatre séances qui tournent. Quand le lourd bloque, on passe à 6 × 2, puis 10 × 1.',
    wk: tourne([S('Séance A1','sq 5x3+ 150;bp 3x10 105;tir 3x15+ 75'), S('Séance B1','ohp 5x3+ 150;dl 3x10 105;row 3x15+ 75'), S('Séance A2','bp 5x3+ 150;sq 3x10 105;tir 3x15+ 75'), S('Séance B2','dl 5x3+ 150;ohp 3x10 105;row 3x15+ 75')],3) },
  { id:'g-531d', n:'5/3/1 for Beginners', by:'Jim Wendler', lvl:1, days:3, weeks:12, goal:'Force',
    d:'Deux mouvements lourds par séance au pourcentage de ton max de travail, cinq séries de volume juste après, puis un circuit au poids du corps. Cycles de trois semaines.',
    wk: w => { const [m, f] = sem531(w), v = ` %5*${f}x5 105;`, j = (n, a, b, c) => S(n, `bj 3x5 60;${a} ${m} 150;${a}${v}${b} ${m} 150;${b}${v}${c}`);
      return [j('Jour 1 : squat et développé couché','sq','bp','psh 10x5-10 60;cu 10x5-10 60;leg 10x5-10 60'), j('Jour 2 : soulevé de terre et développé militaire','dl','ohp','bdip 10x5-10 60;aus 10x5-10 60;bbulg 10x5-10 60'), j('Jour 3 : développé couché et squat','bp','sq','psh 10x5-10 60;pu 10x5-10 60;leg 10x5-10 60')]; } },
  { id:'g-ss', n:'Starting Strength', by:'Mark Rippetoe', lvl:1, days:3, weeks:12, goal:'Force',
    d:'Trois séries de cinq, le squat à chaque séance, deux séances qui alternent avec de longs repos. La méthode la plus directe pour devenir fort au départ.',
    wk: tourne([S('Séance A (phase 1)','sq 3x5 240;ohp 3x5 240;dl 1x5 240'), S('Séance B (phase 1)','sq 3x5 240;bp 3x5 240;dl 1x5 240')],3) },
  { id:'g-fbsm', n:'Full Body Sans Matériel', by:'Poids du corps', lvl:1, days:3, weeks:8, goal:'Sans matériel',
    d:'Haut du corps, bas du corps, puis corps entier, sans aucun matériel. Ajoute des reps, puis passe à des variantes plus dures.',
    wk: fixe([S('Séance A — Haut du corps','psh 3x10-15 75;pike 3x10 75;cpsh 3x10 75;aus 3x10 75;plank 3x30s 40;climb 3x20 75'), S('Séance B — Bas du corps','bsq 3x15-20 75;blunge 3x12 75;bridge 3x15 75;lats 3x10 75;bcalf2 3x20 75;revcr 3x15 40'), S('Séance C — Full Body','burp 3x10 75;psh 3x12 75;bsq 3x15 75;climb 3x20 75;bridge 3x15 75;plank 3x30s 40')]) },
  { id:'g-fbh4', n:'Full Body Haltères 4j', by:'Haltères', lvl:1, days:4, weeks:8, goal:'Haltères',
    d:'Haut et bas du corps deux fois par semaine, avec des haltères et un banc. Descente lente sur trois secondes pour compenser les charges légères.',
    wk: fixe([S('Upper A (Force)','bp 4x5 150;row 4x5 150;ohp 3x8 105;pu 3x8 105;curl 3x10 75;corde 3x10 75'), S('Lower A (Force)','sq 4x5 150;rdl 3x8 105;press 3x10 105;lcurl 3x10 75;calf 4x12 75'), S('Upper B (Hypertrophie)','idb 4x10 105;srow 4x10 105;lat 4x12 75;face 3x15 75;ham 3x12 75;dbtri 3x12 75'), S('Lower B (Hypertrophie)','fsq 4x8 105;ht 3x10 105;lext 3x12 75;lcurl 3x12 75;scalf 4x15 75')]) },
  { id:'g-kb', n:'Kettlebell Full Body', by:'Kettlebell', lvl:1, days:3, weeks:8, goal:'Kettlebell',
    d:'Force et stabilité, puissance et cardio, endurance musculaire. Une kettlebell de 12 ou 16 kg suffit pour commencer.',
    wk: fixe([S('Séance A — Force & Stabilité','tgu 3x3 120;goblet 4x10-12 90;kbp 3x8 90;kbr 3x10 90;plank 3x30-45s 60'), S('Séance B — Puissance & Cardio','kbs 5x15 60;kbc 3x8 90;kblu 3x10 90;kbhp 3x10 60;rcr 3x15-20 60'), S('Séance C — Endurance musculaire','kbsn 4x8 90;kbdl 4x12 90;goblet 3x12-15 60;kbr 3x12 60;rtw 3x20 60')]) },
  { id:'g-ul', n:'Upper/Lower Split', by:'Haut et bas', lvl:1, days:4, weeks:12, goal:'Masse',
    d:'Haut du corps et bas du corps deux fois par semaine : deux séances de force, deux séances de volume. Le meilleur compromis pour la plupart des gens.',
    wk: fixe([S('Upper A','bp 4x6-8 150;row 4x6-8 150;dbo 3x8-10 105;tir 3x10-12 75;curl 2x10-12 60;tri 2x10-12 60'), S('Lower A','sq 4x6-8 150;rdl 3x8-10 120;press 3x10-12 90;lcurl 3x10-12 75;calf 4x10-12 60'), S('Upper B','idb 4x8-10 105;srow 4x10-12 90;lat 3x12-15 60;pu 3x6-10 105;ham 2x10-12 60;otri 2x10-12 60'), S('Lower B','dl 3x5 180;fsq 3x8-10 120;bulg 3x10 90;lext 3x12-15 60;scalf 4x12-15 60')]) },
  { id:'g-phul', n:'PHUL', by:'Brandon Campbell', lvl:2, days:4, weeks:12, goal:'Force et masse',
    d:'Deux jours de force et deux jours de volume, en séparant haut et bas du corps. Les jours de force, la charge monte dès que tu atteins le haut de la fourchette.',
    wk: fixe([S('Upper Power','bp 4x5 150;row 4x5 150;ohp 3x6 150;pu 3x8 105;curl 3x8 75;corde 3x8 75'), S('Lower Power','sq 4x5 150;dl 4x5 150;press 3x8 105;lcurl 3x8 75;calf 4x10 75'), S('Upper Hypertrophy','idb 4x12 75;srow 4x12 75;dbo 3x12 75;tir 3x12 75;lat 3x15 75;dcurl 3x12 75;dbtri 3x12 75'), S('Lower Hypertrophy','fsq 4x12 75;rdl 4x12 75;rlunge 3x12 75;lext 3x15 75;scalf 4x15 75')]) },
  { id:'g-ppl', n:'Reddit PPL', by:'u/Metallicadpa', lvl:2, days:6, weeks:12, goal:'Masse',
    d:'Tirer, pousser, jambes, deux fois par semaine. Le gros mouvement de chaque séance monte de 2,5 kg à chaque fois, les autres visent le haut de la fourchette.',
    wk: fixe([S('Pull A','dl 1x5+ 150;row 4x5 150;pu 3x8-12 75;srow 3x8-12 75;face 5x15-20 75;curl 4x8-12 75;ham 4x8-12 75'), S('Push A','bp 4x5 150;ohp 4x5 150;idb 3x8-12 75;lat 3x15-20 75;corde 3x8-12 75;dbtri 3x8-12 75'), S('Legs','sq 3x5 150;rdl 3x8-12 105;press 3x8-12 75;lcurl 3x8-12 75;calf 5x8-12 75'), S('Pull B','row 4x5 150;pu 3x8-12 75;srow 3x8-12 75;face 5x15-20 75;dcurl 4x8-12 75;ham 4x8-12 75'), S('Push B','ohp 4x5 150;bp 4x8 105;idb 3x8-12 75;lat 3x15-20 75;corde 3x8-12 75;dbtri 3x8-12 75'), S('Legs B','sq 3x5 150;rdl 3x8-12 105;press 3x8-12 75;lcurl 3x8-12 75;calf 5x8-12 75')]) },
  { id:'g-madcow', n:'Madcow 5×5', by:'Madcow', lvl:2, days:3, weeks:12, goal:'Force',
    d:'Volume le lundi, récupération le mercredi, intensité le vendredi. Les séries montent en paliers vers une série lourde, qui progresse chaque semaine.',
    wk: fixe([S('Séance A — Lundi (Volume)','sq 5x5 150;bp 5x5 150;row 5x5 150;curl 2x8 90;rcr 3x15 60'), S('Séance B — Mercredi (Récupération)','sq 4x5 120;ohp 4x5 120;dl 4x5 150;dip 2x8-10 90;leg 3x12 60'), S('Séance C — Vendredi (Intensité)','sq 4x5 150;bp 4x5 150;row 4x5 150;curl 2x8 90;skull 2x8 90')]) },
  { id:'g-531bbb', n:'5/3/1 Boring But Big', by:'Jim Wendler', lvl:2, days:4, weeks:12, goal:'Force et masse',
    d:'Un mouvement lourd par jour, puis cinq séries de dix à 50 % de ton max de travail. Quatrième semaine allégée, puis le max monte.',
    wk: w => { const [m] = sem531(w), b = w % 4 ? ' %5*50x10 105;' : ' %3*40x10 105;', j = (n, c, a) => S(n, `${c} ${m} 150;${c}${b}${a}`);
      return [j('Press (OHP)','ohp','pu 5x10 75'), j('Deadlift','dl','leg 5x15 75'), j('Bench Press','bp','row 5x10 75'), j('Squat','sq','crunch 5x15 75')]; } },
  { id:'g-tb', n:'Tactical Barbell', by:'K. Black', lvl:2, days:4, weeks:12, goal:'Force et cardio',
    d:'Deux séances de force et deux séances de condition physique par semaine. Pensé pour les métiers qui demandent d’être fort et endurant à la fois.',
    wk: fixe([S('Strength A — Squat, Développé couché','sq 5x5 240;bp 5x5 240;pu 3xmax 120'), S('Conditioning A — Endurance','runo 1x2400s 0;burp 5x10 30;plank 3x45-60s 30'), S('Strength B — Soulevé de terre, Développé militaire','dl 5x5 240;ohp 5x5 240;row 3x8 120'), S('Conditioning B — Circuit HIIT','kbs 5x15 30;psh 5x15 30;bj 5x12 30;climb 5x20 30')]) },
  { id:'g-arnold', n:'Arnold Split', by:'Arnold Schwarzenegger', lvl:2, days:6, weeks:12, goal:'Masse',
    d:'Poitrine et dos, épaules et bras, jambes, deux fois par semaine avec des variantes. Séances d’une heure à une heure et quart.',
    wk: fixe([S('Séance A — Poitrine & Dos','bp 4x8-10 105;idb 3x10-12 90;fly 3x12 60;dip 3x10-12 90;pu 4x8-10 105;row 4x8-10 90;drow 3x10-12 60;cltir 3x10-12 60'), S('Séance B — Épaules & Bras','ohp 4x8-10 105;lat 4x12-15 60;rear 3x12-15 60;curl 4x8-10 90;icurl 3x10-12 60;ccurl 3x12 60;skull 4x8-10 90;tri 3x10-12 60;kick 3x12 60'), S('Séance C — Jambes','sq 5x8-10 150;press 4x10-12 105;lext 3x12-15 60;rdl 4x8-10 105;lcurl 3x10-12 60;calf 4x12-15 60;scalf 3x15-20 60'),
      S('Séance D — Poitrine & Dos (Variation)','ibp 4x8-10 105;dbp 3x10-12 90;peck 3x12-15 60;dbpo 3x12 60;dl 4x6-8 150;tir 4x10-12 90;srow 3x10-12 60;shrug 3x12-15 60'), S('Séance E — Épaules & Bras (Variation)','arn 4x8-10 90;clat 4x12-15 60;face 3x15 60;ham 4x10-12 60;pcurl 3x10-12 60;dbtri 4x10-12 60;bdip 3x12-15 60;rcr 3x20 45'), S('Séance F — Jambes (Variation)','fsq 4x8-10 150;lunge 3x12 90;hack 3x10-12 90;sldl 4x10-12 90;lcurl 3x12 60;calf 4x12-15 60;leg 3x15 60')]) },
  { id:'g-bro', n:'Bro Split', by:'Musculation classique', lvl:2, days:5, weeks:12, goal:'Masse',
    d:'Un groupe musculaire par jour, beaucoup de volume, une semaine pour récupérer. Commence par le mouvement le plus lourd, finis par l’isolation.',
    wk: fixe([S('Jour 1 — Pectoraux','bp 4x6-8 120;idb 4x8-10 90;fly 3x10-12 60;peck 3x12-15 60;decl 3x8-10 90'), S('Jour 2 — Dos','dl 4x5-6 165;pu 4x8-10 90;row 4x8-10 90;cltir 3x10-12 60;srow 3x10-12 60;shrug 3x12-15 60'), S('Jour 3 — Épaules','ohp 4x6-8 120;lat 4x12-15 60;rear 4x12-15 60;frt 3x10-12 60;face 3x15-20 60'), S('Jour 4 — Bras','curl 4x8-10 90;icurl 3x10-12 60;ham 3x10-12 60;skull 4x8-10 90;tri 3x10-12 60;bdip 3x12-15 60;wrist 3x15-20 60'), S('Jour 5 — Jambes','sq 5x6-8 150;press 4x10-12 90;lext 3x12-15 60;rdl 4x8-10 90;lcurl 3x10-12 60;calf 4x12-15 60;scalf 3x15-20 60')]) },
  { id:'g-gironda', n:'Gironda 8×8', by:'Vince Gironda', lvl:3, days:4, weeks:8, goal:'Masse',
    d:'Huit séries de huit avec trente secondes de repos. Commence vers 60 % de ta charge habituelle sur huit reps : la densité fait le travail. Pas plus de deux jours d’affilée.',
    wk: fixe([S('Jour 1 — Pectoraux, Dos','bp 8x8 30 r3;fly 8x8 30 r3;tir 8x8 30 r3;row 8x8 30 r3'), S('Jour 2 — Épaules, Bras','ohp 8x8 30 r3;lat 8x8 30 r3;curl 8x8 30 r3;tri 8x8 30 r3'), S('Jour 3 — Jambes','sq 8x8 30 r3;lcurl 8x8 30 r3;press 8x8 30 r3;calf 8x8 30 r3'), S('Jour 4 — Poitrine, Dos (bis)','idb 8x8 30 r3;dip 8x8 30 r3;drow 8x8 30 r3;srow 8x8 30 r3')]) },
  { id:'g-gvt', n:'German Volume Training', by:'Charles Poliquin', lvl:3, days:4, weeks:6, goal:'Masse',
    d:'Dix séries de dix à 60 % de ton record, descente en quatre secondes. Six semaines au maximum. Les trois séances tournent sur quatre jours.',
    wk: tourne([S('Pecs & Dos','bp %%10*60x10 90;row 10x10 90;fly 3x12 60;tir 3x12 60'), S('Jambes & Abdos','sq %%10*60x10 90;lcurl 10x10 90;sldl 3x12 60;calf 3x15 60'), S('Épaules & Bras','ohp %%10*60x10 90;lat 3x12 60;curl 10x10 90;skull 10x10 90')],4) },
  { id:'g-phat', n:'PHAT', by:'Layne Norton', lvl:3, days:5, weeks:12, goal:'Force et masse',
    d:'Deux jours de force puis trois jours de volume. Séances longues, pour quelqu’un qui récupère bien et mange en conséquence.',
    wk: fixe([S('Upper Power','bp 3x5 150;row 3x5 150;ohp 2x6 150;pu 2x8 105;curl 3x8 75;skull 3x8 75'), S('Lower Power','sq 3x5 150;hack 2x6 150;lext 2x10 105;sldl 3x5 150;lcurl 2x8 105;calf 3x8 105'), S('Pecs & Bras Hypertrophie','idb 3x12 75;dbp 3x12 75;cfly 3x15 60;pcurl 3x12 75;ccurl 2x15 60;corde 3x12 75;dbtri 2x15 60'), S('Dos & Épaules Hypertrophie','srow 3x12 75;drow 3x12 75;tir 3x15 75;lat 3x15 60;rear 3x15 60;shrug 3x12 75'), S('Jambes Hypertrophie','fsq 3x10 105;hack 3x12 75;lext 3x15 60;rdl 3x10 105;lcurl 3x15 60;pcalf 4x12 75')]) },
  { id:'g-smolov', n:'Smolov Squat', by:'Sergey Smolov', lvl:3, days:4, weeks:3, goal:'Force',
    d:'Trois semaines de squat quatre fois par semaine, la base du célèbre cycle russe. Très dur : rien d’autre de lourd pour les jambes, pas de fractionné à côté.',
    wk: w => { const a = [0,10,15][(w - 1) % 3], t = a ? ' +' + a : ''; return [S('Lundi — Volume','sq %%4*70x9 240' + t + ';dbp 3x10 90'), S('Mercredi — Modéré','sq %%5*75x7 240' + t + ';srow 3x10 90'), S('Vendredi — Intensité','sq %%7*80x5 240' + t + ';dbo 3x10 90'), S('Samedi — Pic','sq %%10*85x3 210' + t + ';tir 3x10 90')]; } },
].map(p => ({ disc: 'muscu', ...p }));
MUSCU.push(...METHODES);

/* ---------- Gironda 8×8 sur six jours : six séances, quatre exercices, huit séries de huit, un physique complet ---------- */
const G6 = [ // trois séances faites deux fois ; trois versions selon le cycle de quatre semaines. Priorité : haut des pecs, largeur du dos, épaules, bras, abdos
  ['Pecs, dos, épaules : la largeur', ['idb tir dbo lat', 'ibp cltir dbo lat', 'idb tir ohp lat']],
  ['Jambes et abdos', ['hack lcurl calf leg', 'press lcurl calf leg', 'hack lcurl calf leg']],
  ['Bras', ['pcurl tri icurl otri', 'curl otri pcurl tri', 'pcurl skull ham tri']],
  ['Pecs, dos : l’épaisseur', ['dbp srow pull cfly', 'idb row pull cfly', 'dbp srow pull cfly']],
  ['Jambes et abdos (bis)', ['press rdl scalf crunch', 'hack rdl scalf crunch', 'press rdl scalf crunch']],
  ['Bras et épaules', ['ham skull lat rear', 'icurl skull lat face', 'curl otri lat rear']] ];
const G6_SEM = [[30, 2, 'Huit séries de huit', 'Huit séries de huit, 30 s de repos. Prends une charge que tu pourrais lever une quinzaine de fois, et garde-la sur les huit séries. Tant que tu ne finis pas toutes les reps, ne monte pas.'],
  [30, 2, 'Huit séries de huit', 'Huit séries de huit, 30 s de repos. Lance le chrono dès que tu reposes la charge.'],
  [30, 2, 'Huit séries de huit', 'Huit séries de huit, 30 s de repos. Si tout passe, la charge monte toute seule à la séance suivante.'],
  [45, 4, 'Charges allégées', 'Toujours huit séries de huit, mais avec des charges plus légères et 45 s de repos. Cette semaine, tu récupères des trois précédentes : c’est là que le muscle se construit.']];
const g6wk = w => { const c = Math.floor((w - 1) / 4) % 3, [r, rir, t, coach] = G6_SEM[(w - 1) % 4];
  return G6.map(([nom, L], j) => ({ ...S('Jour ' + (j + 1) + ' — ' + nom, L[c].split(' ').map(x => `${x} 8x8 ${r} r${rir}`).join(';'), t), coach })); };
const G6_TES = { pec: 'tes pectoraux', dors: 'ton dos', delt: 'tes épaules', quad: 'tes quadriceps', isch: 'tes ischios', biceps: 'tes biceps', triceps: 'tes triceps' };
const G6_EX = { pec: 'idb', dors: 'tir', delt: 'lat', quad: 'lext', isch: 'lcurl', biceps: 'ham', triceps: 'tri' };
function g6vivant(s, e) { // ajuste la séance du jour : toujours quatre exercices et 8 × 8, ce sont la charge, le repos et le choix des exercices qui bougent
  const wc = (e.w - 1) % 4, hh = e.h ? +e.h.slice(0, 2) + +e.h.slice(3, 5) / 60 : 18, t = Math.max(Date.now(), jour(e.date).getTime() + hh * 36e5), F = fatigue(t);
  const prin = c => Object.entries(muscles(c)).filter(x => x[1] >= .8).map(x => x[0]), libre = c => prin(c).every(m => (F[m] || 0) < .3), abdo = c => EXOS[c]?.[4] === 'Abdos';
  const L = logs().filter(l => l.run === e.run && l.ex?.length && l.date <= e.date && ecart(l.date, e.date) <= 8).slice(-3);
  let n = 0, dur = 0, fac = 0; for (const l of L) for (const x of l.ex) { if (abdo(x.c) || x.ty === 'R') continue; n++; const manque = x.sets.length < (x.s || 0) || x.sets.some(q => q[1] < (x.r || 8)); if (x.rir === 0 || manque || x.sets.some(q => q[2] === 'e')) dur++; else if (x.rir >= 4) fac++; }
  const ex = s.ex.map(x => ({ ...x, s: 8, r: 8 })), dit = [], fat = forme('muscu') < 1, ral = wc < 3 && (fat || L.length >= 2 && n && dur / n >= .5), tendu = n && dur / n >= .25, facile = L.length >= 2 && n && !dur && fac / n >= .6;
  if (ral) { ex.forEach(x => { x.rest = Math.max(x.rest, 45); x.rir = 4; }); dit.push(fat ? 'Tu as signalé de la fatigue : toujours 8 × 8, mais charges plus légères et 45 s de repos.' : 'Tes dernières séances ont été dures : toujours 8 × 8, mais charges plus légères et 45 s de repos. Tu repars à fond à la suivante.'); }
  else if (wc < 3 && tendu) { ex.forEach(x => { x.rest += 15; }); dit.push('Quelques séries ont coincé dernièrement : 15 s de repos en plus aujourd’hui. Même charge, vise les 8 × 8 complets.'); }
  else if (wc < 3 && facile) dit.push('Tout passait facilement : les charges montent aujourd’hui.');
  if (wc < 3 && !ral) { const las = new Set(); ex.forEach(x => { const m = prin(x.c).filter(m => (F[m] || 0) >= .6); if (m.length) { x.rir = 4; x.rest = Math.max(x.rest, 45); m.forEach(k => las.add(k)); } }); if (las.size) dit.push(`Encore fatigués : ${[...las].map(m => MUS[m].toLowerCase()).join(', ')}. Sur ces exercices, charge plus légère et 45 s de repos.`); }
  if (wc < 3 && !ral && !tendu) { const p = prog(e.prog), deja = new Set(ex.flatMap(x => prin(x.c))); let aj = null, pq = '';
    const rat = [...tous('rate').filter(x => x.id?.startsWith('rate-' + e.run + '.') && x.date <= e.date && ecart(x.date, e.date) <= 6).map(x => x.id.slice(5)),
      ...occurrences().filter(o => o.run === e.run && !o.log && o.key !== e.key && o.date < auj() && o.date < e.date && ecart(o.date, e.date) <= 6).map(o => o.key)];
    for (const k of rat) { const [w, i] = k.split('.').slice(-2).map(Number), s0 = w && seance(p, w, i), x0 = s0?.ex?.find(x => !abdo(x.c) && prin(x.c).every(m => !deja.has(m)) && libre(x.c)); if (x0) { aj = x0; pq = `Tu n’as pas fait la séance « ${s0.n.replace(/^Jour \d+ — /, '').toLowerCase()} »`; break; } }
    if (!aj && facile) { const V = {}; for (const l of logs()) if (l.date <= e.date && ecart(l.date, e.date) <= 6) for (const [m, v] of Object.entries(effort(l))) V[m] = (V[m] || 0) + v;
      const m = Object.keys(G6_EX).filter(m => !deja.has(m) && (F[m] || 0) < .3 && (V[m] || 0) < 12).sort((a, b) => (V[a] || 0) - (V[b] || 0))[0]; if (m) { aj = lireExo(G6_EX[m] + ' 8x8 30 r2'); pq = cap(`${G6_TES[m]} ont peu travaillé ces sept derniers jours`.replace('ton dos ont', 'ton dos a')); } }
    if (aj) { const V2 = {}; for (const l of logs()) if (l.date <= e.date && ecart(l.date, e.date) <= 6) for (const [m, v] of Object.entries(effort(l))) V2[m] = (V2[m] || 0) + v; // on remplace l'exercice dont le muscle a déjà le plus travaillé, jamais le premier
      const sc = x => prin(x.c).reduce((a, m) => a + (F[m] || 0) + (V2[m] || 0) / 24, 0) + (/Abdos|Mollets/.test(EXOS[x.c]?.[4]) ? 2 : 0), j = [1, 2, 3].filter(j => ex[j]).sort((a, b) => sc(ex[b]) - sc(ex[a]))[0];
      if (j) { const out = ex[j].n; ex[j] = { ...aj, s: 8, r: 8, rest: ex[j].rest, rir: ex[j].rir, ss: 0 }; dit.push(`${pq} : aujourd’hui, « ${aj.n.toLowerCase()} » remplace « ${out.toLowerCase()} ». Toujours quatre exercices.`); } } }
  return { ...s, ex, coach: [s.coach, ...dit].filter(Boolean).join(' ') };
}
MUSCU.push({ id:'g-gironda6', disc:'muscu', n:'Gironda 8×8, six jours', by:'Vince Gironda, version Magma', own:1, lvl:3, days:6, weeks:12, goal:'Masse', vivant: g6vivant,
  d:'Six séances par semaine et un jour de repos. Quatre exercices par séance, toujours huit séries de huit avec 30 secondes de repos. Pensé pour un physique complet et esthétique : haut des pecs, largeur du dos, épaules rondes, bras, jambes et abdos, chacun travaillé deux fois par semaine. Les exercices changent toutes les quatre semaines ; la quatrième semaine garde le 8 × 8 avec des charges plus légères. Chaque séance s’adapte à tes séries notées, à la fatigue de tes muscles et aux séances manquées.',
  wk: g6wk });

/* ---------- course : vingt programmes, dont des préparations longues ---------- */
const cacheP = (T, ids) => T.forEach(p => { if (ids.includes(p.id)) p.cache = 1; });
cacheP(COURSE, ['c-base2', 'c-5k3', 'c-10k3', 'c-semi3', 'c-mar2', 'c-vma3', 'c-8k', 'c-base5']);
const allg = (w, T) => w % 4 === 0 && w < T - 1 ? .7 : w >= T - 1 ? .55 : 1, cinq = x => Math.max(5, Math.round(x / 5) * 5);
const montee = (a, b, w, T) => cinq((a + (b - a) * Math.min(1, (w - 1) / Math.max(1, T - 4))) * allg(w, T));
const subC = (w, T) => w === T ? 'Semaine de la course' : w === T - 1 ? 'Affûtage' : w % 4 === 0 ? 'Semaine allégée' : '';
ajP(COURSE, 'course', [
  { id:'c-gmar', n:'Plan Marathon Débutant', by:'Marathon', own:0, lvl:2, days:4, weeks:16, goal:'Marathon',
    d:'Endurance, fractionné, récupération et longue sortie, chaque semaine. La longue monte de 90 minutes à deux heures à allure marathon. Garde 80 % du reste en aisance, et pas plus de 10 % de volume en plus par semaine.',
    wk: w => { const T = 16, k = allg(w, T), sub = subC(w, T);
      return [C('Sortie Endurance', `m300 f${cinq(montee(45, 60, w, T)) * 60}`, 0, sub), C('Sortie Fractionné', `f600 ${Math.max(4, Math.round(8 * k))}x(v100 r60) f600`, 1, sub), C('Sortie Récupération', 'f1800 m600', 0, sub),
        w === T ? C('Jour J : marathon', 'm300 a12600', 1, 'Pars prudemment, bois à chaque ravitaillement') : C('Longue Sortie', `m300 a${montee(90, 120, w, T) * 60} m300`, 1, sub)]; } },
  { id:'c-gdeb', n:'Running Débutante', by:'Course', own:0, lvl:1, days:3, weeks:8, goal:'Reprendre',
    d:'Une sortie d’endurance, un fractionné course et marche, un fartlek libre. Cours à une allure où tu peux parler.',
    wk: w => [C('Sortie Endurance', `m300 f${(20 + Math.round((w - 1) * 10 / 7)) * 60} m300`), C('Sortie Fractionné', 'm300 6x(f60 m60) m300'), C('Sortie Fartlek', 'm300 4x(f180 s60 f60) m300')] },
  { id:'c-trail50', n:'Trail 50 km : grand dénivelé', lvl:3, days:5, weeks:16, goal:'Trail et ultra',
    d:'Seize semaines pour un trail de 50 km. Côtes, seuil en nature et un week-end chargé : une longue vallonnée le samedi, jusqu’à quatre heures, et une sortie sur jambes fatiguées le dimanche. Il faut déjà courir quatre fois par semaine.',
    wk: w => { const T = 16, k = allg(w, T), sub = subC(w, T);
      return [C('Côtes de fer', `f900 ${Math.max(4, Math.round((6 + w / 3) * k))}x(v90 r120) f600`, 1, sub), C('Footing papote', `f${montee(45, 60, w, T) * 60}`, 0, sub), C('Seuil nature', `f900 ${Math.max(2, Math.round((2 + w / 6) * k))}x(s720 r180) f600`, 1, sub),
        w === T ? C('Jour J : 50 km', 'f21600', 1, 'Marche dans les montées raides, mange toutes les 40 minutes') : C('La longue vallonnée', `f${montee(100, 240, w, T) * 60}`, 1, sub || 'Avec le sac et la boisson de course'),
        C('Dos à dos', `f${montee(50, 110, w, T) * 60}`, 0, sub || 'Le lendemain de la longue, tout en aisance')]; } },
  { id:'c-ultra', n:'Ultra 100 km : au bout de la nuit', lvl:3, days:5, weeks:24, goal:'Trail et ultra',
    d:'Six mois pour un ultra de 100 km. Le volume monte par blocs de trois semaines, la longue atteint six heures et le dos-à-dos trois heures. Teste ton alimentation, ta lampe et ton sac pendant les longues. Pour coureur confirmé, avec un premier trail long derrière lui.',
    wk: w => { const T = 24, k = allg(w, T), sub = subC(w, T);
      return [C('Côtes longues', `f900 ${Math.max(3, Math.round((4 + w / 5) * k))}x(s180 r180) f600`, 1, sub), C('Footing papote', `f${montee(50, 70, w, T) * 60}`, 0, sub), C('Tempo doux', `f900 a${montee(20, 50, w, T) * 60} f600`, 1, sub),
        w === T ? C('Jour J : 100 km', 'f50400', 1, 'Pars très lentement, mange et bois avant d’avoir faim ou soif') : C('La grande longue', `f${montee(120, 360, w, T) * 60}`, 1, sub || 'Teste ton alimentation et ton matériel'),
        C('Dos à dos', `f${montee(60, 180, w, T) * 60}`, 0, sub || 'Le lendemain de la longue, marche dans les côtes')]; } },
]);


/* ---------- fat burner : perdre un maximum de gras, selon le nombre de séances ---------- */
cacheP(COURSE, ['c-retour', 'c-court', 'c-cooper1', 'c-cotes']);
{ const T = 10, FB = {
    hiit: w => C('Brûleur 30/30', `f600 ${Math.min(16, 8 + w)}x(v30 r30) f600`, 1, 'Fort mais régulier : la dernière répétition aussi vite que la première'),
    long: w => C('Grand feu doux', `f${montee(40, 75, w, T) * 60}`, 0, 'Lent, en aisance : tu peux parler'),
    tempo: w => C('Tempo brasier', `f600 ${w < 4 ? 3 : w < 7 ? 4 : 5}x(s300 r120) f600`, 1, 'Allure soutenue, souffle court mais contrôlé'),
    metab: w => C('Footing métabo', `f${montee(30, 45, w, T) * 60}`, 0, 'Le matin si tu peux, en aisance'),
    cotes: w => C('Côtes explosives', `f900 ${Math.min(12, 6 + Math.floor(w / 2))}x(v20 r70) f600`, 1, 'Sprint en côte 20 secondes, retour en marchant') };
  const fb = (n, L) => ({ id: 'c-fb' + n, n: 'Fat burner : ' + n + ' séances', lvl: n < 4 ? 1 : 2, days: n, weeks: T, goal: 'Perte de gras',
    d: `Dix semaines pour brûler un maximum de gras en ${n} séances par semaine : de l’endurance lente qui dure, du fractionné court qui fait monter la dépense, une semaine allégée toutes les quatre. La perte de gras se joue surtout à table : active Sèche dans Alimentation.`,
    wk: w => L.map(k => { const s = FB[k](w); return allg(w, T) < 1 ? { ...s, sub: 'Semaine allégée : la même séance, plus courte' } : s; }) });
  ajP(COURSE, 'course', [fb(2, ['hiit', 'long']), fb(3, ['hiit', 'tempo', 'long']), fb(4, ['hiit', 'metab', 'tempo', 'long']), fb(5, ['hiit', 'metab', 'tempo', 'cotes', 'long'])]);
  BUTS['Perte de gras'] = 'Perdre du gras sans perdre ses muscles : endurance lente, fractionné court et alimentation en sèche.';
}

/* ---------- vingt programmes au plus par sport ---------- */
cacheP(PLUS, ['v-21']); cacheP(MIX, ['h-19']);
for (const m of MIX) m.of = m.of.map(i => ({ 'm-fb3':'g-sl', 'm-ul2':'g-ul', 'm-fb3i':'g-madcow', 'm-c2':'g-fbsm', 'm-ul3':'g-phul', 'm-h3':'g-kb', 'm-c1':'g-fbsm', 'm-f3':'g-sl', 'm-f4':'g-531bbb', 'm-ppl5':'g-phat', 'c-mar2':'c-gmar' })[i] || i);
{ const p = MUSCU.find(p => p.id === 'm-fb2'); delete p.cache; }
MOD.FA[0] = 'Fondations'; MOD.FB[0] = 'Charpente';

/* ---------- des noms qui donnent envie : programmes et séances ---------- */
const NOMS_P = {
  'm-fb2':'Deux jours, zéro excuse',
  'c-depart':'Premiers kilomètres', 'c-retour':'Retour aux affaires', 'c-court':'Trente minutes chrono', 'c-base3':'Moteur diesel', 'c-5k1':'5 km : premier dossard', 'c-5k2':'5 km : coup de fouet', 'c-10k1':'10 km : premier dossard', 'c-10k2':'10 km : turbo', 'c-semi1':'Semi : premier dossard', 'c-semi2':'Semi : allure de croisière', 'c-mar3':'Marathon : mur pulvérisé', 'c-vma2':'VMA boost', 'c-cotes':'Côtes de fer', 'c-mil':'Prêt pour les tests', 'c-cooper1':'Cooper : douze minutes chrono', 'c-sentier':'Trail : hors bitume',
  'x-1':'Baptême du feu', 'x-1b':'Zéro matos, zéro excuse', 'x-2':'Moteur V8', 'x-2b':'Corps brut', 'x-3':'Mode compétition', 'x-hy':'Hybride total', 'x-4':'Haltères en feu', 'x-5':'Kettlebell inferno', 'x-6':'Vingt minutes de rage', 'x-7':'Machines infernales', 'x-8':'Spécial chambrée', 'x-9':'Haltères lourds', 'x-10':'Maître des anneaux', 'x-11':'Force brute', 'x-12':'Gros moteur', 'x-13':'Cloche de fonte', 'x-14':'Barre olympique', 'x-15':'Gymnaste de fer', 'x-16':'Les légendes', 'x-17':'Corps d’acier',
  'hy-1':'Premier dossard', 'hy-2':'Courir dans le rouge', 'hy-3':'Chasse au chrono', 'hy-4':'Sans machines, sans excuses', 'hy-5':'Duo de choc', 'hy-6':'Six semaines pour goûter', 'hy-7':'Deux séances, gros effet', 'hy-8':'Quatre jours vers le dossard', 'hy-9':'Coureur qui se muscle', 'hy-10':'Costaud qui court', 'hy-11':'Traîneaux lourds', 'hy-12':'Balles et fentes', 'hy-13':'Skieur et rameur', 'hy-14':'Quarante minutes max', 'hy-15':'Duo turbo', 'hy-16':'Garage gym', 'hy-17':'Compte à rebours', 'hy-18':'Machine de guerre', 'hy-19':'Transitions éclair', 'hy-20':'Récup active',
  'v-1':'Premiers tours de roue', 'v-2':'Grand fond', 'v-3':'Seuil de feu', 'v-4':'Vent dans les pales', 'v-5':'Puissance max', 'v-6':'Vingt minutes chrono', 'v-7':'Tiercé machines', 'v-8':'Rameur : objectif 2 000 m', 'v-9':'Deux fois mieux', 'v-10':'Premier coup de rame', 'v-11':'Premier coup de bâton', 'v-12':'Second souffle', 'v-13':'Sorties du dimanche', 'v-14':'Deux fois vingt', 'v-15':'Roi de la montagne', 'v-16':'Skieur : objectif 1 000 m', 'v-17':'Tiercé, quatre jours', 'v-18':'Marches et pédales', 'v-19':'Chasseur de watts', 'v-20':'Rameur : gros moteur',
  'p-1':'Premier ressort', 'p-2':'Ressorts et tenue', 'p-3':'Reformer extrême', 'p-4':'Tapis fondamental', 'p-5':'Gainage de champion', 'p-6':'Quart d’heure magique', 'p-7':'Dos d’acier', 'p-8':'Taille de guêpe', 'p-9':'Fessiers sculptés', 'p-10':'Deux rendez-vous', 'p-11':'Douceur du soir', 'p-12':'Tapis, quatre jours', 'p-13':'Jambes de danseur', 'p-14':'Dos et bras gainés', 'p-15':'Foulée gainée', 'p-16':'Gainage de combattant', 'p-17':'Entretien express', 'p-18':'Tapis expert', 'p-19':'Sans temps mort', 'p-20':'Tapis et chariot',
  's-1':'Réveil en douceur', 's-2':'Hanches libres', 's-3':'Dos et épaules dénoués', 's-4':'Souplesse totale', 's-5':'Jambes neuves après la course', 's-6':'Grand souffle', 's-7':'Grande amplitude', 's-8':'Anti-bureau', 's-9':'Toucher ses pieds', 's-10':'Prêt à partir', 's-11':'Après la fonte', 's-12':'Nuit profonde', 's-13':'Sang-froid', 's-14':'Jour off', 's-15':'Squat profond', 's-16':'Bras au ciel', 's-17':'Après le vélo et la course', 's-18':'Dos de porteur', 's-19':'Hanches, niveau expert', 's-20':'Quatre demi-heures',
  'h-1':'Grand retour', 'h-2':'Hybride absolu', 'h-3':'Le trio', 'h-4':'Objectif sélection', 'h-5':'Athlète complet', 'h-6':'Équilibre deux plus deux', 'h-7':'Fonte et bitume', 'h-8':'Commando zéro matos', 'h-9':'Fonte et pédales', 'h-10':'Force et souplesse', 'h-11':'Circuits et watts', 'h-12':'Carrure et pédales', 'h-13':'Carrure et gainage', 'h-14':'Coureur blindé', 'h-15':'Force et vitesse', 'h-16':'Circuits et kilomètres', 'h-17':'Sélection, version salle', 'h-18':'Semi sans fondre', 'h-20':'Watts et fonte' };
const NOMS_S = {
  'Course et marche':'Marche-course', 'Course et marche, un peu plus long':'Marche-course longue', 'Footing facile':'Footing papote', 'Sortie longue':'La longue', 'VMA courte':'30/30 explosif', 'Seuil':'Tempo seuil', 'VMA, trois minutes':'Trois minutes de feu', 'VMA, deux minutes':'Deux minutes de feu', 'VMA, une minute':'Une minute de feu', 'Footing court':'Footing éclair', 'Footing et lignes droites':'Footing et accélérations', 'Un peu plus long':'Rallonge', 'Facile':'Roue libre', 'Vive':'Foulée vive', 'Progressive':'Crescendo', 'Morceaux de test':'Répétition générale', 'Vitesse':'Pointe de vitesse', 'Aisance et relances':'Relances', 'Côtes courtes':'Côtes sèches', 'Côtes longues':'Longues montées', 'Sortie vallonnée':'Montagnes russes', 'Seuil en terrain varié':'Seuil nature', 'Seuil confortable':'Tempo doux', 'Aisance et lignes droites':'Foulée légère', 'Objectif':'Jour J', 'Allure visée':'Allure course',
  'Circuit A':'Circuit Alpha', 'Circuit B':'Circuit Bravo', 'Circuit C':'Circuit Charlie', 'Enchaînement long':'Le grand enchaînement', 'Course fractionnée':'Fractionné', 'Tronc':'Gainage béton', 'Gainage':'Gainage béton', 'Puissance':'Explosivité', 'Technique':'Atelier technique', 'Force':'Force brute', 'Ensemble':'Tout le corps', 'Complet':'Full body', 'Jambes légères':'Jambes vives',
  'Mélange':'Cocktail', 'Simulation':'Course blanche', 'Séance à deux':'En binôme', 'À deux':'En binôme', 'Fin de course':'Sprint final', 'Première moitié':'Première mi-temps', 'Seconde moitié':'Seconde mi-temps', 'Réveil':'Réveil musculaire', 'Rappel court':'Piqûre de rappel', 'Veille de course':'Veillée d’armes', 'Huit fois un kilomètre':'Huit bornes',
  'Tranquille':'Roue libre', 'Endurance':'Grand fond', 'Longue':'La longue', 'Vélo long':'La longue', 'Vélo, long':'La longue', 'Dix sur cinquante':'10/50', 'Une minute sur une minute':'Le 1/1 infernal', 'Une minute, une minute':'Le 1/1 infernal', 'Trente, quinze':'30/15', 'Quatre minutes fortes':'Quatre minutes de feu', 'Intervalles courts':'Intervalles éclair', 'Progressif':'Crescendo', 'Rythmée':'Tempo', 'Cadence lente':'Gros braquet', 'Court et fort':'Court et violent', 'Départs':'Départs canon', 'Dix secondes':'Dix secondes de folie', 'Quarante, vingt':'40/20', 'Petites accélérations':'Coups de pédale', 'Régulier':'Métronome' };
for (const p of TOUS_LISTE()) { if (NOMS_P[p.id]) p.n = NOMS_P[p.id]; if (p.wk && !p.id.startsWith('g-') && p.by !== 'Marathon' && p.by !== 'Course') { const f = p.wk; const N = p.disc === 'course' ? { ...NOMS_S, Facile: 'Footing tranquille' } : NOMS_S; p.wk = w => f(w).map(s => N[s.n] ? { ...s, n: N[s.n] } : s); } }
function TOUS_LISTE() { return [...MUSCU, ...COURSE, ...CROSS, ...PLUS, ...MIX]; }

Object.assign(BUTS, { 'Trail et ultra': 'Courir longtemps en nature : du dénivelé, des sorties de plusieurs heures et un week-end chargé.', 'Force et cardio': 'Être fort et endurant à la fois : des séances de force et des séances de condition physique dans la même semaine.' });
