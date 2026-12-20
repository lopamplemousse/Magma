// Magma, développée par Loïc REHEL. Tous droits réservés.
// WOD originaux en plus. Ligne : nom ; niveau ; format ; minutes ; tours ou intervalles (effort/repos x nombre) ; mouvements
const WX = {
'Sans matériel': `Réveil de section;1;amrap;10;;10 squats|6 pompes mains surélevées|20 jumping jacks
Palier un;1;ft;12;3;15 squats|10 relevés de buste|30 s de chaise contre le mur
Petit matin;1;emom;10;;Minutes impaires : 12 squats|Minutes paires : 8 pompes, genoux au sol si besoin
Autour du lit;1;amrap;12;;10 fentes|10 ponts fessiers|10 superman|20 s de gainage
Cinq fois dix;1;ft;15;5;10 squats|10 pompes mains surélevées|10 relevés de buste
Couloir;1;ft;14;4;20 m de marche de l’ours|10 squats|20 montées de genoux
Pause déjeuner;1;amrap;8;;8 fentes|8 pompes|30 s de montées de genoux sur place
Vingt, dix, rien;1;int;10;20/10x20;Alterne : squats, pompes, montées de genoux, gainage
Tranquille mais long;1;ft;25;5;200 m de course|15 squats|10 relevés de buste
Les douze étages;1;ft;15;;12 montées d’escalier|Après chaque montée, 5 pompes et 10 squats
Pluie fine;1;amrap;14;;200 m de course|10 fentes|10 relevés de buste
Trois couleurs;1;emom;15;;15 squats|10 pompes mains surélevées|30 s de gainage latéral
Deux par deux;1;ft;16;;2, 4, 6, 8, 10 puis 12 reps de :|Burpees sans pompe|Squats|Relevés de buste
Quart de nuit;2;amrap;16;;5 burpees|10 pompes|15 squats|20 montées de genoux
Plateforme;2;ft;20;4;400 m de course|20 pompes|30 squats
Sans un bruit;2;amrap;18;;12 pompes lentes|16 fentes|20 relevés de buste|30 s de gainage creux
Escalier sans fin;2;ft;22;;1 tour puis 2, 3, 4 et 5 tours de :|5 pompes|10 squats|5 relevés de jambes au sol
Marée haute;2;ft;25;5;300 m de course|15 burpees|20 fentes
Métronome;2;emom;20;;12 burpees|20 squats|15 pompes|40 s de gainage
Les cent;2;ft;18;;100 squats|80 montées de genoux|60 relevés de buste|40 pompes|20 burpees
Double vingt;2;int;16;40/20x16;Alterne : pompes, squats sautés, relevés de buste, montées de genoux
Barre du palier;2;amrap;15;;5 tractions|10 pompes|15 squats sautés
Grimpeur;2;ft;20;5;8 tractions|12 fentes sautées|16 relevés de jambes
Tour du bâtiment;2;ft;24;4;500 m de course|10 tractions|20 pompes
Mur porteur;2;emom;16;;45 s de chaise contre le mur|12 pompes en V inversé|15 burpees|30 s de gainage creux
Descente;2;ft;20;;25, 20, 15, 10 puis 5 reps de :|Squats sautés|Pompes|Relevés de buste
Orage;2;int;20;60/30x13;Alterne : burpees, course sur place, squats, pompes
Huit fois huit;2;ft;18;8;8 burpees|8 fentes sautées|8 pompes
Course contre soi;2;ft;28;;1 km de course|50 pompes|1 km de course|50 squats sautés
Les trois sommets;3;ft;35;3;1 km de course|30 burpees|30 pompes|30 squats sautés
Sans répit;3;amrap;25;;15 tractions|30 pompes|45 squats|400 m de course
Corde raide;3;ft;25;5;10 tractions|10 squats sur une jambe|10 pompes en équilibre
Fond de cale;3;emom;24;;15 burpees|12 tractions|20 pompes|50 s de gainage
Nuit polaire;3;ft;45;;2 km de course|100 burpees|2 km de course
Pyramide de feu;3;ft;30;;5, 10, 15, 20, 15, 10 puis 5 reps de :|Burpees|Squats sautés|Relevés de jambes
Équerre;3;amrap;18;;3 muscle-ups ou 9 tractions|12 squats sur une jambe|15 relevés de jambes à la barre
Six cents;3;ft;40;;200 squats|150 pompes|100 relevés de buste|100 fentes|50 tractions
Mille mètres;3;ft;32;4;1000 m de course|25 pompes|25 burpees
Verticale;3;ft;20;5;20 m de marche sur les mains ou 4 montées au mur|15 pompes|20 squats sautés
Dernier souffle;3;int;24;90/30x12;Alterne : course, burpees, tractions`,
'En salle': `Premier rack;1;ft;14;4;10 squats barre, 40 / 25 kg|8 tractions australiennes|200 m de rameur
Découverte du rameur;1;ft;15;3;400 m de rameur|12 squats gobelet, 12 / 8 kg|10 pompes mains surélevées
Balle au mur;1;amrap;10;;12 wall balls, 6 / 4 kg|10 montées sur box|8 relevés de buste
Trois barres;1;emom;12;;8 soulevés de terre, 50 / 35 kg|10 montées sur box|30 s de gainage
Vélo et balle;1;ft;16;4;12 calories de vélo à air|12 wall balls, 6 / 4 kg
Bonne posture;1;amrap;12;;10 soulevés de terre, 45 / 30 kg|10 développés haltères, 2 x 8 / 5 kg|20 fentes
Poulie et cardio;1;ft;18;3;15 tirages horizontaux à la poulie|15 presses à cuisses|500 m de rameur
Juste avant midi;1;amrap;14;;8 swings kettlebell, 16 / 12 kg|8 pompes|8 sauts sur box bas|150 m de skieur
Chariot;1;ft;15;4;20 m de traîneau poussé, léger|10 burpees|20 m de marche du fermier
Barre et box;2;ft;15;;21, 15 puis 9 reps de :|Soulevés de terre, 85 / 60 kg|Sauts sur box, 60 / 50 cm
Grand large;2;amrap;18;;15 calories de rameur|12 wall balls, 9 / 6 kg|9 tractions
Épaules en feu;2;ft;14;5;10 développés avec élan, 43 / 29 kg|10 relevés de jambes à la barre|30 doubles sauts
Le pont;2;ft;20;4;300 m de skieur|15 swings kettlebell, 24 / 16 kg|15 pompes
Salle des machines;2;ft;25;;60 calories de rameur|50 wall balls, 9 / 6 kg|40 sauts sur box|30 soulevés de terre, 70 / 47 kg|20 tractions
Couple parfait;2;ft;12;;15, 12, 9 puis 6 reps de :|Épaulés debout, 52 / 35 kg|Burpees par-dessus la barre
Deux minutes trente;2;int;18;150/30x6;12 thrusters, 35 / 25 kg|Puis max de calories de rameur
Squat et sprint;2;ft;20;5;8 squats barre, 70 / 47 kg|200 m de course
Poids lourd léger;2;emom;18;;5 soulevés de terre, 100 / 70 kg|10 tractions|12 calories de vélo à air
Boucle courte;2;amrap;12;;6 thrusters, 40 / 27 kg|6 tractions|6 burpees
Boucle longue;2;amrap;24;;500 m de rameur|20 fentes avec barre, 30 / 20 kg|15 relevés de jambes à la barre|10 épaulés debout, 45 / 30 kg
Anneaux;2;ft;18;4;10 dips|12 tirages aux anneaux|15 wall balls, 9 / 6 kg
Corde et barre;2;ft;16;4;40 doubles sauts|10 épaulés debout, 50 / 35 kg|10 pompes
Quatre coins;2;emom;20;;12 calories de skieur|15 wall balls, 9 / 6 kg|12 sauts sur box|10 burpees
Bras de fer;2;ft;18;;50 tractions|50 développés avec élan, 35 / 25 kg|50 relevés de buste|50 calories de rameur
Contrepoids;2;amrap;16;;8 développés couchés, 60 / 35 kg|10 rowings barre, 50 / 35 kg|12 squats sautés
Soute;2;ft;22;3;30 m de marche du fermier lourde|20 montées sur box avec sac|15 épaulés du sac|400 m de course
Arraché du soir;2;ft;14;5;7 arrachés debout, 40 / 27 kg|14 fentes|200 m de rameur
Moteur diesel;2;ft;40;;1000 m de rameur|50 wall balls|1000 m de skieur|50 sauts sur box|1000 m de course
Front et terre;3;ft;16;5;7 squats avant, 70 / 47 kg|7 soulevés de terre, 100 / 70 kg|7 tractions
Acier;3;ft;12;;15, 12 puis 9 reps de :|Thrusters, 52 / 35 kg|Tractions strictes
Haute mer;3;ft;35;5;500 m de rameur|20 wall balls, 9 / 6 kg|15 relevés de jambes à la barre|10 épaulés-jetés, 60 / 40 kg
Poutre maîtresse;3;amrap;18;;3 arrachés, 60 / 40 kg|6 dips aux anneaux|9 sauts sur box, 75 / 60 cm
Trente trente;3;ft;14;;30 épaulés-jetés, 60 / 40 kg|30 burpees par-dessus la barre|30 tractions
Barre chargée;3;emom;20;;3 épaulés complets, 80 / 55 kg|12 pompes en équilibre|15 calories de vélo à air|20 wall balls, 9 / 6 kg
Le dernier rack;3;ft;25;;50, 40, 30, 20 puis 10 reps de :|Doubles sauts|Wall balls, 9 / 6 kg|Après chaque palier, 5 soulevés de terre, 120 / 80 kg
Sprint lourd;3;int;15;60/60x8;5 soulevés de terre, 110 / 75 kg|Puis max de burpees
Colosse;3;ft;30;;1 tour par palier, barre de 50, 60, 70 puis 80 kg (35 à 55) :|10 épaulés debout|10 squats avant|10 développés avec élan|400 m de course
Triple élan;3;ft;20;3;12 muscle-ups ou 24 dips|400 m de course|21 arrachés debout, 43 / 29 kg
Salle comble;3;ft;45;;100 calories de rameur|80 wall balls|60 swings kettlebell, 24 / 16 kg|40 tractions|20 épaulés-jetés, 60 / 40 kg`,
'Haltères': `Paire légère;1;ft;12;4;10 squats gobelet, 10 / 6 kg|10 rowings haltères|10 relevés de buste
Deux haltères, dix minutes;1;amrap;10;;8 développés haltères, 2 x 8 / 5 kg|10 fentes|12 soulevés de terre haltères
Chambre d’hôtel;1;emom;12;;10 squats avec haltères|8 pompes|10 rowings haltères
Un bras à la fois;1;ft;15;3;10 arrachés haltère par bras, 10 / 6 kg|15 squats|10 pompes mains surélevées
Montée en charge;2;ft;16;;21, 15 puis 9 reps de :|Thrusters haltères, 2 x 15 / 10 kg|Burpees
Alternance;2;amrap;15;;10 arrachés haltère en alternant, 22 / 15 kg|15 relevés de buste|10 sauts sur box
Balancier;2;ft;18;5;12 soulevés de terre haltères, 2 x 22 / 15 kg|9 épaulés haltères|6 développés avec élan
Marche chargée;2;ft;20;4;40 m de marche du fermier, 2 x 22 / 15 kg|20 fentes avec haltères|200 m de course
Plancher;2;emom;16;;12 développés au sol haltères|12 rowings haltères|15 squats sautés|40 s de gainage
Paire lourde;2;ft;14;3;15 squats avec haltères, 2 x 20 / 12 kg|15 pompes sur haltères|400 m de course
Petits sauts;2;int;15;45/15x15;Alterne : burpees par-dessus l’haltère, squats gobelet, rowings haltères
Burpee double;3;ft;18;;50 burpees et arrachés deux haltères, 2 x 15 / 10 kg
Retour au sol;3;ft;20;5;10 épaulés-jetés haltères, 2 x 22 / 15 kg|10 burpees par-dessus les haltères|10 tractions
Poids plume lourd;3;amrap;20;;12 thrusters haltères, 2 x 22 / 15 kg|12 tractions|24 fentes avec haltères
Cent bras;3;ft;16;;100 arrachés haltère en alternant, 22 / 15 kg|5 burpees au début de chaque minute
Long transport;3;ft;35;4;800 m de course|30 m de fentes avec haltères|20 développés haltères, 2 x 20 / 12 kg`,
'Kettlebell': `Première cloche;1;amrap;10;;10 swings kettlebell, 16 / 8 kg|8 squats gobelet|6 pompes mains surélevées
Balance;1;emom;10;;15 swings kettlebell, 16 / 12 kg|10 rowings kettlebell
Cloche et chaise;1;ft;14;4;12 soulevés de terre kettlebell|12 squats gobelet|30 s de chaise contre le mur
Dix puis repos;1;int;12;30/30x12;Alterne : swings kettlebell, squats gobelet, gainage
Cent cinquante;2;ft;15;;150 swings kettlebell, 24 / 16 kg|À chaque pause, 10 pompes
Cloche d’alarme;2;amrap;16;;12 swings kettlebell, 24 / 16 kg|10 squats gobelet|8 développés kettlebell|200 m de course
Passage de main;2;ft;18;5;8 épaulés kettlebell par bras|8 fentes par jambe|12 relevés de buste
Grande roue;2;emom;20;;2 relevés turcs|15 swings kettlebell, 24 / 16 kg|10 burpees|40 s de gainage
Double cloche;2;ft;20;;20, 16, 12, 8 puis 4 reps de :|Squats kettlebell tenue devant|Swings kettlebell, 24 / 16 kg|Pompes
Arraché de cloche;3;int;15;60/30x10;Arrachés kettlebell, 24 / 16 kg, change de main à chaque minute
Trois cents;3;ft;25;;300 swings kettlebell, 24 / 16 kg|400 m de course toutes les 100 reps
Clocher;3;ft;24;4;10 thrusters kettlebell par bras, 24 / 16 kg|20 swings kettlebell, 32 / 24 kg|10 tractions|400 m de course`,
'Course et machines': `Tapis et sol;1;ft;18;4;300 m de course|10 squats|10 pompes mains surélevées
Deux cent mètres;1;ft;12;6;200 m de course|8 squats
Rame et marche;1;ft;20;4;400 m de rameur|20 fentes|1 min de marche
Skieur débutant;1;emom;12;;10 calories de skieur|12 squats|30 s de gainage
Vent de face;2;ft;22;4;600 m de course|15 pompes|15 relevés de buste
Trois machines;2;ft;20;3;20 calories de rameur|20 calories de skieur|20 calories de vélo à air
Vélo à fond;2;int;16;30/60x10;Vélo à air, le plus fort possible à chaque passage
Échange;2;amrap;20;;250 m de rameur|250 m de skieur|10 burpees
Huit cent mètres;2;ft;26;4;800 m de course|20 swings kettlebell, 24 / 16 kg
Triathlon de salle;2;ft;35;;1500 m de rameur|60 calories de vélo à air|2 km de course
Sprint et retour;2;ft;18;8;100 m de course rapide|5 burpees|10 squats sautés
Rameur en échelle;2;ft;24;;250, 500, 750, 500 puis 250 m de rameur|10 burpees entre chaque
Côte;2;ft;20;8;150 m de course en montée|Redescends en marchant|10 pompes
Course lourde;3;ft;32;5;600 m de course|12 soulevés de terre, 90 / 60 kg|12 tractions
Moteur à trois temps;3;ft;38;3;1000 m de rameur|50 calories de vélo à air|800 m de course
Cinq bornes coupées;3;ft;45;5;1 km de course|20 burpees
Souffle long;3;amrap;40;;500 m de skieur|500 m de rameur|500 m de course|20 wall balls, 9 / 6 kg
Cent calories;3;ft;14;;100 calories de vélo à air|5 thrusters, 43 / 29 kg, toutes les 2 minutes`,
'Express': `Quatre minutes;1;int;4;20/10x8;Squats
Cinq minutes montre en main;1;amrap;5;;5 pompes mains surélevées|10 squats
Sept minutes de burpees;2;max;7;;Max de burpees en 7 min|Touche une cible au-dessus de ta tête à chaque saut|Score : total des reps
Quatre minutes, pompes;2;int;4;20/10x8;Pompes
Trois fois trois;2;int;11;180/60x3;10 swings kettlebell, 24 / 16 kg|10 burpees
Minute folle;2;emom;8;;10 thrusters, 30 / 20 kg|12 burpees
Le kilomètre;2;ft;8;;1 km de course le plus vite possible
Cinq cents mètres;2;ft;4;;500 m de rameur le plus vite possible
Gainage total;2;max;10;;Tiens la planche le plus longtemps possible|Score : secondes
Tractions au chrono;3;max;5;;Max de tractions en 5 min|Score : total des reps
Éclair;3;ft;6;;15, 12 puis 9 reps de :|Burpees par-dessus la barre|Thrusters, 43 / 29 kg`,
};
for (const [g, t] of Object.entries(WX)) for (const l of t.split('\n')) { const [n, niv, ty, m, r, txt] = l.split(';'), L = txt.split('|'), o = { own: 1 }, iv = r.match(/^(\d+)\/(\d+)x(\d+)$/);
  if (ty === 'amrap') L.unshift(`Max de tours en ${m} min :`); else if (ty === 'emom') L.unshift('En boucle, une minute chacun :'); else if (iv) { o.iv = [+iv[1], +iv[2], +iv[3], 'Effort']; o.u = 'reps'; L.unshift(`${iv[3]} fois ${mn(+iv[1])} d’effort, ${mn(+iv[2])} de repos :`); L.push('Score : total des reps'); } else if (r) { o.r = +r; L.unshift(`${r} tours de :`); }
  if (ty === 'max') o.u = /secondes/.test(txt) ? 's' : 'reps';
  const w = w_(n, g, +niv, ty, +m, L.join('|'), g === 'Sans matériel' || /^(Quatre minutes|Cinq minutes|Sept minutes|Le kilomètre|Gainage total|Tractions au chrono|Deux cent|Sprint et retour|Côte|Cinq bornes|Vent de face|Tapis et sol)/.test(n) ? 'b' : 's', o); if (WODI[w.id]) throw Error('WOD en double ' + w.id); WODS.push(w); WODI[w.id] = w; }
/* tri des WOD : muscles et durée, lus dans le texte */
const WMUS = [['Haut du corps', /traction|pompe|dips|développé|rowing|tirage|muscle-up|équilibre|mur$|anneaux|skieur|wall ball|thruster|jeté|arraché|élan/i], ['Jambes', /squat|fente|box|chaise|soulevé|swing|thruster|wall ball|traîneau|épaulé|arraché|presse|escalier|saut/i], ['Ventre', /buste|gainage|planche|jambes à la barre|jambes au sol|relevés de jambes|coudes/i], ['Souffle', /course|rameur|skieur|vélo|burpee|doubles sauts|jacks|genoux/i]];
const wodMus = w => { if (w.mus) return w.mus; const t = w.txt.filter(x => !/^(Max de tours|Score|En boucle|Alterne$)/.test(x)), n = Object.fromEntries(WMUS.map(([k, r]) => [k, t.join(' ').split(/\||,| ou /).filter(x => r.test(x)).length])), h = n['Haut du corps'], j = n.Jambes, c = n.Souffle, v = n.Ventre; return w.mus = c > h + j ? 'Souffle' : h && j ? h >= 2 * j ? 'Haut du corps' : j >= 2 * h ? 'Jambes' : 'Corps entier' : h ? 'Haut du corps' : j ? 'Jambes' : c >= v ? 'Souffle' : 'Ventre'; };
const TRANCHES = [[12, 'Moins de 12 min'], [20, '12 à 20 min'], [30, '20 à 30 min'], [45, '30 à 45 min'], [1e3, 'Plus de 45 min']], TR_C = [[6, 'Moins de 6 min'], [10, '6 à 10 min'], [15, '10 à 15 min'], [25, '15 à 25 min'], [1e3, 'Plus de 25 min']], tranche = (m, d) => (d === 'etir' || d === 'pilates' ? TR_C : TRANCHES).find(x => m < x[0])[1];
