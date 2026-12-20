// WOD de référence (connus de tous, réécrits en français) et WOD originaux.
// t : ft pour le temps, amrap max de tours, emom chaque minute, int intervalles, max score libre. m : minutes (durée ou limite).
// k : b sans matériel ou barre de traction, sinon salle. l : niveau 1 à 3.
const w_ = (n, g, l, t, m, txt, k, o) => ({ id: 'w-' + n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-'), n, g, l, t, m, txt: txt.split('|'), k: k || 's', ...o });
const WODS = [
  w_('Angie','Classiques',2,'ft',35,'100 tractions|100 pompes|100 relevés de buste|100 squats|Finis chaque exercice avant le suivant','b'),
  w_('Annie','Classiques',1,'ft',15,'50, 40, 30, 20 puis 10 reps de :|Doubles sauts à la corde|Relevés de buste','b'),
  w_('Amanda','Classiques',3,'ft',15,'9, 7 puis 5 reps de :|Muscle-ups aux anneaux|Arrachés complets, 61 / 43 kg'),
  w_('Barbara','Classiques',3,'ft',45,'5 tours de :|20 tractions|30 pompes|40 relevés de buste|50 squats|3 min de repos entre les tours','b',{ r:5 }),
  w_('Candy','Classiques',3,'ft',40,'5 tours de :|20 tractions|40 pompes|60 squats','b',{ r:5 }),
  w_('Chelsea','Classiques',2,'emom',30,'Chaque minute pendant 30 min :|5 tractions|10 pompes|15 squats','b'),
  w_('Christine','Classiques',2,'ft',20,'3 tours de :|500 m de rameur|12 soulevés de terre au poids du corps|21 sauts sur box','s',{ r:3 }),
  w_('Cindy','Classiques',1,'amrap',20,'Max de tours en 20 min :|5 tractions|10 pompes|15 squats','b'),
  w_('Diane','Classiques',3,'ft',12,'21, 15 puis 9 reps de :|Soulevés de terre, 102 / 70 kg|Pompes en équilibre'),
  w_('Elizabeth','Classiques',3,'ft',15,'21, 15 puis 9 reps de :|Épaulés, 61 / 43 kg|Dips aux anneaux'),
  w_('Eva','Classiques',3,'ft',50,'5 tours de :|800 m de course|30 swings kettlebell, 32 / 24 kg|30 tractions','s',{ r:5 }),
  w_('Fran','Classiques',2,'ft',10,'21, 15 puis 9 reps de :|Thrusters, 43 / 29 kg|Tractions'),
  w_('Grace','Classiques',2,'ft',10,'30 épaulés-jetés, 61 / 43 kg'),
  w_('Grettel','Classiques',2,'ft',15,'10 tours de :|3 épaulés-jetés, 61 / 43 kg|3 burpees par-dessus la barre','s',{ r:10 }),
  w_('Helen','Classiques',2,'ft',16,'3 tours de :|400 m de course|21 swings kettlebell, 24 / 16 kg|12 tractions','s',{ r:3 }),
  w_('Ingrid','Classiques',3,'ft',12,'10 tours de :|3 arrachés, 61 / 43 kg|3 burpees par-dessus la barre','s',{ r:10 }),
  w_('Isabel','Classiques',3,'ft',10,'30 arrachés, 61 / 43 kg'),
  w_('Jackie','Classiques',2,'ft',15,'1000 m de rameur|50 thrusters, 20 / 15 kg|30 tractions'),
  w_('Karen','Classiques',2,'ft',15,'150 wall balls, 9 / 6 kg'),
  w_('Kelly','Classiques',2,'ft',35,'5 tours de :|400 m de course|30 sauts sur box, 60 / 50 cm|30 wall balls, 9 / 6 kg','s',{ r:5 }),
  w_('Linda','Classiques',3,'ft',40,'10, 9, 8 … jusqu’à 1 rep de :|Soulevé de terre, 1,5 fois le poids du corps|Développé couché, poids du corps|Épaulé, 0,75 fois le poids du corps'),
  w_('Lynne','Classiques',2,'max',30,'5 tours sans limite de temps :|Max de développés couchés au poids du corps|Max de tractions|Score : total des reps','s',{ u:'reps' }),
  w_('Maggie','Classiques',3,'ft',45,'5 tours de :|20 pompes en équilibre|40 tractions|60 squats sur une jambe, en alternant','b',{ r:5 }),
  w_('Mary','Classiques',3,'amrap',20,'Max de tours en 20 min :|5 pompes en équilibre|10 squats sur une jambe|15 tractions','b'),
  w_('Nancy','Classiques',2,'ft',20,'5 tours de :|400 m de course|15 squats barre au-dessus de la tête, 43 / 29 kg','s',{ r:5 }),
  w_('Nicole','Classiques',2,'amrap',20,'Max de tours en 20 min :|400 m de course|Max de tractions sans lâcher la barre|Score : total des tractions','b'),
  w_('Murph','Hommages',3,'ft',70,'1,6 km de course|100 tractions|200 pompes|300 squats|1,6 km de course|Coupe le milieu comme tu veux. Gilet de 9 / 6 kg si tu en as un','b'),
  w_('Badger','Hommages',3,'ft',45,'3 tours de :|30 épaulés complets, 43 / 29 kg|30 tractions|800 m de course','s',{ r:3 }),
  w_('Bert','Hommages',3,'ft',60,'50 burpees, 400 m|100 pompes, 400 m|150 fentes marchées, 400 m|200 squats, 400 m|150 fentes marchées, 400 m|100 pompes, 400 m|50 burpees','b'),
  w_('Chad','Hommages',3,'ft',100,'1000 montées sur box, 50 cm|Sac de 20 / 16 kg'),
  w_('Daniel','Hommages',3,'ft',30,'50 tractions|400 m de course|21 thrusters, 43 / 29 kg|800 m de course|21 thrusters|400 m de course|50 tractions'),
  w_('DT','Hommages',2,'ft',18,'5 tours de :|12 soulevés de terre|9 épaulés suspendus|6 jetés|Barre à 70 / 47 kg','s',{ r:5 }),
  w_('Jason','Hommages',3,'ft',40,'100 squats, 5 muscle-ups|75 squats, 10 muscle-ups|50 squats, 15 muscle-ups|25 squats, 20 muscle-ups'),
  w_('Josh','Hommages',3,'ft',25,'21 squats barre au-dessus de la tête, 43 / 29 kg, 42 tractions|15 squats, 30 tractions|9 squats, 18 tractions'),
  w_('JT','Hommages',3,'ft',25,'21, 15 puis 9 reps de :|Pompes en équilibre|Dips aux anneaux|Pompes'),
  w_('Kalsu','Hommages',3,'ft',40,'100 thrusters, 61 / 43 kg|5 burpees au début de chaque minute, la première comprise'),
  w_('Loredo','Hommages',2,'ft',40,'6 tours de :|24 squats|24 pompes|24 fentes marchées|400 m de course','b',{ r:6 }),
  w_('Luce','Hommages',3,'ft',45,'3 tours de :|1 km de course|10 muscle-ups|100 squats|Gilet de 9 / 6 kg','s',{ r:3 }),
  w_('McGhee','Hommages',3,'amrap',30,'Max de tours en 30 min :|5 soulevés de terre, 125 / 84 kg|13 pompes|9 sauts sur box'),
  w_('Michael','Hommages',2,'ft',35,'3 tours de :|800 m de course|50 extensions lombaires|50 relevés de buste','b',{ r:3 }),
  w_('Nate','Hommages',3,'amrap',20,'Max de tours en 20 min :|2 muscle-ups|4 pompes en équilibre|8 swings kettlebell, 32 / 24 kg'),
  w_('Randy','Hommages',2,'ft',12,'75 arrachés debout, 34 / 25 kg'),
  w_('The Seven','Hommages',3,'ft',60,'7 tours, 7 reps de chaque :|Pompes en équilibre, thrusters 61 / 43 kg|Genoux aux coudes, soulevés de terre 111 / 75 kg|Burpees, swings kettlebell 32 / 24 kg, tractions','s',{ r:7 }),
  w_('Whitten','Hommages',3,'ft',50,'5 tours de :|22 swings kettlebell, 32 / 24 kg|22 sauts sur box|400 m de course|22 burpees|22 wall balls, 9 / 6 kg','s',{ r:5 }),
  w_('Zachary Tellier','Hommages',2,'ft',45,'10 burpees|10 burpees, 25 pompes|10 burpees, 25 pompes, 50 fentes|10 burpees, 25 pompes, 50 fentes, 100 relevés de buste|10 burpees, 25 pompes, 50 fentes, 100 relevés de buste, 150 squats','b'),
  w_('Fight Gone Bad','Références',2,'int',17,'3 tours, 1 min par poste, 1 min de repos entre les tours :|Wall balls, 9 / 6 kg|Tirages menton en squat sumo, 34 / 25 kg|Sauts sur box, 50 cm|Développés avec élan, 34 / 25 kg|Rameur, en calories|Score : total des reps','s',{ iv:[60,0,18,'Poste'], rp:6, u:'reps' }),
  w_('Filthy Fifty','Références',3,'ft',40,'50 reps de chaque, dans l’ordre :|Sauts sur box, tractions sautées, swings 16 / 12 kg|Fentes marchées, genoux aux coudes|Développés avec élan 20 / 15 kg, extensions lombaires|Wall balls 9 / 6 kg, burpees, doubles sauts'),
  w_('The Chief','Références',2,'int',20,'5 fois 3 min, 1 min de repos entre les blocs :|3 épaulés debout, 61 / 43 kg|6 pompes|9 squats|Score : total des tours','s',{ iv:[180,60,5,'Bloc'], u:'tours' }),
  w_('Tabata Something Else','Références',1,'int',16,'20 s d’effort, 10 s de repos, 8 fois sur chaque :|Tractions, pompes, relevés de buste, squats|Score : total des reps','b',{ iv:[20,10,32,'Effort'], u:'reps' }),
  w_('Mort par burpees','Références',2,'emom',20,'Minute 1 : 1 burpee, minute 2 : 2 burpees…|Arrête-toi quand tu ne tiens plus dans la minute|Score : dernière minute complète','b',{ u:'minutes' }),
  w_('Total','Références',2,'max',60,'Le meilleur essai sur 1 rep de chaque :|Squat|Développé militaire|Soulevé de terre|Score : somme des trois','s',{ u:'kg' }),
  w_('2 km rameur','Références',2,'ft',10,'2000 m de rameur'),
  w_('5 km rameur','Références',2,'ft',28,'5000 m de rameur'),
  w_('10 x 400 m','Références',2,'ft',45,'10 fois 400 m de course|90 s de repos entre chaque','b'),
  w_('Test Hyrox','Références',2,'ft',35,'1000 m de course|50 burpees avec saut en longueur|100 fentes alternées|1000 m de rameur|30 pompes mains décollées|100 wall balls, 6 / 4 kg'),
  // Originaux, sans matériel
  w_('Premier café','Sans matériel',1,'amrap',8,'Max de tours en 8 min :|5 pompes, genoux au sol si besoin|10 squats|20 s de gainage','b',{ own:1 }),
  w_('Chambrée','Sans matériel',1,'ft',12,'4 tours de :|10 fentes par jambe|10 relevés de buste|10 pompes mains surélevées|20 montées de genoux','b',{ own:1, r:4 }),
  w_('Deux mètres carrés','Sans matériel',1,'emom',12,'Minutes 1, 4, 7, 10 : 15 squats|Minutes 2, 5, 8, 11 : 8 pompes|Minutes 3, 6, 9, 12 : 30 s de gainage','b',{ own:1 }),
  w_('Cour intérieure','Sans matériel',2,'ft',20,'5 tours de :|200 m de course|15 pompes|20 squats|10 burpees','b',{ own:1, r:5 }),
  w_('Sac à dos','Sans matériel',2,'amrap',15,'Max de tours en 15 min avec un sac chargé :|8 épaulés du sac|12 fentes avec le sac|16 relevés de buste|100 m de marche avec le sac','b',{ own:1 }),
  w_('Échelle de secours','Sans matériel',2,'ft',18,'10, 9, 8 … jusqu’à 1 rep de :|Burpees|Squats sautés|Pompes','b',{ own:1 }),
  w_('Nuit blanche','Sans matériel',3,'ft',35,'5 tours de :|400 m de course|30 pompes|40 squats|20 burpees|30 s de gainage creux','b',{ own:1, r:5 }),
  w_('Dernier étage','Sans matériel',3,'amrap',25,'Max de tours en 25 min :|10 tractions|20 pompes|30 squats|10 étages ou 200 m de course','b',{ own:1 }),
  // Originaux, en salle
  w_('Prise de poste','En salle',1,'amrap',10,'Max de tours en 10 min :|8 swings kettlebell, 16 / 12 kg|8 squats gobelet|200 m de rameur','s',{ own:1 }),
  w_('Barre à vide','En salle',1,'ft',12,'3 tours de :|12 soulevés de terre, 40 / 30 kg|10 développés avec élan, 20 / 15 kg|250 m de rameur','s',{ own:1, r:3 }),
  w_('Trois postes','En salle',1,'emom',15,'En boucle, une minute chacun :|12 calories de rameur|10 wall balls, 6 / 4 kg|8 burpees','s',{ own:1 }),
  w_('Relève','En salle',1,'ft',15,'21, 15 puis 9 reps de :|Swings kettlebell, 16 / 12 kg|Montées sur box|Tractions australiennes','s',{ own:1 }),
  w_('Ligne de front','En salle',2,'ft',16,'4 tours de :|400 m de course|12 thrusters, 35 / 25 kg|12 tractions','s',{ own:1, r:4 }),
  w_('Double charge','En salle',2,'amrap',14,'Max de tours en 14 min :|6 épaulés debout, 52 / 35 kg|9 burpees par-dessus la barre|12 relevés de jambes à la barre','s',{ own:1 }),
  w_('Compte à rebours','En salle',2,'emom',20,'En boucle, une minute chacun :|15 calories de rameur|12 sauts sur box|10 soulevés de terre, 70 / 47 kg|12 pompes','s',{ own:1 }),
  w_('Cargaison','En salle',2,'ft',22,'3 tours de :|500 m de rameur|20 fentes avec haltères, 2 x 15 / 10 kg|15 développés haltères|40 m de marche du fermier','s',{ own:1, r:3 }),
  w_('Haute tension','En salle',3,'ft',18,'21, 18, 15, 12, 9 reps de :|Soulevés de terre, 85 / 57 kg|Wall balls, 9 / 6 kg|Tractions','s',{ own:1 }),
  w_('Ravitaillement','En salle',3,'amrap',20,'Max de tours en 20 min :|3 épaulés-jetés, 70 / 47 kg|6 muscle-ups ou 12 dips|12 sauts sur box|24 doubles sauts','s',{ own:1 }),
  w_('Colonne','En salle',3,'ft',40,'6 tours de :|600 m de course|20 wall balls, 9 / 6 kg|15 swings kettlebell, 24 / 16 kg|10 burpees','s',{ own:1, r:6 }),
  w_('Assaut final','En salle',3,'ft',25,'50 calories de rameur|40 thrusters, 43 / 29 kg|30 tractions|20 pompes en équilibre|10 muscle-ups ou 30 dips','s',{ own:1 }),
];
const WODI = Object.fromEntries(WODS.map(w => [w.id, w]));
const TYPES = { ft:'Pour le temps', amrap:'Max de tours', emom:'Chaque minute', int:'Intervalles', max:'Score libre' };

const wid = n => WODS.find(w => w.n === n).id;
function crossPlan(lvl, jours, wods, kit) {
  return w => {
    const leger = w % 4 === 0, i = Math.floor((w - 1) / 4), j = (w - 1) % 4, s = leger ? 2 : [3, 4, 5][lvl - 1], p = [[65, 70, 75, 60], [70, 75, 82.5, 60], [72.5, 80, 87.5, 62.5]][lvl - 1][j] + (i ? 2.5 : 0), r = [5, 4, 3, 5][j];
    const F = kit === 'b' ? [['Force haut du corps', 'pu ' + s + 'x5-8 120;pike ' + s + 'x8-10 90'], ['Force jambes', 'pist ' + s + 'x4-8 90;sbridge ' + s + 'x12 60'], ['Gainage', 'hollow 3x30s 45;side 3x30s 45'], ['Force haut du corps', 'dip ' + s + 'x8-12 90;aus ' + s + 'x10-12 75'], ['Gainage', 'plank 3x45s 45;leg 3x10-15 45']]
      : [['Squat', `sq %%${s}*${p}x${r} 150;pu ${s}x5-8 90`], ['Militaire et tractions', `ohp ${s}x${r}-${r + 2} 120;cu ${s}x5-8 90`], ['Soulevé de terre', `dl %%${s}*${p}x${r} 150;leg ${s}x8-12 60`], ['Épaulé', `power ${s}x3 120;fsq ${s}x5 120`], ['Développé couché', `bp %%${s}*${p}x${r} 150;row ${s}x8-10 90`]];
    return F.slice(0, jours).map(([n, t], q) => ({ ...S(n, t), n, sub: leger ? 'Semaine allégée' : '', wod: wid(wods[((w - 1) * jours + q) % wods.length]) }));
  };
}
const P1 = ['Prise de poste','Deux mètres carrés','Barre à vide','Trois postes','Premier café','Relève','Chambrée','Cindy'], P2 = ['Helen','Ligne de front','Compte à rebours','DT','Double charge','Cargaison','Jackie','Christine','Cindy','Fran','Échelle de secours','Grettel'], P3 = ['Fran','Colonne','Haute tension','Diane','Ravitaillement','Kelly','Elizabeth','Assaut final','Nancy','Helen','Nate','Grace','Badger','Isabel','Murph'];
const CROSS = [
  { id:'x-1', n:'Découverte', lvl:1, days:3, weeks:8, goal:'Complet', d:'Un peu de force, puis un circuit court et adapté. Tu apprends à tenir un rythme.', wk: crossPlan(1,3,P1) },
  { id:'x-1b', n:'Circuits sans matériel', lvl:1, days:3, weeks:6, goal:'Sans matériel', d:'Vingt à trente minutes, dans une chambre ou une cour.', wk: w => [['Premier café','Chambrée','Deux mètres carrés'],['Chambrée','Deux mètres carrés','Cour intérieure'],['Deux mètres carrés','Premier café','Cindy']][(w - 1) % 3].map((n, i) => ({ ...S('Circuit ' + 'ABC'[i], ['plank 3x30s 30;sup 3x12 30','bridge 3x15 30;side 2x20s 30','hollow 3x20s 30;bsq 2x15 30'][i]), wod: wid(n) })) },
  { id:'x-2', n:'Moteur et barre', lvl:2, days:4, weeks:8, goal:'Complet', d:'Force sur les grands mouvements puis un WOD chronométré. Les charges montent pendant trois semaines.', wk: crossPlan(2,4,P2) },
  { id:'x-2b', n:'Sans matériel, confirmé', lvl:2, days:4, weeks:8, goal:'Sans matériel', d:'Tractions, pompes, course. Une barre de traction suffit.', wk: crossPlan(2,4,['Cour intérieure','Échelle de secours','Sac à dos','Cindy','Loredo','Angie','Michael','Nicole'],'b') },
  { id:'x-3', n:'Compétition', lvl:3, days:5, weeks:8, goal:'Complet', d:'Cinq séances avec barre lourde et WOD de référence. Il faut maîtriser l’arraché, l’épaulé et les anneaux.', wk: crossPlan(3,5,P3) },
  { id:'x-hy', n:'Hybride, style Hyrox', lvl:2, days:4, weeks:8, goal:'Hybride', d:'Course et exercices fonctionnels mélangés, pour être fort en étant essoufflé.', wk: w => { const l = w % 4 === 0, q = l ? 3 : 4 + (w > 4 ? 1 : 0); return [
      { ...S('Force jambes', `sq %%${l ? 3 : 4}*${[70,75,80,62.5][(w - 1) % 4]}x5 150;lunge 3x12 75;farm 4x40s 75`), wod: wid('Cargaison') }, { n:'Course fractionnée', sub:'', et:`f720 ${q}x(v180 r120) f480`, dur:true }, { ...S('Haut du corps', 'pu 4x5-8 120;dbo 4x8-10 90;srow 3x10-12 75'), wod: wid(w % 2 ? 'Trois postes' : 'Compte à rebours') }, { n:'Enchaînement long', sub: l ? 'Semaine allégée' : '', ex:[], wod: wid(w === 8 ? 'Test Hyrox' : w % 2 ? 'Colonne' : 'Kelly') }]; } },
].map(p => ({ disc: 'cross', by: 'Magma', own: 1, ...p }));

// Mélanges prêts à l'emploi : liste de programmes lancés ensemble
const MIX = [
  { id:'h-1', n:'Reprise complète', lvl:1, goal:'Muscu et course', of:['m-fb3','c-depart'], d:'Trois séances de muscu et trois de course-marche. Pour repartir de loin sans se blesser.' },
  { id:'h-2', n:'Fort et endurant', lvl:2, goal:'Muscu et course', of:['m-ul2','c-vma2'], d:'Quatre séances de muscu, deux de course. La base pour avoir les deux.' },
  { id:'h-3', n:'Trois disciplines', lvl:2, goal:'Muscu, course et cross', of:['m-fb3i','c-base2','x-2b'], d:'Muscu, endurance et circuits. Varié et exigeant : neuf séances, surtout courtes.' },
  { id:'h-4', n:'Prêt pour les tests', lvl:2, goal:'Muscu et course', of:['m-c2','c-mil'], d:'Tractions, pompes et course pour des épreuves physiques, sans salle.' },
  { id:'h-5', n:'Moteur complet', lvl:3, goal:'Muscu et course', of:['m-ul3','c-10k2'], d:'Quatre séances lourdes et quatre sorties. Réservé aux pratiquants réguliers qui dorment bien.' },
].map(p => ({ ...p, disc: 'mix', by: 'Magma', own: 1 }));
