import { InternProfile, IntegrationPhase, SoftSkillEvaluation } from '../types';

export const INITIAL_PHASES_TEMPLATE: IntegrationPhase[] = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Phase 1 - Premier jour : accueil, repères et immersion',
    subtitle: 'Accueil au cabinet, repères physiques, présentation des équipes et prise en main du poste',
    tasks: [
      { id: '1.1', code: '1.1', label: "Arriver dix minutes avant l'heure prévue pour témoigner de votre sérieux.", status: 'pending' },
      { id: '1.2', code: '1.2', label: 'Participer à la visite guidée des locaux et se présenter de manière concise et chaleureuse aux collaborateurs que vous croisez.', status: 'pending' },
      { id: '1.3', code: '1.3', label: 'Prendre possession du poste de travail, vérifier la connexion réseau, tester la messagerie professionnelle et signaler tout dysfonctionnement technique.', status: 'pending' },
      { id: '1.4', code: '1.4', label: "Prendre des notes lors de la présentation détaillée ou suite à la lecture des missions de l'entreprise, de sa vision et de ses valeurs.", status: 'pending' },
      { id: '1.5', code: '1.5', label: "Prendre connaissance des compteurs d'approvisionnement en eau et électricité.", status: 'pending' },
      { id: '1.6', code: '1.6', label: "Assister à la première réunion d'équipe (Daily Scrum) pour observer la dynamique de groupe et la répartition des tâches.", status: 'pending' },
      { id: '1.7', code: '1.7', label: "Fournir ou faire réaliser ta photo numérique professionnelle pour l'annuaire interne et les outils de communication.", status: 'pending' },
      { id: '1.8', code: '1.8', label: 'Compléter la fiche de stage avec photo.', status: 'pending' }
    ]
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Phase 2 - Apprentissage des méthodes et maîtrise des outils',
    subtitle: 'Accès bureaux, accueil physique, charte graphique, organisation documentaire et outils collaboratifs',
    tasks: [
      { id: '2.1', code: '2.1', label: "Savoir gérer l'ouverture et la fermeture des bureaux (sécurité, accès, alarme). Pratiquer avec votre tuteur.", status: 'pending' },
      { id: '2.2', code: '2.2', label: "Apprendre à recevoir les visiteurs, à appliquer les règles d'accueil physique du cabinet et à prévenir le collaborateur concerné.", status: 'pending' },
      { id: '2.3', code: '2.3', label: 'Enregistrer systématiquement les coordonnées des personnes externes sur la fiche visiteur selon les règles internes.', status: 'pending' },
      { id: '2.4', code: '2.4', label: "S'approprier la charte graphique du cabinet pour la mise en forme de documents Word et Excel.", status: 'pending' },
      { id: '2.5', code: '2.5', label: 'Préparer le test de validation de fin de semaine.', status: 'pending' },
      { id: '2.6', code: '2.6', label: "Maîtriser l'organisation documentaire (arborescence des serveurs partagés et conventions de nommage des fichiers du cabinet).", status: 'pending' },
      { id: '2.7', code: '2.7', label: "Apprendre à utiliser le matériel d'impression commun (recharger le papier, remplacer les toners, utiliser le scanner réseau).", status: 'pending' },
      { id: '2.8', code: '2.8', label: "Comprendre l'organisation du tableau d'équipe sur Trello (créer, s'assigner, déplacer et commenter les tâches).", status: 'pending' },
      { id: '2.9', code: '2.9', label: 'Utiliser les outils collaboratifs (WhatsApp, Slack ou Teams) de façon strictly professionnelle selon les règles internes.', status: 'pending' }
    ]
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Phase 3 - Prise de repères',
    subtitle: 'Codification, gestion documentaire initiale, matériel reprographique et organisation du poste',
    tasks: [
      { id: '3.1', code: '3.1', label: 'Assimiler la nomenclature et la codification des différentes tâches du cabinet.', status: 'pending' },
      { id: '3.2', code: '3.2', label: 'Prendre en charge un premier lot de documents physiques pour les trier et les classer.', status: 'pending' },
      { id: '3.3', code: '3.3', label: 'Tester l\'utilisation de la photocopieuse en réalisant des copies complexes (recto verso, assemblées).', status: 'pending' },
      { id: '3.4', code: '3.4', label: 'Lancer des impressions de test depuis votre poste pour valider la configuration des pilotes.', status: 'pending' },
      { id: '3.5', code: '3.5', label: 'Mettre à jour ce livret d\'intégration en y inscrivant tes premières observations.', status: 'pending' },
      { id: '3.6', code: '3.6', label: 'Veiller à laisser votre espace de travail propre et ordonné en fin de journée.', status: 'pending' }
    ]
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Phase 4 - Procédures administratives',
    subtitle: 'Classement, tampons officiels, reliure, notes de frais et fiches de message',
    evaluationNote: 'Évaluation 1 (Point d\'étape)',
    tasks: [
      { id: '4.1', code: '4.1', label: 'Poursuivre le classement thématique des dossiers administratifs en cours.', status: 'pending' },
      { id: '4.2', code: '4.2', label: 'Conditionner et protéger les documents officiels sous un cellophane.', status: 'pending' },
      { id: '4.3', code: '4.3', label: 'Appliquer les tampons officiels (Reçu, Confidentiel) au bon endroit sur les pièces administratives.', status: 'pending' },
      { id: '4.4', code: '4.4', label: 'Utiliser les perforatrices et agrafeuses (petites et grandes) selon les standards de reliure du cabinet.', status: 'pending' },
      { id: '4.5', code: '4.5', label: 'Prendre connaissance du modèle de note de frais (menues dépenses) et réaliser un exercice de saisie à partir de justificatifs fictifs.', status: 'pending' },
      { id: '4.6', code: '4.6', label: 'Remplir une fiche de message.', status: 'pending' }
    ]
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'Phase 5 - Courrier et archivage',
    subtitle: 'Traitement du courrier entrant/sortant, numérisation des candidatures et gestion des incidents',
    tasks: [
      { id: '5.1', code: '5.1', label: 'Préparer un envoi de courrier (mise sous pli, étiquetage et remplissage de l\'étiquette avec les coordonnées du destinataire).', status: 'pending' },
      { id: '5.2', code: '5.2', label: 'Réceptionner le courrier du matin, trier les lettres par destinataire et enregistrer les arrivées dans le registre numérique.', status: 'pending' },
      { id: '5.3', code: '5.3', label: 'Se charger du dépôt du courrier sortant au point de collecte postal du quartier.', status: 'pending' },
      { id: '5.4', code: '5.4', label: 'Numériser et archiver des candidatures (CV et lettres de motivation) dans la base de données de recrutement en respectant les critères de tri.', status: 'pending' },
      { id: '5.5', code: '5.5', label: 'Réaliser une simulation complète de gestion d\'incident de courrier avec votre tuteur.', status: 'pending' }
    ]
  },
  {
    id: 'phase-6',
    number: 6,
    title: 'Phase 6 - Outils numériques',
    subtitle: 'Resolution d\'incidents impression, numérisation cloud, publipostage Excel, Trello et prises de parole',
    tasks: [
      { id: '6.1', code: '6.1', label: 'Savoir résoudre les incidents d\'impression courants (bourrage papier, ajout de consommables).', status: 'pending' },
      { id: '6.2', code: '6.2', label: 'Numériser des liasses de documents multipages et les envoyer vers un dossier partagé spécifique sur le cloud du cabinet.', status: 'pending' },
      { id: '6.3', code: '6.3', label: 'Réaliser des photocopies complexes (agrandissement, réduction, ajustement des contrastes).', status: 'pending' },
      { id: '6.4', code: '6.4', label: 'Créer un modèle de lettre type et réaliser un publipostage à partir d\'une base de données Excel.', status: 'pending' },
      { id: '6.5', code: '6.5', label: 'Mettre à jour l\'avancement de tes tâches sur le tableau Trello de l\'équipe.', status: 'pending' },
      { id: '6.6', code: '6.6', label: 'Intervenir de manière synthétique lors de la réunion d\'équipe quotidienne pour présenter votre travail.', status: 'pending' }
    ]
  },
  {
    id: 'phase-7',
    number: 7,
    title: 'Phase 7 - Évaluation',
    subtitle: 'Test de compétences techniques, entretien individuel de bilan et auto-évaluation comportementale',
    tasks: [
      { id: '7.1', code: '7.1', label: 'Passer le test pratique de validation des compétences techniques (bureautique, classement, utilisation des outils).', status: 'pending' },
      { id: '7.2', code: '7.2', label: 'Préparer votre entretien individuel de fin de semaine en listant tes réussites et les points d\'amélioration.', status: 'pending' },
      { id: '7.3', code: '7.3', label: 'Procéder à votre auto-évaluation sur les compétences comportementales attendues au cabinet.', status: 'pending' }
    ]
  },
  {
    id: 'phase-8',
    number: 8,
    title: 'Phase 8 - Tâches diverses et utiles',
    subtitle: 'Veille RH, suite Google (Forms, Sites, Keep, Drive), comptabilité légère, Zipgrade, QR Codes, Bit.ly',
    evaluationNote: 'Évaluation 2 (Finale)',
    tasks: [
      { id: '8.1', code: '8.1', label: 'Explorer les magazines du cabinet (Pratiques RH).', status: 'pending' },
      { id: '8.2', code: '8.2', label: 'Saisir un Google Form.', status: 'pending' },
      { id: '8.3', code: '8.3', label: 'Créer un Google Site.', status: 'pending' },
      { id: '8.4', code: '8.4', label: 'Extraire du texte avec Google Keep.', status: 'pending' },
      { id: '8.5', code: '8.5', label: 'Créer des dossiers et importer des fichiers dans Google Drive.', status: 'pending' },
      { id: '8.6', code: '8.6', label: 'Enregistrer les factures de la semaine.', status: 'pending' },
      { id: '8.7', code: '8.7', label: 'Enregistrer les menues dépenses de la semaine.', status: 'pending' },
      { id: '8.8', code: '8.8', label: 'Générer et tester un Zipgrade.', status: 'pending' },
      { id: '8.9', code: '8.9', label: 'Générer et tester un code QR.', status: 'pending' },
      { id: '8.10', code: '8.10', label: 'Générer un raccourcisseur de lien (bit.ly).', status: 'pending' },
      { id: '8.11', code: '8.11', label: 'Créer sa page LinkedIn', status: 'pending' },
      { id: '8.12', code: '8.12', label: 'Partager le bilan et préparer l\'évaluation N°2 finale.', status: 'pending' }
    ]
  }
];

export const INITIAL_SOFT_SKILLS_TEMPLATE: SoftSkillEvaluation[] = [
  { id: 'sk-1', label: 'Ponctualité et respect des horaires', rating: 'in_progress', comments: 'Respecte les horaires d\'arrivée, à consolider pour le Daily Scrum' },
  { id: 'sk-2', label: 'Présentation et posture professionnelles', rating: 'acquired', comments: 'Excellente tenue, attitude courtoise et dynamique' },
  { id: 'sk-3', label: 'Respect de la confidentialité et de la déontologie', rating: 'acquired', comments: 'Applique strictement les règles de confidentialité sur les dossiers clients' },
  { id: 'sk-4', label: 'Communication orale et écrite', rating: 'in_progress', comments: 'S\'exprime clairement, attention à la relecture des fiches de messages' },
  { id: 'sk-5', label: "Esprit d'équipe et collaboration", rating: 'acquired', comments: 'Aide volontiers ses collègues et participe activement aux réunions' },
  { id: 'sk-6', label: "Rigueur et sens de l'organisation", rating: 'in_progress', comments: 'Prend des notes de qualité, bon suivi des dossiers' },
  { id: 'sk-7', label: 'Autonomie et gestion du temps', rating: 'in_progress', comments: 'Prend de belles initiatives au quotidien' },
  { id: 'sk-8', label: 'Prise d\'initiative et esprit de proposition', rating: 'to_reinforce', comments: 'Gagner en confiance pour suggérer des améliorations' },
  { id: 'sk-9', label: 'Précision et qualité des livrables', rating: 'acquired', comments: 'Mise en forme conforme à la charte GRH Conseil' },
  { id: 'sk-10', label: 'Respect des consignes et des procédures', rating: 'mastered', comments: 'Suit rigoureusement le guide d\'intégration' }
];

export const DEMO_PROFILES: InternProfile[] = [
  {
    id: 'intern-thomas-dubois',
    info: {
      nomPrenoms: 'Thomas DUBOIS',
      tuteur: 'Marie LAURENT (Consultante Sénior RH)',
      periodeStage: '01/09/2026 - 01/03/2027 (6 mois)',
      dateArriveeEffective: '01/09/2026',
      dureeStage: '6 mois',
      dateFinStage: '01/03/2027',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      email: 'thomas.dubois@gmail.com',
      telephone: '+33 6 12 34 56 78',
      poste: 'Assistant RH stagiaire',
      geolocalisationDomicile: 'Paris 15e (75015)',
      profilLinkedin: 'https://linkedin.com/in/thomas-dubois-rh',
      dernierDiplome: 'Master 1 Management des Ressources Humaines',
      etablissementDelivrance: 'Université Paris 1 Panthéon-Sorbonne'
    },
    phases: INITIAL_PHASES_TEMPLATE.map(phase => {
      if (phase.number === 1) {
        return {
          ...phase,
          tasks: phase.tasks.map(task => ({
            ...task,
            status: 'validated',
            datePlanned: '2026-07-01',
            dateDone: '2026-07-01',
            signatureTutor: true,
            tutorValidatorName: 'Marie LAURENT'
          }))
        };
      }
      if (phase.number === 2) {
        return {
          ...phase,
          tasks: phase.tasks.map((task, idx) => ({
            ...task,
            status: idx < 6 ? 'validated' : 'in_progress',
            datePlanned: idx < 6 ? '2026-07-10' : (idx === 6 ? '2026-07-20' : '2026-07-25'),
            dateDone: idx < 6 ? '2026-07-10' : undefined,
            signatureTutor: idx < 6,
            tutorValidatorName: idx < 6 ? 'Marie LAURENT' : undefined
          }))
        };
      }
      if (phase.number === 3) {
        return {
          ...phase,
          tasks: phase.tasks.map((task, idx) => ({
            ...task,
            status: idx === 0 ? 'in_progress' : 'pending',
            datePlanned: idx === 0 ? '2026-07-22' : (idx === 1 ? '2026-07-28' : '2026-08-05')
          }))
        };
      }
      return phase;
    }),
    softSkills: INITIAL_SOFT_SKILLS_TEMPLATE,
    weeklyReviews: [
      {
        id: 'rev-1',
        weekNumber: 1,
        date: '2026-09-05',
        successes: 'Excellente intégration durant la première semaine. Maîtrise rapide de l\'accueil des visiteurs et de l\'utilisation de Trello.',
        improvementPoints: 'Perfectionner la saisie rapide des notes de frais et le rangement du courrier.',
        tutorObservations: 'Thomas fait preuve d\'une très belle proactivité et écoute active.',
        internSigned: true,
        tutorSigned: true
      }
    ],
    finalValidation: {
      validationDate: '',
      isApproved: false,
      globalObservations: 'Stage en cours de déroulement très satisfaisant.'
    },
    createdAt: '2026-09-01T08:00:00.000Z',
    updatedAt: '2026-09-05T17:00:00.000Z'
  },
  {
    id: 'intern-sarah-martin',
    info: {
      nomPrenoms: 'Sarah MARTIN',
      tuteur: 'Alexandre BENOIT (Directeur Associé GRH)',
      periodeStage: '15/10/2026 - 15/01/2027 (3 mois)',
      dateArriveeEffective: '15/10/2026',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
      email: 'sarah.martin@gmail.com',
      telephone: '+33 6 98 76 54 32',
      poste: 'Stagiaire Chargée de Recrutement',
      geolocalisationDomicile: 'Lyon 6e (69006)',
      profilLinkedin: 'https://linkedin.com/in/sarah-martin-recrutement',
      dernierDiplome: 'Licence Professionnelle Gestion des Ressources Humaines',
      etablissementDelivrance: 'IAE Lyon School of Management'
    },
    phases: INITIAL_PHASES_TEMPLATE,
    softSkills: INITIAL_SOFT_SKILLS_TEMPLATE.map(sk => ({ ...sk, rating: 'in_progress' })),
    weeklyReviews: [],
    finalValidation: {
      isApproved: false
    },
    createdAt: '2026-10-15T08:00:00.000Z',
    updatedAt: '2026-10-15T08:00:00.000Z'
  }
];
