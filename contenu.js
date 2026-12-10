/* =========================================================
   CONTENU DU SITE « Moi, psy ? »
   C’est le seul fichier à modifier pour mettre le site à jour.
   Règles simples :
   - garder les guillemets droits ' ' autour de chaque texte ;
   - pour une apostrophe dans un texte, utiliser ’ (apostrophe courbe) ;
   - garder la virgule à la fin de chaque ligne ou bloc.
   ========================================================= */
window.CONTENU = {

  /* ================= MÉTÉO YA MOTEMA ================= */
  /* Ajouter une situation : copier un bloc { ... }, changer cle (sans espace), nom, sens, equipements, astuce.
     Les équipements possibles : ecouteurs, ligne11, chaussures, powerbank, lampe, bouteille, bidon, bottes,
     impermeable, parapluie, calculatrice, carnet, patience, eventail, papiers, ventilateur. */
  situations: [
    { cle: 'embouteillage', nom: 'Embouteillage', sens: 'Je suis bloqué, j’ai beaucoup de choses en tête et je n’arrive plus à avancer.', equipements: ['ecouteurs', 'ligne11'], astuce: 'Mets tes écouteurs et respire : le bouchon finira par sauter. Et si vraiment rien ne bouge, la ligne 11 ne tombe jamais en panne.' },
    { cle: 'delestage', nom: 'Délestage', sens: 'Mon énergie fonctionne par intermittence. Je suis parfois en forme, parfois complètement à plat.', equipements: ['powerbank', 'lampe'], astuce: 'Quand le courant revient, recharge-toi un peu. Et garde une petite lampe allumée pour les moments sans.' },
    { cle: 'coupure', nom: 'Coupure d’eau', sens: 'Je suis à sec, j’ai besoin de me ressourcer.', equipements: ['bouteille', 'bidon'], astuce: 'Remplis ton bidon intérieur : une pause, un verre d’eau, quelqu’un qui te fait du bien.' },
    { cle: 'kozi', nom: 'Kozi zinda nde', precision: 'inondation', sens: 'Je suis submergé par mes émotions.', equipements: ['bottes', 'impermeable', 'parapluie'], astuce: 'Bottes aux pieds, parapluie ouvert : laisse passer l’eau, tu n’as pas à tout traverser d’un coup.' },
    { cle: 'transport', nom: 'Transport introuvable', sens: 'Je veux avancer, mais je ne trouve pas de moyen.', equipements: ['ligne11', 'chaussures'], astuce: 'Petit pas par petit pas : avancer doucement, c’est avancer quand même.' },
    { cle: 'taux', nom: 'Taux du jour', sens: 'Je vis au jour le jour et je m’adapte aux réalités du moment.', equipements: ['calculatrice'], astuce: 'Sors la calculatrice… et compte aussi ce qui va bien aujourd’hui.' },
    { cle: 'connexion', nom: 'Connexion mobulu', sens: 'Mes pensées sont désordonnées, j’ai du mal à suivre.', equipements: [], astuce: 'Pas d’équipement aujourd’hui. Laisse tes pensées se reconnecter tranquillement.' },
    { cle: 'lowbat', nom: 'Lowbat', sens: 'Je n’ai presque plus d’énergie.', equipements: ['powerbank'], astuce: 'Mode économie d’énergie : branche-toi sur ce qui te recharge vraiment.' },
    { cle: 'janviose', nom: 'Janviose', sens: 'Je ressens les effets de l’après-fêtes : fatigue, dépenses et difficultés à retrouver mon équilibre.', equipements: ['calculatrice', 'carnet', 'patience'], astuce: 'Calculatrice, carnet de budget… et beaucoup de patience. Février finit toujours par arriver.' }
  ],

  /* « On dit ça comment ? » : expressions validées par Ange */
  expressions: [
    { expression: 'Nzoto ezali corps humain', sens: 'Cette expression rappelle que nous sommes humains, que nous avons des limites et que nous ne pouvons pas toujours tout supporter.', langue: '', contexte: '', lieu: '' }
  ],

  /* ================= EXPLORER : LES 8 RUBRIQUES ================= */
  /* Ça mérite réflexion */
  articles: [
    // { titre: '', resume: '', texte: '', date: '2027-01-10', auteur: 'Ange', sources: [{ nom: '', lien: '' }], une: false },
  ],
  /* La parole à… */
  paroles: [
    // { auteur: '', presentation: '', titre: '', texte: '', date: '2027-01-10', une: false },
  ],
  /* Les tuyaux (date limite au format AAAA-MM-JJ) */
  tuyaux: [
    // { titre: '', type: 'Bourse', organisme: '', public: '', criteres: '', pays: 'RDC', limite: '2027-02-28', lien: '' },
  ],
  /* Yebela : découvertes et coups de cœur */
  yebela: [
    // { type: 'Livre', titre: '', auteur: '', note: 'Pourquoi ça mérite notre attention', lien: '' },
  ],

  /* ================= FOLIÉCRITURE ================= */
  foliecriture: [
    // { titre: '', date: '2027-01-10', texte: 'Premier paragraphe\n\nDeuxième paragraphe' },
  ],

  /* ================= BESOIN D’EN PARLER ? : STRUCTURES ================= */
  structures: [
    { nom: 'Centre neuro-psycho-pathologique (CNPP)', ville: 'Kinshasa', texte: 'Clinique universitaire de l’Université de Kinshasa pour la santé mentale et la santé du cerveau, sur la route de Kimwenza.', lien: 'https://acp.cd/science-sante-environnement/kinshasa-une-journee-porte-ouverte-pour-vulgariser-les-services-du-centre-neuro-psycho-pathologique/' },
    { nom: 'Centre de santé mentale Telema', ville: 'Kinshasa (Matete)', texte: 'Centre de santé mentale fondé par les Sœurs hospitalières du Sacré-Cœur.', lien: 'https://www.worldwidemagazine.org/?p=8130' },
    { nom: 'Centre neuropsychiatrique Docteur Joseph Guillain', ville: 'Lubumbashi', texte: 'Établissement spécialisé en santé mentale dans le Haut-Katanga.', lien: 'https://www.ecoi.net/en/document/1108212.html' },
    { nom: 'Hôpital neuropsychiatrique Saint Vincent de Paul', ville: 'Goma', texte: 'Hôpital neuropsychiatrique du Nord-Kivu.', lien: 'https://globalvoices.org/2025/08/02/goma-mental-health-support-for-conflict-victims-required-for-sustainable-peace-in-drc/' },
    { nom: 'Centre psychiatrique Soins de santé mentale', ville: 'Karhale, Bukavu (Sud-Kivu)', texte: 'Établissement spécialisé en santé mentale au Sud-Kivu.', lien: 'https://www.ecoi.net/en/document/1108212.html' },
    { nom: 'Centre de santé mentale de Katwambi', ville: 'Kasaï', texte: 'Établissement spécialisé en santé mentale au Kasaï.', lien: 'https://www.ecoi.net/en/document/1108212.html' }
  ],

  /* ---------- « COUCOU, MOI C’EST MAKADI ! » : LE RÉCIT ----------
     Un texte par étape. Pour faire un nouveau paragraphe : laisser une ligne vide (\n\n). */
  recit: {
    intro: "Je suis Ange. Et voici comment tout a commencé.",
    caractere: "Je suis quelqu’un d’hypersensible, ou plutôt, comme je le dis souvent, de très émotif. Je peux pleurer pour un rien, être touchée par un geste, une parole ou une situation. Je ne suis pas non plus quelqu’un de très bavard. Pendant longtemps, les gens ont confondu cette réserve avec de la timidité. Et moi aussi, d’ailleurs, je pensais être timide.\n\nJe suis également perfectionniste. Je prends beaucoup de temps pour réfléchir, peser mes décisions et parfois, je dois l’avouer, cela me complique la vie.",
    enfance: "Je suis jumelle. Et quand on grandit avec un jumeau, les comparaisons ne manquent pas. Mon frère est très bavard, sociable, ouvert aux autres et se fait facilement des amis. Moi, je suis plutôt son contraire sur certains aspects.\n\nJ’ai souvent entendu : « Mais toi, tu n’es pas comme ton frère ! »\n\nÀ force de l’entendre, je me suis parfois sentie différente. Je voulais comprendre pourquoi nous étions si différents et surtout apprendre à mieux me connaître. Qui suis-je ? Pourquoi est-ce que je réagis de cette manière ? Pourquoi certaines choses me touchent-elles autant ?",
    tieche: "C’est assez tôt, alors que j’étais encore enfant, que j’ai découvert les livres de Maurice Tièche. Je suis tombée sur un ouvrage qui abordait notamment l’enfant, son comportement et son développement. J’ai été fascinée par cette lecture.\n\nÀ l’époque, je ne savais pas vraiment que je faisais mes premiers pas dans ce qui allait devenir un véritable centre d’intérêt : la psychologie.\n\nEn grandissant, j’ai découvert un autre tome. Malheureusement, j’ai fini par le perdre. Mais je garde un souvenir particulier de ces lectures.",
    daco: "En 2024, en passant près de mon bureau, je suis tombée sur un bouquiniste. Parmi les livres proposés, il y avait Les prodigieuses victoires de la psychologie, de Pierre Daco.\n\nJ’y ai vu presque un clin d’œil du destin.\n\nLe livre abordait notamment la dépression, la timidité, l’équilibre et bien d’autres dimensions de notre vie psychologique. Je l’ai acheté et cette rencontre a ravivé mon envie d’explorer davantage ces questions.",
    x: "J’ai commencé par écrire sur X. Je partageais des réflexions, des questionnements et des observations autour de la psychologie et de nos comportements.\n\nPuis, j’ai arrêté pendant un moment.",
    podcast: "J’avais envie de passer à autre chose, de donner une nouvelle dimension à cette initiative. J’ai alors annoncé mon projet sur les réseaux sociaux.\n\nUn ami m’a un jour demandé où trouver les liens du podcast. Le problème ? Il n’y avait encore aucun podcast !\n\nSa question m’a fait sourire, mais elle m’a aussi poussée à me demander : pourquoi ne pas le créer, finalement ?\n\nMon expérience dans la communication m’a beaucoup aidée. J’ai appris à faire du montage, à travailler sur la production et à transformer cette idée en quelque chose de concret.\n\nC’est ainsi que Moi, psy ? a progressivement pris forme.",
    vision: "Parce que je reste cette personne qui aime comprendre, questionner et observer. Celle qui se pose beaucoup de questions et qui trouve dans la psychologie une manière d’explorer l’être humain.\n\nAvec Moi, psy ?, je souhaite partager cette curiosité, ouvrir des conversations, déconstruire certaines idées reçues et rendre les sujets psychologiques plus accessibles.\n\nJe n’ai pas toutes les réponses. Je suis moi aussi dans un cheminement, dans une démarche d’apprentissage et de découverte.\n\nEt si nous prenions simplement le temps d’en parler ?",
    fin: "Bienvenue dans mon univers. Bienvenue dans Moi, psy ?"
  },

  /* ---------- LA RECO DE LA SEMAINE (page Lectures) ---------- */
  semaine: {
    occasion: '',            // ex. 'Pour la Journée mondiale de la santé mentale'
    musique: { titre: '', artiste: '', lien: '' },
    lecture: { titre: '', auteur: '', mot: '' }
  },

  /* ---------- JOURNÉES MONDIALES (format 'MM-JJ') ---------- */
  journees: [
    { date: '03-08', nom: 'Journée internationale des droits des femmes', texte: 'Charge mentale, violences, place des femmes : parlons-en.' },
    { date: '03-20', nom: 'Journée internationale du bonheur', texte: 'Et si on parlait des petites (grandes) victoires ?' },
    { date: '04-02', nom: 'Journée mondiale de sensibilisation à l’autisme', texte: 'Mieux comprendre pour mieux inclure.' },
    { date: '04-07', nom: 'Journée mondiale de la santé', texte: 'Pas de santé sans santé mentale.' },
    { date: '05-15', nom: 'Journée internationale des familles', texte: 'La famille, premier lieu où l’on apprend à parler de ses émotions.' },
    { date: '06-26', nom: 'Journée internationale contre l’abus et le trafic de drogues', texte: 'Comprendre les addictions sans juger.' },
    { date: '08-12', nom: 'Journée internationale de la jeunesse', texte: 'La santé mentale des jeunes, une priorité.' },
    { date: '09-10', nom: 'Journée mondiale de la prévention du suicide', texte: 'Écouter, oser demander, ne pas rester seul·e.' },
    { date: '10-01', nom: 'Journée internationale des personnes âgées', texte: 'La solitude des aînés, un sujet de santé mentale.' },
    { date: '10-10', nom: 'Journée mondiale de la santé mentale', texte: 'La grande journée de « Moi, psy ? ».' },
    { date: '11-13', nom: 'Journée mondiale de la gentillesse', texte: 'Un mot doux peut changer une journée.' },
    { date: '11-19', nom: 'Journée internationale des hommes', texte: 'Les hommes aussi ont le droit de dire que ça ne va pas.' },
    { date: '12-03', nom: 'Journée internationale des personnes handicapées', texte: 'Inclusion et dignité pour toutes et tous.' },
    { date: '12-09', nom: 'Anniversaire du Programme national de santé mentale (RDC)', texte: 'Le PNSM a été créé le 9 décembre 2001.' }
  ],

  /* ---------- CHIFFRES CLÉS ---------- */
  chiffres: [
    { pays: 'RDC', valeur: '≈ 1 sur 4', texte: 'Près d’un quart de la population congolaise présente un problème de santé mentale, selon le Programme national de santé mentale.', source: 'ACP', lien: 'https://acp.cd/nation/rdc-pres-dun-quart-de-la-population-presente-le-probleme-de-sante-mentale/' },
    { pays: 'RDC', valeur: '5 %', texte: 'Seuls 5 % de la population ont accès aux services de santé mentale (CNPP, octobre 2026).', source: 'ACP', lien: 'https://acp.cd/sciencetec/rdc-seulement-5-de-la-population-ont-acces-aux-services-de-sante-mentale-expert/' },
    { pays: 'RDC', valeur: '3 %', texte: 'Seulement 3 % des structures de soins primaires intègrent des services de santé mentale ; le pays compte six hôpitaux spécialisés.', source: 'Frontiers, 2023', lien: 'https://www.frontiersin.org/articles/10.3389/fhumd.2023.1273937' },
    { pays: 'Afrique', valeur: '1 pour 500 000', texte: 'La Région africaine compte un psychiatre pour 500 000 habitants, 100 fois moins que la recommandation de l’OMS.', source: 'OMS Afrique', lien: 'https://www.afro.who.int/fr/news/en-finir-avec-la-crise-du-suicide-et-de-la-sante-mentale-en-afrique' },
    { pays: 'Afrique', valeur: '< 2', texte: 'Moins de deux agents de santé mentale pour 100 000 habitants en Afrique, contre 13 en moyenne dans le monde.', source: 'OMS Afrique', lien: 'https://www.afro.who.int/fr/regional-director/speeches-messages/journee-mondiale-de-la-sante-mentale-2021' },
    { pays: 'Afrique', valeur: '116 millions', texte: 'Avant la pandémie de Covid-19, plus de 116 millions de personnes vivaient déjà avec des troubles mentaux dans la Région africaine.', source: 'OMS Afrique', lien: 'https://afro.who.int/fr/regional-director/speeches-messages/journee-mondiale-de-la-sante-mentale-2022' },
    { pays: 'Afrique', valeur: '53 %', texte: '25 des 47 pays de la Région africaine de l’OMS déclarent avoir une politique ou une stratégie de santé mentale.', source: 'OMS Afrique, 2025', lien: 'https://www.afro.who.int/sites/default/files/2025-07/AFR-RC75-INF-DOC-5%20Rapport%20de%20situation%20sur%20la%20mise%20en%20%C5%93uvre%20du%20Cadre%20pour%20renforcer%20la%20mise%20en%20%C5%93uvre.pdf' },
    { pays: 'Monde', valeur: '+ 1 milliard', texte: 'Plus d’un milliard de personnes vivent avec un trouble de santé mentale dans le monde (OMS, 2025).', source: 'AllAfrica', lien: 'https://fr.allafrica.com/stories/202509190567.html' },
    { pays: 'Monde', valeur: '2 %', texte: 'En moyenne, les États consacrent seulement 2 % de leur budget santé à la santé mentale (OMS, Atlas 2024).', source: 'OMS via WMC', lien: 'https://www.webmanagercenter.com/2026/10/12/574526/sante-combien-de-personnes-souffrent-de-troubles-mentaux-dans-le-monde/' }
  ],

  /* ---------- LOIS, POLITIQUES ET PLANS ---------- */
  textes: [
    { pays: 'RDC', type: 'Arrêté', annee: '2001', titre: 'Création du Programme national de santé mentale (PNSM)', texte: 'Arrêté ministériel 1250/CAB/MIN/S/AJ/008/2001 du 9 décembre 2001 : le PNSM doit promouvoir la santé mentale à tous les niveaux du système de santé.', lien: 'https://extranet.who.int/cpcd/health-legislation/arrete-ministeriel-1250cabminsaj0082001-portant-creation-dun-programme-national' },
    { pays: 'RDC', type: 'Politique', annee: '', titre: 'Politique et plan directeur de développement de la santé mentale', texte: 'Objectif : promouvoir la santé mentale de la population congolaise, à travers les soins de santé primaires.', lien: 'https://extranet.who.int/mindbank/item/3303' },
    { pays: 'RDC', type: 'Plan', annee: '2024-2026', titre: 'Plan stratégique national de santé mentale', texte: 'Aligné sur le Plan national de développement sanitaire.', lien: 'https://afro.who.int/node/20549' },
    { pays: 'RDC', type: 'En cours', annee: '2026', titre: 'Plan stratégique multisectoriel de santé mentale', texte: 'Élaboré avec l’appui de l’Union africaine ; sa validation était annoncée pour fin 2026.', lien: 'https://acp.cd/science-sante-environnement/rdc-le-nouveau-plan-strategique-multisectoriel-de-sante-mentale-annonce-avant-fin-decembre-directeur-du-pnsm/' },
    { pays: 'RDC', type: 'Proposition de loi', annee: '2026', titre: 'Proposition de loi sur la santé mentale', texte: 'Portée par un réseau d’ONG (ROASAM) pour organiser les soins et protéger les droits des personnes concernées ; à présenter à l’Assemblée nationale.', lien: 'https://fr.allafrica.com/stories/202602130281.html' },
    { pays: 'Afrique', type: 'Position commune', annee: '2026', titre: 'Position commune de l’Union africaine sur les maladies non transmissibles, les traumatismes et la santé mentale', texte: 'Adoptée par les chefs d’État de l’UA en février 2026, sous la coordination d’Africa CDC.', lien: 'https://fr.apanews.net/?p=291040' },
    { pays: 'Afrique', type: 'Stratégie', annee: '2025', titre: 'Stratégie continentale de santé mentale et de soutien psychosocial pour les enseignants', texte: 'Stratégie de l’Union africaine pour mieux accompagner la santé mentale des enseignants.', lien: 'https://www.au.int/en/documents/20250331/continental-strategy-mental-health-and-psychosocial-support-teachers-africa' },
    { pays: 'Afrique', type: 'Cadre régional', annee: '2022', titre: 'Cadre de l’OMS Afrique pour la santé mentale 2013-2030', texte: 'Objectif : que 80 % des pays aient une politique ou un plan de santé mentale.', lien: 'https://www.afro.who.int/sites/default/files/2025-07/AFR-RC75-INF-DOC-5%20Rapport%20de%20situation%20sur%20la%20mise%20en%20%C5%93uvre%20du%20Cadre%20pour%20renforcer%20la%20mise%20en%20%C5%93uvre.pdf' },
    { pays: 'Monde', type: 'Plan', annee: '2013-2030', titre: 'Plan d’action global pour la santé mentale (OMS)', texte: 'Le cadre mondial adopté par les États membres de l’OMS, prolongé jusqu’en 2030.', lien: 'https://www.afro.who.int/sites/default/files/2022-11/AFR-RC72-5%20Cadre%20pour%20renforcer%20la%20mise%20en%20%C5%93uvre%20du%20Plan%20d%E2%80%99action%20global%20pour%20la%20sant%C3%A9%20mentale%202013-2030%20dans%20la%20R%C3%A9gion%20africaine%20de%20l%E2%80%99OMS.pdf' }
  ],

  /* ---------- ÇA BRANCHE OÙ ? : agenda (date AAAA-MM-JJ, heure, lieu, ville, prix, lien) ---------- */
  bonsplans: [
    // { titre: '', type: 'Concert', date: '2027-01-15', heure: '18h', lieu: '', ville: 'Kinshasa', prix: '', texte: '', lien: '' },
  ]
};
