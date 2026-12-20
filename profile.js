/* Profil, projets, productions, évolution, bilan. « À renseigner » = champ à compléter avec vos informations réelles. */
window.PROFILE = {
  presentation: [
    "Je suis enseignant d’éducation physique et sportive dans le cycle secondaire qualifiant (AREF Souss-Massa), recruté en 2024. J’ai étudié les sciences physiques, puis le sport, la communication des organisations et la technologie éducative : un parcours qui m’a conduit du terrain vers la formation à distance.",
    "Depuis 2024, je travaille avec la Direction des ressources numériques et pédagogiques sur les projets de formation à distance : gestionnaire d’e-Qissmi à l’AREF Souss-Massa, puis responsable national du projet, ainsi que gestionnaire et tuteur du projet JawazTICE. Je conçois des ressources pour Moodle (H5P, SCORM, présentations) et j’anime des ateliers sur Teams.",
    "Je poursuis deux masters : Technologie éducative et innovation pédagogique à l’ESEF d’Agadir (Université Ibn Zohr), et Dispositifs numériques éducatifs à l’Université Bordeaux Montaigne. Ils me donnent les cadres théoriques pour comprendre et améliorer ce que je fais sur le terrain.",
    "Mon objectif : devenir chef de division à la Direction des ressources numériques et pédagogiques, puis docteur-chercheur en enseignement à distance. Ma ligne de conduite reste la même : le numérique sert l’objectif d’apprentissage, jamais l’inverse."
  ],
  parcours: [
    { t: "Responsable national du projet e-Qissmi", d: "Direction des ressources numériques et pédagogiques · en cours", pts: ["Pilotage et coordination nationale du projet de formation et d’apprentissage à distance"] },
    { t: "Gestionnaire du projet e-Qissmi à l’AREF Souss-Massa", d: "2024–2026", pts: ["Gestion et suivi du projet au niveau régional", "Création de contenus numériques e-Qissmi (Moodle, H5P, SCORM)", "Ateliers à distance et rapports de formation"] },
    { t: "Gestionnaire et tuteur du projet JawazTICE", d: "Depuis 2024 · en cours", pts: ["Gestion du projet et des contenus numériques associés", "Tutorat et accompagnement des bénéficiaires"] },
    { t: "Tuteur de la formation de remédiation pédagogique", d: "2024–2025", pts: ["Tutorat et accompagnement pédagogique à distance"] },
    { t: "Enseignant d’EPS, secondaire qualifiant", d: "AREF Souss-Massa · depuis mars 2024", pts: ["Enseignement de l’éducation physique et sportive"] },
    { t: "Deux masters en cours : TEIP (Agadir) et DNE (Bordeaux Montaigne)", d: "En cours · 2025–2027", pts: ["Module M232 Outils et compétences numériques (huit séances)"] }
  ],
  formation: [
    ["Master Dispositifs numériques éducatifs (DNE)", "Université Bordeaux Montaigne, France", "2026–2027 · en cours"],
    ["Master Technologie éducative et innovation pédagogique (TEIP)", "École supérieure de l’éducation et de la formation, Université Ibn Zohr d’Agadir", "2025–2027 · en cours"],
    ["Licence d’excellence en communication des organisations", "Faculté des lettres et sciences humaines Ben M’sik, Université Hassan II de Casablanca", "2023–2024"],
    ["Licence professionnelle en éducation physique et sportive", "Institut des sciences du sport, Université Hassan 1er de Settat", "2018–2022"],
    ["Baccalauréat en sciences physiques", "Lycée Zerktouni qualifiant, Béni Mellal", "2016–2018"]
  ],
  certifs: [
    ["Attestation de création de contenu pédagogique (MOOC)", "Direction des ressources numériques et pédagogiques", "2026"],
    ["Attestation de création de contenu e-Qissmi", "Direction des ressources numériques et pédagogiques", "2026"],
    ["Attestation de création de contenu JawazTICE", "Direction des ressources numériques et pédagogiques", "2025–2026"],
    ["Certificat de langue française, niveau B2 (Ev@lang)", "France Éducation international", "2026"],
    ["Attestation d’encadrement, enseignement à distance (avril–mai)", "AREF Souss-Massa", "2026"],
    ["Attestation d’encadrement, enseignement à distance (décembre)", "Direction provinciale de Chtouka Aït Baha", "2025"],
    ["Attestation de tutorat de l’enseignement à distance", "Direction des ressources numériques et pédagogiques", "2024–2025"],
    ["Attestation de remédiation pédagogique", "Direction des ressources numériques et pédagogiques", "2024–2025"],
    ["Attestation Microsoft MOS", "Direction provinciale de Tata", "2024"],
    ["Certificat de langue anglaise, niveau B1", "Rosetta Stone", "2024"],
    ["Certificat de langue française, niveau B1", "Rosetta Stone", "2024"]
  ],
  objectifs: [
    { t: "Chef de division à la Direction des ressources numériques et pédagogiques", d: "Piloter des projets nationaux de formation et de ressources numériques, coordonner les équipes régionales et garantir la qualité pédagogique des dispositifs." },
    { t: "Docteur-chercheur en enseignement à distance", d: "Mener une recherche sur la conception, l’évaluation et l’amélioration des dispositifs d’enseignement à distance, à partir de mon terrain : e-Qissmi, JawazTICE, Moodle." }
  ],
  lienObjectifs: [
    ["Chef de division", "Séances 2, 3 et 8", "Piloter par objectifs, indicateurs et preuves ; aligner objectifs, activités et évaluation ; améliorer en continu."],
    ["Docteur-chercheur en EAD", "Séances 1, 4 et 8", "Poser une question de recherche, vérifier ses sources, citer correctement ; juger une innovation avec des critères."]
  ],
  competences: [
    { t: "Ingénierie pédagogique", f: ["Aligner objectifs, activités et évaluation", "Scénariser un module (ADDIE, SAMR, TPACK)"], p: [["Séance 3", "#/seance/3"], ["Projet E-QISSMI", "#/profil/projets"]] },
    { t: "Production de ressources numériques", f: ["Créer des activités H5P et des paquets SCORM", "Produire quiz, présentations et scripts vidéo"], p: [["Séance 6", "#/seance/6"], ["Projet E-QISSMI", "#/profil/projets"]] },
    { t: "Animation et accompagnement", f: ["Animer des ateliers à distance", "Documenter la participation et rédiger les rapports"], p: [["Séance 5", "#/seance/5"]] },
    { t: "Données et automatisation", f: ["Traiter des exports CSV", "Générer des documents en lot (attestations, rapports)"], p: [["Projets", "#/profil/projets"]] },
    { t: "Culture numérique et veille", f: ["Se situer avec DigComp", "Évaluer une source par lecture latérale"], p: [["Séance 2", "#/seance/2"], ["Séance 4", "#/seance/4"]] },
    { t: "Langues et bureautique", f: ["Arabe et français ; français B2 (Ev@lang, 2026) et anglais B1 (2024)", "Certification Microsoft MOS (2024)"], p: [] }
  ],
  projets: [
    { n: "E-QISSMI : dispositif de formation à distance", s: "Réalisé", c: "Projet institutionnel du ministère de l’Éducation nationale pour la formation à distance. Gestionnaire du projet à l’AREF Souss-Massa (2024–2026), puis responsable national à la Direction des ressources numériques et pédagogiques. Problème : des ressources dispersées et de formes variées.", d: ["Cadrer objectifs et évaluations", "Produire syllabus, présentations H5P et paquets SCORM (seuil 70 %)", "Tester l’ensemble dans Moodle"], o: "Moodle, H5P, SCORM 1.2, Kahoot", r: "Paquets SCORM, activités H5P, quiz diagnostique et vitrine de huit badges Moodle Academy.", l: "Séances 3 et 6" },
    { n: "Digitalisation des parcours PDP et PIP", s: "En cours", c: "Un Drive d’archives à transformer en dispositif homogène exploitable sur Moodle.", d: ["Auditer et cartographier les contenus", "Concevoir unités, vidéos et évaluations", "Rédiger le guide d’intégration Moodle"], o: "H5P, Moodle, PowerPoint", r: "À renseigner", l: "Séances 3 et 4" },
    { n: "Ateliers à distance : animation et rapports", s: "Réalisé", c: "Ateliers animés sur Teams avec listes de participants à fiabiliser et rapports à produire en arabe.", d: ["Exporter la présence Teams", "Croiser avec les registres en normalisant l’arabe", "Rédiger rapports et fiches de présence"], o: "Teams, Excel, Word", r: "Rapports et fiches de présence en DOCX, PDF et Excel.", l: "Séances 5 et 7" },
    { n: "Plateforme d’attestations", s: "En conception", c: "Attestations de formation à distance produites une à une, en arabe et en français.", d: ["Analyser besoins et risques d’erreur", "Concevoir le modèle bilingue", "Développer l’import CSV et la génération en lot"], o: "HTML, JavaScript, CSV, PDF", r: "À renseigner", l: "Séance 7" },
    { n: "Agent IA de rapports de formation", s: "En conception", c: "Les statistiques Moodle sont riches mais longues à transformer en rapport.", d: ["Choisir les indicateurs", "Définir la structure type", "Relire et corriger avant diffusion"], o: "Statistiques Moodle, IA générative", r: "À renseigner", l: "Séances 4 et 8" },
    { n: "Système de gestion pédagogique en EPS", s: "En construction", c: "Enseignant d’EPS dans le cycle qualifiant, je veux un système unique pour planifier l’année, suivre chaque élève et évaluer équitablement, en français et en arabe.", d: ["Définir l’architecture des documents", "Créer cahiers, fiches et classeur", "Rédiger des contrats bilingues"], o: "Excel, Google Sheets, Word", r: "À renseigner", l: "Séances 1 et 3" },
    { n: "Emploi du temps général d’un lycée", s: "Réalisé", c: "Organiser l’emploi du temps d’un lycée sous de nombreuses contraintes.", d: ["Traduire les règles en contraintes", "Générer et vérifier avec FET", "Mettre en forme les tableaux"], o: "FET, Word", r: "Rapport global, tableaux par professeur et par classe.", l: "Séance 1" },
    { n: "Logiquiz : outil H5P pour enseignants (projet du module)", s: "En cours", c: "Détecter une difficulté numérique de l’enseignement à distance chez les enseignants (qualifiant, Maroc, Moodle) et proposer un outil de création d’activités H5P.", d: ["Cadrer le problème et les besoins", "Diagnostiquer (questionnaire français et arabe, Value Proposition Canvas)", "Proposer l’outil et le valider"], o: "H5P, Moodle", r: "À renseigner", l: "Toutes les séances" }
  ],
  productions: [
    { n: "TP1 – Carte d’usages et note de positionnement", s: 1, o: "Cartographier mes usages numériques et justifier mon positionnement.", i: "Repérer mes habitudes et les outils à rationaliser.", p: "À renseigner" },
    { n: "TP2 – Fiche de positionnement DigComp", s: 2, o: "Situer mon niveau par domaine, avec preuve d’activité.", i: "Identifier mes priorités de progression.", p: "À renseigner" },
    { n: "TP3 – Scénario pédagogique avec SAMR", s: 3, o: "Concevoir une séquence en visant un degré d’intégration par phase.", i: "Vérifier la cohérence objectifs, activités, évaluation.", p: "À renseigner" },
    { n: "TP4 – Dossier de veille et bibliographie", s: 4, o: "Rechercher, évaluer et organiser des sources.", i: "Installer une méthode de veille durable.", p: "À renseigner" },
    { n: "Note de cadrage et projet Logiquiz", s: 0, o: "Cadrer un projet de difficulté numérique en EAD.", i: "Relier le module à mon terrain.", p: "À renseigner" },
    { n: "Badges Moodle Academy", s: 0, o: "Faire reconnaître mes compétences Moodle.", i: "Preuves vérifiables (Open Badges).", p: "À renseigner" }
  ],
  avantMaintenant: [
    ["Choix des outils", "À renseigner", "Je pars de l’objectif et de la méthode avant de choisir l’outil."],
    ["Conception de scénarios", "À renseigner", "Je vérifie l’alignement objectifs, activités, évaluation."],
    ["Recherche d’information", "À renseigner", "Je vérifie mes sources par lecture latérale."],
    ["Usage de l’IA", "À renseigner", "J’utilise l’IA avec contrôle humain et je déclare son usage."]
  ],
  bilan: [
    ["Connaissances", "Usage et appropriation, charge cognitive, référentiels, SAMR et TPACK, alignement constructif, évaluation de l’information, collaboration en ligne."],
    ["Compétences", "Choisir et justifier un outil, me situer par rapport à un référentiel, concevoir un scénario cohérent, vérifier et citer l’information."],
    ["Pratiques", "Je m’appuie sur des cadres explicites au lieu de procéder par habitude."],
    ["Valeur ajoutée", "Le module donne un langage commun pour analyser mes projets E-QISSMI, mes ressources Moodle et ma gestion pédagogique en EPS."],
    ["Limites", "À renseigner : ce que je maîtrise encore imparfaitement."]
  ],
  perspectives: [
    ["Court terme", "Compléter les séances 6 à 8, ajouter les preuves et finaliser le bilan."],
    ["Moyen terme", "Appliquer les cadres du module à E-QISSMI, aux parcours PDP et PIP et à Logiquiz, puis mesurer l’effet."],
    ["Long terme", "Devenir chef de division à la Direction des ressources numériques et pédagogiques, puis docteur-chercheur en enseignement à distance."]
  ]
};
