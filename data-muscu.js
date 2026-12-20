// Exercices et programmes de musculation.
// Exercice : code -> [nom, record de référence, part du record, pas de charge, groupe, unité, matériel]
const EXOS = {
  sq:['Squat barre','squat',1,2.5,'Jambes'], fsq:['Squat avant','squat',.8,2.5,'Jambes'], psq:['Squat pause','squat',.82,2.5,'Jambes'],
  hack:['Hack squat','squat',.9,5,'Jambes'], press:['Presse à cuisses','squat',1.6,5,'Jambes'], bulg:['Fentes bulgares','squat',.14,2,'Jambes','par haltère'],
  lunge:['Fentes marchées','squat',.15,2,'Jambes','par haltère'], lext:['Leg extension','squat',.45,2.5,'Jambes'], lcurl:['Leg curl','squat',.42,2.5,'Ischios'],
  rdl:['Soulevé de terre roumain','squat',.7,2.5,'Ischios'], dl:['Soulevé de terre','dead',1,5,'Dos'], sdl:['Soulevé de terre sumo','dead',.98,5,'Dos'],
  defdl:['Soulevé de terre en déficit','dead',.82,5,'Dos'], ht:['Hip thrust','squat',1,5,'Fessiers'], calf:['Mollets debout','squat',.75,5,'Mollets'], scalf:['Mollets assis','squat',.4,2.5,'Mollets'],
  gm:['Good morning','squat',.45,2.5,'Ischios'], goblet:['Squat gobelet','squat',.3,2,'Jambes'], stepup:['Montées sur banc','squat',.13,2,'Jambes','par haltère'],
  bp:['Développé couché barre','bench',1,2.5,'Pectoraux'], ibp:['Développé incliné barre','bench',.78,2.5,'Pectoraux'], idb:['Développé incliné haltères','bench',.34,2,'Pectoraux','par haltère'],
  dbp:['Développé couché haltères','bench',.38,2,'Pectoraux','par haltère'], cgb:['Développé couché prise serrée','bench',.86,2.5,'Triceps'], pbp:['Développé couché pause','bench',.92,2.5,'Pectoraux'],
  mpress:['Développé machine','bench',.9,2.5,'Pectoraux'], fly:['Écarté haltères','bench',.16,2,'Pectoraux','par haltère'], cfly:['Écarté poulie','bench',.16,2.5,'Pectoraux','par côté'],
  ohp:['Développé militaire barre','press',1,2.5,'Épaules'], dbo:['Développé militaire haltères','bench',.3,2,'Épaules','par haltère'], pp:['Push press','press',1.2,2.5,'Épaules'], btn:['Développé nuque','press',.85,2.5,'Épaules'],
  arn:['Développé Arnold','bench',.25,2,'Épaules','par haltère'], lat:['Élévations latérales','bench',.12,1,'Épaules','par haltère'], rear:['Oiseau haltères','bench',.11,1,'Épaules','par haltère'],
  face:['Face pull','bench',.32,2.5,'Épaules'], up:['Tirage menton','bench',.45,2.5,'Épaules'], shrug:['Haussements d’épaules','dead',.6,5,'Dos'],
  row:['Rowing barre','bench',.85,2.5,'Dos'], drow:['Rowing haltère à un bras','bench',.42,2,'Dos','par bras'], crow:['Rowing poitrine appuyée','bench',.78,2.5,'Dos'], srow:['Tirage horizontal poulie','bench',.88,2.5,'Dos'],
  tir:['Tirage vertical','tirage',.88,2.5,'Dos'], cltir:['Tirage vertical prise serrée','tirage',.88,2.5,'Dos'], pull:['Pull-over poulie','bench',.38,2.5,'Dos'], power:['Épaulé debout','squat',.6,2.5,'Dos'],
  curl:['Curl barre EZ','bench',.38,2.5,'Biceps'], dcurl:['Curl haltères','bench',.15,1,'Biceps','par haltère'], ham:['Curl marteau','bench',.16,1,'Biceps','par haltère'], icurl:['Curl incliné haltères','bench',.14,1,'Biceps','par haltère'],
  pcurl:['Curl pupitre','bench',.32,2.5,'Biceps'], ccurl:['Curl concentré','bench',.13,1,'Biceps','par bras'],
  tri:['Extension triceps poulie','bench',.4,2.5,'Triceps'], otri:['Extension triceps, bras levés','bench',.34,2.5,'Triceps'], skull:['Barre au front','bench',.4,2.5,'Triceps'], kick:['Extension triceps buste penché','bench',.1,1,'Triceps','par bras'],
  crunch:['Crunch poulie','bench',.5,2.5,'Abdos'], farm:['Marche du fermier','dead',.25,2,'Dos','par main'],
  kbs:['Swing kettlebell','dead',.18,4,'Fessiers'], tgu:['Relevé turc','dead',.15,4,'Corps entier'], kbp:['Développé kettlebell','bench',.22,4,'Épaules','par bras'], kbc:['Épaulé kettlebell','bench',.24,4,'Corps entier','par bras'], kbr:['Rowing kettlebell','bench',.3,4,'Dos','par bras'],
  // poids du corps
  pu:['Tractions',0,0,0,'Dos'], cu:['Tractions supination',0,0,0,'Dos'], apu:['Tractions assistées',0,0,0,'Dos'], npu:['Tractions négatives',0,0,0,'Dos'], aus:['Tractions australiennes',0,0,0,'Dos'], wpu:['Tractions lestées',0,0,0,'Dos'],
  dip:['Dips',0,0,0,'Pectoraux'], bdip:['Dips sur banc',0,0,0,'Triceps'], psh:['Pompes',0,0,0,'Pectoraux'], ipsh:['Pompes mains surélevées',0,0,0,'Pectoraux'], dpsh:['Pompes pieds surélevés',0,0,0,'Pectoraux'], cpsh:['Pompes serrées',0,0,0,'Triceps'],
  apsh:['Pompes archer',0,0,0,'Pectoraux'], pike:['Pompes en V inversé',0,0,0,'Épaules'], hspu:['Pompes en équilibre, au mur',0,0,0,'Épaules'], bsq:['Squat sans charge',0,0,0,'Jambes'], jsq:['Squat sauté',0,0,0,'Jambes'], blunge:['Fentes sans charge',0,0,0,'Jambes'],
  bbulg:['Fentes bulgares sans charge',0,0,0,'Jambes'], pist:['Squat sur une jambe',0,0,0,'Jambes'], bridge:['Pont fessier',0,0,0,'Fessiers'], sbridge:['Pont fessier sur une jambe',0,0,0,'Fessiers'], nord:['Leg curl nordique',0,0,0,'Ischios'], bcalf:['Mollets sur une jambe',0,0,0,'Mollets'],
  plank:['Gainage',0,0,0,'Abdos'], side:['Gainage latéral',0,0,0,'Abdos'], leg:['Relevés de jambes',0,0,0,'Abdos'], situp:['Relevés de buste',0,0,0,'Abdos'], wheel:['Roue abdominale',0,0,0,'Abdos'], hollow:['Gainage creux',0,0,0,'Abdos'], climb:['Montées de genoux au sol',0,0,0,'Abdos'],
  sup:['Superman',0,0,0,'Dos'], burp:['Burpees',0,0,0,'Corps entier'], lsit:['Équerre',0,0,0,'Abdos'], hyper:['Extension lombaire',0,0,0,'Dos'],
};
// Ce qu'il faut sous la main : b = rien ou barre de traction, h = haltères, k = kettlebell ; le reste demande une salle.
const KIT_H = 'goblet bulg lunge stepup idb dbp fly dbo arn lat rear drow dcurl ham icurl ccurl kick'.split(' ');
const KIT_K = 'kbs tgu kbp kbc kbr'.split(' ');
const PETITS = 'Biceps Triceps Mollets Abdos'.split(' '), ISOL = 'lat rear face up fly cfly lext lcurl pull shrug hyper kick calf scalf crunch'.split(' ');

/* Écriture courte d'une séance : « code séries x reps repos » séparés par « ; »
   5x5+ : dernière série au maximum. %65x5/75x5 : part du max de travail (90 % du record). %%70x9 : part du record. & devant : superset. */
function lireExo(t) {
  t = t.trim(); const ss = t[0] === '&' ? 1 : 0; if (ss) t = t.slice(1);
  const [c, sch, rest = '90', ...opt] = t.split(/\s+/), X = EXOS[c];
  if (!X) throw Error('exercice inconnu ' + c);
  const e = { c, n: X[0], ss, rest: +rest, rir: 2 };
  for (const o of opt) { if (o[0] === 'r') e.rir = +o.slice(1); if (o[0] === '+') e.plus = +o.slice(1); }
  if (sch[0] === '%') {
    e.abs = sch[1] === '%' ? 1 : 0; e.p = [];
    for (const z of sch.replace(/%/g, '').split('/')) { const m = z.match(/^(?:(\d+)\*)?([\d.]+)x(\d+)(\+?)$/); for (let i = 0; i < (+m[1] || 1); i++) e.p.push([+m[2] / 100, +m[3], m[4] ? 1 : 0]); }
    e.s = e.p.length; e.r = e.p[0][1];
  } else {
    const m = sch.match(/^(\d+)x(max|\d+)(?:-(\d+))?(s?)(\+?)$/); if (!m) throw Error('schéma ' + sch);
    e.s = +m[1]; if (m[2] === 'max') { e.max = 1; e.r = 0; } else e.r = +m[2];
    if (m[3]) e.r2 = +m[3]; if (m[4]) e.sec = 1; if (m[5]) e.amrap = 1;
  }
  return e;
}
const S = (n, txt, sub) => ({ n, sub: sub || '', ex: txt.split(';').map(lireExo) });
const tourne = (l, n) => w => Array.from({ length: n }, (_, i) => l[((w - 1) * n + i) % l.length]);
const fixe = l => () => l;

const CLASSIQUES = [
  { id:'stronglifts', n:'StrongLifts 5×5', by:'StrongLifts', lvl:1, days:3, weeks:12, goal:'Force', slug:'stronglifts-5x5-debutant',
    d:'Deux séances qui alternent, trois fois par semaine. Cinq séries de cinq, et un peu plus lourd à chaque fois.',
    wk: tourne([S('Séance A','sq 5x5 180;bp 5x5 180;row 5x5 180'), S('Séance B','sq 5x5 180;ohp 5x5 180;dl 1x5 180')],3) },
  { id:'starting', n:'Starting Strength', by:'Mark Rippetoe', lvl:1, days:3, weeks:12, goal:'Force', slug:'starting-strength-debutant',
    d:'Les grands mouvements en trois séries de cinq. Le squat à chaque séance, l’épaulé arrive après trois semaines.',
    wk: w => tourne(w < 4 ? [S('Séance A','sq 3x5 180;bp 3x5 180;dl 1x5 180'), S('Séance B','sq 3x5 180;ohp 3x5 180;dl 1x5 180')] : [S('Séance A','sq 3x5 180;bp 3x5 180;dl 1x5 180'), S('Séance B','sq 3x5 180;ohp 3x5 180;power 5x3 120')],3)(w) },
  { id:'greyskull', n:'Greyskull LP', by:'Greyskull Barbell', lvl:1, days:3, weeks:12, goal:'Force', slug:'greyskull-lp-intermediaire',
    d:'Trois séries par mouvement, la dernière poussée au maximum de reps propres.',
    wk: tourne([S('Séance A','bp 3x5+ 180;sq 3x5+ 180;curl 2x10-15 60'), S('Séance B','ohp 3x5+ 180;dl 1x5+ 180;cu 2x6-8 90'), S('Séance C','bp 3x5+ 180;sq 3x5+ 180;curl 2x10-15 60'), S('Séance D','ohp 3x5+ 180;sq 3x5+ 180;cu 2x6-8 90'), S('Séance E','bp 3x5+ 180;dl 1x5+ 180;curl 2x10-15 60'), S('Séance F','ohp 3x5+ 180;sq 3x5+ 180;cu 2x6-8 90')],3) },
  { id:'basic', n:'Routine de base r/Fitness', by:'Wiki r/Fitness', lvl:1, days:3, weeks:12, goal:'Force', slug:'basic-beginner-routine',
    d:'La routine débutant la plus simple : trois mouvements, trois séries, la dernière au maximum.',
    wk: tourne([S('Séance A','row 3x5+ 150;bp 3x5+ 180;sq 3x5+ 180'), S('Séance B','cu 3x5-8 150;ohp 3x5+ 180;dl 3x5+ 180')],3) },
  { id:'gzclp', n:'GZCLP', by:'Cody LeFever', lvl:1, days:3, weeks:12, goal:'Force', slug:'gzclp-debutant',
    d:'Un mouvement lourd, un mouvement moyen et un mouvement léger par séance. Quatre séances en rotation sur trois jours.',
    wk: tourne([S('A1, squat lourd','sq 5x3+ 180;bp 3x10 120;tir 3x15+ 75'), S('B1, militaire lourd','ohp 5x3+ 180;dl 3x10 120;drow 3x15+ 75'), S('A2, couché lourd','bp 5x3+ 180;sq 3x10 120;tir 3x15+ 75'), S('B2, terre lourd','dl 5x3+ 180;ohp 3x10 120;drow 3x15+ 75')],3) },
  { id:'goldensix', n:'Golden Six d’Arnold', by:'Arnold Schwarzenegger', lvl:1, days:3, weeks:12, goal:'Masse', slug:'arnold-golden-six',
    d:'Six exercices, la même séance trois fois par semaine, en séries de dix.',
    wk: fixe(Array(3).fill(S('Corps entier','sq 4x10 120;bp 3x10 120;pu 3xmax 120;btn 4x10 120;curl 3x10 75;situp 3xmax 60'))) },
  { id:'fierce5', n:'Fierce 5', by:'davisj3537', lvl:1, days:3, weeks:12, goal:'Force et masse', slug:'fierce-5',
    d:'Deux séances complètes qui alternent, avec plus de travail du dos que les programmes 5×5.',
    wk: tourne([S('Séance A','sq 3x5 180;bp 3x5 180;row 3x8 120;face 3x10 60;&calf 2x15 0;&tri 2x10 60'), S('Séance B','fsq 3x5 180;ohp 3x5 180;rdl 3x8 120;tir 3x8 90;&situp 2x15 0;&curl 2x10 60')],3) },
  { id:'rr', n:'Routine au poids du corps', by:'Wiki r/bodyweightfitness', lvl:1, days:3, weeks:12, goal:'Sans matériel', slug:'bodyweight-recommended-routine',
    d:'Trois paires d’exercices puis un trio d’abdominaux. Quand tu tiens trois fois huit, tu passes à une version plus dure.',
    wk: fixe(Array(3).fill(S('Corps entier','&pu 3x5-8 90;&bbulg 3x5-8 90;&dip 3x5-8 90;&nord 3x5-8 90;&aus 3x5-8 90;&psh 3x5-8 90;&plank 3x30s 0;&hollow 3x20s 0;&hyper 3x8-12 60'))) },
  { id:'simple', n:'Simple & Sinister', by:'Pavel Tsatsouline', lvl:1, days:5, weeks:12, goal:'Kettlebell', slug:'simple-and-sinister-kettlebell',
    d:'Cent swings et dix relevés turcs, avec une seule kettlebell. Court et répétable presque tous les jours.',
    wk: fixe(Array(5).fill(S('Swings et relevés turcs','kbs 10x10 45;tgu 10x1 45'))) },
  { id:'texas', n:'Méthode Texas', by:'Mark Rippetoe', lvl:2, days:3, weeks:12, goal:'Force', slug:'texas-method-intermediaire',
    d:'Un jour de volume, un jour léger, un jour d’intensité. Le record se bat le troisième jour.',
    wk: w => [S('Volume','sq 5x5 240;' + (w % 2 ? 'bp' : 'ohp') + ' 5x5 180;dl 1x5 180'), S('Récupération','sq 2x5 120 r4;' + (w % 2 ? 'ohp' : 'bp') + ' 3x5 150;cu 3xmax 120;hyper 5x10 60'), S('Intensité','sq 1x5 240 r0;' + (w % 2 ? 'bp' : 'ohp') + ' 1x5 240 r0;power 5x3 120')] },
  { id:'madcow', n:'Madcow 5×5', by:'Madcow', lvl:2, days:3, weeks:12, goal:'Force', slug:'madcow-5x5-intermediaire',
    d:'Des séries montantes vers une seule série lourde. La charge augmente chaque semaine au lieu de chaque séance.',
    wk: w => { const k = Math.min(1.06, .9 + w * .0145), p = (...a) => a.map(([x, r]) => (x * k).toFixed(1) + 'x' + r).join('/'); return [
      S('Lundi lourd','sq %%' + p([43,5],[53,5],[64,5],[74,5],[85,5]) + ' 180;bp %%' + p([43,5],[53,5],[64,5],[74,5],[85,5]) + ' 180;row 5x5 150'),
      S('Milieu léger','sq %%' + p([43,5],[53,5],[64,5],[64,5]) + ' 150;ohp 4x5 150;dl %%' + p([50,5],[60,5],[70,5],[82,5]) + ' 180'),
      S('Fin de semaine','sq %%' + p([43,5],[53,5],[64,5],[74,5],[87,3],[64,8]) + ' 180;bp %%' + p([43,5],[53,5],[64,5],[74,5],[87,3],[64,8]) + ' 180;row 4x5 150')]; } },
  { id:'bbb', n:'5/3/1 Boring But Big', by:'Jim Wendler', lvl:2, days:4, weeks:12, goal:'Force et masse', slug:'531-boring-but-big',
    d:'Un mouvement lourd par jour, puis cinq séries de dix à la moitié de la charge. Cycle de quatre semaines, la dernière légère.',
    wk: w => { const m = ['%65x5/75x5/85x5+','%70x3/80x3/90x3+','%75x5/85x3/95x1+','%40x5/50x5/60x5'][(w - 1) % 4], b = w % 4 ? ' %5*50x10 90;' : ' %3*40x10 90;';
      const j = (n, c, a) => S(n, c + ' ' + m + ' 180;' + c + b + a); return [j('Développé militaire','ohp','pu 5x10 90'), j('Soulevé de terre','dl','leg 5x15 60'), j('Développé couché','bp','drow 5x10 90'), j('Squat','sq','lcurl 5x10 60')]; } },
  { id:'531deb', n:'5/3/1 pour débuter', by:'Jim Wendler', lvl:1, days:3, weeks:12, goal:'Force', slug:'531-for-beginners',
    d:'Deux mouvements lourds par séance, du volume léger juste après, et un circuit d’exercices simples.',
    wk: w => { const i = (w - 1) % 3, m = ['%65x5/75x5/85x5+','%70x3/80x3/90x3+','%75x5/85x3/95x1+'][i], f = ' %5*' + [65,70,75][i] + 'x5 90;';
      const j = (n, a, b, c) => S(n, a + ' ' + m + ' 180;' + a + f + b + ' ' + m + ' 180;' + b + f + c); return [j('Squat et couché','sq','bp','&dip 5x10 0;&drow 5x10 0;&leg 5x10 60'), j('Terre et militaire','dl','ohp','&psh 5x10 0;&cu 5x6-10 0;&lunge 5x10 60'), j('Couché et squat','bp','sq','&dip 5x10 0;&drow 5x10 0;&plank 5x40s 60')]; } },
  { id:'redditppl', n:'PPL de Metallicadpa', by:'u/Metallicadpa', lvl:2, days:6, weeks:12, goal:'Masse', slug:'reddit-ppl-metallicadpa',
    d:'Pousser, tirer, jambes, deux fois par semaine. Le gros mouvement progresse à chaque séance, le reste vise la congestion.',
    wk: () => { const tr = h => S('Tirer', h + ';tir 3x8-12 90;srow 3x8-12 90;face 5x15-20 60;ham 4x8-12 60;dcurl 4x8-12 60'), po = (a, b) => S('Pousser', a + ' 5x5+ 180;' + b + ' 3x8-12 120;idb 3x8-12 90;&tri 3x8-12 0;&lat 3x15-20 60;&otri 3x8-12 0;&lat 3x15-20 60'), ja = S('Jambes','sq 3x5+ 180;rdl 3x8-12 120;press 3x8-12 120;lcurl 3x8-12 90;calf 5x8-12 60');
      return [tr('dl 1x5+ 180'), po('bp','ohp'), ja, tr('row 5x5+ 150'), po('ohp','bp'), ja]; } },
  { id:'phul', n:'PHUL', by:'Brandon Campbell', lvl:2, days:4, weeks:12, goal:'Force et masse', slug:'phul-power-hypertrophy',
    d:'Deux jours lourds, deux jours de volume, en séparant haut et bas du corps.',
    wk: fixe([S('Haut, force','bp 4x3-5 180;idb 3x6-10 120;row 4x3-5 180;tir 3x6-10 120;dbo 3x5-8 120;curl 3x6-10 75;skull 3x6-10 75'), S('Bas, force','sq 4x3-5 180;dl 3x3-5 180;press 4x10-15 120;lcurl 3x6-10 90;calf 4x6-10 60'),
      S('Haut, volume','ibp 4x8-12 120;fly 3x8-12 75;srow 4x8-12 90;drow 3x8-12 75;lat 4x8-12 60;icurl 3x8-12 60;tri 3x8-12 60'), S('Bas, volume','fsq 4x8-12 120;lunge 3x8-12 90;lext 4x10-15 75;lcurl 4x10-15 75;scalf 4x8-12 60')]) },
  { id:'hst', n:'HST', by:'Bryan Haycock', lvl:2, days:3, weeks:8, goal:'Masse', slug:'hst-hypertrophy-specific',
    d:'Le même corps entier trois fois par semaine : deux semaines à 15 reps, deux à 10, deux à 5, puis deux semaines lourdes.',
    wk: w => { const r = w < 3 ? 15 : w < 5 ? 10 : 5, s = w < 3 ? 1 : 2, t = r > 10 ? 75 : r > 5 ? 100 : 150; return Array(3).fill(S('Corps entier, ' + r + ' reps', ['sq','rdl','ibp','row','dip','tir','lat','curl','tri','calf'].map(c => c + ' ' + s + 'x' + r + ' ' + t).join(';'))); } },
  { id:'lyle', n:'Programme de masse de Lyle McDonald', by:'Lyle McDonald', lvl:2, days:4, weeks:8, goal:'Masse', slug:'lyle-mcdonald-generic-bulking-routine',
    d:'Haut et bas du corps deux fois par semaine, six à huit reps sur les gros mouvements, dix à douze sur les autres.',
    wk: fixe([0,1].flatMap(() => [S('Bas du corps','sq 4x6-8 180;rdl 4x6-8 180;press 3x10-12 120;lcurl 3x10-12 120;calf 4x6-8 120;scalf 3x10-12 90'), S('Haut du corps','bp 4x6-8 180;row 4x6-8 180;idb 3x10-12 120;tir 3x10-12 120;lat 4x6-8 90;tri 2x10-12 75;curl 2x10-12 75')])) },
  { id:'bro', n:'Un muscle par jour', by:'Musculation classique', lvl:2, days:5, weeks:12, goal:'Masse', slug:'bro-split-5j-bodybuilding',
    d:'Un grand groupe musculaire par séance, beaucoup de volume et une semaine pour récupérer.',
    wk: fixe([S('Pectoraux','bp 4x6-10 120;idb 4x8-12 90;dip 3x8-12 90;cfly 4x12-15 60'), S('Dos','dl 3x5-6 180;pu 4x6-10 120;row 4x8-10 120;srow 3x10-12 90;pull 3x12-15 60'), S('Épaules','ohp 4x6-10 120;arn 3x8-12 90;lat 5x12-15 60;rear 4x12-15 60;shrug 4x10-12 75'), S('Jambes','sq 4x6-10 180;press 4x10-12 120;rdl 4x8-10 120;lext 3x12-15 60;lcurl 3x12-15 60;calf 5x12-15 60'), S('Bras','cgb 4x8-10 90;curl 4x8-10 75;&otri 3x10-12 0;&icurl 3x10-12 60;&tri 3x12-15 0;&ham 3x12-15 60')]) },
  { id:'arnold', n:'Split d’Arnold', by:'Arnold Schwarzenegger', lvl:3, days:6, weeks:8, goal:'Masse', slug:'arnold-split-6j',
    d:'Pectoraux et dos, épaules et bras, jambes, deux fois par semaine. Un gros volume, réservé aux pratiquants réguliers.',
    wk: fixe([0,1].flatMap(() => [S('Pectoraux et dos','bp 4x6-10 120;pu 4x6-10 120;ibp 4x8-10 120;row 4x8-10 120;&fly 3x10-12 0;&pull 3x10-12 75'), S('Épaules et bras','ohp 4x6-10 120;lat 5x10-12 60;rear 4x12-15 60;&curl 4x8-10 0;&skull 4x8-10 75;&ccurl 3x10-12 0;&otri 3x10-12 60'), S('Jambes','sq 5x6-10 180;lunge 4x10-12 90;rdl 4x8-10 120;lext 3x12-15 60;lcurl 4x10-12 60;calf 5x12-15 60;leg 4x15 45')])) },
  { id:'gvt', n:'Volume allemand 10×10', by:'Charles Poliquin', lvl:3, days:4, weeks:6, goal:'Masse', slug:'german-volume-training',
    d:'Dix séries de dix à 60 % sur le mouvement principal. Six semaines suffisent, ne cumule pas avec un gros volume de course.',
    wk: fixe([S('Pectoraux et dos','bp %%10*60x10 90;row 10x10 90;&fly 3x10-12 0;&drow 3x10-12 60'), S('Jambes','sq %%10*60x10 100;lcurl 10x10 75;&leg 3x15 0;&scalf 3x15-20 60'), S('Bras et épaules','dip 10x10 90;curl 10x10 75;&lat 3x10-12 0;&rear 3x10-12 60'), S('Dos et chaîne arrière','rdl 5x8 120;tir 5x10 90;ht 4x10 90;face 3x15 60')]) },
  { id:'gironda', n:'Gironda 8×8', by:'Vince Gironda', lvl:3, days:4, weeks:8, goal:'Masse', slug:'gironda-8x8-bodybuilding',
    d:'Huit séries de huit avec 30 secondes de repos. Charges légères, densité maximale.',
    wk: w => { const r = w < 3 ? 45 : 30, f = l => l.split(' ').map(c => c + ' 8x8 ' + r + ' r3').join(';'); return [S('Pectoraux et épaules', f('ibp dbp cfly lat')), S('Dos', f('tir srow pull rear')), S('Jambes', f('hack lcurl lext') + ';calf 8x15 30'), S('Bras', f('pcurl tri icurl otri'))]; } },
  { id:'phat', n:'PHAT', by:'Layne Norton', lvl:3, days:5, weeks:12, goal:'Force et masse', slug:'phat-layne-norton',
    d:'Deux jours de force puis trois jours de volume. Séances longues, pour quelqu’un qui récupère bien.',
    wk: fixe([S('Haut, force','row 3x3-5 180;wpu 2x6-10 150;dbp 3x3-5 180;dip 2x6-10 120;dbo 3x6-10 120;curl 3x6-10 75;skull 3x6-10 75'), S('Bas, force','sq 3x3-5 180;hack 2x6-10 150;lext 2x6-10 90;rdl 3x5-8 150;lcurl 2x6-10 90;calf 3x6-10 75'),
      S('Dos et épaules, volume','row %%6*55x3 60;tir 3x8-12 90;srow 3x8-12 90;drow 2x12-15 75;cltir 2x15-20 75;dbo 3x8-12 90;lat 3x12-20 60'), S('Bas, volume','sq %%6*65x3 60;hack 3x8-12 120;press 2x12-15 90;lext 3x15-20 60;rdl 3x8-12 120;lcurl 2x15-20 60;calf 4x10-15 60'), S('Pectoraux et bras, volume','dbp 6x3 60 r4;idb 3x8-12 90;mpress 3x12-15 75;cfly 2x15-20 60;pcurl 3x8-12 60;ccurl 2x12-15 60;otri 3x8-12 60;tri 2x12-15 60')]) },
  { id:'nsuns', n:'nSuns 5/3/1', by:'Reddit nSuns', lvl:3, days:5, weeks:12, goal:'Force', slug:'nsuns-531-intermediaire',
    d:'Neuf séries sur le mouvement principal, huit sur le second. Le volume fait la force, prévois une heure pleine.',
    wk: fixe([S('Couché et militaire','bp %65x8/75x6/85x4/85x4/85x4/80x5/75x6/70x7/65x8+ 90;ohp %50x6/60x5/70x3/70x5/70x7/70x4/70x6/70x8 75;drow 4x8-12 75'), S('Squat et sumo','sq %75x5/85x3/95x1+/90x3/85x3/80x3/75x5/70x5/65x5+ 120;sdl %50x5/60x5/70x3/70x5/70x7/70x4/70x6/70x8 90;leg 4x12 45'), S('Militaire et incliné','ohp %75x5/85x3/95x1+/90x3/85x3/80x3/75x5/70x5/65x5+ 90;ibp %40x6/50x5/60x3/60x5/60x7/60x4/60x6/60x8 75;face 4x15 60'), S('Terre et squat avant','dl %75x5/85x3/95x1+/90x3/85x3/80x3/75x3/70x3/65x3+ 120;fsq %35x5/45x5/55x3/55x5/55x7/55x4/55x6/55x8 90;hyper 4x12 45'), S('Couché lourd et serré','bp %75x5/85x3/95x1+/90x3/85x5/80x3/75x5/70x3/65x5+ 120;cgb %40x6/50x5/60x3/60x5/60x7/60x4/60x6/60x8 75;tir 4x8-12 75')]) },
  { id:'smolov', n:'Smolov, bloc de base', by:'Sergey Smolov', lvl:3, days:4, weeks:3, goal:'Force', slug:'smolov-squat-avance',
    d:'Trois semaines de squat quatre fois par semaine. Très dur : rien d’autre de lourd pour les jambes, pas de fractionné à côté.',
    wk: w => { const a = [0,10,15][w - 1], t = a ? ' +' + a : ''; return [S('4 × 9','sq %%4*70x9 240' + t + ';dbp 3x10 90'), S('5 × 7','sq %%5*75x7 240' + t + ';srow 3x10 90'), S('7 × 5','sq %%7*80x5 240' + t + ';dbo 3x10 90'), S('10 × 3','sq %%10*85x3 210' + t + ';tir 3x10 90')]; } },
];

/* Programmes construits pour cette application. Principes : chaque muscle deux fois par semaine, 10 à 20 séries utiles,
   double progression, effort croissant sur trois semaines puis semaine allégée. */
const MOD = {
  FA:['Corps entier A','M sq;M bp;C row;C rdl;I curl;A plank'], FB:['Corps entier B','M dl;M ohp;C tir;C bulg;I tri;A leg'], FC:['Corps entier C','M press;C idb;C pu;C ht;I lat;I ham'],
  UA:['Haut du corps, lourd','M bp;M row;C dbo;C tir;I lat;I curl;I tri'], UB:['Haut du corps, volume','C ibp;C pu;I cfly;C crow;I lat;I icurl;I otri'],
  LA:['Bas du corps, squat','M sq;C rdl;C press;I lcurl;I calf;A crunch'], LB:['Bas du corps, charnière','M dl;C fsq;C bulg;I lext;I scalf;A leg'],
  P1:['Pousser, lourd','M bp;C dbo;C idb;I lat;I tri;I otri'], P2:['Pousser, volume','M ohp;C ibp;I cfly;I lat;C dip;I tri'],
  T1:['Tirer, lourd','M row;C pu;C srow;I face;I curl;I ham'], T2:['Tirer, volume','C tir;C crow;I pull;I rear;I icurl;I pcurl'],
  J1:['Jambes, squat','M sq;C rdl;C press;I lcurl;I calf;A crunch'], J2:['Jambes, volume','C hack;C ht;C bulg;I lext;I lcurl;I scalf'],
  HA:['Haltères A','C goblet;C dbp;C drow;C bulg;I lat;I dcurl'], HB:['Haltères B','C lunge;C dbo;C drow;C idb;I rear;I kick'], HC:['Haltères C','C bulg;C idb;C drow;C goblet;I arn;I ham'],
};
function bloc(code, lvl, w, total) {
  const [n, l] = MOD[code], leger = lvl > 1 ? w % 4 === 0 : w === 5, last = w === total, i = (w - 1) % 4, rir = lvl === 1 ? (w < 3 ? 3 : 2) : leger ? 4 : [3, 2, 1][i] ?? 2;
  const s = { M:[3,4,4], C:[3,3,4], I:[2,3,4], A:[2,3,3] }, r = { M:['6-8','5-8','4-6'], C:['8-10','8-12','6-10'], I:['12-15','10-15','10-15'], A:['10-15','10-15','12-15'] }, p = { M:[150,180,180], C:[105,105,120], I:[60,60,60], A:[45,45,45] };
  const L = l.split(';').map(z => z.split(' ')), m = lvl - 1; let k = 0;
  const txt = L.map(([t, c], j) => { let q = s[t][m]; if (leger) q = Math.max(2, Math.ceil(q / 2)); else if (lvl > 1 && t !== 'M' && i === 2) q++;
    const iso = t === 'I' && L[j + 1]?.[0] === 'I' && k % 2 === 0 ? 1 : 0, prec = t === 'I' && k % 2 === 1; if (t === 'I') k++;
    const sch = c === 'plank' ? q + 'x' + (30 + w * 5) + 's' : q + 'x' + r[t][m];
    return (iso || prec ? '&' : '') + c + ' ' + sch + ' ' + (iso ? 0 : p[t][m]) + ' r' + rir; }).join(';');
  return S(n, txt, leger ? 'Semaine allégée' : last ? 'Dernière semaine' : '');
}
const struct = (l, lvl, t) => w => (Array.isArray(l[0]) ? l[(w - 1) % l.length] : l).map(c => bloc(c, lvl, w, t));
function force(lvl, jours) {
  const F = [[[70,5,5],[75,5,4],[80,4,4],[60,3,5]], [[77.5,5,4],[82.5,4,3],[87.5,4,2],[62.5,3,5]], [[80,4,4],[85,4,3],[90,3,2],[60,2,4]]];
  return w => { const [p, s, r] = F[Math.floor((w - 1) / 4) % 3][(w - 1) % 4], h = `%%${s}*${p}x${r} 210`, v = `%%${Math.max(2, s - 1)}*${p - 10}x${r + 2} 150`, b = w % 4 ? 3 : 2, a = b + (lvl > 2 ? 1 : 0);
    const l = [S('Squat lourd',`sq ${h};bp ${v};row ${a}x6-8 120;lcurl ${b}x10-12 75;plank ${b}x45s 45`), S('Couché lourd',`bp ${h};rdl ${b}x6-8 150;tir ${a}x8-10 100;lat ${b}x12-15 60;tri ${b}x10-12 60`), S('Terre lourd',`dl ${h};ohp ${a}x5-8 150;psq ${b}x4 150;crow ${a}x8-10 100;leg ${b}x10-15 45`), S('Couché technique et dos',`pbp ${v};ibp ${a}x6-8 120;pu ${a}x5-8 120;face ${b}x15 60;curl ${b}x10-12 60`)];
    return l.slice(0, jours).map(x => ({ ...x, sub: w % 4 ? '' : 'Semaine allégée' })); };
}
function corps(lvl) {
  const N = [['ipsh 3x8-12 75;aus 3x8-12 75;bsq 3x15-20 60;bridge 3x12-15 60;plank 3x30s 45', 'blunge 3x10 60;npu 4x3-5 90;psh 3x5-10 90;sup 3x12 45;side 3x20s 45', 'bsq 4x15-20 60;bdip 3x8-12 75;aus 3x8-12 75;climb 3x30s 45;bridge 3x15 45'],
    ['pu 4x5-8 120;psh 4x12-20 75;bbulg 4x10-12 75;nord 3x4-6 90;hollow 3x30s 45', 'dip 4x8-12 90;aus 4x10-15 75;jsq 4x12 75;pike 3x8-10 75;leg 3x10-15 45', 'cu 4x5-8 120;dpsh 4x10-15 75;pist 3x4-6 90;sbridge 3x12 60;side 3x40s 45'],
    ['wpu 5x4-6 150;apsh 4x6-8 90;pist 4x6-8 90;nord 4x6-8 90;lsit 4x15s 60', 'hspu 5x4-8 150;pu 4x8-12 120;jsq 5x10 75;dip 4x12-15 90;wheel 4x8-12 60', 'cu 5x6-10 120;dpsh 4x15-20 75;bbulg 4x15 75;pike 4x10-12 75;leg 4x12-15 45']][lvl - 1];
  return w => N.map((t, i) => { const s = S('Poids du corps ' + 'ABC'[i], t); if (w % 4 === 0) s.ex.forEach(e => e.s = Math.max(2, e.s - 1)); if (w % 4 === 3) s.ex.slice(0, 2).forEach(e => e.s++); if (w % 4 === 0) s.sub = 'Semaine allégée'; return s; });
}
const A = 'Magma';
const MAISON = [
  { id:'m-fb2', n:'Premiers kilos', lvl:1, days:2, weeks:8, goal:'Masse', d:'Deux séances de corps entier pour apprendre les grands mouvements. Idéal à côté de la course.', wk: struct(['FA','FB'],1,8) },
  { id:'m-fb3', n:'Les bases', lvl:1, days:3, weeks:8, goal:'Masse', d:'Corps entier trois fois par semaine. Chaque mouvement revient souvent, tu progresses vite et proprement.', wk: struct(['FA','FB','FC'],1,8) },
  { id:'m-ul1', n:'Haut et bas, départ', lvl:1, days:4, weeks:8, goal:'Masse', d:'Quatre séances courtes quand trois ne suffisent plus.', wk: struct(['UA','LA','UB','LB'],1,8) },
  { id:'m-fb3i', n:'Corps entier, confirmé', lvl:2, days:3, weeks:12, goal:'Masse', d:'Trois séances denses par semaine, avec trois semaines de montée puis une semaine allégée.', wk: struct(['FA','FB','FC'],2,12) },
  { id:'m-ul2', n:'Carrure', lvl:2, days:4, weeks:12, goal:'Masse', d:'Haut et bas du corps deux fois par semaine, une fois lourd, une fois en volume. Le meilleur compromis pour la plupart des gens.', wk: struct(['UA','LA','UB','LB'],2,12) },
  { id:'m-ppl5', n:'Cinq jours', lvl:2, days:5, weeks:12, goal:'Masse', d:'Pousser, tirer, jambes, puis haut et bas du corps. Épaules et dos en priorité.', wk: struct(['P1','T1','J1','UB','LB'],2,12) },
  { id:'m-ppl6', n:'Pousser, tirer, jambes', lvl:2, days:6, weeks:12, goal:'Masse', d:'Chaque muscle deux fois par semaine en six séances d’environ une heure.', wk: struct(['P1','T1','J1','P2','T2','J2'],2,12) },
  { id:'m-ul3', n:'Carrure, avancé', lvl:3, days:4, weeks:12, goal:'Masse', d:'Quatre séances exigeantes, reps plus basses et une série de plus sur presque tout.', wk: struct(['UA','LA','UB','LB'],3,12) },
  { id:'m-5a', n:'Cinq jours, avancé', lvl:3, days:5, weeks:12, goal:'Masse', d:'Gros volume réparti sur cinq jours, semaine allégée toutes les quatre semaines.', wk: struct(['P1','T1','J1','UB','LB'],3,12) },
  { id:'m-6a', n:'Sommet', lvl:3, days:6, weeks:12, goal:'Masse', d:'Six séances lourdes par semaine. À faire seulement si tu dors et manges en conséquence.', wk: struct(['P1','T1','J1','P2','T2','J2'],3,12) },
  { id:'m-f3', n:'Force, trois jours', lvl:2, days:3, weeks:12, goal:'Force', d:'Squat, couché et terre par blocs de quatre semaines, de 70 à 90 % de tes records.', wk: force(2,3) },
  { id:'m-f4', n:'Force, quatre jours', lvl:3, days:4, weeks:12, goal:'Force', d:'La même montée avec une deuxième séance de couché et plus de dos.', wk: force(3,4) },
  { id:'m-c1', n:'Sans matériel, départ', lvl:1, days:3, weeks:8, goal:'Sans matériel', d:'Pompes surélevées, squats, gainage. Une table solide ou une barre basse suffit.', wk: corps(1) },
  { id:'m-c2', n:'Sans matériel, confirmé', lvl:2, days:3, weeks:8, goal:'Sans matériel', d:'Tractions, dips et jambes à une jambe. Il faut une barre de traction.', wk: corps(2) },
  { id:'m-c3', n:'Sans matériel, avancé', lvl:3, days:3, weeks:8, goal:'Sans matériel', d:'Tractions lestées, pompes en équilibre et squats sur une jambe.', wk: corps(3) },
  { id:'m-h3', n:'Haltères, trois jours', lvl:1, days:3, weeks:8, goal:'Haltères', d:'Tout se fait avec une paire d’haltères et un banc.', wk: struct(['HA','HB','HC'],1,8) },
  { id:'m-h4', n:'Haltères, quatre jours', lvl:2, days:4, weeks:8, goal:'Haltères', d:'Quatre séances avec haltères et banc, en montée sur trois semaines.', wk: struct(['HA','HB','HC','HA'],2,8) },
  { id:'m-kb', n:'Kettlebell, corps entier', lvl:1, days:3, weeks:8, goal:'Kettlebell', d:'Une ou deux kettlebells, des séances courtes qui font aussi monter le cœur.', wk: fixe([S('Force','goblet 4x8-10 75;kbp 4x6-8 75;kbr 4x8-10 75;kbs 5x15 60'), S('Puissance','kbc 5x5 75;goblet 3x12 60;psh 3x8-15 60;kbs 8x12 45'), S('Corps entier','tgu 6x1 60;kbr 4x10 60;kbp 3x8 60;kbs 6x15 60;plank 3x40s 45')]) },
].map(p => ({ ...p, by: A, own: 1 }));
const MUSCU = [...MAISON, ...CLASSIQUES].map(p => ({ disc: 'muscu', ...p, url: p.slug ? `https://grindlab.fr/programme/${p.slug}.html` : '' }));

// Index des fiches GrindLab (nom, auteur, niveau, séances, durée) : chaque ligne ouvre la fiche d'origine.
const GRIND = `Arnold Split|Arnold Schwarzenegger|2|6|Continu|arnold-split-6j
5/3/1 Boring But Big|Jim Wendler|2|4|Continu|531-boring-but-big
PHUL|Brandon Campbell|2|4|12 semaines|phul-power-hypertrophy
Sheiko Powerlifting|Sheiko|3|4|12 semaines|powerlifting-avance-sheiko
StrongLifts 5×5|StrongLifts|1|3|12 semaines|stronglifts-5x5-debutant
Full Body Sans Matériel|GrindLab|1|3|8 semaines|programme-debutant-sans-materiel
PPL Push Pull Legs|Reddit Fitness|2|6|Continu|ppl-intermediaire-salle
HIIT Perte de Poids|GrindLab|2|4|8 semaines|hiit-perte-de-poids-femme
nSuns 5/3/1|Reddit nSuns|2|5|Continu|nsuns-531-intermediaire
Yoga & Mobilité Débutant|GrindLab|1|3|4 semaines|yoga-mobilite-debutant
Full Body Haltères 4j|GrindLab|1|4|8 semaines|halteres-full-body-4j
Plan Marathon Débutant|GrindLab|2|4|16 semaines|programme-marathon-debutant
Greyskull LP|Greyskull Barbell|1|3|Continu|greyskull-lp-intermediaire
Abdos & Gainage 30 Jours|GrindLab|1|5|4 semaines|abdos-gainage-femme
CrossFit WOD Débutant|CrossFit|1|3|8 semaines|crossfit-wod-debutant
Débutante Poids du Corps|GrindLab|1|3|4 semaines|programme-debutante-poids-corps-4s
Ventre Plat 8 Semaines|GrindLab|1|4|8 semaines|programme-ventre-plat-8s
Fessiers & Cuisses Femme|GrindLab|1|4|6 semaines|programme-fessiers-femme-6s
Cardio Brûle-Graisses Femme|GrindLab|2|5|8 semaines|programme-cardio-brule-graisse-femme
Sculpter avec Haltères Femme|GrindLab|2|4|8 semaines|programme-halteres-femme-sculpter
Yoga Flow Minceur|GrindLab|1|5|6 semaines|programme-yoga-perte-poids
Reprise Post-Partum|GrindLab|1|3|12 semaines|programme-post-partum-reprise
Tabata Féminin|GrindLab|2|4|6 semaines|programme-tabata-femme
Pilates Minceur|GrindLab|1|4|8 semaines|programme-pilates-minceur
Défi 30 Jours Fitness|GrindLab|1|5|4 semaines|programme-defi-30-jours-femme
Running Débutante|GrindLab|1|3|8 semaines|programme-running-debutante
Circuit Training Femme|GrindLab|2|4|8 semaines|programme-circuit-training-femme
Stretching & Souplesse Minceur|GrindLab|1|5|4 semaines|programme-stretching-minceur
Affinement Cuisses & Hanches|GrindLab|1|4|6 semaines|programme-affinement-cuisses-femme
Bras Toniques Femme|GrindLab|1|3|6 semaines|programme-bras-toniques-femme
Salle de Sport Débutante|GrindLab|1|3|8 semaines|programme-salle-femme-debutante
Minceur Globale 12 Semaines|GrindLab|2|5|12 semaines|programme-minceur-globale-12s
GZCLP|Cody LeFever|1|3|Continu|gzclp-debutant
Reddit PPL|u/Metallicadpa|2|6|Continu|reddit-ppl-metallicadpa
Upper/Lower Split|GrindLab|1|4|12 semaines|upper-lower-split-4j
German Volume Training|Charles Poliquin|3|4|6 semaines|german-volume-training
Smolov Squat|Sergey Smolov|3|4|13 semaines|smolov-squat-avance
Strong Curves|Bret Contreras|1|3|12 semaines|strong-curves-femme
Candito 6 Semaines|Jonnie Candito|3|4|6 semaines|candito-6-semaines-force
PHAT|Layne Norton|3|5|12 semaines|phat-layne-norton
Madcow 5×5|Madcow|2|3|12 semaines|madcow-5x5-intermediaire
Westside Conjugate|Louie Simmons|3|4|Continu|westside-conjugate-avance
Full Body Intermédiaire|GrindLab|2|3|Continu|full-body-intermediaire-3j
Bro Split|Musculation classique|2|5|Continu|bro-split-5j-bodybuilding
Texas Method|Mark Rippetoe|2|3|Continu|texas-method-intermediaire
GZCL Jacked & Tan 2.0|Cody LeFever|2|4|12 semaines|gzcl-jacked-tan-2
Calisthenics Progressif|GrindLab|1|3|12 semaines|calisthenics-progressif-3j
Kettlebell Full Body|GrindLab|1|3|8 semaines|kettlebell-full-body-3j
Juggernaut Method|Chad Wesley Smith|3|4|16 semaines|juggernaut-method-avance
HST|Bryan Haycock|2|3|8 semaines|hst-hypertrophy-specific
DC Training|Dante Trudel|3|3|Continu|dc-training-doggcrapp
Gironda 8×8|Vince Gironda|3|4|8 semaines|gironda-8x8-bodybuilding
Haltérophilie Débutant|GrindLab|1|3|12 semaines|halterophilie-debutant
Tactical Barbell|K. Black|2|4|12 semaines|tactical-barbell-force-conditioning
Barre au Sol Avancé|GrindLab|2|4|8 semaines|barre-au-sol-avance-femme
5/3/1 for Beginners|Jim Wendler|1|3|Continu|531-for-beginners
Recommended Routine|r/bodyweightfitness|1|3|Continu|bodyweight-recommended-routine
Ivysaur 4-4-8|u/lvysaur|1|3|Continu|ivysaur-4-4-8
Generic Bulking Routine|Lyle McDonald|2|4|8 semaines|lyle-mcdonald-generic-bulking-routine
Simple & Sinister|Pavel Tsatsouline|1|5|Continu|simple-and-sinister-kettlebell
Starting Strength|Mark Rippetoe|1|3|Continu|starting-strength-debutant
Golden Six d'Arnold|Arnold Schwarzenegger|1|3|Continu|arnold-golden-six
Basic Beginner Routine|Wiki r/Fitness|1|3|12 semaines|basic-beginner-routine
Building the Monolith|Jim Wendler|2|3|6 semaines|building-the-monolith
Dumbbell Stopgap|u/Cammorak|1|3|Continu|dumbbell-stopgap
Fierce 5|davisj3537|1|3|Continu|fierce-5
Full Body Machines Débutant|GrindLab|1|3|12 semaines|full-body-machines-debutant`.split('\n').map(l => { const [n, by, lvl, days, dur, slug] = l.split('|'); return { n, by, lvl: +lvl, days: +days, dur, slug }; });
