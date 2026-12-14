/* ============================================================
   DONNÉES DU SITE — c'est le seul fichier à modifier pour mettre
   à jour les infos (club, actualités, tournois, calendriers).
   ============================================================ */

/* Informations du club — les valeurs entre [crochets] sont à compléter */
const CLUB = {
  nom: "Doudeville Accueil Échecs",
  ville: "Doudeville (Seine-Maritime)",
  salle: "Salle des Commissions, 1er étage de l'Hôtel de Ville, place du Général de Gaulle, 76560 Doudeville (accessible aux personnes à mobilité réduite)",
  horaires: "Mardi de 17 h à 19 h · Samedi de 15 h à 17 h",
  email: "hubert.paillette@cario.fr",
  telephone: "06 89 16 97 58",
  president: "Hubert Paillette",
  cotisations: "Adultes : 50 € · Jeunes : 45 €",
  webmaster: "Wilfried Cruchon",
  emailWebmaster: "wilfried.cruchon@gmail.com",
  ffe: "https://www.echecs.asso.fr/",
};

/* Actualités — la plus récente en premier. date : AAAA-MM-JJ. Une ligne du texte (séparée par \n) = un paragraphe.
   Facultatifs : lien + lienTexte ; photos = liste de `fichier` de la galerie (elles s'affichent sous le texte).
   Toute photo d'actualité doit aussi figurer dans GALERIE ci-dessous. */
const ACTUALITES = [
  {
    date: "2026-12-13",
    titre: "Derby doudevillais : Doudeville 2 s'impose 3 à 2 face à Doudeville 1",
    texte: "*Les mots du président Hubert Paillette suite au derby doudevillais :*\n" +
      "Bonjour à tous,\n" +
      "La cinquième journée du championnat Régional a eu lieu aujourd'hui, dimanche, à la salle de la RPA de Doudeville, avec la rencontre des deux équipes de Doudeville : **Doudeville 1 contre Doudeville 2**.\n" +
      "Contre toute attente, c'est **Doudeville 2 qui remporte le match par 3 victoires à 2**.\n" +
      "Si Kénan s'impose face à Elouan, Marc égalise grâce à sa victoire sur Nicolas. Puis nouvelle victoire du jeune Valentin contre Richard, et égalisation de Philippe face à Jean François.\n" +
      "Il restait à Hervé et Elvin de conclure, et c'est finalement Elvin qui, après 3 heures de jeu, s'est imposé, donnant la victoire à son équipe Doudeville 2.\n" +
      "Bravo à tous pour cette belle rencontre, qui en promet d'autres !",
    photos: ["photo-21", "photo-22", "photo-23", "photo-24", "photo-25", "photo-26", "photo-27", "photo-28"],
  },
  {
    date: "2026-12-05",
    titre: "National 3 Jeunes à Bonsecours : deux victoires et un nul pour Doudeville",
    texte: "L'équipe jeunes de Doudeville disputait le championnat de National 3 Jeunes, qui se tenait à Bonsecours.\n" +
      "**Doudeville 6 - 2 Bonsecours.** Victoires d'**Axel**, **Vincenzo** et **Soan**.\n" +
      "**Doudeville 4 - 4 Gournay.** Victoires de **Soan** et d'**Axel**.\n" +
      "**Doudeville 5 - 3 Sotteville.** Victoires d'**Elouan** et de **Vincenzo**, et 1 point d'**Axel**.\n" +
      "Très bonne performance de l'équipe, dans une bonne entente : un très bon groupe !",
    photos: ["photo-18", "photo-19", "photo-20"],
  },
  {
    date: "2026-11-29",
    titre: "23e Rapide de Dieppe : rendez-vous le dimanche 6 décembre",
    texte: "Le 23e Rapide de Dieppe, 3e étape du Challenge des parties rapides, aura lieu le **dimanche 6 décembre 2026** au Centre Oscar Niemeyer (10 allée des Ormes, Dieppe). Tournoi ouvert à tous, homologué FIDE, 9 rondes à la cadence de 12 min + 3 s, 500 € de prix. Première ronde à 9 h 30 précises.\n" +
      "Inscription : 15 € pour les adultes, 10 € pour les jeunes de moins de 20 ans. Inscription obligatoire en ligne sur le site de l'Échiquier Dieppois ; places limitées à 70 joueurs.",
    bandeau: "images/affiche-rapide-dieppe-2026.jpg",
    bandeauAlt: "Affiche du 23e Rapide de Dieppe : dimanche 6 décembre 2026, première ronde à 9 h 30, tournoi ouvert à tous, 500 € de prix, Centre Oscar Niemeyer, 10 allée des Ormes à Dieppe, tournoi homologué FIDE",
    lien: "https://l-echiquier-dieppois-5fe0df7b5aa75.assoconnect.com/collect/description/766456-l-23e-rapide-de-dieppe",
    lienTexte: "Informations et inscription",
  },
  {
    date: "2026-11-29",
    titre: "Régionale : victoire de Doudeville 2 face à Montivilliers 2",
    texte: "Ce dimanche 29 novembre, à Doudeville, victoire 4 à 1 de Doudeville 2 face à Montivilliers 2 en ronde 4 de la Régionale. **Elouan Gentet** (*1597*), **Louis Lecomte** (*1489*), **Wilfried Cruchon** (*1399*) et **Valentin Carre** (*1299*) l'emportent ; **Jacky Hebert** s'incline contre un adversaire ayant réalisé une très belle ouverture.\n" +
      "Prochain rendez-vous : le derby sous haute tension opposant Doudeville 1 à Doudeville 2, le dimanche 13 décembre ; une rencontre à ne pas manquer !",
    photos: ["photo-17"],
  },
  {
    date: "2026-11-29",
    titre: "Entraînement : notation algébrique et analyse",
    texte: "Ce samedi, c'était entraînement spécifique à la notation algébrique et à l'analyse.",
    photos: ["photo-15", "photo-16"],
  },
  {
    date: "2026-11-23",
    titre: "Coupe Loubatière : trois rondes disputées par Doudeville à Gonfreville l'Orcher",
    texte: "Ce dimanche 22 novembre, Doudeville disputait à Gonfreville l'Orcher les trois premières rondes de la phase départementale de la *Coupe Jean-Claude Loubatière* (groupe Orcher la Tour, 18 équipes). Une journée difficile face à des équipes plus fortes sur le papier : trois défaites 1 à 3, mais des parties disputées et de belles victoires individuelles.\n" +
      "**Ronde 1 : Doudeville 1 - 3 Les Fous de Sotteville.**\n" +
      "**Anatole Deslandre** (*1299 Elo*) s'impose face à un joueur à *1399 Elo*. **Nicolas Dutertre** (*1399 Elo*) s'incline face à un joueur à *1620 Elo*, **Philippe Lenoble** (*1399 Elo*) face à un joueur à *1666 Elo* et **Jacky Hebert** (*1399 Elo*) face à un joueur à *1501 Elo*.\n" +
      "**Ronde 2 : Gonfreville 5 3 - 1 Doudeville.**\n" +
      "**Philippe Lenoble** (*1399 Elo*) remporte sa partie face à un joueur à *1469 Elo*. **Hubert Paillette** (*1505 Elo*) s'incline face à un joueur à *1570 Elo*, **Nicolas Dutertre** (*1399 Elo*) face à un joueur à *1540 Elo* et **Anatole Deslandre** (*1299 Elo*) face à un joueur à *1399 Elo*.\n" +
      "**Ronde 3 : Doudeville 1 - 3 Gonfreville 4.**\n" +
      "**Anatole Deslandre** (*1299 Elo*) signe une deuxième victoire dans la journée face à un joueur à *1299 Elo*. **Hubert Paillette** (*1505 Elo*) s'incline face à un joueur à *1566 Elo*, **Philippe Lenoble** (*1399 Elo*) face à un joueur à *1564 Elo* et **Jacky Hebert** (*1399 Elo*) face à un joueur à *1562 Elo*.\n" +
      "Au classement provisoire, Doudeville est 17e sur 18 avec 3 matchs joués.",
  },
  {
    date: "2026-11-15",
    titre: "Championnat de Seine-Maritime Jeunes : belles performances du DAE",
    texte: "Belles performances pour nos jeunes représentants du DAE au championnat de Seine-Maritime d'échecs qui se tenait ce week-end à Gonfreville l'Orcher.\n" +
      "**Axel BAUDET** décroche la **2e place** en *U08*.\n" +
      "**Vincenzo BRAULT** se hisse à la **13e place** en *U12*.\n" +
      "**Soan GONTHIER** atteint une belle **23e place** pour son premier tournoi, en *U14*.\n" +
      "**Benjamin GUYOT** fait **39e** en *U14*.\n" +
      "**Elouan GENTET** accroche une très belle **11e place** en *U16*.\n" +
      "Félicitations à nos champions !",
    photos: ["photo-11", "photo-12", "photo-13", "photo-14"],
  },
  {
    date: "2026-11-08",
    titre: "Régionale : un week-end de matchs pour nos deux équipes",
    texte: "Ce samedi 7 novembre, les deux équipes de Doudeville évoluaient dans la somptueuse salle principale de l'Hôtel de Ville. Doudeville 1 s'est incliné 3 à 2 face à la belle équipe de Montivilliers 1 emmenée par **Etienne Grancher** (*2024 Elo*). Belles performances de **Philippe** et **Anatole**, qui remportent leur partie face à des joueurs à *1448 Elo* et *1484 Elo*. Doudeville 2 s'incline 4 à 1 face à Gonfreville 5, **Marc Chemin** sauve l'honneur en s'imposant face à un joueur à *1549 Elo*.\n" +
      "Ce dimanche, écrasante victoire de Doudeville 1 sur un score sans appel de 5-0 face à Montivilliers 2. L'équipe 2 de Doudeville s'incline logiquement face à Montivilliers 1 sur un score de 4 à 1.\n" +
      "Un beau week-end échiquéen au cours duquel les deux équipes ont pu faire tourner l'effectif, ce qui a permis à un certain nombre de joueurs moins expérimentés de faire leurs débuts en compétition.",
    photos: ["photo-08", "photo-09", "photo-10"],
  },
  {
    date: "2026-11-05",
    titre: "23e Rapide de Dieppe : changement de date, ce sera le 6 décembre",
    texte: "Attention, le 23e Rapide de Dieppe, 3e étape du Challenge des parties rapides, aura lieu le dimanche 6 décembre 2026, et non le 13 décembre comme annoncé sur le site du comité départemental.\n" +
      "Le calendrier du Challenge est mis à jour sur la page Tournois.",
    lien: "https://l-echiquier-dieppois-5fe0df7b5aa75.assoconnect.com/collect/description/766456-l-23e-rapide-de-dieppe",
    lienTexte: "Informations sur le 23e Rapide de Dieppe",
  },
  {
    date: "2026-10-20",
    titre: "Championnat de Seine-Maritime Jeunes, les 14 et 15 novembre à Gonfreville l'Orcher",
    texte: "Le Championnat de Seine-Maritime Jeunes d'échecs aura lieu les 14 et 15 novembre 2026 au dojo du club d'échecs de Gonfreville l'Orcher (2 rue des Sports).\n" +
      "Les U08 et U10 jouent le samedi 14 novembre de 13 h à 19 h ; les U12 à U20 le dimanche 15 novembre de 9 h à 18 h 30.\n" +
      "Licence A obligatoire, droit d'inscription de 10 €. Inscription et paiement avant le mercredi 11 novembre : aucune inscription ne pourra être prise sur place.\n" +
      "L'inscription se fait à titre individuel ; contacter **Hubert** ou **Wilfried** pour plus d'informations.",
    bandeau: "images/affiche-championnat-jeunes-76-2026.jpg",
    bandeauAlt: "Bandeau du Championnat de Seine-Maritime Jeunes d'échecs, les 14 et 15 novembre 2026 à Gonfreville l'Orcher : U08 et U10 le samedi de 13 h à 19 h, U12 à U20 le dimanche de 9 h à 18 h 30, licence A obligatoire, 10 €, inscription avant le mercredi 11 novembre",
    lien: "https://orcherlatour.fr/informationssmjeunes2026",
    lienTexte: "Informations et bulletin d'inscription",
  },
  {
    date: "2026-10-11",
    titre: "Championnat par équipes : deux matchs à Gonfreville l'Orcher",
    texte: "Les deux équipes de Doudeville se rendaient aujourd'hui à Gonfreville l'Orcher pour affronter les équipes 4 et 5 du prestigieux club d'Orcher la Tour. L'équipe 1 s'incline 3 à 2 face à l'équipe 5 du club local et l'équipe 2 réussit à arracher le score de parité grâce à deux exploits signés **Jacky Hebert** et **Elouan Gentet**.",
    photos: ["photo-05", "photo-06", "photo-07"],
  },
  {
    date: "2026-10-10",
    titre: "Tournoi de Criquebeuf-en-Caux annulé",
    texte: "Le tournoi de Criquebeuf-en-Caux, prévu le 14 novembre 2026 et comptant pour la 2e ronde du Challenge des parties rapides, est annulé.\n" +
      "Le calendrier du Challenge est mis à jour sur la page Tournois.",
    lien: "tournois.html",
    lienTexte: "Voir le calendrier des tournois",
  },
  {
    date: "2026-10-04",
    titre: "19e Rapide d'Orcher la Tour : une belle journée d'échecs",
    texte: "Une belle journée à Gonfreville l’Orcher pour le 19e Rapide d’Orcher la Tour réunissant 126 participants (dont un Grand Maître et trois Maîtres FIDE).\n" +
      "**David Angot** se hisse à la 46e place avec un score de 5/9.\n" +
      "**David Pointel** atteint la 66e place avec un joli 4,5/9.\n" +
      "**Wilfried Cruchon** fait 72e avec également un 4,5/9.\n" +
      "Une belle journée d’échecs et un repas super copieux partagé au buffet à volonté qui se trouvait à deux pas du tournoi ^^",
    photos: ["photo-03", "photo-04"],
  },
  {
    date: "2026-10-01",
    titre: "La liste des licenciés est disponible",
    texte: "Retrouvez la liste des licenciés du club, avec leur classement Elo, mis à jour automatiquement chaque semaine depuis le site de la FFE.",
    lien: "licencies.html",
    lienTexte: "Voir la liste des licenciés",
  },
  {
    date: "2026-09-24",
    titre: "Le calendrier des équipes seniors est en ligne",
    texte:
      "Les équipes 1 et 2 évoluent cette saison en Régionale Normandie, groupe D. La première ronde a lieu le dimanche 11 octobre 2026. Retrouvez toutes les dates dans la page Calendriers.",
  },
];

/* Tournois — date : AAAA-MM-JJ */
/* Champs facultatifs : cadence, info, details (liste), image, lien */
const TOURNOIS = [
  {
    date: "2026-12-06",
    titre: "23e Rapide de Dieppe",
    lieu: "Centre Oscar Niemeyer, 10 allée des Ormes, Dieppe",
    cadence: "12 min + 3 s/coup",
    details: [
      "9 rondes, système suisse",
      "Tournoi ouvert à tous, homologué FIDE et FFE",
      "1re ronde à 9 h 30 précises",
      "500 € de prix",
      "Inscription : 15 € (adultes), 10 € (jeunes de moins de 20 ans)",
      "Inscription obligatoire en ligne, places limitées à 70 joueurs",
      "Compte pour le Challenge des parties rapides (3e étape)",
    ],
    organisateur: "Organisé par l'Échiquier Dieppois",
    lien: "https://l-echiquier-dieppois-5fe0df7b5aa75.assoconnect.com/collect/description/766456-l-23e-rapide-de-dieppe",
    image: "images/affiche-rapide-dieppe-2026.jpg",
  },
  {
    date: "2026-11-14",
    dateFin: "2026-11-15",
    titre: "Championnat de Seine-Maritime Jeunes",
    lieu: "Dojo club échecs, 2 rue des Sports, Gonfreville-l'Orcher",
    details: [
      "U08 et U10 : samedi 14 novembre de 13 h à 19 h",
      "U12 à U20 : dimanche 15 novembre de 9 h à 18 h 30",
      "Licence A obligatoire",
      "Droit d'inscription : 10 €",
      "Date limite d'inscription et de paiement : mercredi 11 novembre. Aucune inscription ne pourra être prise sur place",
    ],
    info: "L'inscription se fait à titre individuel ; contacter Hubert ou Wilfried pour plus d'informations.",
    organisateur: "Organisé par Orcher la Tour",
    lien: "https://orcherlatour.fr/informationssmjeunes2026",
    image: "images/affiche-championnat-jeunes-76-2026.jpg",
  },
  {
    date: "2026-10-04",
    titre: "19e Tournoi rapide d'Orcher la Tour",
    lieu: "Complexe Dojo Échecs, rue des Sports, Gonfreville-l'Orcher",
    cadence: "12 min + 3 s/coup",
    details: [
      "9 rondes",
      "Homologué FIDE et FFE",
      "Pointage de 8 h 30 à 9 h 00 · 1re ronde à 9 h 15",
      "Nombreux prix",
      "Compte pour le Challenge 76",
    ],
    image: "images/affiche-orcher-2026.jpg",
  },
];

/* Galerie photos. Pour ajouter une photo : déposer photo-XX.jpg et photo-XX-mini.jpg dans images/galerie/
   puis ajouter une ligne ci-dessous (la plus récente en premier). legende est facultative. */
const GALERIE = [
  { fichier: "photo-28", alt: "Plusieurs parties en cours dans la salle de la RPA : des joueurs de Doudeville concentrés devant leurs échiquiers", legende: "Championnat Régional, 5e journée : derby Doudeville 1 - Doudeville 2, salle de la RPA." },
  { fichier: "photo-27", alt: "Des joueurs de Doudeville réfléchissent de chaque côté d'un échiquier, au cours du derby", legende: "Championnat Régional, 5e journée : derby Doudeville 1 - Doudeville 2, salle de la RPA." },
  { fichier: "photo-26", alt: "Un joueur de Doudeville réfléchit, le menton dans la main, face à son adversaire en pull bordeaux ; des spectateurs observent la partie", legende: "Championnat Régional, 5e journée : derby Doudeville 1 - Doudeville 2, salle de la RPA." },
  { fichier: "photo-25", alt: "Deux joueurs de Doudeville s'affrontent dans la salle de la RPA, au premier plan, les mains sous le menton", legende: "Championnat Régional, 5e journée : derby Doudeville 1 - Doudeville 2, salle de la RPA." },
  { fichier: "photo-24", alt: "Un jeune joueur de Doudeville réfléchit à son coup, face à un adversaire vu de dos", legende: "Championnat Régional, 5e journée : derby Doudeville 1 - Doudeville 2, salle de la RPA." },
  { fichier: "photo-23", alt: "Un joueur en pull bordeaux, la main sur le front, face à un adversaire en pull clair vu de dos", legende: "Championnat Régional, 5e journée : derby Doudeville 1 - Doudeville 2, salle de la RPA." },
  { fichier: "photo-22", alt: "Deux joueurs en pleine réflexion, avec des spectateurs debout derrière eux", legende: "Championnat Régional, 5e journée : derby Doudeville 1 - Doudeville 2, salle de la RPA." },
  { fichier: "photo-21", alt: "Un jeune joueur, bras croisés, observe l'échiquier face à un adversaire, la main sur la joue", legende: "Championnat Régional, 5e journée : derby Doudeville 1 - Doudeville 2, salle de la RPA." },
  { fichier: "photo-18", alt: "Des jeunes joueurs de Doudeville et de Bonsecours face à face devant leurs échiquiers et leurs pendules, dans une salle aux grandes fenêtres", legende: "National 3 Jeunes, Bonsecours : Doudeville - Bonsecours." },
  { fichier: "photo-19", alt: "Deux jeunes joueurs se serrent la main au-dessus d'un échiquier au début de la partie, entourés d'autres joueurs dans la salle", legende: "National 3 Jeunes, Bonsecours : Doudeville - Gournay." },
  { fichier: "photo-20", alt: "Un jeune joueur de Doudeville réfléchit devant son échiquier, face à un adversaire de Sotteville-lès-Rouen vu de dos", legende: "National 3 Jeunes, Bonsecours : Doudeville - Sotteville-lès-Rouen." },
  { fichier: "photo-17", alt: "Des joueurs assis le long d'une grande table courbe, devant des échiquiers et des pendules, sourient à l'objectif avant le début des parties", legende: "Régionale, ronde 4 : Doudeville 2 - Montivilliers 2, salle de l'Hôtel de Ville de Doudeville (29 novembre 2026)." },
  { fichier: "photo-15", alt: "Un jeune joueur, vu de dos, devant un ordinateur portable affichant un échiquier, une feuille de partie posée à côté", legende: "Entraînement du samedi 28 novembre 2026 : notation algébrique et analyse." },
  { fichier: "photo-16", alt: "Deux jeunes joueurs notent leurs coups sur leur feuille de partie devant un échiquier et une pendule, dans la salle d'entraînement", legende: "Entraînement du samedi 28 novembre 2026 : notation algébrique et analyse." },
  { fichier: "photo-11", alt: "Un jeune joueur réfléchit la main sur la joue devant son échiquier, au milieu des autres joueurs de la salle", legende: "Championnat de Seine-Maritime Jeunes, Gonfreville-l'Orcher (14 et 15 novembre 2026)." },
  { fichier: "photo-12", alt: "Un jeune joueur déplace une pièce sur un échiquier, avec les pendules numériques allumées, dans une rangée de parties en cours", legende: "Championnat de Seine-Maritime Jeunes, Gonfreville-l'Orcher (14 et 15 novembre 2026)." },
  { fichier: "photo-13", alt: "Portrait d'un jeune joueur à lunettes concentré qui s'apprête à déplacer une pièce", legende: "Championnat de Seine-Maritime Jeunes, Gonfreville-l'Orcher (14 et 15 novembre 2026)." },
  { fichier: "photo-14", alt: "Un jeune joueur sourit en tenant une coupe dans la salle de jeu, devant deux adultes", legende: "Championnat de Seine-Maritime Jeunes, Gonfreville-l'Orcher (14 et 15 novembre 2026)." },
  { fichier: "photo-08", alt: "Deux joueurs face à face au premier plan et une longue rangée d'échiquiers dans la salle de l'Hôtel de Ville de Doudeville", legende: "Championnat par équipes à l'Hôtel de Ville de Doudeville (7 novembre 2026)." },
  { fichier: "photo-09", alt: "Rangée d'échiquiers sous la charpente en bois de la salle de l'Hôtel de Ville de Doudeville, avec les joueurs concentrés", legende: "Championnat par équipes à l'Hôtel de Ville de Doudeville (7 novembre 2026)." },
  { fichier: "photo-10", alt: "Deux joueurs de part et d'autre d'un échiquier en pleine partie", legende: "Championnat par équipes (week-end des 7 et 8 novembre 2026)." },
  { fichier: "photo-05", alt: "Cinq membres du club posent ensemble sur un chemin bordé d'arbres", legende: "Championnat par équipes à Gonfreville-l'Orcher (11 octobre 2026)." },
  { fichier: "photo-06", alt: "Un joueur du club concentré devant son échiquier, dans une salle de tournoi", legende: "Championnat par équipes à Gonfreville-l'Orcher (11 octobre 2026)." },
  { fichier: "photo-07", alt: "Vue d'ensemble de la salle de jeu, remplie de joueurs devant leurs échiquiers", legende: "Championnat par équipes à Gonfreville-l'Orcher (11 octobre 2026)." },
  { fichier: "photo-03", alt: "Une partie en cours au 19e Rapide d'Orcher la Tour, dans une grande salle garnie d'échiquiers", legende: "19e Rapide d'Orcher la Tour, Gonfreville-l'Orcher (4 octobre 2026)." },
  { fichier: "photo-04", alt: "Trois joueurs posent devant une vitrine de trophées", legende: "19e Rapide d'Orcher la Tour, Gonfreville-l'Orcher (4 octobre 2026)." },
  { fichier: "photo-01", alt: "Partie d'échecs géants devant la mairie de Doudeville", legende: "" },
  { fichier: "photo-02", alt: "Premier logo du club : un cavalier blanc sur un damier rouge et jaune, avec les lettres D, A, E et une fleur bleue", legende: "Le tout premier logo du club, créé par Hubert Paillette il y a une trentaine d'années." },
];

/* Classement des joueurs du club au Challenge départemental (comité départemental d'échecs de Seine-Maritime).
   pl = place au classement général ; total = nombre de points total (points + bonus). Source : document transmis par le club. */
const CHALLENGE_DEPARTEMENTAL = [
  { pl: 5, nom: "Cruchon Wilfried", cat: "SenM", total: "48,00" },
  { pl: 26, nom: "Paillette Hubert", cat: "VetM", total: "28,00" },
  { pl: 56, nom: "Khettache Nassim", cat: "CadM", total: "20,50" },
  { pl: 61, nom: "Grignoux Yannick", cat: "SepM", total: "19,00" },
  { pl: 75, nom: "Hebert Jacky", cat: "VetM", total: "16,00" },
  { pl: 99, nom: "Douville Alexandre", cat: "JunM", total: "13,00" },
  { pl: 100, nom: "Bulard Laurent", cat: "VetM", total: "13,00" },
  { pl: 125, nom: "Gentet Elouan", cat: "MinM", total: "10,50" },
  { pl: 137, nom: "Vauclin Jacques", cat: "VetM", total: "9,00" },
  { pl: 213, nom: "Mendes Alexis", cat: "SenM", total: "7,00" },
  { pl: 245, nom: "Archimbaud Kenan", cat: "SenM", total: "6,00" },
  { pl: 246, nom: "Angot David", cat: "SenM", total: "6,00" },
  { pl: 284, nom: "Cinna Lionel", cat: "SenM", total: "5,50" },
  { pl: 285, nom: "Chemin Marc", cat: "VetM", total: "5,50" },
  { pl: 286, nom: "Guesdon Philippe", cat: "VetM", total: "5,50" },
  { pl: 316, nom: "Sery Elvin", cat: "MinM", total: "5,00" },
  { pl: 317, nom: "Pointel David", cat: "SenM", total: "5,00" },
  { pl: 319, nom: "Lecoutre Samuel", cat: "CadM", total: "5,00" },
  { pl: 322, nom: "Brault Vincenzo", cat: "PupM", total: "5,00" },
  { pl: 352, nom: "Wallerich Anatole", cat: "CadM", total: "4,50" },
  { pl: 365, nom: "Zayakh Rayane", cat: "MinM", total: "4,00" },
  { pl: 370, nom: "Auber Ryan", cat: "MinM", total: "4,00" },
  { pl: 380, nom: "Dutertre Nicolas", cat: "SepM", total: "3,50" },
  { pl: 383, nom: "Auber Rayan", cat: "MinM", total: "3,00" },
  { pl: 385, nom: "Lecomte Louis", cat: "VetM", total: "3,00" },
  { pl: 388, nom: "Le Marc Emeric", cat: "BenM", total: "3,00" },
];

/* Licenciés actifs du club (nom, prénom, n° FFE, Elo standard/rapide/blitz), par ordre alphabétique du nom.
   Source : export des licences FFE. Page non indexée, accessible uniquement depuis "Le club". */
const LICENCIES = [
  { nom: "Angot", prenom: "David", licence: "Z82469", elo: "1399 E", eloRapide: "1688 F", eloBlitz: "1199 E" },
  { nom: "Annet-Hue", prenom: "Evan", licence: "X52584", elo: "1299 E", eloRapide: "1535 F", eloBlitz: "920 E" },
  { nom: "Archimbaud", prenom: "Kenan", licence: "V08998", elo: "1708 F", eloRapide: "1644 F", eloBlitz: "1653 E" },
  { nom: "Baudet", prenom: "Axel", licence: "Z68428", elo: "1299 E", eloRapide: "799 E", eloBlitz: "799 E" },
  { nom: "Brault", prenom: "Vincenzo", licence: "X72710", elo: "1299 E", eloRapide: "1405 F", eloBlitz: "799 E" },
  { nom: "Carre", prenom: "Valentin", licence: "Z85352", elo: "1299 E", eloRapide: "999 E", eloBlitz: "999 E" },
  { nom: "Chemin", prenom: "Marc", licence: "Y16884", elo: "1437 F", eloRapide: "1475 F", eloBlitz: "1476 E" },
  { nom: "Cinna", prenom: "Lionel", licence: "V64790", elo: "1399 E", eloRapide: "1457 F", eloBlitz: "1456 E" },
  { nom: "Colignon", prenom: "Charles", licence: "T05922", elo: "1299 E", eloRapide: "799 E", eloBlitz: "799 E" },
  { nom: "Cruchon", prenom: "Wilfried", licence: "Z50926", elo: "1624 F", eloRapide: "1542 F", eloBlitz: "1199 E" },
  { nom: "Deslandre", prenom: "Anatole", licence: "V57495", elo: "1299 E", eloRapide: "1199 E", eloBlitz: "999 E" },
  { nom: "Dutertre", prenom: "Nicolas", licence: "Z69185", elo: "1399 E", eloRapide: "1199 E", eloBlitz: "1199 E" },
  { nom: "Dylinskiy", prenom: "Kirill", licence: "T19165", elo: "1399 E", eloRapide: "1199 E", eloBlitz: "1199 E" },
  { nom: "Gaetan", prenom: "Jean François", licence: "T10595", elo: "1399 E", eloRapide: "1199 E", eloBlitz: "1199 E" },
  { nom: "Garot", prenom: "Nicolas", licence: "N57705", elo: "1585 F", eloRapide: "1646 F", eloBlitz: "1633 E" },
  { nom: "Gentet", prenom: "Elouan", licence: "Z50927", elo: "1576 F", eloRapide: "1454 F", eloBlitz: "1199 E" },
  { nom: "Gombrowicz", prenom: "Cyrille", licence: "U50918", elo: "1585 F", eloRapide: "1539 F", eloBlitz: "1525 E" },
  { nom: "Gonthier", prenom: "Gabin", licence: "T10585", elo: "1299 E", eloRapide: "799 E", eloBlitz: "799 E" },
  { nom: "Gonthier", prenom: "Soan", licence: "T10588", elo: "1299 E", eloRapide: "999 E", eloBlitz: "999 E" },
  { nom: "Guyot", prenom: "Benjamin", licence: "T15974", elo: "1299 E", eloRapide: "999 E", eloBlitz: "999 E" },
  { nom: "Hautot Delisle", prenom: "Erwan", licence: "X76478", elo: "1299 E", eloRapide: "940 N", eloBlitz: "999 E" },
  { nom: "Hebert", prenom: "Jacky", licence: "L08866", elo: "1441 F", eloRapide: "1170 N", eloBlitz: "1399 E" },
  { nom: "Lecomte", prenom: "Louis", licence: "T64839", elo: "1489 F", eloRapide: "1418 F", eloBlitz: "880 E" },
  { nom: "Lecoutre", prenom: "Samuel", licence: "Z63856", elo: "1299 E", eloRapide: "1512 F", eloBlitz: "1199 E" },
  { nom: "Lenoble", prenom: "Philippe", licence: "T05907", elo: "1399 E", eloRapide: "1199 E", eloBlitz: "1199 E" },
  { nom: "Martin", prenom: "Richard", licence: "V57496", elo: "1485 F", eloRapide: "1558 F", eloBlitz: "1199 E" },
  { nom: "Paillette", prenom: "Hubert", licence: "N07004", elo: "1491 F", eloRapide: "1460 N", eloBlitz: "1520 N" },
  { nom: "Palmero", prenom: "Ezio", licence: "T05929", elo: "1299 E", eloRapide: "799 E", eloBlitz: "799 E" },
  { nom: "Pointel", prenom: "David", licence: "W12660", elo: "1399 E", eloRapide: "1562 F", eloBlitz: "1399 E" },
  { nom: "Sery", prenom: "Elvin", licence: "X76458", elo: "1422 F", eloRapide: "1494 F", eloBlitz: "1230 E" },
  { nom: "Tabouret", prenom: "Yann", licence: "T16723", elo: "1299 E", eloRapide: "999 E", eloBlitz: "999 E" },
  { nom: "Tronel", prenom: "Benoit", licence: "X82008", elo: "1299 E", eloRapide: "1199 E", eloBlitz: "999 E" },
  { nom: "Varin", prenom: "Herve", licence: "C51779", elo: "1648 F", eloRapide: "1870 N", eloBlitz: "1870 E" },
];

/* Vidéos (hébergées sur YouTube, lecteur sans cookies chargé au clic). La plus récente en premier.
   video : lien YouTube complet ou identifiant de 11 caractères ; date (AAAA-MM-JJ), legende, vignette et format (dimensions réelles de la vidéo : "4 / 5", "9 / 16", "4 / 3" ; "16 / 9" par défaut) sont facultatives.
   Exemple : { video: "https://youtu.be/XXXXXXXXXXX", titre: "Tournoi de Doudeville", date: "2027-01-24", legende: "Les meilleurs moments." } */
const VIDEOS = [
];

/* Archives reprises de l'ancien site (dae-doudeville.clubeo.com, 2013-2016).
   photos : { fichier (dans images/archives/), alt, legende } */
const ARCHIVES = {
  histoire: {
    note: "Texte publié sur l'ancien site du club en juin 2014 : les informations sont celles de cette date.",
    paragraphes: [
      "Le club de Doudeville a été créé le 1er avril 1997 par Hubert Paillette, avec l'aide de Louison Tartarin, ancien maire de Doudeville, et de l'association Doudeville Accueil, alors présidée par Bernard Vossier, Claire Leborgne étant secrétaire.",
      "Le club prend le nom définitif de Doudeville Accueil Échecs le 30 décembre 2003, suite à l'affiliation à la Jeunesse et aux Sports, selon la loi Buffet du 19 janvier 2000.",
      "Le lieu de jeu se situe au 1er étage de l'Hôtel de Ville de Doudeville, après avoir occupé plusieurs endroits dans la ville et accompagné ainsi les transformations et aménagements des loisirs de la commune.",
      "Le club compte, en moyenne, environ une cinquantaine d'adhérents venant de la région de Doudeville et d'établissements scolaires. Il compte parmi son effectif des champions de Seine-Maritime ainsi que de Haute-Normandie. Certains joueurs ont même participé aux championnats de France à Amiens et à Reims, notamment Alexis Defrance, Olivier Souillard et Léa Beintein.",
      "Le club a été champion par équipe dans le championnat régional en 2003, ainsi que champion en Nationale 4 chez les jeunes en 2006.",
      "Sur le plan scolaire, nos joueurs ont participé à plusieurs championnats d'académie avec leur école, collège ou lycée. Le collège A. Raimbourg de Doudeville a remporté deux fois le championnat de l'académie de Rouen et participé à la finale d'académie, notamment à Cergy-Pontoise et à Hyères dans le Var. Les lycéens du lycée Jean XXIII d'Yvetot ont été deux fois en finale à Cannes.",
      "Le club intervient dans le milieu scolaire, notamment à Jean Breton de Doudeville sur l'heure du midi le mardi, au collège Bobée d'Yvetot le vendredi midi, et à l'école de Grugny le mardi et le vendredi, dans le cadre du réaménagement scolaire.",
    ],
  },
  actus: [
    { date: "2015-04-04", titre: "Championnats jeunes individuels",
      texte: "Les championnats régionaux, qui se sont déroulés à Bonneville-sur-Iton dans l'Eure en février, ont vu la victoire de notre petit-poussin Lilian B., avec 7 victoires sur 7. Il était déjà champion de Seine-Maritime, également avec 7 victoires sur 7, à Gonfreville-l'Orcher en octobre dernier." },
    { date: "2013-05-20", titre: "Tournoi de blitz à Dieppe",
      texte: "Deux joueurs de Doudeville sont qualifiés. Le tournoi de blitz qui s'est déroulé à Dieppe tout au long de la saison 2012-2013 a vu la qualification pour la finale, en juin à Dieppe, de Yannick Grignoux et d'un autre joueur du club. Rendez-vous au « Tout va bien » à 10 h le samedi 8 juin." },
    { date: "2013-02-09", titre: "Le club crée son site Internet",
      texte: "Doudeville Accueil Échecs ouvre son premier site officiel, pour communiquer avec ses joueurs, ses dirigeants, ses partenaires et toute personne suivant la vie du club." },
  ],
  photos: [
    { fichier: "echiquier-2013.jpg", alt: "Un échiquier avec ses pièces disposées pour le début de partie", legende: "Album du 9 février 2013" },
  ],
};

/* Équipe jeunes (Nationale III Jeunes) : composition de l'équipe de 4 (numéros de licence ; nom, prénom et Elo viennent de LICENCIES).
   Baudet Axel, Brault Vincenzo, Gentet Elouan, Gonthier Soan. */
const JEUNES_JOUEURS = ["Z68428", "X72710", "Z50927", "T10588"];

/* Équipe jeunes (Nationale III Jeunes) : résultats PROVISOIRES donnés par le club, en attendant leur saisie sur le site de la FFE.
   Clé : "ronde-Blancs-Noirs" (noms comme dans calendrier.js), valeur "points des Blancs-points des Noirs".
   Un score publié par la FFE remplace toujours celui-ci : supprimer une ligne quand la FFE a le score. */
const JEUNES_PROVISOIRE = {};   // vide : la FFE a saisi les scores du 05/12/2026 (identiques) ; y remettre un score seulement en attendant la FFE

/* Challenge des parties rapides 2026-2027.
   date (AAAA-MM-JJ) si le jour est connu, sinon quand (texte libre). confirme:false => "À confirmer" ; annule:true => "Annulé". */
const CHALLENGE = {
  titre: "Challenge des parties rapides 2026-2027",
  rondes: [
    { ronde: "1", date: "2026-10-04", lieu: "Gonfreville-l'Orcher", confirme: true },
    { ronde: "2", date: "2026-11-14", lieu: "Criquebeuf-en-Caux", confirme: false, annule: true },
    { ronde: "3", date: "2026-12-06", lieu: "Dieppe", confirme: true },
    { ronde: "4", date: "2027-01-24", lieu: "Doudeville", confirme: true },
    { ronde: "5", date: "2027-02-14", lieu: "Petit-Caux", confirme: true },
    { ronde: "6", date: "2027-03-14", lieu: "Sotteville-lès-Rouen", confirme: false },
    { ronde: "7", date: "2027-04-11", lieu: "Saint-Étienne-du-Rouvray", confirme: true },
    { ronde: "8", quand: "Avril 2027", lieu: "Bonsecours", confirme: false },
    { ronde: "9", quand: "Mai 2027", lieu: "Rouen", confirme: false },
    { ronde: "10", quand: "Juin 2027", lieu: "Gournay-en-Bray", confirme: false },
  ],
};

/* Trophée départemental 76 2026-2027 (comité départemental). Matchs par équipes de 4 joueurs, à 14 h 15, cadence 50 min + 10 s.
   Source : calendrier et règlement transmis par le comité. Lieux à ajouter (champ lieu) quand ils seront connus. */
/* Trophée départemental 76, groupe A (10 équipes, 9 rondes). Calendrier de Doudeville recopié du site de la FFE (Equipes.aspx?Groupe=2158),
   mis à jour À LA MAIN : match = [Blancs, Noirs] comme sur la FFE, lieu = salle du match. `reporte: true` (sans date) = ronde reportée. */
const TROPHEE = {
  titre: "Trophée départemental 76 2026-2027",
  infos: "Groupe A · Équipes de 4 joueurs · Cadence : 50 min + 10 s par coup",
  source: "https://www.echecs.asso.fr/Equipes.aspx?Groupe=2158",
  maj: "2026-12-14",
  rondes: [
    { ronde: "1", date: "2026-12-12", heure: "14:00", match: ["Petit Caux", "Doudeville"], lieu: "Petit Caux", score: "2-1" },
    { ronde: "2", date: "2027-01-16", heure: "14:00", match: ["Doudeville", "Bonsecours"], lieu: "Bonsecours" },
    { ronde: "3", date: "2027-02-13", heure: "14:00", match: ["St-Etienne", "Doudeville"], lieu: "Doudeville" },
    { ronde: "4", date: "2027-02-13", heure: "16:15", match: ["Doudeville", "Rouen 2"], lieu: "Doudeville" },
    { ronde: "5", date: "2027-03-13", heure: "14:00", match: ["Doudeville", "Rouen 1"], lieu: "Doudeville" },
    { ronde: "6", date: "2027-04-10", heure: "14:00", match: ["Rouen 3", "Doudeville"], lieu: "Doudeville" },
    { ronde: "7", date: "2027-04-10", heure: "16:15", match: ["Doudeville", "Grand-Quevilly"], lieu: "Doudeville" },
    { ronde: "8", date: "2027-05-15", heure: "14:00", match: ["Doudeville", "Sotteville 1"], lieu: "Sotteville" },
    { ronde: "9", date: "2027-06-05", heure: "14:00", match: ["Sotteville 2", "Doudeville"], lieu: "Sotteville" },
  ],
};

/* Équipes et leurs calendriers */
/* joueurs : numéros de licence (nom, prénom et Elo sont repris de LICENCIES, donc mis à jour automatiquement) ; capitaine : numéro de licence du capitaine. */
const EQUIPES = [
  {
    id: "d1",
    nom: "Doudeville 1",
    categorie: "Seniors",
    competition: "Régionale Normandie — Groupe D",
    source: "https://www.echecs.asso.fr/EquipesCalendrier.aspx?Ref=2635&Saison=3000",
    joueurs: ["V08998", "V57495", "Z69185", "N57705", "U50918", "T05907", "V57496", "N07004", "C51779", "X72710"],
    capitaine: "N07004",
  },
  {
    id: "d2",
    nom: "Doudeville 2",
    categorie: "Seniors",
    competition: "Régionale Normandie — Groupe D",
    source: "https://www.echecs.asso.fr/EquipesCalendrier.aspx?Ref=2635&Saison=3000",
    joueurs: ["Y16884", "Z50926", "Z50927", "X76478", "L08866", "T64839", "Z63856", "X82008", "T10595", "Z85352", "X76458"],
    capitaine: "Y16884",
  },
];

/* Les rondes et les résultats sont dans calendrier.js, mis à jour automatiquement depuis le site de la FFE. */
