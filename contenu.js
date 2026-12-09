/* =========================================================
   CONTENU DU SITE « Moi, psy ? »
   C’est le seul fichier à modifier pour mettre le site à jour.
   Règles simples :
   - garder les guillemets droits ' ' autour de chaque texte ;
   - pour une apostrophe dans un texte, utiliser ’ (apostrophe courbe) ;
   - garder la virgule à la fin de chaque ligne ou bloc.
   ========================================================= */
window.CONTENU = {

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

  /* ---------- BONS PLANS (sorties, ateliers, événements) ---------- */
  bonsplans: [
    // { titre: 'Club d’écoute « Moi, psy ? »', date: '2027-01-15', lieu: 'En ligne', texte: 'On écoute un épisode et on en parle.', lien: '' },
  ]
};
