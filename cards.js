const todayCards = [
  {
    reference: "Écriture Sainte",
    part: "I.1.2.3",
    arbo: "Première partie : La profession de la foi › Première section : « Je crois » – « Nous croyons » › Chapitre deuxième : Dieu à la rencontre de l'homme › Article 3 : La Sainte Écriture › IV. Le Canon des Écritures",
    question: "Selon le CEC, combien de livres au total compose le canon catholique de la Bible (Ancien et Nouveau Testament réunis) ?",
    choices: ["66", "73", "76", "81"],
    correct: 1,
    explanation: "Le CEC liste 46 livres pour l'Ancien Testament et 27 pour le Nouveau, soit 73 au total.",
    source: "CEC §120",
    more: "Le canon protestant en compte 66, en excluant les livres deutérocanoniques (comme 2 Maccabées ou la Sagesse)."
  },
  {
    reference: "Morale (loi naturelle)",
    part: "III.1.3.1",
    arbo: "Troisième partie : La vie dans le Christ › Première section : La vocation de l'homme, la vie dans l'Esprit › Chapitre troisième : Le salut de Dieu, la Loi et la Grâce › Article 1 : La loi morale › I. La loi morale naturelle",
    question: "Selon le CEC, quelle qualité fondamentale caractérise la loi morale naturelle ?",
    choices: [
      "Elle varie légitimement selon les cultures",
      "Elle est immuable et universelle",
      "Elle n'engage que les baptisés",
      "Elle a été abrogée par la grâce du Nouveau Testament"
    ],
    correct: 1,
    explanation: "Le CEC affirme qu'elle est « immuable » et que son autorité « s'étend à tous les hommes », même reniée elle ne peut être effacée du cœur de l'homme.",
    source: "CEC §1954-1958",
    more: "Seule son application concrète varie selon les époques et cultures — pas les principes eux-mêmes."
  },
  {
    reference: "Mariologie",
    part: "I.2.3.9",
    arbo: "Première partie : La profession de la foi › Deuxième section : La profession de la foi chrétienne › Chapitre troisième : Je crois en l'Esprit Saint › Article 9 : « Je crois à la Sainte Église catholique » › Paragraphe 6 : Marie, Mère du Christ, Mère de l'Église",
    question: "Le dogme de l'Assomption de la Vierge Marie a été proclamé par quel pape, en quelle année ?",
    choices: ["Pie IX, en 1854", "Pie XII, en 1950", "Jean XXIII, en 1962", "Léon XIII, en 1891"],
    correct: 1,
    explanation: "Le CEC cite la proclamation du dogme de l'Assomption par Pie XII en 1950.",
    source: "CEC §966",
    more: "À ne pas confondre avec l'Immaculée Conception (Pie IX, 1854), qui porte sur le début et non la fin de la vie de Marie."
  },
  {
    reference: "Sacrements",
    part: "II.2.1.3",
    arbo: "Deuxième partie : La célébration du mystère chrétien › Deuxième section : Les sept sacrements de l'Église › Chapitre premier : Les sacrements de l'initiation chrétienne › Article 3 : Le sacrement de l'Eucharistie › I. L'Eucharistie, source et sommet de la vie ecclésiale",
    question: "Le CEC, citant saint Thomas d'Aquin, qualifie l'Eucharistie parmi les sept sacrements comme quoi ?",
    choices: [
      "le premier sacrement reçu",
      "le sacrement des sacrements, fin de tous les autres",
      "un sacrement facultatif",
      "le seul sacrement renouvelable chaque jour"
    ],
    correct: 1,
    explanation: "« Tous les autres sacrements sont ordonnés à celui-ci comme à leur fin » — l'Eucharistie tient une place unique parmi les sept.",
    source: "CEC §1211",
    more: "Cette place centrale explique pourquoi elle est dite « source et sommet » de toute la vie de l'Église."
  },
  {
    reference: "Sacrements",
    part: "II.1.1.2",
    arbo: "Deuxième partie : La célébration du mystère chrétien › Première section : L'économie sacramentelle › Chapitre premier : Le mystère pascal dans le temps de l'Église › Article 2 : Le mystère pascal dans les sacrements de l'Église › II. Les sacrements de l'Église",
    question: "Quels sont les trois sacrements qui impriment un caractère indélébile et ne peuvent donc jamais être répétés ?",
    choices: [
      "Baptême, Eucharistie, Mariage",
      "Baptême, Confirmation, Ordre",
      "Confirmation, Pénitence, Onction des malades",
      "Ordre, Mariage, Onction des malades"
    ],
    correct: 1,
    explanation: "Baptême, Confirmation et Ordre laissent un « caractère » indélébile dans l'âme ; les autres sacrements peuvent, eux, être reçus plusieurs fois.",
    source: "CEC §1121",
    more: "L'Ordre comporte trois degrés — épiscopat, presbytérat, diaconat — mais seuls les deux premiers relèvent du sacerdoce ; le diaconat est un degré de service, distinct."
  }
];

// Lundi (weekHistory[0]) — 5 questions distinctes, vérifiées sur vatican.va
const mondayCards = [
  {
    reference: "Concile de Nicée, 325",
    part: "I.2.1.1",
    arbo: "Première partie : La profession de la foi › Deuxième section : La profession de la foi chrétienne › Chapitre premier : Je crois en Dieu le Père › Article 1 : « Je crois en Dieu le Père tout-puissant, créateur du ciel et de la terre » › Paragraphe 2 : Le Père",
    question: "Selon le CEC, qu'a confessé l'Église au premier concile œcuménique de Nicée, en 325, à propos du Fils ?",
    choices: [
      "Qu'il est une simple créature de Dieu",
      "Qu'il est « consubstantiel » au Père, un seul Dieu avec lui",
      "Qu'il n'a qu'une nature, purement divine",
      "Qu'il procède du Père et de l'Esprit"
    ],
    correct: 1,
    explanation: "Le CEC rapporte qu'à Nicée, l'Église a confessé le Fils « consubstantiel » (« homoousios ») au Père — un seul Dieu avec lui, contre l'arianisme qui en faisait une créature.",
    source: "CEC §242",
    more: "Le concile de Constantinople (381) reprendra et complétera cette expression dans le Symbole encore récité aujourd'hui."
  },
  {
    reference: "Sermon sur la montagne",
    part: "III.1.1.2",
    arbo: "Troisième partie : La vie dans le Christ › Première section : La vocation de l'homme, la vie dans l'Esprit › Chapitre premier : La dignité de la personne humaine › Article 2 : Notre vocation à la béatitude › I. Les béatitudes",
    question: "Combien de béatitudes le CEC recense-t-il, à la suite de Matthieu 5 ?",
    choices: ["5", "7", "8", "10"],
    correct: 2,
    explanation: "Le CEC cite la liste complète des béatitudes de Matthieu 5 : huit, des « pauvres de cœur » aux « persécutés pour la justice ».",
    source: "CEC §1716",
    more: "Le CEC précise qu'elles reprennent et accomplissent les promesses faites au peuple élu depuis Abraham, non plus ordonnées à une terre mais au Royaume des cieux."
  },
  {
    reference: "Vertus théologales",
    part: "III.1.1.7",
    arbo: "Troisième partie : La vie dans le Christ › Première section : La vocation de l'homme, la vie dans l'Esprit › Chapitre premier : La dignité de la personne humaine › Article 7 : Les vertus › II. Les vertus théologales",
    question: "Selon le CEC, combien de vertus théologales y a-t-il, et lesquelles ?",
    choices: [
      "Deux : la foi et la charité",
      "Trois : la foi, l'espérance et la charité",
      "Quatre : les mêmes que les vertus cardinales",
      "Sept, en comptant les dons de l'Esprit"
    ],
    correct: 1,
    explanation: "Le CEC cite 1 Corinthiens 13,13 : « il y a trois vertus théologales : la foi, l'espérance et la charité ».",
    source: "CEC §1813",
    more: "Contrairement aux vertus humaines acquises par l'effort, le CEC précise qu'elles sont « infusées par Dieu dans l'âme des fidèles »."
  },
  {
    reference: "Vertus cardinales",
    part: "III.1.1.7",
    arbo: "Troisième partie : La vie dans le Christ › Première section : La vocation de l'homme, la vie dans l'Esprit › Chapitre premier : La dignité de la personne humaine › Article 7 : Les vertus › I. Les vertus humaines",
    question: "Le CEC nomme quatre vertus « cardinales », qui jouent un rôle charnière. Lesquelles ?",
    choices: [
      "Foi, espérance, charité, humilité",
      "Prudence, justice, force, tempérance",
      "Sagesse, science, conseil, piété",
      "Patience, bonté, douceur, fidélité"
    ],
    correct: 1,
    explanation: "Le CEC les nomme explicitement : « la prudence, la justice, la force et la tempérance », en citant le livre de la Sagesse (8,7).",
    source: "CEC §1805",
    more: "Le terme « cardinal » vient du latin cardo, le gond : toutes les autres vertus morales s'articulent, selon le CEC, autour de ces quatre-là."
  },
  {
    reference: "Notre Père",
    part: "IV.2.–.3",
    arbo: "Quatrième partie : La prière chrétienne › Deuxième section : La prière du Seigneur, « Notre Père ! » › Article 3 : Les sept demandes",
    question: "Selon le CEC, combien de demandes compte le Notre Père, et comment se répartissent-elles ?",
    choices: [
      "Cinq demandes, sans structure particulière",
      "Sept demandes : trois tournées vers Dieu, quatre vers nos besoins",
      "Dix demandes, comme les commandements",
      "Trois demandes seulement"
    ],
    correct: 1,
    explanation: "Le CEC parle de « sept demandes, sept bénédictions » : les trois premières « théologales » tournées vers la gloire du Père, les quatre dernières offrant notre misère à sa grâce.",
    source: "CEC §2803",
    more: "Le CEC file la métaphore de la vague : une première vague nous porte vers Dieu, une seconde redescend vers nos besoins concrets (pain, pardon, épreuve, mal)."
  }
];

// Mercredi (weekHistory[2]) — 5 questions distinctes, vérifiées sur vatican.va
const wednesdayCards = [
  {
    reference: "Trinité",
    part: "I.2.1.1",
    arbo: "Première partie : La profession de la foi › Deuxième section : La profession de la foi chrétienne › Chapitre premier : Je crois en Dieu le Père › Article 1 : « Je crois en Dieu le Père tout-puissant, créateur du ciel et de la terre » › Paragraphe 2 : Le Père",
    question: "Le concile de Florence (1439) juge « légitime et raisonnable » que la tradition occidentale confesse l'Esprit Saint comme procédant du Père et...",
    choices: ["du Père seul, à nouveau", "du Fils seul", "du Père et du Fils (Filioque)", "de la Trinité indistinctement"],
    correct: 2,
    explanation: "Le CEC explique que l'Occident affirme la procession de l'Esprit « du Père et du Fils » (Filioque), tandis que l'Orient insiste sur le Père comme origine première.",
    source: "CEC §246-247",
    more: "Ce désaccord théologique reste aujourd'hui un point de division réel avec les Églises orthodoxes."
  },
  {
    reference: "Ecclésiologie",
    part: "I.2.3.9",
    arbo: "Première partie : La profession de la foi › Deuxième section : La profession de la foi chrétienne › Chapitre troisième : Je crois en l'Esprit Saint › Article 9 : « Je crois à la Sainte Église catholique » › III. L'Église est catholique",
    question: "Vatican II enseigne que l'unique Église du Christ « subsiste » dans l'Église catholique — une formule plus prudente que « est ». Quelle expression latine emploie ce texte ?",
    choices: ["Est identica", "Subsistit in", "Continetur in", "Manet unica"],
    correct: 1,
    explanation: "Le CEC cite Lumen Gentium 8 : l'Église du Christ « est réalisée dans (subsistit in) l'Église catholique ».",
    source: "CEC §816",
    more: "Cette formule reconnaît aussi des « éléments nombreux de sanctification » présents hors des structures visibles de l'Église catholique."
  },
  {
    reference: "Eucharistie",
    part: "II.2.1.3",
    arbo: "Deuxième partie : La célébration du mystère chrétien › Deuxième section : Les sept sacrements de l'Église › Chapitre premier : Les sacrements de l'initiation chrétienne › Article 3 : Le sacrement de l'Eucharistie › V. Le sacrifice sacramentel, action de grâce, mémorial, présence",
    question: "Le concile de Trente, cité par le CEC, nomme « transsubstantiation » le changement du pain et du vin. En quoi consiste précisément ce changement ?",
    choices: [
      "Un changement d'apparence seulement",
      "Un changement de toute la substance du pain et du vin",
      "Une union symbolique sans changement réel",
      "Un changement limité à l'hostie consacrée par l'évêque"
    ],
    correct: 1,
    explanation: "Le CEC cite Trente : « changement de toute la substance du pain en la substance du Corps du Christ (...) et de toute la substance du vin en la substance de son Sang ».",
    source: "CEC §1376",
    more: "Le CEC précise que cette présence est dite « réelle » non par exclusion des autres formes de présence du Christ, mais « par excellence »."
  },
  {
    reference: "Eschatologie",
    part: "I.2.3.12",
    arbo: "Première partie : La profession de la foi › Deuxième section : La profession de la foi chrétienne › Chapitre troisième : Je crois en l'Esprit Saint › Article 12 : « Je crois à la vie éternelle » › III. La purification finale ou Purgatoire",
    question: "Quel texte de l'Ancien Testament le CEC cite comme fondement scripturaire de la prière pour les défunts et de la doctrine du Purgatoire ?",
    choices: ["Le Livre de la Sagesse", "2 Maccabées", "Le Siracide", "Tobie"],
    correct: 1,
    explanation: "Le CEC cite 2 Maccabées 12,46 : Judas Maccabée fait offrir un sacrifice expiatoire pour ses soldats morts.",
    source: "CEC §1032",
    more: "2 Maccabées est un livre deutérocanonique, absent du canon protestant — ce qui explique en partie pourquoi cette doctrine reste spécifiquement catholique et orthodoxe."
  },
  {
    reference: "Morale",
    part: "III.1.1.8",
    arbo: "Troisième partie : La vie dans le Christ › Première section : La vocation de l'homme, la vie dans l'Esprit › Chapitre premier : La dignité de la personne humaine › Article 8 : Le péché › IV. La gravité du péché, péché mortel et véniel",
    question: "Selon le CEC, quelles sont les trois conditions requises ensemble pour qu'un péché soit mortel ?",
    choices: [
      "Intention mauvaise, absence de repentir, récidive",
      "Matière grave, pleine conscience, consentement délibéré",
      "Scandale public, préméditation, refus du sacrement",
      "Gravité objective, jeune âge, ignorance de la loi"
    ],
    correct: 1,
    explanation: "Le CEC cite Reconciliatio et Paenitentia : « matière grave », « pleine conscience » et « consentement délibéré » — les trois conditions sont cumulatives.",
    source: "CEC §1857",
    more: "Le CEC précise ensuite que l'ignorance affectée et l'endurcissement du cœur n'atténuent pas le caractère volontaire du péché : ils l'aggravent."
  }
];

const historyDecks = { 0: mondayCards, 2: wednesdayCards };

// Données illustratives
const weekHistory = [
  { label: "L", date: "Lundi 29 juillet",    done: true,  score: 4 },
  { label: "M", date: "Mardi 30 juillet",    done: false, score: 0 },
  { label: "M", date: "Mercredi 31 juillet", done: true,  score: 5 },
  { label: "J", date: "Jeudi 1 août",        done: true,  score: 4, isToday: true },
  { label: "V", date: "Vendredi 2 août",     done: false, score: 0, future: true },
  { label: "S", date: "Samedi 3 août",       done: false, score: 0, future: true },
  { label: "D", date: "Dimanche 4 août",     done: false, score: 0, future: true }
];

export { todayCards, historyDecks, weekHistory };
