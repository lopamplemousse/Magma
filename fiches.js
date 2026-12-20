// Magma, développée par Loïc REHEL. Tous droits réservés.
// Fiches des mouvements : position de départ | mouvement | conseils ; séparés | erreur fréquente.
const TXT = {};
for (const l of `squat|Debout, pieds à largeur d’épaules, pointes un peu ouvertes, ventre serré.|Descends en poussant les hanches vers l’arrière et les genoux dans l’axe des pieds, jusqu’à ce que les cuisses soient au moins à l’horizontale. Remonte en poussant dans tout le pied.|Inspire et bloque l’air avant de descendre, souffle en haut ; Regarde droit devant, à deux mètres au sol|Les genoux qui rentrent ou les talons qui décollent : allège et ouvre un peu plus les pieds.
caisse|Debout devant une caisse solide, barre sur le haut du dos.|Recule les hanches et assieds-toi sans te laisser tomber. Marque un temps, puis remonte d’un bloc.|Garde le dos tendu en touchant la caisse ; Choisis une hauteur où tes cuisses sont à l’horizontale|Rebondir sur la caisse : c’est le bas du dos qui encaisse.
hack|Dos collé au dossier, pieds au milieu du plateau, épaules sous les appuis.|Descends lentement jusqu’à ce que les cuisses passent l’horizontale, puis pousse sans verrouiller les genoux.|Le bas du dos reste collé ; Pieds plus hauts : plus de fessiers, plus bas : plus de cuisses|Descendre trop vite et rebondir en bas.
presse|Assis, dos et bassin plaqués, pieds à largeur de hanches au milieu du plateau.|Déverrouille, descends le plateau vers la poitrine sans que le bassin décolle, puis pousse.|Garde les mains sur les poignées ; Ne tends jamais les genoux à fond|Le bas du dos qui s’enroule en bas : descends un peu moins.
fente|Debout, un pied loin devant l’autre, buste droit.|Descends à la verticale jusqu’à ce que le genou arrière frôle le sol, puis pousse dans le pied avant.|Garde 70 % du poids sur la jambe avant ; Fais toutes les reps d’un côté ou alterne|Un pas trop court qui écrase le genou avant.
bulg|Pied arrière posé sur un banc, pied avant à un grand pas.|Descends à la verticale jusqu’à l’horizontale de la cuisse avant, puis remonte sans pousser avec la jambe arrière.|Penche un peu le buste pour sentir les fessiers ; Tiens-toi à un support pour apprendre|Se placer trop près du banc.
marche|Face à un banc ou une caisse solide, un pied entier posé dessus.|Monte en poussant dans le pied du haut, redescends lentement.|Choisis une hauteur où le genou reste à 90 degrés ou plus ouvert|S’élancer avec la jambe du bas.
lats|Debout, pieds joints.|Fais un grand pas de côté, plie cette jambe et garde l’autre tendue. Pousse pour revenir.|Recule les hanches comme pour t’asseoir|Le genou plié qui part vers l’intérieur.
pas|Élastique autour des genoux ou des chevilles, genoux un peu pliés.|Fais des petits pas sur le côté sans relâcher l’élastique.|Garde les pieds parallèles et le buste immobile|Se balancer d’un côté à l’autre.
pistol|Debout sur une jambe, l’autre tendue devant, bras devant pour l’équilibre.|Descends en contrôlant, remonte sans élan.|Commence en t’asseyant sur un banc, puis baisse la hauteur|Le talon qui décolle : surélève-le avec un petit disque.
saut|Debout, pieds à largeur d’épaules.|Descends en demi-squat et saute le plus haut possible. Amortis et enchaîne.|Réception silencieuse, genoux souples|Atterrir jambes tendues.
chaise|Dos contre un mur, genoux à 90 degrés.|Tiens la position en respirant.|Pousse le bas du dos contre le mur|Poser les mains sur les cuisses.
lext|Assis, genoux dans l’axe de la machine, rouleau sur le bas des tibias.|Tends les jambes, tiens une seconde, redescends en trois secondes.|Règle le dossier pour que le creux du genou touche l’assise|Lancer la charge avec un coup de reins.
machas|Assis, dos contre le dossier, coussins contre les genoux.|Resserre ou ouvre les jambes lentement, sur toute l’amplitude confortable.|Reste immobile du buste|Laisser les charges claquer.
machab|Assis, dos contre le dossier, coussins à l’extérieur des genoux.|Ouvre les jambes, tiens une seconde, reviens lentement.|Penche un peu le buste pour viser le haut des fessiers|Donner des à-coups.
lcurl|Allongé ou assis, genoux dans l’axe de la machine, rouleau au-dessus des talons.|Plie les genoux, serre une seconde, reviens en trois secondes.|Garde les hanches collées|Creuser le dos pour finir la rep.
nord|À genoux sur un tapis, chevilles bloquées.|Penche-toi vers l’avant le plus lentement possible, corps droit des genoux à la tête. Rattrape-toi avec les mains et repousse.|Très exigeant : commence par 3 à 5 reps ; Pose un élastique d’aide si besoin|Casser aux hanches.
glisse|Allongé sur le dos, hanches hautes, talons sur une serviette ou un sol qui glisse.|Éloigne les talons en gardant les hanches hautes, puis ramène-les.|Commence par la descente seule|Laisser tomber le bassin.
mollet|Debout, avant du pied sur une marche, talon dans le vide.|Descends le talon, marque un temps en bas, monte le plus haut possible.|Deux secondes en haut, deux secondes en bas|Rebondir avec de petites amplitudes.
mollassis|Assis, avant du pied sur la cale, charge sur les cuisses.|Descends les talons, puis monte sur la pointe.|Genou plié, le mollet profond travaille davantage|Aller trop vite.
tibia|Dos contre un mur, pieds à un pas devant.|Remonte les pointes vers les tibias, redescends lentement.|Très utile aux coureurs, deux séries de 20|Plier les genoux.
cabk|Face à la poulie, sangle à la cheville.|Tends la jambe vers l’arrière en serrant la fesse, reviens lentement.|Garde le bassin immobile|Cambrer le dos pour monter plus haut.
terre|Barre au-dessus du milieu du pied, tibias presque au contact, dos plat, bras tendus.|Pousse le sol avec les jambes, garde la barre collée au corps, termine debout fessiers serrés.|Prends une grande inspiration avant chaque rep ; Serre les aisselles comme pour écraser une orange|Le dos qui s’arrondit : baisse la charge et remonte un peu les hanches.
roumain|Debout, charge contre les cuisses, genoux à peine pliés.|Recule les hanches en gardant le dos plat et la charge contre les jambes. Arrête quand l’arrière des cuisses tire, puis remonte.|La charge descend rarement plus bas que le milieu du tibia|Chercher le sol en arrondissant le dos.
deficit|Debout sur une petite marche de 3 à 8 cm, barre au sol.|Comme le soulevé de terre, avec plus d’amplitude au départ.|Baisse la charge de 10 à 20 %|Le faire sans maîtriser la version normale.
partiel|Barre posée sur des supports à hauteur de genoux.|Tends les hanches jusqu’à être debout, repose sans rebond.|Permet de lourdes charges : garde le dos plat|Se pencher en arrière en haut.
uneJ|Debout sur une jambe, genou souple.|Penche le buste en tendant l’autre jambe derrière, comme une balance, puis remonte.|Garde les hanches face au sol ; Touche un mur du doigt si tu perds l’équilibre|Ouvrir la hanche vers l’extérieur.
gm|Barre sur le haut du dos, genoux souples.|Recule les hanches et penche le buste, dos plat, puis remonte.|Commence très léger|Descendre plus bas que ta souplesse.
ht|Haut du dos sur un banc, charge sur le pli des hanches avec une protection.|Monte le bassin jusqu’à aligner genoux, hanches et épaules, serre une seconde.|Menton rentré, tibias verticaux en haut|Cambrer au lieu de serrer les fessiers.
pont|Allongé sur le dos, talons près des fesses.|Monte le bassin en serrant les fessiers, tiens, redescends sans te poser.|Pousse dans les talons|Pousser avec le bas du dos.
pont1|Allongé sur le dos, un pied au sol, l’autre jambe en l’air.|Monte le bassin droit, redescends lentement.|Garde les deux hanches à la même hauteur|Laisser une hanche tomber.
swing|Debout, kettlebell à un pas devant toi.|Envoie-la entre les jambes en reculant les hanches, puis tends les hanches d’un coup : elle monte seule jusqu’aux épaules.|Les bras ne tirent pas, ils accompagnent ; Souffle fort en haut|En faire un squat avec les bras.
couche|Allongé, yeux sous la barre, omoplates serrées, pieds au sol.|Descends la charge vers le bas de la poitrine, coudes à 45 degrés environ, puis pousse.|Garde les fesses sur le banc ; Fais-toi assurer ou mets les sécurités quand c’est lourd|Ouvrir les coudes à 90 degrés : les épaules souffrent.
incline|Banc à 30 degrés, omoplates serrées.|Descends vers le haut de la poitrine, pousse à la verticale.|Plus le banc est haut, plus les épaules travaillent|Un banc trop relevé.
decline|Jambes bloquées, buste plus bas que les hanches.|Descends vers le bas de la poitrine, pousse.|Fais-toi donner la barre|Se relever trop vite : la tête peut tourner.
solpress|Allongé au sol, genoux pliés, coudes à 45 degrés.|Descends jusqu’à ce que les coudes touchent le sol, marque un temps, pousse.|Très doux pour les épaules|Laisser tomber les coudes.
machpec|Assis, dos collé, poignées à hauteur de poitrine.|Pousse ou rapproche les bras devant toi, reviens lentement jusqu’à l’étirement.|Garde les épaules basses|Décoller le dos pour finir.
ecarte|Debout entre les poulies, un pied devant.|Rapproche les mains devant toi en arc de cercle, coudes un peu pliés.|Pense à serrer un gros arbre|Plier les bras et pousser.
ecouche|Allongé sur un banc, haltères au-dessus de la poitrine.|Ouvre les bras en arc de cercle jusqu’à l’étirement, puis referme.|Coudes un peu pliés, angle fixe|Descendre trop bas ou trop lourd.
dips|En appui sur les barres, bras tendus, épaules basses.|Descends jusqu’à ce que les coudes soient à 90 degrés, remonte sans élan.|Penche-toi pour la poitrine, reste droit pour les triceps|S’enfoncer entre les épaules.
dipb|Mains sur un banc derrière toi, jambes devant.|Descends les fesses près du banc, coudes vers l’arrière, puis remonte.|Plie les genoux pour rendre plus facile|S’éloigner du banc : l’épaule tire.
pompe|Mains un peu plus larges que les épaules, corps droit de la tête aux talons.|Descends jusqu’à frôler le sol, coudes à 45 degrés, remonte d’un bloc.|Serre le ventre et les fesses ; Trop dur ? mains sur un banc|Le bassin qui tombe ou qui monte.
pompeh|Mains sur un banc, une table ou une marche, corps droit.|Descends la poitrine vers l’appui, remonte.|Baisse la hauteur de l’appui quand tu progresses|Casser aux hanches.
pompeb|Pieds sur un banc, mains au sol.|Descends la tête et la poitrine ensemble, remonte.|Garde le ventre serré|Laisser le dos se creuser.
apompe|Mains très écartées.|Descends vers une main pendant que l’autre bras se tend, remonte, change de côté.|Étape vers les pompes à une main|Tourner le bassin.
pike|Mains et pieds au sol, hanches très hautes.|Descends le sommet du crâne vers le sol, devant les mains, puis pousse.|Pieds surélevés pour rendre plus dur|Revenir en pompes classiques.
atr|En équilibre sur les mains, talons contre le mur.|Descends jusqu’à ce que la tête touche un coussin, puis pousse.|À faire seulement si tu tiens 30 secondes en équilibre|Tomber sur la tête : contrôle toujours la descente.
militaire|Debout ou assis, charge à hauteur des épaules, ventre et fesses serrés.|Pousse au-dessus de la tête jusqu’à tendre les bras, redescends aux épaules.|Rentre le menton pour laisser passer la barre|Cambrer le dos pour pousser plus lourd.
milit|Kettlebell contre l’épaule, poignet droit, ventre serré.|Pousse au-dessus de la tête, biceps près de l’oreille, redescends lentement.|Serre la fesse du même côté|Plier le poignet en arrière.
pushp|Barre sur les épaules, debout.|Plie légèrement les genoux, puis pousse fort avec les jambes et finis avec les bras.|Le talon reste au sol pendant la flexion|Descendre trop bas et en avant.
lateral|Debout, bras le long du corps, coudes souples.|Monte les bras sur les côtés jusqu’à l’horizontale, redescends en deux secondes.|Pense à éloigner les mains, pas à les monter|Hausser les épaules et balancer.
frontal|Debout, charges devant les cuisses.|Monte un bras ou les deux jusqu’à hauteur des yeux, redescends lentement.|Léger et propre|Prendre de l’élan avec le dos.
oiseau|Buste penché presque à l’horizontale, dos plat.|Ouvre les bras sur les côtés, petits doigts vers le haut, reviens lentement.|Charge légère, 12 à 20 reps|Tirer avec le dos.
menton|Debout, prise un peu plus large que les épaules.|Monte les coudes jusqu’à hauteur d’épaules, pas plus.|Arrête si ça pince dans l’épaule|Prise serrée et coudes trop hauts.
shrug|Debout, charges lourdes, bras tendus.|Monte les épaules vers les oreilles, tiens une seconde.|Droit de haut en bas|Rouler les épaules.
facep|Debout face à la poulie ou à l’élastique, à hauteur du visage.|Tire vers le front en écartant les mains, coudes hauts.|Excellent pour la posture, 12 à 20 reps|Tirer vers la poitrine.
coin|Barre calée dans un coin, l’extrémité à l’épaule.|Pousse vers l’avant et le haut, redescends à l’épaule.|Doux pour les épaules sensibles|Tourner le buste.
rowing|Buste penché, dos plat, genoux souples, bras tendus.|Tire la charge vers le nombril, coudes près du corps, redescends en contrôlant.|Serre les omoplates en haut|Se redresser un peu plus à chaque rep.
rowsol|Buste presque à l’horizontale, barre au sol.|Tire vers le bas de la poitrine, repose au sol à chaque rep.|Chaque rep repart de zéro|Donner un coup de hanches.
row1|Une main et un genou sur un banc, dos plat.|Tire l’haltère vers la hanche, descends jusqu’à étirer le dos.|Tire avec le coude, pas avec la main|Tourner le buste.
rowappui|Poitrine sur un banc incliné, bras tendus.|Tire les coudes vers l’arrière, serre, redescends.|Le bas du dos se repose : idéal quand il est fatigué|Décoller la poitrine.
rowassis|Assis, dos droit, genoux un peu pliés.|Tire vers le ventre en serrant les omoplates, laisse les bras revenir.|Garde le buste presque immobile|Se balancer.
rowinv|Sous une barre ou des anneaux, corps droit, talons au sol.|Tire la poitrine vers la barre, redescends bras tendus.|Plus tu es droit, plus c’est facile|Laisser tomber les hanches.
traction|Suspendu, mains un peu plus larges que les épaules, bras tendus.|Baisse d’abord les épaules, puis tire les coudes vers les côtes jusqu’au menton au-dessus de la barre.|Serre le ventre pour ne pas te balancer|Faire des demi-reps.
supin|Suspendu, paumes vers toi, mains à largeur d’épaules.|Tire jusqu’au menton au-dessus de la barre, redescends bras tendus.|Un peu plus facile que la prise classique|S’arrêter à mi-descente.
tirage|Assis, cuisses calées, bras tendus.|Tire la barre vers le haut de la poitrine en baissant les épaules, remonte lentement.|Penche-toi très peu|Tirer derrière la nuque.
pullo|Debout face à la poulie haute, bras presque tendus.|Amène la barre vers les cuisses sans plier les coudes.|Pense à pousser la barre vers le bas avec les aisselles|En faire une extension de triceps.
pulloc|Allongé, haltère au-dessus de la poitrine.|Descends-le derrière la tête, bras presque tendus, puis reviens.|Arrête avant que le dos se creuse|Aller trop loin et trop lourd.
suspend|Suspendu à la barre, bras tendus.|Tiens en gardant les épaules actives et en respirant.|Arrête avant de lâcher|Se laisser pendre dans les épaules.
scap|Suspendu, bras tendus.|Baisse les épaules sans plier les coudes, le corps monte de quelques centimètres.|La base de toutes les tractions|Plier les bras.
mu|Suspendu, prise fausse aux anneaux ou large à la barre.|Tire haut, passe les coudes au-dessus, finis en poussant.|Sache faire 8 tractions et 10 dips avant|Monter un bras après l’autre.
corde|Debout, mains hautes sur la corde.|Bloque la corde avec les pieds, tends les jambes, remonte les mains.|Redescends en contrôlant, sans glisser|Tout faire avec les bras.
curl|Debout, coudes près du corps.|Plie les bras sans bouger les coudes, redescends en trois secondes.|Serre les fesses pour ne pas balancer|S’aider avec le dos.
curlinc|Assis sur un banc incliné, bras dans le vide.|Plie les bras sans avancer les coudes.|Étirement fort en bas : prends léger|Avancer les épaules.
pupitre|Bras posés sur le pupitre, aisselles calées.|Plie les bras, redescends presque tendu.|Ne tends pas d’un coup en bas|Décoller les coudes.
conc|Assis, coude contre l’intérieur de la cuisse.|Plie le bras, serre une seconde, redescends.|Un bras à la fois, tempo lent|Bouger l’épaule.
poignet|Assis, avant-bras sur les cuisses, poignets dans le vide.|Enroule les poignets vers le haut, redescends lentement.|Reps longues, 15 à 25|Aller trop lourd.
tripou|Debout face à la poulie haute, coudes collés au corps.|Tends les bras vers le bas, remonte jusqu’à l’angle droit.|Seuls les avant-bras bougent|Se pencher pour pousser avec le poids du corps.
trihaut|Charge au-dessus de la tête, coudes vers le plafond.|Descends derrière la tête, puis tends les bras.|Serre le ventre pour ne pas cambrer|Ouvrir les coudes.
front|Allongé, bras tendus au-dessus du front.|Plie les coudes pour descendre vers le front ou juste derrière, puis tends.|Barre EZ plus douce pour les poignets|Ouvrir les coudes.
kick|Buste penché, bras collé au corps, coude à 90 degrés.|Tends le bras vers l’arrière, tiens une seconde.|Léger et lent|Balancer le coude.
crunch|Allongé, genoux pliés, mains près des tempes.|Enroule le haut du dos vers le bassin en soufflant, redescends lentement.|Regarde le plafond|Tirer sur la nuque.
crunchp|À genoux face à la poulie, corde près de la tête.|Enroule le buste vers les genoux en soufflant.|Les hanches ne bougent pas|S’asseoir sur les talons.
releve|Suspendu ou allongé, jambes tendues.|Monte les jambes jusqu’à l’horizontale, redescends sans balancer.|Enroule le bassin en haut|Prendre de l’élan.
genoux|Suspendu, bras tendus.|Monte les genoux vers la poitrine, redescends lentement.|Enroule le bassin pour finir|Se balancer.
pieds|Suspendu, épaules actives.|Monte les pieds jusqu’à toucher la barre, redescends en contrôlant.|Genoux pliés pour commencer|Lâcher la descente.
gainage|Sur les avant-bras, corps droit.|Tiens en serrant le ventre et les fesses, respire.|Pousse le sol avec les avant-bras|Creuser le bas du dos.
cote|Sur un avant-bras, corps droit, pieds l’un sur l’autre.|Garde les hanches hautes et respire.|Genoux au sol pour commencer|Laisser les hanches descendre.
copen|Sur un avant-bras, jambe du haut posée sur un banc.|Monte l’autre jambe et tiens.|Commence genou sur le banc plutôt que cheville|Forcer sur une douleur à l’aine.
creux|Allongé, bas du dos collé au sol.|Décolle les épaules et les jambes, bras derrière la tête, et tiens.|Plie les genoux si le dos décolle|Laisser le dos se creuser.
roue|À genoux, mains sur la roue.|Roule vers l’avant en gardant le ventre serré, reviens.|Roule vers un mur pour limiter l’amplitude|Laisser le bassin tomber.
insecte|Sur le dos, bras vers le plafond, genoux à 90 degrés.|Tends un bras et la jambe opposée, reviens, change.|Garde le bas du dos collé au sol|Aller vite.
oiseauc|À quatre pattes, dos plat.|Tends un bras et la jambe opposée, tiens deux secondes, change.|Pose un objet sur le dos : il ne doit pas tomber|Ouvrir les hanches.
ours|Mains et pieds au sol, genoux à quelques centimètres du sol.|Avance main et pied opposés ensemble, petits pas.|Dos plat comme une table|Monter les fesses.
velo_|Allongé, mains près des tempes, jambes décollées.|Rapproche un coude du genou opposé pendant que l’autre jambe se tend.|Lent : deux secondes par côté|Tirer sur la tête.
vup|Allongé, bras derrière la tête.|Monte en même temps le buste et les jambes, touche tes tibias, redescends.|Genoux pliés pour commencer|S’écraser au sol.
russe|Assis, buste penché en arrière, pieds au sol ou décollés.|Tourne les épaules d’un côté puis de l’autre avec la charge.|Suis la charge du regard|Bouger seulement les bras.
superman|À plat ventre, bras devant.|Décolle bras, poitrine et jambes, tiens deux secondes.|Serre les fessiers, regarde le sol|Casser la nuque en arrière.
grimpe|En position de pompe.|Ramène un genou puis l’autre vers la poitrine, en rythme.|Épaules au-dessus des mains|Rebondir avec les fesses.
lombaire|Hanches sur le coussin, chevilles calées.|Descends dos plat, remonte jusqu’à l’alignement.|Ne monte pas plus haut que la ligne droite|Se cambrer en haut.
equerre|En appui sur les mains, bras tendus.|Décolle les jambes tendues devant toi et tiens.|Un genou plié pour commencer|Monter les épaules vers les oreilles.
antirot|Debout de profil à la poulie, poignée contre la poitrine.|Tends les bras devant toi et résiste à la rotation, reviens.|Respire pendant l’effort|Tourner les hanches.
rota|Debout de profil à la poulie, bras presque tendus.|Tourne le buste en traversant, reviens lentement.|La rotation vient des hanches et du ventre|Tirer avec les bras.
porter|Charge tenue contre la poitrine, dos droit.|Marche à petits pas réguliers.|Serre la charge, respire court|Se pencher en arrière.
ferme|Debout, charges lourdes de chaque côté.|Marche droit, épaules basses, petits pas.|Serre fort les poignées|Laisser les épaules tomber vers l’avant.
epaule|Barre au-dessus du milieu du pied, dos plat.|Accélère en tendant les hanches, hausse les épaules, passe les coudes devant et reçois la barre sur les épaules.|Apprends avec une barre légère ; La barre reste près du corps|Tirer avec les bras trop tôt.
arrache|Barre au sol, prise très large, dos plat.|Accélère, tire la barre le long du corps et reçois-la bras tendus au-dessus de la tête.|Très technique : apprends avec un bâton|Balancer la barre loin du corps.
jete|Barre sur les épaules, debout.|Petite flexion, pousse fort avec les jambes et glisse-toi sous la barre, bras tendus.|Verrouille les bras avant de te relever|Pousser avec les bras seulement.
epjete|Charge au sol, dos plat.|Monte la charge aux épaules, puis pousse-la au-dessus de la tête.|Prends un temps pour respirer aux épaules|Arrondir le dos au départ.
thruster|Charge sur les épaules, coudes hauts.|Fais un squat complet, puis utilise la remontée pour pousser au-dessus de la tête.|Un seul mouvement fluide ; Respire en haut|Pousser avant d’être debout.
ohs|Barre au-dessus de la tête, bras tendus, prise large.|Descends en squat en gardant la barre au-dessus des pieds.|Commence avec un bâton|La barre qui part vers l’avant.
hauttir|Barre au sol ou aux cuisses, dos plat.|Tends les hanches d’un coup et tire les coudes haut.|La force vient des jambes|Tirer avec les bras pliés.
turc|Allongé, charge tenue bras tendu vers le plafond.|Lève-toi par étapes : coude, main, pont, genou, debout. Reviens par le même chemin.|Regarde la charge jusqu’au bout ; Apprends avec une chaussure sur le poing|Plier le bras.
balle|Face au mur, balle contre la poitrine.|Fais un squat, puis lance la balle vers la cible en te relevant. Rattrape et enchaîne.|Laisse la balle t’entraîner dans le squat suivant|S’éloigner du mur.
slam|Balle au-dessus de la tête, sur la pointe des pieds.|Jette-la au sol devant toi avec tout le corps, ramasse dos plat.|Souffle en jetant|Plier seulement le dos.
boxj|Face à la caisse, pieds à largeur de hanches.|Saute à deux pieds, pose le pied entier, tends les hanches, redescends un pied à la fois.|Choisis une hauteur sûre|Redescendre en sautant quand tu es fatigué.
burpee|Debout.|Pose les mains, envoie les pieds, poitrine au sol, reviens et saute.|Trouve un rythme que tu peux tenir|Partir trop vite.
burpeel|Debout derrière une ligne.|Fais un burpee, puis saute loin devant à deux pieds.|Réception souple, hanches basses|Faire des petits pas.
corde_|Corde derrière toi, coudes près du corps.|Saute bas, sur l’avant du pied, les poignets font tourner.|Pour les doubles : saute un peu plus haut, tourne plus vite|Plier les genoux en l’air.
jack|Debout, pieds joints.|Saute en écartant jambes et bras, reviens.|Reste léger sur les pieds|Taper des talons.
genouxh|Debout, buste droit.|Cours sur place en montant les genoux à hauteur de hanches.|Bras actifs, pas rapides|Se pencher en arrière.
mains|En équilibre, dos gainé.|Avance par petits pas de mains, regard entre les mains.|Apprends près d’un mur|Cambrer et tomber derrière.
mur|En position de pompe, pieds contre le mur.|Monte les pieds en rapprochant les mains, tiens, redescends.|Serre le ventre jusqu’en haut|Redescendre trop vite.
traineaup|Bras tendus ou pliés sur les montants, corps penché.|Pousse avec des pas courts et puissants.|Regarde le sol à deux mètres|Se redresser.
traineaut|Sangles en main, corps en arrière.|Recule à petits pas ou tire la corde avec tout le corps.|Bras tendus, les jambes travaillent|Arrondir le dos.
rame|Assis, tibias verticaux, bras tendus.|Pousse avec les jambes, bascule le buste, tire vers les côtes. Reviens dans l’ordre inverse.|60 % jambes, 20 % buste, 20 % bras|Tirer avec les bras trop tôt.
skie|Debout, bras hauts, hanches tendues.|Tire vers le bas en pliant les hanches et les genoux, remonte en soufflant.|Le ventre travaille avant les bras|Faire un squat à chaque coup.
velo|Selle à hauteur de hanche, genou un peu plié en bas.|Pédale rond, épaules relâchées.|Sur vélo à air, pousse et tire aussi avec les bras|Une selle trop basse.
court|Buste légèrement penché depuis les chevilles, regard loin.|Pas courts et rapides, pied sous les hanches.|Vise environ 170 à 180 pas par minute|Poser le talon loin devant.
monte|Debout, buste droit, mains légères sur les barres.|Monte en posant le pied entier, sans t’appuyer.|Baisse le niveau plutôt que de te pencher|Porter son poids sur les bras.`.split('\n')) { const [k, a, b, c, e] = l.split('|'); TXT[k] = { a, b, c: c.split(';').map(x => x.trim()), e }; }
/* ce qui change d'une variante à l'autre */
const VAR = { fsq: 'Barre posée sur l’avant des épaules, coudes hauts. Le buste reste plus droit.', psq: 'Reste deux à trois secondes en bas, sans te relâcher.', zer: 'Barre dans le creux des coudes : mets une serviette ou un tampon.', smsq: 'La barre est guidée : avance un peu les pieds.', goblet: 'Haltère tenu contre la poitrine : le meilleur squat pour apprendre.', bsq: 'Tends les bras devant toi pour l’équilibre.', ebsq: 'Élastique sous les pieds et sur les épaules.', sdl: 'Pieds larges, mains entre les jambes : le dos est plus droit.', hex: 'Poignées sur les côtés : plus facile pour le dos.', kbdl: 'Kettlebell entre les pieds.', ebrdl: 'Élastique sous les pieds, tiré en remontant.', dbht: 'Haltère posé sur le pli des hanches.', cgb: 'Mains à largeur d’épaules, coudes près du corps : les triceps travaillent plus.', pbp: 'Barre immobile sur la poitrine pendant une à deux secondes.', smbp: 'Barre guidée : tourne-la pour l’accrocher en cas de besoin.', dbp: 'Chaque bras travaille seul, avec plus d’amplitude.', cpsh: 'Mains sous la poitrine, coudes près du corps.', rdip: 'Garde les anneaux collés au corps. Sache faire 15 dips sur barres avant.', btn: 'Barre derrière la tête : seulement si tes épaules sont souples et sans douleur.', arn: 'Pars paumes vers toi et tourne les poignets en poussant.', ebohp: 'Élastique sous les pieds.', clat: 'Un bras à la fois, poulie basse du côté opposé.', trow: 'Barre calée dans un coin ou machine dédiée.', towel: 'Remplis le sac de bouteilles ou de livres.', door: 'Passe une serviette autour des deux poignées d’une porte solide, penche-toi en arrière et tire.', wpu: 'Ajoute un poids avec une ceinture ou un gilet dès que tu fais 10 tractions propres.', apu: 'Élastique sous un genou ou machine d’aide.', npu: 'Monte avec l’aide d’une chaise, puis descends en cinq secondes.', cltir: 'Poignée serrée, coudes devant toi.', ebtir: 'Élastique fixé en hauteur.', rcurl: 'Paumes vers le bas : les avant-bras travaillent plus.', ham: 'Paumes face à face.', bcalf: 'Une jambe à la fois, main sur un mur.', situp: 'Monte jusqu’à être assis.', suit: 'Une seule charge : reste bien droit, c’est le ventre qui travaille.', cair: 'Les bras travaillent aussi.', du: 'La corde passe deux fois sous les pieds à chaque saut.', bbj: 'Fais un burpee, puis saute sur la caisse ou par-dessus.', devil: 'Burpee mains sur les haltères, puis monte-les au-dessus de la tête d’un seul élan.', dbsn: 'Un seul haltère, du sol au-dessus de la tête, en changeant de main.', cl: 'Reçois la barre en squat complet.', sn: 'Reçois la barre en squat complet, bras tendus.', slrdl: 'Sans charge, bras vers le sol.', rrow: 'Règle les anneaux à hauteur de hanches.', ebwalk: 'Élastique au-dessus des genoux pour commencer.' };

/* ---------- matériel de soutien ---------- */
const SOUTIEN = {
  ceinture: ['Ceinture de force', 'Aide à serrer le ventre sur les charges lourdes. Elle ne protège pas d’une mauvaise technique.', 'sq fsq psq box zer dl sdl hex defdl rack ohp pp row pend power cl sn cj jerk', .8],
  genou: ['Genouillères', 'Gardent le genou au chaud et le soutiennent en bas du mouvement.', 'sq fsq psq box smsq hack press lunge bulg rlunge thr ohs cl sn wb sand', .7],
  poignet: ['Protège-poignets', 'Gardent le poignet droit quand tu pousses lourd.', 'bp pbp cgb ibp decl dbp idb ohp pp jerk dbo thr ohs sn psn dip', .75],
  sangles: ['Sangles de tirage', 'Quand la poigne lâche avant le dos. Garde tes premières séries sans.', 'rdl dbrdl shrug rack row pend trow drow tir cltir srow dl', .75],
  maniques: ['Maniques', 'Protègent les paumes dès que tu fais beaucoup de reps à la barre.', 'pu cu wpu ktb kne leg mu hang scap', 0],
  coude: ['Coudières', 'Tiennent le coude au chaud sur les extensions et les dips.', 'dip rdip skull otri dbtri tri corde cgb bdip', .7],
  bande: ['Élastique d’aide', 'Place-le sous un genou pour faire toutes tes reps proprement.', 'pu cu dip rdip mu', 0],
  magnesie: ['Magnésie', 'Sèche les mains pour mieux tenir la barre.', 'dl sdl rdl hex pu cu wpu power cl sn psn cj kbs ktb mu farm', .8],
  chaussures: ['Chaussures à talon ou cales', 'Aident à descendre quand les chevilles sont raides.', 'sq fsq ohs goblet cl sn thr wb pist', 0],
  lest: ['Ceinture de lest', 'Pour ajouter du poids aux tractions et aux dips, dès 10 reps propres.', 'wpu pu dip', 0],
  genoup: ['Tapis ou coussin', 'Sous les genoux ou les coudes sur sol dur.', 'wheel nord bird crunch plank side lunge blunge tgu', 0],
};
const EQUIP = () => new Set(get('set-aide')?.l || []);
function soutien(c, kg, reps) { // ce qui sert maintenant, selon la charge et ce que la personne possède
  const X = EXOS[c], R = X?.[1] && rec(X[1]), p = kg && R ? kg * (1 + (reps || 5) / 30) / (R * X[2]) : 0, pr = kg && R ? kg / (R * X[2]) : 0, E = EQUIP();
  return Object.entries(SOUTIEN).filter(([k, s]) => E.has(k) && s[2].split(' ').includes(c) && (k === 'bande' ? (profil().tmax ?? 9) < (reps || 8) : k === 'lest' ? (profil().tmax ?? 0) >= 10 : !s[3] || pr >= s[3] || (k === 'ceinture' && p > .97 && pr >= .72))).map(([k, s]) => ({ k, n: s[0], t: s[3] ? `${s[0]} conseillée ici : cette charge fait ${Math.round(pr * 100)} % de ton max.`.replace('conseillée', /^(Gen|Cou|San|Man|Mag|Ceint|Chau)/.test(s[0]) ? (/s$|s /.test(s[0].split(' ')[0]) ? 'conseillées' : 'conseillée') : 'conseillés') : s[0] + ' : ' + s[1].toLowerCase() })); }
const aides = c => Object.entries(SOUTIEN).filter(([, s]) => s[2].split(' ').includes(c));
