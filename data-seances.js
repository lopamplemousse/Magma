// Magma, développée par Loïc REHEL. Tous droits réservés.
// Séances à la carte : au moins cinquante par sport. Ligne : muscles ; type ; nom ; contenu
const lignes = (t, f) => t.trim().split('\n').map(l => { const [mus, ty, n, c, ...r] = l.split(';;'); return { ...f(n, c, ...r), mus, ty }; });
const etiq = (d, L) => L.forEach(([mus, ty], i) => Object.assign(CARTE[d][i], { mus, ty })); // les séances déjà là gardent leur place : l'agenda s'y réfère par leur rang

CARTE.muscu = lignes(`
Pectoraux;;Force;;Couché lourd;;bp 5x3-5 180;dbp 3x6-8 120;dip 3x6-10 90;cfly 2x12-15 60
Pectoraux;;Masse;;Haut des pectoraux;;ibp 4x6-10 120;idb 3x8-12 90;cfly 3x12-15 60;&lat 3x12-15 0;&tri 3x10-12 60
Pectoraux;;Masse;;Machines et poulies, pousser;;mpress 4x8-12 90;smbp 3x8-12 90;peck 3x12-15 60;cfly 3x15-20 45
Pectoraux;;Court;;Pectoraux express;;&dbp 4x8-12 0;&psh 4xmax 75;fly 3x12-15 45
Pectoraux;;Sans matériel;;Cent pompes;;psh 5x10-15 60;dpsh 3x8-12 60;ipsh 3x12-15 45;cpsh 2xmax 45
Pectoraux;;Haltères;;Banc et haltères;;dbp 4x8-10 90;idb 3x8-12 90;fly 3x12-15 60;flo 2x10-12 60
Dos;;Force;;Tractions lestées et rowing;;wpu 5x4-6 150;pend 4x5-8 120;drow 3x8-10 90;shrug 2x10-12 60
Dos;;Masse;;Dos large;;pu 4x6-10 120;tir 3x8-12 90;pull 3x12-15 60;cltir 3x10-12 75
Dos;;Masse;;Dos épais;;row 4x6-10 120;trow 3x8-12 90;srow 3x10-12 75;face 3x15-20 60
Dos;;Court;;Dos express;;&drow 4x8-12 0;&rear 4x12-15 60;dbpo 3x10-12 60
Dos;;Sans matériel;;Une serviette et une porte;;door 4x12-15 60;towel 4x10-15 60;sup 3x12-15 45;bird 2x10 30
Dos;;Élastiques;;Tirer à l’élastique;;ebtir 4x12-15 60;ebrow 4x12-15 60;ebface 3x15-20 45;sup 3x12 45
Épaules;;Force;;Militaire lourd;;ohp 5x3-5 180;pp 3x4-6 120;lat 3x12-15 60;face 3x15 60
Épaules;;Masse;;Épaules rondes;;dbo 4x8-12 90;lat 4x12-15 60;rear 4x12-15 60;frt 2x12-15 45
Épaules;;Masse;;Épaules, machines et poulies;;mohp 4x8-12 90;clat 4x12-15 45;face 3x15-20 60;up 3x10-12 60
Épaules;;Sans matériel;;Pousser vers le haut;;pike 4x8-12 75;wallw 3x3-5 75;dpsh 3x8-12 60;plank 3x40s 45
Épaules;;Court;;Trois angles;;&lat 4x12-15 0;&rear 4x12-15 0;&frt 4x10-12 60
Bras;;Masse;;Bras complets;;&curl 4x8-12 0;&tri 4x8-12 75;&icurl 3x10-12 0;&otri 3x10-12 60;&ham 2x12-15 0;&kick 2x12-15 45
Bras;;Masse;;Biceps d’abord;;bcurl 4x6-10 90;icurl 3x10-12 75;pcurl 3x10-12 60;rcurl 2x12-15 45
Bras;;Masse;;Triceps d’abord;;cgb 4x6-8 120;skull 3x8-12 75;corde 3x12-15 60;bdip 2xmax 45
Bras;;Haltères;;Bras aux haltères;;&dcurl 4x8-12 0;&dbtri 4x8-12 60;&ham 3x10-12 0;&kick 3x12-15 60;ccurl 2x12 45
Bras;;Court;;Bras express;;&cacurl 4x10-12 0;&corde 4x10-12 45;&rcurl 2x15 0;&wrist 2x15 30
Bras;;Sans matériel;;Bras sans haltère;;&cu 4x5-8 0;&cpsh 4x8-12 75;&bdip 3x10-15 0;&hang 3x30s 60
Jambes;;Force;;Squat lourd;;sq 5x3-5 210;fsq 3x5-6 150;bulg 2x8-10 90;calf 3x8-12 60
Jambes;;Masse;;Cuisses pleines;;sq 4x6-10 150;press 3x10-12 120;lunge 3x10-12 90;lext 3x12-15 60
Jambes;;Masse;;Jambes aux machines;;hack 4x8-12 120;press 3x12-15 90;&lext 3x12-15 0;&lcurl 3x12-15 60;calf 4x12-15 45
Jambes;;Haltères;;Jambes aux haltères;;dbsq 4x8-12 90;bulg 3x8-10 90;stepup 3x10 75;bcalf 3x12-15 45
Jambes;;Sans matériel;;Jambes, zéro matériel;;bbulg 4x10-15 60;jsq 4x12 60;chaise 3x45s 45;bcalf2 3x20-25 30
Jambes;;Court;;Cuisses express;;&goblet 4x10-12 0;&rlunge 4x8-10 75;chaise 2x45s 45
Fessiers et ischios;;Force;;Terre lourd;;dl 5x3-5 210;rdl 3x6-8 150;lcurl 3x8-10 75;hyper 2x12 60
Fessiers et ischios;;Masse;;Fessiers d’abord;;ht 4x8-12 120;bulg 3x8-12 90;cabk 3x12-15 45;abduc 3x15-20 45
Fessiers et ischios;;Masse;;Arrière de la cuisse;;rdl 4x6-10 120;lcurl 4x10-12 75;gm 3x8-10 90;nord 2x4-6 90
Fessiers et ischios;;Kettlebell;;Charnière à la kettlebell;;kbdl 4x8-12 75;kbs 6x15 45;rdl1 3x8 60;sbridge 3x12 45
Fessiers et ischios;;Sans matériel;;Fessiers au sol;;sbridge 4x12-15 45;lglide 4x8-12 60;slrdl 3x10 45;bridge 2x25 30
Abdos;;Sans matériel;;Ventre express;;&hollow 3x25s 0;&rcr 3x15-20 0;&side 3x25s 40
Abdos;;Masse;;Abdos lestés;;crunch 4x10-12 60;ktb 3x8-12 60;wood 3x12 45;wheel 3x8-10 60
Abdos;;Sans matériel;;Gainage complet;;plank 3x50s 40;side 3x35s 30;copen 3x20s 40;dead 3x10 30
Abdos;;Court;;Obliques et bas du ventre;;&leg 3x10-15 0;&bic 3x20 0;&side 3x30s 45
Abdos;;Masse;;Anti-rotation;;pall 4x10-12 45;suit 4x40s 45;wood 3x12 45;bird 2x10 30
Corps entier;;Force;;Les trois grands;;sq 4x5 180;bp 4x5 180;dl 2x5 180
Corps entier;;Force;;Cinq par cinq;;sq 5x5 180;ohp 5x5 150;row 5x5 150
Corps entier;;Masse;;Tout le corps, séance complète;;sq 3x8-10 120;bp 3x8-10 120;row 3x8-10 90;rdl 3x8-10 90;lat 3x12-15 45;plank 2x45s 45
Corps entier;;Court;;Une demi-heure, tout le corps;;&goblet 4x10 0;&dbp 4x10 0;&drow 4x10 90;farm 3x40s 60
Corps entier;;Haltères;;Paire d’haltères, corps entier;;dbsq 3x10-12 75;flo 3x10-12 75;csdb 3x10-12 75;dbrdl 3x10-12 75;dbo 3x8-12 75
Corps entier;;Kettlebell;;Une cloche pour tout;;tgu 4x1 60;kbgo 4x8 75;kbp 4x6-8 75;kbr 4x8-10 60;kbs 5x15 45
Corps entier;;Élastiques;;Sac de voyage;;ebsq 4x15-20 60;ebpress 4x12-15 60;ebrow 4x12-15 60;ebrdl 3x15 60;ebohp 3x12-15 45
Corps entier;;Sans matériel;;Chambre fermée;;bsq 4x20-25 45;psh 4x10-15 60;blunge 3x12 45;door 3x12-15 45;hollow 3x30s 30
Corps entier;;Machines;;Tour des machines;;press 3x10-12 90;mpress 3x10-12 75;mrow 3x10-12 75;lcurl 3x12-15 60;mohp 2x10-12 60;crunch 2x15 45
Corps entier;;Force;;Épaulé et poussée;;power 5x3 120;pp 4x4-6 120;fsq 3x5 150;farm 3x40s 75
Corps entier;;Reprise;;Reprendre en douceur;;goblet 2x10-12 90 r4;ipsh 2x8-12 75 r4;tir 2x10-12 75 r4;bridge 2x15 45;plank 2x25s 45`, (n, c) => S(n, c));

CARTE.course = lignes(`
Facile;;Endurance;;Vingt minutes tranquilles;;f1200
Facile;;Endurance;;Trente minutes faciles;;f1800
Facile;;Endurance;;Quarante minutes faciles;;f2400
Facile;;Endurance;;Cinquante minutes faciles;;f3000
Facile;;Endurance;;Une heure en aisance;;f3600
Facile;;Endurance;;Une heure quinze, sortie longue;;f4500
Facile;;Endurance;;Une heure et demie, sortie longue;;f5400
Soutenu;;Endurance;;Longue qui finit plus vite;;f3000 a900 f300
Soutenu;;Endurance;;Progressive en trois temps;;f900 a600 s600 f300
Facile;;Reprise;;Une minute, deux minutes;;m300 8x(f60 m120) m180
Facile;;Reprise;;Deux minutes, une minute;;m300 8x(f120 m60) m180
Facile;;Reprise;;Cinq minutes sans s’arrêter;;m300 4x(f300 m120) m180
Facile;;Reprise;;Deux fois dix minutes;;m300 2x(f600 m120) m180
Facile;;Reprise;;Footing et lignes droites;;f1500 5x(c15 r45) f240
Très dur;;VMA courte;;Dix fois trente secondes;;f900 10x(c30 r30) f480
Très dur;;VMA courte;;Deux séries de huit, 30/30;;f900 8x(c30 r30) r180 8x(c30 r30) f480
Très dur;;VMA courte;;Deux séries de douze, 30/30;;f900 12x(c30 r30) r180 12x(c30 r30) f480
Très dur;;VMA courte;;Quarante, vingt;;f900 8x(c40 r20) r180 6x(c40 r20) f480
Très dur;;VMA courte;;Quinze, quinze;;f900 20x(c15 r15) r180 16x(c15 r15) f480
Très dur;;VMA courte;;Quarante-cinq secondes;;f900 12x(c45 r45) f480
Très dur;;VMA courte;;Vingt secondes à fond;;f900 10x(c20 r100) f480
Très dur;;VMA longue;;Dix fois une minute;;f900 10x(v60 r60) f480
Très dur;;VMA longue;;Six fois deux minutes;;f900 6x(v120 r120) f480
Très dur;;VMA longue;;Cinq fois trois minutes;;f900 5x(v180 r150) f480
Très dur;;VMA longue;;Quatre fois quatre minutes;;f900 4x(v240 r180) f480
Très dur;;VMA longue;;Pyramide, une à quatre minutes;;f900 v60 r60 v120 r90 v180 r120 v240 r120 v180 r120 v120 r90 v60 f480
Très dur;;VMA longue;;Échelle descendante;;f900 v240 r150 v180 r120 v120 r90 v60 r60 c30 f480
Très dur;;VMA longue;;Trois minutes, une minute;;f900 4x(v180 r90 c60 r120) f480
Soutenu;;Seuil;;Trois fois huit minutes;;f900 3x(s480 r120) f480
Soutenu;;Seuil;;Deux fois douze minutes;;f900 2x(s720 r180) f480
Soutenu;;Seuil;;Vingt minutes au seuil;;f900 s1200 f480
Soutenu;;Seuil;;Cinq fois cinq minutes;;f900 5x(s300 r75) f480
Soutenu;;Seuil;;Dix fois trois minutes;;f900 10x(s180 r45) f480
Soutenu;;Seuil;;Seuil en vagues;;f900 4x(s240 a120 s120 r120) f480
Soutenu;;Seuil;;Seuil court, pause déjeuner;;f480 3x(s300 r60) f300
Soutenu;;Allure;;Allure 5 km, par morceaux;;f900 6x(a180 r75) f480
Soutenu;;Allure;;Allure 10 km, trois blocs;;f900 3x(a600 r150) f480
Soutenu;;Allure;;Allure semi, deux blocs;;f900 2x(a1200 r180) f480
Soutenu;;Allure;;Changements d’allure;;f900 5x(a180 f120) f480
Très dur;;Côtes;;Côtes courtes;;f900 10x(c20 r80) f480;;En montée à l’effort, retour tranquille
Très dur;;Côtes;;Côtes moyennes;;f900 8x(v45 r105) f480;;En montée à l’effort, retour tranquille
Très dur;;Côtes;;Côtes longues;;f900 5x(v120 r180) f480;;En montée à l’effort, retour tranquille
Très dur;;Côtes;;Côtes puis plat;;f900 6x(v45 r105) r120 4x(v60 r60) f480;;Six montées, puis quatre fois sur le plat
Soutenu;;Côtes;;Sortie vallonnée;;f600 6x(s180 f180) f480;;Les parties soutenues en montée
Soutenu;;Jeu d’allures;;Fartlek au feeling;;f600 8x(s90 f90) f420
Très dur;;Jeu d’allures;;Un, deux, trois;;f600 3x(v60 r60 v120 r90 v180 r120) f420
Soutenu;;Jeu d’allures;;Chanson par chanson;;f600 5x(s210 f210) f300
Très dur;;Jeu d’allures;;Vingt-cinq minutes piquées;;f480 10x(c30 f60) f240
Très dur;;Test;;Test de six minutes;;f900 v360 r600;;Note la distance : divise-la par 100 pour ta VMA
Très dur;;Test;;Test de douze minutes;;f900 a720 r600;;Note la distance parcourue`, (n, c, sub) => C(n, c, !/^(f\d+|m300.*)$/.test(c), sub));

/* ---------- vélo et ergomètres ---------- */
etiq('velo', [['Jambes', 'Sprints'], ['Jambes', 'Endurance'], ['Jambes', 'Puissance']]);
CARTE.velo.push(...lignes(`
Jambes;;Endurance;;Trente minutes faciles;;f1800;;velo
Jambes;;Endurance;;Quarante-cinq minutes faciles;;f2700;;velo
Jambes;;Endurance;;Une heure d’endurance;;f3600;;velo
Jambes;;Endurance;;Une heure trente dehors;;f5400;;veloext
Jambes;;Endurance;;Deux heures dehors;;f7200;;veloext
Jambes;;Endurance;;Endurance et accélérations;;f900 6x(v20 f280) f600;;velo
Jambes;;Seuil;;Deux fois dix minutes;;f600 2x(s600 r240) f300;;velo
Jambes;;Seuil;;Trois fois douze minutes;;f600 3x(s720 r240) f300;;velo
Jambes;;Seuil;;Deux fois vingt minutes;;f600 2x(s1200 r300) f300;;velo
Jambes;;Seuil;;Tempo de trente minutes;;f600 a1800 f300;;velo
Jambes;;Seuil;;Vagues au seuil;;f600 3x(a180 s60 a180 s60 r180) f300;;velo
Jambes;;Seuil;;Montée progressive;;f600 a480 s480 v120 f360;;velo
Jambes;;Puissance;;Cinq fois trois minutes;;f600 5x(v180 r180) f300;;velo
Jambes;;Puissance;;Quatre fois quatre minutes;;f600 4x(v240 r180) f300;;velo
Jambes;;Puissance;;Quarante, vingt;;f600 8x(v40 r20) r240 8x(v40 r20) f300;;velo
Jambes;;Puissance;;Trente, quinze;;f600 10x(v30 r15) r180 10x(v30 r15) f300;;velo
Jambes;;Puissance;;Une minute forte;;f600 8x(v60 r90) f300;;velo
Jambes;;Sprints;;Sprints de quinze secondes;;f600 8x(c15 r165) f300;;velo
Jambes;;Sprints;;Vingt, dix;;f480 8x(c20 r10) f300;;velo
Jambes;;Sprints;;Départs arrêtés;;f600 10x(c10 r110) f300;;velo
Jambes;;Court;;Quinze minutes utiles;;f240 6x(v30 r60) f120;;velo
Jambes;;Court;;Vingt minutes au seuil court;;f300 3x(s180 r60) f180;;velo
Jambes;;Récupération;;Tourner les jambes;;r1200;;velo
Dos et jambes;;Rameur;;Rameur, vingt minutes souples;;f1200;;rameur
Dos et jambes;;Rameur;;Rameur, quarante minutes;;f2400;;rameur
Dos et jambes;;Rameur;;Rameur, huit fois une minute;;f480 8x(v60 r60) f240;;rameur
Dos et jambes;;Rameur;;Rameur, quatre fois quatre minutes;;f480 4x(v240 r150) f240;;rameur
Dos et jambes;;Rameur;;Rameur, trois fois huit minutes;;f480 3x(s480 r120) f240;;rameur
Dos et jambes;;Rameur;;Rameur, pyramide;;f480 v60 r60 v120 r90 v180 r120 v120 r90 v60 f240;;rameur
Dos et jambes;;Rameur;;Rameur, départs;;f480 10x(c20 r70) f240;;rameur
Dos et bras;;Skieur;;Skieur, découverte;;f300 5x(a60 r60) f180;;ski
Dos et bras;;Skieur;;Skieur, vingt minutes régulières;;f300 a900 f180;;ski
Dos et bras;;Skieur;;Skieur, dix fois quarante secondes;;f360 10x(v40 r50) f240;;ski
Dos et bras;;Skieur;;Skieur, cinq fois deux minutes;;f360 5x(v120 r90) f240;;ski
Dos et bras;;Skieur;;Skieur, seuil;;f360 4x(s240 r75) f240;;ski
Dos et bras;;Skieur;;Skieur, sprints;;f360 10x(c15 r75) f240;;ski
Corps entier;;Vélo à air;;Vélo à air, premiers tours;;f300 5x(a60 r60) f180;;velair
Corps entier;;Vélo à air;;Vélo à air, dix sur cinquante;;f300 10x(c10 r50) f240;;velair
Corps entier;;Vélo à air;;Vélo à air, vingt sur dix;;f300 8x(c20 r10) r180 8x(c20 r10) f240;;velair
Corps entier;;Vélo à air;;Vélo à air, une minute dure;;f300 7x(v60 r75) f240;;velair
Corps entier;;Vélo à air;;Vélo à air, quinze minutes régulières;;f300 s900 f180;;velair
Corps entier;;Vélo à air;;Vélo à air, trois minutes;;f300 4x(v180 r150) f240;;velair
Jambes;;Escalier;;Escalier, vingt minutes;;f300 a720 f180;;escalier
Jambes;;Escalier;;Escalier, une minute forte;;f300 8x(v60 r60) f240;;escalier
Jambes;;Escalier;;Escalier, montée longue;;f300 s1200 f300;;escalier
Corps entier;;Récupération;;Rameur très souple;;r900;;rameur
Jambes;;Test;;Vingt minutes à fond;;f900 v60 f240 a1200 f600;;velo`, (n, c, sup) => VC(n, c, !/^[fr]\d+$/.test(c), sup)));

/* ---------- Hyrox ---------- */
const HX2 = `balles2;1;ft;25;3;400 m de course|15 lancers de balle légère|20 fentes||Balle et fentes
rame;1;ft;28;4;400 m de course|300 m de rameur||Courir, ramer
ski;1;ft;26;4;400 m de course|250 m de skieur||Courir, skier
fermier;1;ft;28;4;500 m de course|40 m de marche du fermier|10 burpees sautés||Porter loin
depart;1;ft;30;;500 m de course|500 m de skieur|500 m de course|10 m de traîneau poussé, léger|500 m de course|15 lancers de balle||Le début de course
huit;2;ft;42;8;500 m de course|10 burpees sautés||Huit relances
milieu;2;ft;38;;1 km de course|50 m de traîneau tiré|1 km de course|80 m de burpees sautés|1 km de course|1 000 m de rameur||Le milieu de course
fin;2;ft;35;;1 km de course|200 m de marche du fermier|1 km de course|100 m de fentes avec sac|100 lancers de balle||La fin de course
emom;2;emom;24;;12 calories de skieur|12 lancers de balle|12 calories de rameur|10 burpees sautés||Vingt-quatre minutes réglées
amrap;2;amrap;30;;600 m de course|20 m de fentes avec sac|15 lancers de balle|250 m de rameur||Trente minutes sans pause
poussee;2;ft;30;5;25 m de traîneau poussé|200 m de course|25 m de traîneau tiré|200 m de course||Traîneaux et sprints
centballes;2;ft;14;;100 lancers de balle, puis 800 m de course||Cent balles et file
compro;3;ft;45;4;1 km de course|25 m de traîneau poussé|25 m de traîneau tiré|25 lancers de balle||Courir sur des jambes mortes
double;3;ft;60;2;1 km de course|500 m de skieur|40 m de burpees sautés|500 m de rameur|100 m de marche du fermier|50 m de fentes avec sac||Deux fois la moitié`;
const HXN = HX2.split('\n').map(l => { const [a, nom] = l.split('||'), [id, niv, t, m, r, txt] = a.split(';'), L = txt; return hx('hx-' + id, nom, +niv, t, +m, (t === 'amrap' ? `Max de tours en ${m} min :|` : t === 'emom' ? 'En boucle, une minute chacun :|' : r ? r + ' tours de :|' : '') + L, r ? { r: +r } : {}); });
HXW.push(...HXN); WODS.push(...HXN); HXN.forEach(w => WODI[w.id] = w);
const HXM = { 'hx-ergo': 'Dos et jambes', 'hx-rame': 'Dos et jambes', 'hx-ski': 'Dos et bras', 'hx-balles': 'Jambes', 'hx-balles2': 'Jambes', 'hx-traineau': 'Jambes', 'hx-poussee': 'Jambes', 'hx-fentes': 'Jambes', 'hx-centballes': 'Jambes', 'hx-poigne': 'Dos et bras', 'hx-fermier': 'Dos et bras' };
CARTE.hyrox = [...HXW.map(w => ({ n: w.n, sub: '', wod: w.id, mus: HXM[w.id] || 'Corps entier', ty: /simulation|moitié|course$|Relais/i.test(w.n) ? 'Simulation' : w.k === 'b' ? 'Sans machines' : 'Course et ateliers' })),
...lignes(`
Jambes;;Force;;Traîneau et squat;;sq 4x5-6 150;spush 5x20s 90;sand 3x16-20 90;calf 3x15 45
Jambes;;Force;;Fentes sous fatigue;;lunge 4x12 75;bulg 3x10 75;sand 3x20 90;chaise 2x60s 45
Dos et bras;;Force;;Tirer la corde;;spull 5x20s 90;row 4x8 90;pu 3xmax 90;farm 4x40s 75
Dos et bras;;Force;;Poigne de fer;;farm 5x45s 75;hang 4x35s 60;srow 3x10-12 75;wrist 2x15 45
Corps entier;;Force;;Force de course;;dl 4x5 180;wb 4x15-20 75;psh 3xmax 60;farm 3x40s 60
Corps entier;;Force;;Circuit d’ateliers;;wb 4x20 60;sand 3x20 75;bdj 4x8 75;farm 3x45s 60
Corps entier;;Force;;Force sans traîneau;;press 4x10-12 120;srow 4x10-12 90;goblet 3x12 75;plank 3x45s 45
Haut du corps;;Force;;Épaules pour la balle;;thr 4x6-8 120;dbo 3x8-10 90;wb 3x20 60;face 3x15 45
Jambes;;Force;;Jambes légères et rapides;;bj 5x5 75;stepup 3x10 75;jsq 4x8 60;tib 3x20 30
Ventre;;Force;;Tronc solide;;suit 4x40s 45;pall 3x12 45;copen 3x20s 40;hollow 3x30s 40`, (n, c) => S(n, c)),
...lignes(`
Jambes;;Course;;Huit fois un kilomètre;;f600 8x(a270 r75) f300
Jambes;;Course;;Quatre fois un kilomètre, vite;;f600 4x(s250 r90) f300
Jambes;;Course;;Course de base;;f2700
Jambes;;Course;;Longue avec relances;;f2400 6x(v30 f90) f300
Jambes;;Course;;Six fois huit cents mètres;;f600 6x(v200 r120) f300
Jambes;;Course;;Allure de course, deux blocs;;f600 2x(a900 r180) f300
Jambes;;Course;;Côtes pour le traîneau;;f720 10x(v40 r90) f420;;En montée à l’effort, retour tranquille
Dos et jambes;;Ergomètres;;Rameur, allure mille mètres;;f480 5x(s240 r90) f240
Dos et bras;;Ergomètres;;Skieur, allure mille mètres;;f480 5x(s240 r90) f240
Corps entier;;Ergomètres;;Passer d’une machine à l’autre;;f300 6x(a180 r45) f240;;Change de machine à chaque passage
Jambes;;Course;;Réveil de course;;f900 4x(a60 r60) f300;;La veille ou l’avant-veille d’une course
Jambes;;Course;;Footing de récupération;;f1500
Jambes;;Course;;Trois fois dix minutes;;f600 3x(s600 r120) f300
Jambes;;Course;;Départ trop rapide, exprès;;f600 4x(v90 a240 r120) f300`, (n, c, sub) => ({ ...C(n, c, !/^f\d+$/.test(c), sub), ...(/Rameur/.test(n) ? { sup: 'rameur' } : /Skieur/.test(n) ? { sup: 'ski' } : {}) }))];

/* ---------- pilates et souplesse : « gestes ;; pause ;; tours » ---------- */
const MINUTES = { 'Dix minutes de reformer': 10, 'Reformer, quarante-cinq minutes': 45, 'Pilates en vingt minutes': 20, 'Pilates en quarante minutes': 40, 'Dos et ventre, une demi-heure': 30, 'Six minutes de ventre': 6, 'Hanches en dix minutes': 10, 'Jambes, une demi-heure': 30, 'Dos, vingt minutes': 20, 'Tout le corps, quinze minutes': 15, 'Tout le corps, trente minutes': 30, 'Trois minutes debout': 3, 'Cinq minutes au bureau': 5, 'Dix minutes pour dormir': 10 };
const fl_ = plus1 => (n, c, p, t) => { const T = (+(t || 1)) + (plus1 && !/^(Dix|Six|Réveil|Nage|Ventre, départ|Hanches stables|Avant une course)/.test(n) ? 1 : 0), f = k => FL(n, Array(T).fill(c).join(' '), k, +(p || 8)), m = MINUTES[n]; if (!m) return f(1); let a = .4, b = 3; for (let i = 0; i < 14; i++) { const k = (a + b) / 2; f(k).flow.reduce((x, y) => x + y.d, 0) > m * 60 ? b = k : a = k; } return f((a + b) / 2); };
etiq('pilates', [['Corps entier', 'Reformer'], ['Corps entier', 'Au sol'], ['Ventre', 'Au sol']]);
CARTE.pilates.push(...lignes(`
Corps entier;;Reformer;;Première fois sur le chariot;;r_pieds:90 r_pont:50 r_bras:50 r_gren:50 r_cercle:40 e_chat:40 r_sirene:35x2;;12
Corps entier;;Reformer;;Reformer, le classique;;r_pieds:120 r_cent:60 r_cercle:60 r_boite:60 r_eleph:60 r_etir:60 r_tire:60 r_sirene:45x2;;10
Corps entier;;Reformer;;Reformer, quarante-cinq minutes;;r_pieds:120 r_cent:60 r_cercle:60 r_gren:60 r_bras:60 r_boite:60 r_planche:40 r_etir:60 r_eleph:60 r_scoot:45x2 r_ecart:60 r_sirene:45x2;;10;;2
Corps entier;;Reformer;;Reformer sans pause;;r_pieds:90 r_cent:75 r_etir:60 r_planche:45 r_eleph:75 r_scoot:60x2 r_boite:60 r_tire:60;;4
Jambes;;Reformer;;Jambes sur ressorts;;r_pieds:120 r_gren:60 r_cercle:60 r_scoot:60x2 r_ecart:60 r_eleph:75 e_fente:40x2;;10
Jambes;;Reformer;;Intérieur des cuisses;;r_pieds:90 r_ecart:75 r_gren:75 r_cercle:60 r_pont:60 e_grenouille:60;;10
Jambes;;Reformer;;Jambes du coureur, reformer;;r_pieds:120 r_scoot:60x2 r_pont:75 r_eleph:60 e_mollet:40x2 e_fente:40x2;;10
Ventre;;Reformer;;Centre sur chariot;;r_pieds:60 r_cent:75 r_bras:60 r_boite:60 r_etir:75 r_planche:45 r_sirene:40x2;;10
Ventre;;Reformer;;Planches et élans;;r_pieds:60 r_planche:40 r_etir:60 r_planche:40 r_eleph:60 r_etir:60 r_planche:40 e_enfant:45;;15
Dos;;Reformer;;Dos long sur reformer;;r_pieds:75 r_pont:75 r_tire:60 r_genou:60 r_assis:60 e_chat:45 r_sirene:45x2;;10
Dos;;Reformer;;Épaules ouvertes;;r_pieds:60 r_bras:75 r_genou:60 r_tire:60 r_assis:60 e_fil:35x2 r_sirene:40x2;;10
Bras et épaules;;Reformer;;Bras aux sangles;;r_pieds:60 r_bras:75 r_tire:75 r_assis:75 r_genou:60 r_bras:60 r_planche:30;;12
Ventre;;Court;;Six minutes de ventre;;p_cent:45 p_ciseaux:45 insecte:45 gainage:40 p_roule:40;;10
Ventre;;Court;;Ventre, départ;;insecte:45 p_cent:30 pont:45 oiseauc:45 p_balle:30 e_torsion:30x2;;10
Ventre;;Au sol;;Le cent et ses amis;;p_cent:60 p_roule:45 p_ciseaux:45 vup:30 p_balle:30 gainage:45 e_cobra:35;;8;;2
Ventre;;Au sol;;Obliques;;p_ciseaux:45 cote:35x2 insecte:50 p_cotej:40x2 cote:30x2 e_cote:35x2;;8
Ventre;;Au sol;;Profond et lent;;insecte:75 oiseauc:75 gainage:45 pont:60 insecte:60 e_enfant:45;;12
Ventre;;Au sol;;Ventre de fer, tapis;;p_cent:60 vup:45 p_ciseaux:60 gainage:60 cote:45x2 grimpe:60 p_roule:60;;6;;2
Fessiers;;Au sol;;Fessiers au tapis;;pont:60 p_cotej:45x2 p_cercle:40x2 pont:60 superman:40 e_fess:40x2;;8
Fessiers;;Au sol;;Ponts en série;;pont:75 pont:60 p_cotej:40x2 pont:60 e_pigeon:40x2;;15
Fessiers;;Court;;Hanches stables;;p_cotej:45x2 pont:60 oiseauc:60 p_cercle:35x2;;8
Fessiers;;Au sol;;Bassin du coureur;;pont:60 p_cotej:45x2 fente:45x2 oiseauc:60 cote:30x2 e_fente:40x2;;8
Jambes;;Au sol;;Jambes sans matériel;;squatbas:60 fente:45x2 lats:60 pont:60 p_cercle:40x2 e_quad:30x2;;10
Jambes;;Au sol;;Équilibre et chevilles;;squatbas:60 fente:45x2 e_balance:30x2 lats:45 e_chev:30x2 e_mollet:30x2;;10
Jambes;;Au sol;;Jambes lentes;;squatbas:75 fente:60x2 squatbas:60 lats:75 pont:75 e_chien:45;;12;;2
Dos;;Au sol;;Dos solide;;e_chat:45 oiseauc:60 superman:40 p_nage:40 pont:60 e_enfant:45 e_torsion:30x2;;8
Dos;;Au sol;;Dos du bureau;;e_chat:60 e_fil:40x2 p_nage:35 superman:35 e_cobra:40 e_cote:35x2;;8
Dos;;Au sol;;Colonne mobile;;e_roule:45 e_chat:60 p_roule:45 p_balle:30 e_fil:40x2 e_torsion:40x2 e_enfant:45;;8
Dos;;Court;;Nage et superman;;p_nage:40 superman:40 oiseauc:50 p_nage:40 superman:40 e_enfant:45;;12
Dos;;Au sol;;Dos et ventre, une demi-heure;;e_chat:60 p_cent:50 oiseauc:60 p_ciseaux:50 superman:45 insecte:60 pont:60 gainage:45 e_torsion:35x2;;8;;2
Corps entier;;Au sol;;Réveil pilates;;e_roule:40 e_chat:45 pont:50 oiseauc:45 p_cent:35 e_cote:30x2;;8
Corps entier;;Au sol;;Pilates en vingt minutes;;p_cent:50 p_roule:45 p_cercle:35x2 p_ciseaux:45 pont:60 p_nage:40 cote:30x2 p_balle:30 e_cobra:35;;8;;2
Corps entier;;Au sol;;Pilates en quarante minutes;;e_chat:60 p_cent:60 p_roule:60 p_cercle:45x2 p_ciseaux:60 pont:75 p_cotej:45x2 p_nage:50 cote:40x2 gainage:50 fente:45x2 e_enfant:60;;10;;2
Corps entier;;Au sol;;Enchaîné sans pause;;p_cent:45 p_roule:40 p_balle:25 p_ciseaux:40 pont:45 p_nage:35 gainage:40 e_chien:30;;2;;2
Corps entier;;Au sol;;Force et tenue;;gainage:60 cote:45x2 pont:75 superman:50 squatbas:75 vup:40 grimpe:60;;10;;2
Corps entier;;Au sol;;Debout, sans tapis;;squatbas:60 lats:50 fente:40x2 e_balance:30x2 e_roule:45 e_cote:35x2;;8
Corps entier;;Récupération;;Pilates du lendemain;;e_chat:60 pont:50 insecte:45 e_fil:40x2 e_fess:45x2 e_enfant:60;;10
Corps entier;;Récupération;;Pilates du soir;;e_roule:45 e_chat:60 p_cercle:35x2 pont:50 e_torsion:45x2 e_enfant:60 e_allonge:60;;10
Corps entier;;Sportif;;Avant une course;;e_balance:30x2 squatbas:40 fente:30x2 pont:45 oiseauc:40 e_hanche:35;;6
Corps entier;;Sportif;;Après la muscu;;e_chat:50 p_cent:40 pont:50 p_nage:35 e_mur:35x2 e_fente:40x2 e_enfant:45;;8
Corps entier;;Sportif;;Pour les combattants;;gainage:50 cote:40x2 grimpe:45 p_roule:50 oiseauc:50 squatbas:60 e_pigeon:40x2;;8;;2
Bras et épaules;;Au sol;;Épaules stables;;gainage:45 oiseauc:50 grimpe:40 cote:35x2 e_cercle:40 e_fil:35x2;;10
Bras et épaules;;Au sol;;Haut du dos;;p_nage:45 superman:45 e_cercle:45 gainage:40 e_mur:40x2 e_epaule:30x2;;10
Ventre;;Sportif;;Tronc du porteur;;gainage:60 insecte:60 cote:45x2 oiseauc:60 pont:60 p_nage:45;;10;;2
Fessiers;;Reformer;;Fessiers sur ressorts;;r_pont:75 r_gren:60 r_cercle:60 r_scoot:60x2 r_pont:60 e_fess:40x2;;10
Corps entier;;Court;;Dix minutes de reformer;;r_pieds:75 r_cent:45 r_pont:50 r_etir:50 r_eleph:50 r_sirene:35x2;;8
Ventre;;Au sol;;Équilibres;;p_balle:40 vup:40 p_roule:50 cote:40x2 vup:40 p_ciseaux:50 e_cobra:40;;10`, fl_(1)));

etiq('etir', [['Souffle', 'Respiration'], ['Souffle', 'Respiration'], ['Corps entier', 'Réveil'], ['Corps entier', 'Récupération'], ['Corps entier', 'Avant de dormir']]);
CARTE.etir.push(...lignes(`
Hanches;;Souplesse;;Hanches en dix minutes;;e_hanche:40 e_fente:60x2 e_fess:60x2 e_squat:60 e_enfant:45;;8
Hanches;;Souplesse;;Hanches profondes;;e_hanche:40 e_fente:75x2 e_pigeon:75x2 e_grenouille:90 e_fess:60x2 e_torsion:45x2;;8
Hanches;;Souplesse;;Vers le squat profond;;e_chev:60x2 e_squat:60 e_grenouille:60 e_fente:50x2 e_squat:75;;8
Hanches;;Souplesse;;Pigeon et compagnie;;e_fess:60x2 e_pigeon:90x2 e_torsion:50x2 e_enfant:60;;8
Hanches;;Avant l’effort;;Hanches avant les jambes;;e_hanche:30 e_balance:30x2 e_squat:40 e_fente:25x2 lats:30;;5
Jambes;;Souplesse;;Arrière des cuisses;;e_isch:60x2 e_sangle:75x2 e_assis:75 e_chien:50;;8
Jambes;;Souplesse;;Toucher ses pieds;;e_roule:50 e_isch:60x2 e_chien:60 e_sangle:60x2 e_assis:90;;8
Jambes;;Souplesse;;Cuisses et mollets;;e_quad:50x2 e_isch:50x2 e_mollet:50x2 e_chev:40x2 e_squat:50;;8
Jambes;;Souplesse;;Jambes, une demi-heure;;e_balance:40x2 e_isch:75x2 e_sangle:90x2 e_quad:60x2 e_fente:75x2 e_mollet:60x2 e_assis:90 e_jambmur:120;;8
Jambes;;Récupération;;Après le footing;;e_mollet:40x2 e_isch:40x2 e_quad:40x2 e_fente:40x2;;6
Jambes;;Récupération;;Jambes lourdes;;e_jambmur:180 e_mollet:40x2 e_sangle:45x2 e_jambmur:120;;8
Jambes;;Récupération;;Après le vélo;;e_quad:45x2 e_fente:50x2 e_isch:40x2 e_cobra:40 e_mur:40x2;;6
Jambes;;Avant l’effort;;Avant de courir;;e_balance:30x2 e_hanche:30 e_chev:25x2 e_squat:30 e_fente:20x2;;5
Chevilles;;Souplesse;;Chevilles et mollets;;e_chev:60x2 e_mollet:60x2 e_squat:60 e_chev:45x2;;8
Dos;;Souplesse;;Dos en douceur;;e_chat:60 e_enfant:60 e_torsion:50x2 e_cobra:40 e_roule:45;;8
Dos;;Souplesse;;Dos, vingt minutes;;e_roule:60 e_chat:75 e_fil:60x2 e_cobra:50 e_enfant:75 e_torsion:75x2 e_cote:50x2 e_assis:75;;8
Dos;;Récupération;;Après une journée assise;;e_roule:45 e_mur:45x2 e_fente:50x2 e_chat:50 e_torsion:45x2;;8
Dos;;Récupération;;Après le port de charges;;e_enfant:75 e_chat:60 e_fess:50x2 e_torsion:60x2 e_jambmur:90;;8
Dos;;Récupération;;Après le soulevé de terre;;e_enfant:60 e_isch:45x2 e_fess:50x2 e_fente:45x2 e_torsion:50x2;;8
Dos;;Réveil;;Dérouler la colonne;;e_roule:45 e_chat:60 e_cote:35x2 e_enfant:40;;6
Épaules;;Souplesse;;Épaules libres;;e_cercle:45 e_mur:50x2 e_epaule:40x2 e_tri:45x2 e_fil:45x2;;8
Épaules;;Souplesse;;Poitrine ouverte;;e_cercle:40 e_mur:75x2 e_cobra:50 e_fil:50x2 e_enfant:60;;8
Épaules;;Souplesse;;Bras au-dessus de la tête;;e_cercle:45 e_tri:50x2 e_cote:50x2 e_chien:60 e_mur:50x2 e_enfant:60;;8
Épaules;;Récupération;;Après le développé couché;;e_mur:50x2 e_epaule:40x2 e_tri:40x2 e_cercle:40;;6
Épaules;;Récupération;;Après les tractions;;e_enfant:60 e_tri:40x2 e_cote:45x2 e_poignet:40x2;;6
Épaules;;Avant l’effort;;Épaules avant de pousser;;e_cercle:40 e_fil:25x2 e_mur:20x2 e_chien:30;;5
Nuque;;Récupération;;Nuque et trapèzes;;e_cou:60 e_epaule:35x2 e_cercle:40 e_cou:45 e_tailleur:45;;8
Nuque;;Récupération;;Cinq minutes au bureau;;e_cou:45 e_cercle:30 e_epaule:30x2 e_poignet:30x2 e_cote:30x2;;5
Avant-bras;;Récupération;;Poignets et avant-bras;;e_poignet:45x2 e_epaule:30x2 e_poignet:45x2 e_cercle:30;;6
Corps entier;;Souplesse;;Tout le corps, quinze minutes;;e_roule:40 e_fente:45x2 e_isch:45x2 e_fess:45x2 e_mur:45x2 e_torsion:45x2 e_enfant:45;;8
Corps entier;;Souplesse;;Tout le corps, trente minutes;;e_cou:40 e_cercle:40 e_mur:60x2 e_chat:60 e_fente:75x2 e_isch:75x2 e_pigeon:75x2 e_quad:50x2 e_mollet:50x2 e_torsion:60x2 e_enfant:75;;8
Corps entier;;Réveil;;Trois minutes debout;;e_cou:25 e_cercle:30 e_cote:25x2 e_roule:35;;4
Corps entier;;Réveil;;Salutation tranquille;;e_cercle:30 e_roule:35 e_chien:35 e_cobra:30 e_enfant:30;;4;;2
Corps entier;;Avant l’effort;;Échauffement général;;e_cercle:30 e_hanche:30 e_balance:25x2 e_squat:30 e_fente:20x2 e_chien:25;;4
Corps entier;;Récupération;;Jour de repos;;e_chat:60 e_enfant:60 e_fess:60x2 e_isch:50x2 e_mur:50x2 e_jambmur:120;;8
Corps entier;;Récupération;;Après un match;;e_mollet:40x2 e_quad:45x2 e_isch:45x2 e_fess:45x2 e_torsion:40x2 e_jambmur:90;;6
Corps entier;;Avant de dormir;;Dix minutes pour dormir;;e_enfant:75 e_torsion:60x2 e_jambmur:120 e_allonge:60;;8
Corps entier;;Avant de dormir;;Lâcher la journée;;e_roule:45 e_chat:50 e_assis:60 e_fess:50x2 e_jambmur:150 e_allonge:90;;8
Souffle;;Respiration;;Le carré, quatre minutes;;e_tailleur:20 @4-4-4-4*14;;0
Souffle;;Respiration;;Six souffles par minute;;e_tailleur:20 @5-0-5-0*36;;0
Souffle;;Respiration;;Long souffle;;e_tailleur:20 @4-0-6-0*30;;0
Souffle;;Respiration;;Quatre, sept, huit;;e_allonge:30 @4-7-8-0*8;;0
Souffle;;Respiration;;Deux minutes avant une épreuve;;@4-0-6-0*12;;0
Souffle;;Respiration;;Souffle et nuque;;e_cou:45 e_tailleur:20 @5-0-5-0*18;;4
Souffle;;Respiration;;S’endormir en soufflant;;e_allonge:45 @4-2-8-0*20;;0`, fl_(0)));

/* ---------- mixte : un bloc de force puis un circuit ou une course ---------- */
const mixL = t => lignes(t, (n, c, w) => { const id = WODS.find(x => x.n === w)?.id; if (!id) throw Error('WOD absent ' + w); return { ...S(n, c), wod: id }; });
CARTE.mix = mixL(`
Jambes;;Force et course;;Squat puis deux cents mètres;;sq 4x5 150;rdl 3x8 90;;Deux cent mètres
Jambes;;Force et course;;Terre puis kilomètre;;dl 4x4 180;lunge 3x10 75;;Le kilomètre
Jambes;;Force et course;;Cuisses et vent de face;;fsq 4x6 120;bulg 3x8 75;;Vent de face
Jambes;;Force et course;;Presse puis côtes;;press 4x8-10 90;calf 3x15 45;;Côte
Jambes;;Force et circuit;;Squat et balles;;sq 4x6 120;lcurl 3x10 60;;Balle au mur
Jambes;;Force et circuit;;Fentes et box;;bulg 4x8 75;ht 3x10 75;;Barre et box
Jambes;;Force et circuit;;Squat et sprint;;sq 5x3 150;;Squat et sprint
Jambes;;Force et ergo;;Jambes et vélo;;press 4x10 90;lext 3x12-15 45;;Vélo et balle
Jambes;;Force et ergo;;Terre et rameur;;dl 4x5 180;hyper 2x12 45;;Cinq cents mètres
Jambes;;Sans matériel;;Jambes à la maison, puis dehors;;bbulg 3x12 60;sbridge 3x12 45;;Tranquille mais long
Jambes;;Sans matériel;;Cuisses et escalier;;jsq 4x10 60;chaise 3x40s 45;;Les douze étages
Haut du corps;;Force et course;;Couché et course;;bp 4x6 120;row 3x8 90;;Sprint et retour
Haut du corps;;Force et course;;Tractions et tour du bâtiment;;pu 4x5-8 120;dip 3x8 90;;Tour du bâtiment
Haut du corps;;Force et course;;Épaules et course;;dbo 4x8 90;lat 3x15 45;;Tapis et sol
Haut du corps;;Force et circuit;;Couché et contrepoids;;bp 4x5 150;;Contrepoids
Haut du corps;;Force et circuit;;Militaire et feu;;ohp 4x5 150;cu 3x6-8 90;;Épaules en feu
Haut du corps;;Force et circuit;;Haltères et plancher;;dbp 4x8-10 90;csdb 3x10 75;;Plancher
Haut du corps;;Force et circuit;;Bras et bras de fer;;&curl 3x10 0;&tri 3x10 60;;Bras de fer
Haut du corps;;Force et ergo;;Dos et skieur;;tir 4x8-10 90;srow 3x10 75;;Skieur débutant
Haut du corps;;Force et ergo;;Tirer et ramer;;row 4x6-8 120;pu 3xmax 90;;Rame et marche
Haut du corps;;Force et ergo;;Pousser et échanger;;ibp 4x8 90;lat 3x15 45;;Échange
Haut du corps;;Sans matériel;;Pompes et couloir;;psh 4x10-15 60;pike 3x8 60;;Couloir
Haut du corps;;Sans matériel;;Barre et palier;;pu 4x5 90;dip 3x8 75;;Barre du palier
Haut du corps;;Sans matériel;;Tirage maison et minute;;door 4x12 45;cpsh 3x10 45;;Autour du lit
Corps entier;;Force et circuit;;Les bases, puis Cindy;;sq 3x5 150;bp 3x5 150;;Cindy
Corps entier;;Force et circuit;;Force et boucle courte;;dl 3x5 150;ohp 3x6 120;;Boucle courte
Corps entier;;Force et circuit;;Force et grand large;;fsq 3x5 150;bp 3x6 120;;Grand large
Corps entier;;Force et circuit;;Débuter le mélange;;goblet 3x10 75;ipsh 3x10 60;;Premier rack
Corps entier;;Force et circuit;;Haltères du début à la fin;;dbsq 3x10 75;flo 3x10 75;;Paire légère
Corps entier;;Force et circuit;;Haltères, niveau deux;;dbthr 4x8 90;csdb 3x10 75;;Balancier
Corps entier;;Force et circuit;;Kettlebell, deux temps;;tgu 4x1 60;kbgo 3x8 75;;Cloche d’alarme
Corps entier;;Force et circuit;;Kettlebell, départ;;kbdl 3x10 60;kbp 3x6 60;;Première cloche
Corps entier;;Force et circuit;;Épaulé et couple parfait;;power 5x2 120;fsq 3x3 120;;Couple parfait
Corps entier;;Force et circuit;;Lourd puis acier;;sq 4x3 180;pp 3x3 150;;Acier
Corps entier;;Force et course;;Lourd puis course lourde;;bp 3x4 150;pu 3x5 120;;Course lourde
Corps entier;;Force et course;;Trois grands, huit cents mètres;;sq 3x5 150;bp 3x5 150;;Huit cent mètres
Corps entier;;Force et course;;Sac et rue;;sandc 4x40s 60;towel 3x12 60;;Soute
Corps entier;;Force et course;;Force et plateforme;;dl 3x5 150;dip 3x8 90;;Plateforme
Corps entier;;Force et ergo;;Force et moteur diesel;;dl 3x3 180;;Moteur diesel
Corps entier;;Force et ergo;;Force et trois machines;;goblet 3x12 60;dbp 3x10 75;;Trois machines
Corps entier;;Force et ergo;;Poulies et cardio;;tir 3x10 75;mpress 3x10 75;;Poulie et cardio
Corps entier;;Force et ergo;;Machines et vélo à fond;;press 3x12 75;mrow 3x10 75;;Vélo à fond
Corps entier;;Sans matériel;;Chambre, puis double vingt;;psh 3x12 60;bsq 3x20 45;;Double vingt
Corps entier;;Sans matériel;;Tractions, fentes et marée;;pu 3x5 90;blunge 3x12 45;;Marée haute
Corps entier;;Sans matériel;;Douce et complète;;ipsh 3x8 60;bridge 3x15 45;;Petit matin
Corps entier;;Sans matériel;;Gainage et cinq fois dix;;plank 3x40s 40;side 2x25s 30;;Cinq fois dix
Corps entier;;Court;;Vingt-cinq minutes, salle;;&goblet 3x10 0;&drow 3x10 60;;Quatre minutes
Corps entier;;Court;;Vingt-cinq minutes, maison;;&psh 3x12 0;&blunge 3x12 45;;Cinq minutes montre en main
Ventre;;Court;;Ventre et burpees;;hollow 3x30s 40;leg 3x12 45;;Sept minutes de burpees
Ventre;;Force et course;;Tronc et pluie fine;;pall 3x12 45;suit 3x40s 45;;Pluie fine`);
for (const d in CARTE) CARTE[d].forEach(s => s.mus ||= 'Corps entier');
