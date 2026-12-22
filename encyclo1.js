// Magma, par lopamplemousse. Tous droits réservés.
// Encyclopédie du sport, partie 1 : musculation, course, calisthénie, cross-training, Hyrox.
// Textes écrits pour Magma à partir de sources vérifiées (citées sous chaque article).
const W_ = t => 'Wikipédia : ' + t;
const ENC = [];
const FD = {};
const art = (k, t, g, p, src, sub) => ENC.push({ k, t, g, p, src, sub });

/* ---------- musculation ---------- */
art('muscu', 'Les hommes forts, rois du music-hall', 'Grand récit', [
  "À la fin du XIXe siècle, la force est un spectacle. Dans les cirques et les music-halls d’Europe et d’Amérique, des athlètes en collant soulèvent des chevaux, plient des barres de fer et portent des pianos sur le dos. On les appelle les hommes forts, et le public paie pour les voir.",
  "Le plus célèbre s’appelle Eugen Sandow. Né en Prusse en 1867, il comprend avant tout le monde que les gens ne viennent pas seulement voir une charge monter : ils viennent voir un corps. Sandow prend la pose sous les projecteurs, comme une statue grecque, et fait saillir ses muscles un par un. Le culturisme vient de naître.",
  "Au Canada, Louis Cyr, fils d’agriculteurs québécois, devient une légende vivante : on raconte qu’il a retenu à la seule force de ses bras des chevaux qui tiraient dans des directions opposées. En France, Louis Uni, dit Apollon, fait le tour des foires avec un essieu de wagon et ses deux roues, si épais que personne d’autre n’arrive à le soulever.",
  "Ces artistes ne connaissent ni la nutrition moderne ni la périodisation. Ils s’entraînent avec des haltères à boules remplies de grenaille, qu’on vide ou remplit pour changer le poids. Mais ils posent une idée qui traverse le siècle : un corps se construit, et la force peut devenir un métier."
], [W_('Eugen Sandow'), W_('Louis Cyr'), W_('Apollon (homme fort)')]);
art('muscu', 'Sandow, Conan Doyle et le premier concours de physique', 'Insolite', [
  "Le 14 septembre 1901, le Royal Albert Hall de Londres est plein à craquer. Eugen Sandow y organise ce qu’il appelle le Grand Concours : des hommes venus de tout le Royaume-Uni montent sur scène pour être jugés non sur ce qu’ils soulèvent, mais sur l’harmonie de leur corps.",
  "Le jury a de quoi surprendre. À côté de Sandow et d’un sculpteur siège un médecin devenu écrivain célèbre : Arthur Conan Doyle, le père de Sherlock Holmes. Passionné de sport, il pratiquait lui-même la boxe, le cricket et le ski.",
  "Le vainqueur reçoit une statuette en or à l’effigie de Sandow. Plus d’un siècle plus tard, le trophée du Mr Olympia représente toujours Sandow, et les culturistes parlent encore de « décrocher le Sandow ».",
  "Ce soir-là, sans le savoir, Londres a inventé une compétition qui ne mesure ni le temps, ni la distance, ni le poids : seulement l’allure. C’est ce qui rend le culturisme à part parmi tous les sports."
], [W_('Eugen Sandow'), W_('Arthur Conan Doyle'), W_('Mr. Olympia')]);
art('muscu', 'Muscle Beach et l’âge d’or de la Californie', 'Grand récit', [
  "Dans les années 1930, sur la plage de Santa Monica, près de Los Angeles, des gymnastes et des acrobates installent des barres et des plateformes sur le sable. Ils font des pyramides humaines, des équilibres, des portés. La foule s’arrête pour regarder : l’endroit prend le nom de Muscle Beach.",
  "Après la guerre, les culturistes prennent le relais et la scène se déplace un peu plus au sud, à Venice. En 1965, un ancien marin nommé Joe Gold y ouvre une salle simple, avec des machines qu’il soude lui-même : le Gold’s Gym. Elle devient le temple mondial de la musculation.",
  "La même année, l’éditeur Joe Weider crée le Mr Olympia, une compétition réservée aux champions déjà titrés ailleurs. Larry Scott, célèbre pour ses bras, gagne les deux premières éditions. Le pupitre à biceps qu’il utilisait porte encore son nom dans les salles : le curl Larry Scott.",
  "Venice devient un mode de vie : soleil, entraînement deux fois par jour, régimes riches en protéines et photos pour les magazines. Toute la culture fitness actuelle, des réseaux sociaux aux compléments, est née sur ce bout de côte."
], [W_('Muscle Beach'), W_('Gold’s Gym'), W_('Larry Scott')]);
art('muscu', 'Arnold, le chêne autrichien', 'Portrait', [
  "Arnold Schwarzenegger naît en 1947 dans un petit village près de Graz, en Autriche. Adolescent, il découvre les haltères dans un club de son quartier et se fixe un objectif précis : devenir le plus grand culturiste du monde, puis partir en Amérique.",
  "Pendant son service militaire, il quitte la caserne sans permission pour aller disputer un concours junior. Il le gagne, et passe quelques jours en prison militaire à son retour. À vingt ans, il remporte le titre de Mr Univers à Londres.",
  "Installé en Californie, il gagne le Mr Olympia sept fois, de 1970 à 1975 puis en 1980. En 1977, le documentaire Pumping Iron le montre à l’entraînement face à Lou Ferrigno, le futur Hulk de la télévision. Le film fait découvrir la musculation au grand public, bien au-delà des salles.",
  "Arnold devient ensuite acteur de cinéma puis gouverneur de Californie. Sa méthode d’entraînement reste une référence : beaucoup de volume, des séances longues, et une idée qu’il répétait souvent, celle de « sentir » le muscle travailler. Les scientifiques parlent aujourd’hui de connexion esprit-muscle."
], [W_('Arnold Schwarzenegger'), W_('Pumping Iron')]);
art('muscu', 'La science de la surcharge progressive', 'Science', [
  "La légende de Milon de Crotone, qui portait chaque jour un veau devenu taureau, résume une règle simple : pour progresser, il faut demander un peu plus à son corps au fil du temps. Il a pourtant fallu attendre le milieu du XXe siècle pour que la médecine la mette par écrit.",
  "En 1945, un médecin militaire américain, Thomas DeLorme, cherche à rééduquer plus vite des soldats blessés aux jambes. Il leur fait faire des séries avec des charges qui augmentent régulièrement. Les résultats sont si nets qu’il publie sa méthode : l’entraînement en résistance progressive.",
  "Aujourd’hui, les études montrent que le muscle grossit surtout grâce au volume de travail mené près de l’échec, que la charge soit lourde ou plus légère. Le repos compte autant : c’est pendant la récupération que les fibres se reconstruisent. Les protéines, réparties sur la journée, aident ce chantier.",
  "Retiens l’essentiel : ajoute une répétition ou un peu de poids quand une séance devient facile, dors suffisamment, et sois régulier. C’est exactement ce que font les programmes de Magma, semaine après semaine."
], [W_('Thomas DeLorme'), W_('Surcharge progressive'), W_('Hypertrophie musculaire')]);
art('muscu', 'Le powerlifting, sport de la force pure', 'Grand récit', [
  "Le squat, le développé couché et le soulevé de terre : trois mouvements, trois essais chacun, et un total. Le powerlifting est né aux États-Unis et au Royaume-Uni dans les années 1960, en marge de l’haltérophilie olympique et de ses mouvements très techniques.",
  "Les premiers championnats du monde se tiennent au début des années 1970, et une fédération internationale, l’IPF, voit le jour peu après. Les athlètes sont classés par catégorie de poids de corps, comme en boxe ou en judo, pour que la comparaison reste juste.",
  "Le sport a ses règles strictes : au squat, il faut descendre la hanche sous le genou ; au couché, marquer un temps d’arrêt sur la poitrine ; au soulevé, se tenir bien droit à la fin. Trois arbitres jugent chaque essai avec des lumières blanches ou rouges.",
  "Aujourd’hui, les meilleurs soulèvent plus de quatre fois leur poids de corps au soulevé de terre. Les salles de powerlifting sont souvent les plus accueillantes : chacun y lutte contre lui-même, et toute la salle encourage le dernier essai."
], [W_('Force athlétique'), W_('International Powerlifting Federation')]);
FD.muscu = [
  "Lee Haney et Ronnie Coleman partagent le record de huit titres de Mr Olympia. Ronnie Coleman était policier à Arlington, au Texas, quand il a commencé la compétition.",
  "Les haltères à boules des hommes forts étaient creuses : on les remplissait de sable ou de plomb pour changer leur poids.",
  "Steve Reeves, culturiste des années 1940, est devenu une star du cinéma en jouant Hercule en 1958.",
  "La femme forte Katie Sandwina, vedette de cirque au début du XXe siècle, soulevait son mari à bout de bras pendant son numéro.",
  "Le nom « haltère » vient du grec : les athlètes antiques sautaient en longueur avec des poids de pierre dans les mains pour aller plus loin.",
  "Le curl Larry Scott porte le nom du premier vainqueur du Mr Olympia, en 1965."
];

/* ---------- course à pied ---------- */
art('course', 'La vraie histoire du marathon', 'Grand récit', [
  "Tout le monde connaît la légende : en 490 av. J.-C., après la victoire des Athéniens sur les Perses à Marathon, un messager aurait couru jusqu’à Athènes pour annoncer la nouvelle, avant de mourir d’épuisement. C’est une belle histoire… mais elle a été écrite plusieurs siècles après les faits.",
  "Le seul témoin presque contemporain, l’historien Hérodote, raconte autre chose : un coureur professionnel nommé Phidippidès aurait couru d’Athènes à Sparte, environ 240 kilomètres, pour demander de l’aide avant la bataille. Une performance digne des ultra-traileurs d’aujourd’hui.",
  "En 1894, lors de la préparation des premiers Jeux modernes, le linguiste français Michel Bréal propose à Pierre de Coubertin d’ajouter une course de Marathon à Athènes. L’idée plaît. Deux ans plus tard, en 1896, le Grec Spyrídon Loúis, un porteur d’eau, remporte l’épreuve devant un stade en délire. Il devient un héros national.",
  "La distance reste longtemps variable, autour de 40 kilomètres. En 1908, aux Jeux de Londres, le parcours part du château de Windsor et s’achève devant la loge royale : 42,195 km. Ce chiffre est adopté officiellement en 1921, et n’a plus bougé depuis."
], [W_('Marathon (athlétisme)'), W_('Phidippidès'), W_('Spyrídon Loúis')]);
art('course', 'Saint-Louis 1904, le marathon le plus fou de l’histoire', 'Insolite', [
  "Le 30 août 1904, aux Jeux olympiques de Saint-Louis, aux États-Unis, 32 coureurs prennent le départ du marathon en plein après-midi, sous une chaleur écrasante, sur des routes de terre où passent des voitures qui soulèvent la poussière. Il n’y a qu’un seul point d’eau sur tout le parcours.",
  "Le premier à franchir la ligne, Fred Lorz, est presque frais. Et pour cause : victime de crampes, il a fait une bonne partie du trajet en voiture avant de redescendre pour finir à pied. Il avoue la supercherie juste avant de recevoir sa couronne. Suspendu, il est pourtant réintégré et gagne le marathon de Boston l’année suivante.",
  "Le vrai vainqueur, l’Américain Thomas Hicks, arrive au bord de l’effondrement. Ses accompagnateurs lui ont donné en course du blanc d’œuf, du cognac et de la strychnine, un poison utilisé à faible dose comme stimulant. Il faut le soutenir pour qu’il franchisse la ligne. Aujourd’hui, ce serait du dopage pur et simple.",
  "Le Cubain Félix Carvajal, facteur de métier, avait perdu l’argent de son voyage aux dés et rejoint Saint-Louis en auto-stop. En course, il s’arrête pour manger des pommes dans un verger, fait une sieste… et termine quand même quatrième. Sur 32 partants, 18 abandonnent. L’épreuve a failli disparaître des Jeux."
], [W_('Marathon aux Jeux olympiques de 1904'), 'Olympics.com : The strange case of the St Louis 1904 marathon', 'Smithsonian Magazine : How the 1904 Marathon Became One of the Weirdest Olympic Events'], 0);
art('course', 'Shizō Kanakuri, 54 ans pour finir un marathon', 'Insolite', [
  "En 1912, Shizō Kanakuri est l’un des deux premiers athlètes japonais envoyés aux Jeux olympiques. Pour rejoindre Stockholm, il voyage dix-huit jours, en bateau puis par le Transsibérien. Ses camarades de classe ont organisé une collecte dans tout le pays pour payer le billet.",
  "Le jour de la course, il fait une chaleur inhabituelle en Suède. Épuisé, Kanakuri s’arrête vers le trentième kilomètre dans une maison pour demander à boire. La famille l’accueille, le fait asseoir, et il s’endort. Honteux d’avoir abandonné, il rentre au Japon sans prévenir les organisateurs.",
  "Pour les Suédois, il a tout simplement disparu. Pendant cinquante ans, il figure sur la liste des personnes disparues. Au Japon, pendant ce temps, Kanakuri devient le « père du marathon » : il participe encore à deux Jeux et contribue à créer l’Ekiden Hakone, une grande course de relais toujours suivie par des millions de Japonais.",
  "En 1967, une télévision suédoise l’invite à revenir terminer sa course. À 75 ans, il franchit la ligne d’arrivée à Stockholm. Son temps officiel : 54 ans, 8 mois, 6 jours, 5 heures, 32 minutes et 20,3 secondes. Il commente simplement que le voyage a été long. Le livre Guinness des records l’a retenu comme le marathon le plus long de l’histoire."
], [W_('Shizo Kanakuri'), 'Guinness World Records : Longest marathon in history', 'World Athletics : Japan’s father of the marathon']);
art('course', 'Dorando Pietri, le perdant le plus célèbre', 'Portrait', [
  "Le 24 juillet 1908, au stade de White City à Londres, un petit pâtissier italien entre le premier dans l’enceinte pour finir le marathon olympique. Il s’appelle Dorando Pietri. Mais il est complètement désorienté par la chaleur et l’effort : il part dans le mauvais sens, tombe, se relève, retombe.",
  "Il chute cinq fois sur les derniers mètres. Les officiels, émus devant la foule qui hurle, finissent par le soutenir pour qu’il franchisse la ligne. C’est son erreur : l’Américain Johnny Hayes, arrivé juste après, dépose une réclamation, et Pietri est disqualifié pour avoir reçu de l’aide.",
  "Le public, lui, a choisi son héros. La reine Alexandra lui remet le lendemain une coupe en argent doré pour saluer son courage. L’écrivain Arthur Conan Doyle, présent comme journaliste, lance une collecte pour lui offrir de quoi ouvrir une boulangerie.",
  "Pietri devient une vedette : il court des courses-revanches contre Hayes aux États-Unis devant des foules énormes. Il est l’exemple parfait d’un athlète entré dans l’histoire sans médaille, grâce à la façon dont il a perdu."
], [W_('Dorando Pietri'), W_('Marathon aux Jeux olympiques de 1908')]);
art('course', 'Roger Bannister et le mur des quatre minutes', 'Grand récit', [
  "Pendant des décennies, courir le mile, environ 1 609 mètres, en moins de quatre minutes paraît impossible. Certains médecins affirment même que le cœur humain n’y résisterait pas. Le record du monde bloque à 4 minutes et 1 seconde depuis 1945.",
  "Roger Bannister est étudiant en médecine à Oxford. Il s’entraîne peu, faute de temps : souvent une demi-heure à l’heure du déjeuner, avec beaucoup de fractionné. Le 6 mai 1954, sur la piste d’Iffley Road, par un vent capricieux, deux amis l’emmènent à tour de rôle comme lièvres.",
  "Il franchit la ligne en 3 minutes 59 secondes et 4 dixièmes. Le speaker annonce le temps en commençant par « trois… », et le reste se perd dans les cris du stade. Bannister s’effondre, épuisé, dans les bras de ses amis.",
  "Le plus étonnant arrive ensuite : six semaines plus tard, l’Australien John Landy bat son record. Une fois la barrière franchie, des dizaines de coureurs passent sous les quatre minutes dans les années suivantes. La limite était aussi dans les têtes. Bannister, lui, devient un grand neurologue."
], [W_('Roger Bannister'), W_('Mile (unité)')]);
art('course', 'Abebe Bikila, pieds nus dans Rome', 'Portrait', [
  "Aux Jeux de Rome, en 1960, le marathon se court de nuit, éclairé par des torches tenues par des soldats, et se termine sous l’arc de Constantin. Parmi les partants, un garde impérial éthiopien inconnu : Abebe Bikila. Les chaussures fournies par son équipe lui font mal ; il décide de courir pieds nus.",
  "Il gagne en battant le record du monde, devenant le premier Africain noir champion olympique. Le symbole est immense : vingt-cinq ans plus tôt, l’armée italienne avait envahi l’Éthiopie. Bikila a conquis Rome à pied.",
  "Quatre ans plus tard, à Tokyo, il est opéré de l’appendicite quelques semaines avant la course. Personne ne le donne favori. Il gagne de nouveau, chaussé cette fois, avec un nouveau record du monde, et fait des exercices d’étirement sur la pelouse après l’arrivée comme si de rien n’était.",
  "Il est le premier à remporter deux marathons olympiques de suite. Son exemple ouvre la voie aux grands coureurs d’Afrique de l’Est, qui dominent la discipline depuis."
], [W_('Abebe Bikila'), W_('Marathon aux Jeux olympiques de 1960')]);
art('course', 'Les femmes qui ont forcé la porte du marathon', 'Grand récit', [
  "Pendant longtemps, on interdit aux femmes les longues distances, au prétexte que leur corps ne le supporterait pas. Aux Jeux de 1928, des athlètes finissent le 800 mètres épuisées ; les journaux en font une catastrophe, et l’épreuve est retirée aux femmes pendant plus de trente ans.",
  "En 1966, l’Américaine Bobbi Gibb voit sa demande d’inscription au marathon de Boston refusée. Elle se cache dans les buissons près du départ, se glisse dans la course et finit en un peu plus de trois heures. L’année suivante, Kathrine Switzer s’inscrit sous le nom K. V. Switzer et obtient un dossard. En course, un organisateur tente de le lui arracher ; son compagnon le repousse. Les photos font le tour du monde.",
  "Boston ouvre officiellement ses portes aux femmes en 1972. Il faut attendre 1984 pour voir le premier marathon olympique féminin, à Los Angeles. L’Américaine Joan Benoit s’échappe tôt et gagne largement.",
  "Aujourd’hui, le record du monde féminin descend sous les 2 h 10 et les femmes sont nombreuses à briller en ultra-trail, où l’endurance et la gestion de l’effort comptent autant que la vitesse."
], [W_('Kathrine Switzer'), W_('Bobbi Gibb'), W_('Joan Benoit')]);
art('course', 'La course aux deux heures', 'Grand récit', [
  "Le marathon sous les deux heures, c’est le mur des quatre minutes du XXIe siècle. Le Kényan Eliud Kipchoge, champion olympique en 2016 et 2021, s’en approche en course officielle, puis tente l’aventure dans des conditions spéciales.",
  "Le 12 octobre 2019, à Vienne, il court sur une boucle plate dans un parc, protégé du vent par des lièvres qui se relaient en formation, avec une voiture qui projette au sol la ligne d’allure. Il termine en 1 h 59 min 40 s. Ce temps ne peut pas être un record officiel, mais il prouve que c’est humainement possible.",
  "Le 8 octobre 2023, à Chicago, un jeune Kényan de 23 ans, Kelvin Kiptum, court en 2 h 00 min 35 s, nouveau record du monde, dans seulement son troisième marathon. Le monde de la course se prend à rêver de la première course officielle sous deux heures.",
  "Le rêve s’arrête brutalement : en février 2024, Kiptum meurt dans un accident de voiture au Kenya, avec son entraîneur, quelques jours après l’homologation de son record. Les coureurs du monde entier lui rendent hommage. Le chrono de 2 h 00 min 35 s reste une borne dans l’histoire."
], [W_('Eliud Kipchoge'), W_('Kelvin Kiptum'), 'World Athletics : Kiptum smashes world marathon record']);
art('course', 'Le trail et l’ultra, courir au-delà du possible', 'Grand récit', [
  "En 1974, en Californie, un homme nommé Gordy Ainsleigh participe d’habitude à une course d’endurance à cheval de 100 miles dans la Sierra Nevada. Cette année-là, son cheval est blessé. Il décide de faire le parcours… à pied, et le termine en moins de 24 heures. La Western States, l’un des ultras les plus célèbres du monde, est née.",
  "En Europe, l’Ultra-Trail du Mont-Blanc part de Chamonix pour la première fois en 2003. Le tour du massif, environ 170 kilomètres et 10 000 mètres de dénivelé positif, traverse la France, l’Italie et la Suisse. Il devient le rendez-vous mondial du trail.",
  "Les champions courent de nuit, à la frontale, dorment à peine et mangent en marchant. L’Espagnol Kilian Jornet, qui a gagné l’UTMB à plusieurs reprises, est devenu le visage de ce sport : il court aussi des sommets à toute vitesse, de la base au sommet et retour.",
  "Le trail a changé l’image de la course : moins de chrono, plus de nature, de dénivelé et d’aventure. La règle d’or y est simple : partir lentement, marcher dans les montées raides, manger et boire avant d’avoir faim et soif."
], [W_('Western States Endurance Run'), W_('Ultra-Trail du Mont-Blanc'), W_('Kilian Jornet')]);
FD.course = [
  "Emil Zátopek a gagné le 5 000 m, le 10 000 m et le marathon aux Jeux d’Helsinki en 1952. C’était son tout premier marathon.",
  "Au marathon de Boston en 1980, Rosie Ruiz « gagne » chez les femmes… avant qu’on découvre qu’elle a pris le métro pendant une partie du parcours.",
  "Le fractionné vient des pays nordiques : le fartlek, « jeu de vitesse » en suédois, a été mis au point dans les années 1930.",
  "Kathrine Switzer portait le dossard 261. Sa fondation porte aujourd’hui ce numéro.",
  "Le Kényan Eliud Kipchoge a écrit dans un carnet chacune de ses séances pendant des années.",
  "La ville d’Iten, au Kenya, à 2 400 mètres d’altitude, est surnommée la ville des champions : des centaines de coureurs professionnels y vivent et s’y entraînent."
];

/* ---------- calisthénie ---------- */
art('calis', 'Jahn et les jardins de gymnastique', 'Grand récit', [
  "En 1811, Berlin est occupée par les troupes de Napoléon. Un professeur, Friedrich Ludwig Jahn, est convaincu qu’un peuple fort doit d’abord avoir des corps forts. Dans un parc au sud de la ville, la Hasenheide, il installe un terrain d’entraînement en plein air pour les jeunes.",
  "Il y invente ou popularise des agrès que tu connais : la barre fixe, les barres parallèles, le cheval d’arçons. Les jeunes y courent, grimpent, sautent et se suspendent. Ses clubs, les Turnvereine, se multiplient dans toute l’Allemagne.",
  "Le mouvement devient si populaire et si politique que les autorités prussiennes l’interdisent pendant plusieurs années. Jahn est même emprisonné. Mais ses idées survivent : des émigrés allemands emportent les Turnvereine jusqu’aux États-Unis.",
  "Chaque fois que tu fais des tractions dans un parc ou des dips aux barres parallèles, tu utilises les inventions de Jahn, plus de deux siècles plus tard."
], [W_('Friedrich Ludwig Jahn'), W_('Turnverein')]);
art('calis', 'Georges Hébert, le marin qui a inventé la méthode naturelle', 'Portrait', [
  "Le 8 mai 1902, la montagne Pelée, en Martinique, explose. Une nuée brûlante dévale le volcan et détruit en quelques minutes la ville de Saint-Pierre : environ 29 000 morts. Parmi les marins venus au secours, un jeune officier de la marine, Georges Hébert.",
  "Il organise le sauvetage de centaines de personnes. Ce qu’il voit le marque à vie : les gens qui s’en sortent ne sont pas forcément les plus musclés, mais ceux qui savent courir, grimper, nager, porter et garder leur sang-froid.",
  "Il en tire une méthode qu’il appelle la méthode naturelle : dix familles de gestes utiles, comme marcher, courir, sauter, grimper, lever, lancer, se défendre ou nager, travaillées dehors, sur des parcours. Sa devise : « Être fort pour être utile ».",
  "Ses parcours deviennent le modèle du parcours du combattant de l’armée française. Plus tard, Raymond Belle, pompier et ancien militaire, transmet cet esprit à son fils David, qui crée le parkour dans les rues de Lisses, en Essonne. Hébert est le grand-père de la calisthénie moderne."
], [W_('Georges Hébert'), W_('Éruption de la montagne Pelée en 1902'), W_('Parkour')]);
art('calis', 'Le parkour, des Yamakasi au monde entier', 'Grand récit', [
  "À la fin des années 1980, dans les villes nouvelles de l’Essonne, au sud de Paris, une bande de jeunes s’amuse à franchir les murs, les rampes et les toits comme un terrain de jeu. Parmi eux, David Belle et Sébastien Foucan.",
  "Ils s’inspirent de la méthode naturelle d’Hébert et des histoires du père de David, Raymond Belle, sauveteur chez les pompiers de Paris. L’idée : aller d’un point à un autre le plus efficacement possible, avec son seul corps. Le groupe prend le nom de Yamakasi, qui veut dire en lingala « esprit fort, corps fort ».",
  "En 2001, le film Yamakasi les fait connaître du grand public. En 2006, Sébastien Foucan court sur des grues dans la scène d’ouverture d’un James Bond, Casino Royale. Le parkour devient mondial.",
  "Le parkour et la calisthénie partagent les mêmes bases : maîtrise du poids du corps, tractions, gainage, sauts précis et réceptions souples. Et une règle d’or commune : apprendre les mouvements un par un, sans brûler les étapes."
], [W_('Parkour'), W_('David Belle'), W_('Yamakasi')]);
art('calis', 'Le street workout, né dans les parcs de New York', 'Grand récit', [
  "Au début des années 2000, dans les quartiers de New York comme Harlem ou le Bronx, des jeunes sans abonnement de salle s’entraînent sur les barres des aires de jeux. Ils inventent des enchaînements spectaculaires : muscle-ups, drapeaux, tours sur la barre.",
  "Des groupes comme les Bartendaz ou les Barstarzz filment leurs séances. Avec l’arrivée de YouTube, les vidéos font le tour du monde. Un athlète comme Hannibal for King, capable de tenir des positions incroyables avec une aisance déconcertante, devient une star mondiale.",
  "Le mouvement prend racine en Europe de l’Est : en 2011, les premiers championnats du monde de street workout ont lieu à Riga, en Lettonie. Des villes entières installent des parcs de barres gratuits.",
  "Ce qui fait la force du street workout : c’est gratuit, accessible partout, et on progresse en apprenant des figures, palier par palier. C’est exactement le principe de la partie Calisthénie de Magma."
], [W_('Street workout'), 'Red Bull : histoire du street workout']);
art('calis', 'Les figures des anneaux, un siècle de gymnastique', 'Science', [
  "Le front lever, la planche, l’équerre ou la croix de fer ne viennent pas des parcs : ils viennent de la gymnastique artistique, surtout des anneaux, une épreuve olympique depuis 1896. Les gymnastes doivent y tenir des positions fixes au moins deux secondes pour qu’elles comptent.",
  "Pourquoi ces figures sont-elles si dures ? À cause du bras de levier. Plus ton corps est allongé loin de tes mains, plus le poids pèse comme sur une longue clé. C’est pour ça qu’on apprend la planche groupée, puis groupée avancée, puis jambes écartées, avant la planche complète.",
  "Les tendons des coudes et des épaules s’adaptent beaucoup plus lentement que les muscles : souvent plusieurs mois. Les gymnastes le savent, et c’est la principale cause de blessure des débutants pressés.",
  "Le conseil des entraîneurs de gymnastique est toujours le même : des séries courtes et propres, beaucoup de repos entre elles, de la régularité sur des mois, et ne jamais passer au palier suivant tant que le précédent n’est pas parfait."
], [W_('Gymnastique artistique'), W_('Anneaux (gymnastique)')]);
FD.calis = [
  "Le dragon flag doit son nom à Bruce Lee, surnommé le Petit Dragon, qui faisait cet exercice pour ses abdominaux.",
  "Le mot calisthénie vient du grec kalos, la beauté, et sthenos, la force.",
  "La barre fixe a été popularisée en 1811 à Berlin par Friedrich Ludwig Jahn.",
  "La croix de fer aux anneaux demande de tenir les bras tendus à l’horizontale : certains gymnastes y travaillent pendant des années.",
  "Le parcours du combattant de l’armée française descend directement des parcours de Georges Hébert.",
  "Des records Guinness existent pour le nombre de tractions en 24 heures : plusieurs milliers."
];

/* ---------- cross-training ---------- */
art('cross', 'Leeds, 1953 : l’invention du circuit training', 'Grand récit', [
  "Au début des années 1950, à l’université de Leeds, en Angleterre, deux chercheurs, Ronald Morgan et Graham Adamson, cherchent comment entraîner beaucoup d’élèves à la fois, dans un petit gymnase, en peu de temps.",
  "Leur idée : disposer des ateliers en cercle, chacun avec un exercice différent, et faire passer les élèves de l’un à l’autre sans pause. Chacun travaille à son niveau, mais tout le monde avance ensemble. Ils l’appellent le circuit training.",
  "La méthode a un avantage énorme : elle développe en même temps la force et le cardio. Les clubs de football, les armées et les écoles l’adoptent très vite.",
  "Soixante-dix ans plus tard, tous les WOD, les Hyrox et les cours collectifs descendent de ces ateliers de Leeds. Quand tu enchaînes des burpees, des swings et du rameur, tu fais un circuit training."
], [W_('Circuit training')]);
art('cross', 'Tabata, quatre minutes qui ont changé le fitness', 'Science', [
  "Au Japon, au début des années 1990, l’entraîneur de l’équipe nationale de patinage de vitesse fait faire à ses athlètes des efforts très courts et très durs sur vélo. Le chercheur Izumi Tabata décide de mesurer précisément ce que ça produit.",
  "Le protocole : 20 secondes à fond, 10 secondes de repos, huit fois de suite. Quatre minutes en tout. Publiée en 1996, son étude montre que ce format améliore à la fois l’endurance et la capacité à encaisser les efforts intenses.",
  "Attention, le vrai Tabata se fait à une intensité extrême, proche du maximum, sur vélo de laboratoire. La plupart des « Tabata » des salles sont plus doux : ils restent efficaces, mais ce n’est pas exactement la même chose.",
  "La leçon de Tabata : la durée ne fait pas tout. Une séance courte peut être redoutable si l’intensité est vraiment là. C’est aussi pour ça qu’elle ne doit pas revenir tous les jours."
], [W_('Entraînement Tabata'), W_('Izumi Tabata')]);
art('cross', 'De Santa Cruz aux Games', 'Grand récit', [
  "Greg Glassman est un ancien gymnaste devenu entraîneur personnel en Californie. Dans les années 1990, dans sa salle de Santa Cruz, il mélange haltérophilie, gymnastique et efforts d’endurance, en séances courtes et intenses. En 2000, il fonde officiellement CrossFit et publie chaque jour un entraînement sur internet.",
  "Le WOD, l’entraînement du jour, devient un rendez-vous. Des passionnés le font chez eux, puis ouvrent des salles qu’ils appellent des box, souvent de simples garages. Leur nombre explose dans le monde.",
  "En 2007, les premiers CrossFit Games se tiennent dans un ranch d’Aromas, en Californie, appartenant à la famille de Dave Castro. Il y a quelques dizaines d’athlètes et un public de proches. Les épreuves ne sont annoncées qu’au dernier moment.",
  "Les Games deviennent un événement mondial. L’Américain Rich Froning gagne quatre fois de suite, de 2011 à 2014, puis Mat Fraser cinq fois, de 2016 à 2020. Chez les femmes, l’Australienne Tia-Clair Toomey bat tous les records, avec huit titres de « femme la plus en forme du monde » jusqu’en 2025."
], [W_('CrossFit'), W_('CrossFit Games'), W_('Tia-Clair Toomey'), 'CrossFit : The Winners of the 2025 CrossFit Games']);
art('cross', 'Les WOD aux prénoms et les WOD hommages', 'Grand récit', [
  "En 2003, Greg Glassman publie une série d’entraînements de référence et leur donne des prénoms féminins : Fran, Grace, Helen, Cindy… Il expliquait qu’ils laissaient les athlètes au sol, comme après le passage d’une tempête, qui portaient alors des prénoms féminins aux États-Unis.",
  "L’idée est simple et géniale : chacun peut refaire Fran des mois plus tard et comparer son temps. Ces WOD deviennent des tests universels, comme le 10 km en course à pied.",
  "Une autre famille de WOD porte des noms d’hommes : les WOD hommages, dédiés à des militaires, policiers ou pompiers morts en service. Le plus célèbre, Murph, honore le lieutenant Michael Murphy, Navy SEAL tué en Afghanistan en 2005. Il faisait souvent cet entraînement, avec un gilet lesté.",
  "Chaque année, le dernier lundi de mai, jour du Memorial Day aux États-Unis, des centaines de milliers de personnes font Murph dans le monde. C’est une façon de transformer l’effort en souvenir."
], [W_('CrossFit'), W_('Michael P. Murphy')]);
FD.cross = [
  "Le premier WOD publié en ligne par CrossFit l’a été au début des années 2000, sur un site très simple. Le WOD du jour existe toujours.",
  "Les épreuves des premiers CrossFit Games étaient annoncées aux athlètes quasiment au dernier moment, pour tester leur capacité à faire face à l’inconnu.",
  "Tia-Clair Toomey a aussi participé aux Jeux olympiques de 2016 en haltérophilie.",
  "Le kettlebell est né en Russie. Selon la tradition, ces poids à poignée servaient d’abord de contrepoids sur les marchés, avant de devenir un sport.",
  "Le burpee porte le nom du physiologiste américain Royal H. Burpee, qui l’a inventé dans les années 1930 comme test de forme.",
  "Le circuit training de Leeds a été pensé pour faire travailler toute une classe à la fois dans un petit gymnase."
];

/* ---------- Hyrox ---------- */
art('hyrox', 'Hyrox, la course de fitness pour tous', 'Grand récit', [
  "En Allemagne, Christian Toetzke, organisateur de grandes courses, et Moritz Fürste, double champion olympique de hockey sur gazon, partent d’un constat : des millions de gens s’entraînent en salle, mais n’ont aucune compétition faite pour eux. Ils imaginent Hyrox en 2017.",
  "Le principe est volontairement simple : huit fois un kilomètre de course, chacun suivi d’un atelier. Skieur, traîneau poussé, traîneau tiré, burpees sautés, rameur, marche du fermier, fentes avec sac de sable et lancers de balle contre un mur. La première course a lieu à Hambourg en 2018.",
  "Le parcours et les charges sont les mêmes partout dans le monde. Ton temps à Paris se compare donc à celui d’un concurrent à New York ou à Sydney, comme sur un marathon.",
  "Hyrox grandit à toute vitesse : des courses dans des dizaines de pays, des catégories en solo, en duo, en relais, et des championnats du monde. Les meilleurs hommes finissent désormais sous les 53 minutes, et les meilleures femmes autour de 56 minutes. Mais la grande majorité des participants vient juste chercher son propre défi."
], [W_('Hyrox'), 'Red Bull : records et classements Hyrox']);
art('hyrox', 'Pourquoi Hyrox est si dur', 'Science', [
  "Sur le papier, aucun atelier d’Hyrox n’est extraordinaire. La difficulté vient de l’enchaînement : courir avec des jambes déjà remplies d’acide lactique par le traîneau ou les fentes, puis revenir à un atelier avec le cœur qui bat encore à fond.",
  "Les spécialistes parlent d’endurance de force : être capable de produire un effort musculaire assez lourd, de nombreuses fois, sans s’effondrer. C’est exactement ce que l’on demande à un soldat chargé ou à un pompier en intervention.",
  "La plupart des concurrents perdent leur course sur la gestion de l’allure. Partir trop vite sur les premiers kilomètres se paie cher aux fentes et aux lancers de balle, les deux derniers ateliers.",
  "Le bon réflexe à l’entraînement : courir juste après chaque exercice, même en petite quantité. C’est ce que font les séances Hyrox de Magma, avec les transitions course-atelier."
], [W_('Hyrox')]);
FD.hyrox = [
  "Moritz Fürste, cofondateur d’Hyrox, a été champion olympique de hockey sur gazon en 2008 et en 2012.",
  "Il y a exactement huit kilomètres de course dans un Hyrox, plus les déplacements dans la zone d’ateliers.",
  "Les lancers de balle, le dernier atelier, sont souvent les plus redoutés : il faut en faire 100, chez les hommes comme chez les femmes, avec une balle de poids différent.",
  "Hyrox se court en intérieur, souvent dans de grands halls d’exposition : la météo ne change rien au chrono.",
  "En duo, les deux partenaires courent tous les kilomètres ensemble mais se partagent le travail aux ateliers."
];
