import { KnowledgeDocument, FAQItem } from '../types';

export const DEFAULT_KNOWLEDGE_DOCUMENTS: KnowledgeDocument[] = [
  {
    id: 'doc-1',
    title: 'Règlement Intérieur & Organisation du Temps de Travail - GRH Conseil',
    category: 'reglement',
    content: `CABINET GRH CONSEIL - RÈGLEMENT INTÉRIEUR & HORAIRES
1. Horaires de présence : Du lundi au vendredi, de 09h00 à 18h00 avec une pause déjeuner d'au moins 1 heure entre 12h30 et 14h00.
2. Ponctualité : Tout retard doit être signalé au tuteur de stage et aux RH avant 08h45 via la messagerie d'équipe ou par téléphone.
3. Absences & Congés : Les demandes d'absence prévisibles doivent être déposées au moins 5 jours ouvrés à l'avance. Un justificatif médical est obligatoire sous 48h en cas d'arrêt maladie.
4. Confidentialité : Tous les documents, bases de données candidates et comptes-rendus d'audit sont strictement confidentiels et soumis au secret professionnel. Aucun document ne doit quitter le réseau sécurisé du cabinet.
5. Télétravail : Le télétravail est envisageable après un mois d'intégration validé par le tuteur, à raison d'un jour par semaine sous réserve de l'accord de la direction.`,
    fileName: 'Reglement_Interieur_GRH_Conseil.pdf',
    fileSize: '245 KB',
    uploadedAt: '2026-07-01'
  },
  {
    id: 'doc-2',
    title: 'Charte Graphique & Normes de Rédaction des Livrables Clients',
    category: 'charte',
    content: `NORME DOCUMENTAIRE & CHARTE VISUELLE GRH CONSEIL
1. Palette de Couleurs : Bleu Marine (#1E3A8A), Indigo (#4F46E5), Gris Ardoise (#475569) et Blanc Pur.
2. Typographie : Polices système principales : Plus Jakarta Sans ou Arial pour les textes courants. Taille de police 11pt, interligne 1.15.
3. En-tête & Pied de page : Tous les comptes-rendus externes doivent comporter le logo officiel en haut à droite et la mention "GRH Conseil - Document Confidentiel" en pied de page.
4. Modèles de Documents : Utiliser exclusivement les templates de l'intranet (Modèle_Rapport_Audit_v2.docx, Support_Restitution_Client.pptx).
5. Validation : Tout livrable destiné à un client externe doit impérativement être relu et signé par le tuteur de stage avant envoi.`,
    fileName: 'Charte_Graphique_GRH_Conseil.pdf',
    fileSize: '512 KB',
    uploadedAt: '2026-07-01'
  },
  {
    id: 'doc-3',
    title: 'Guide des Outils Informatiques, Intranet & Sécurité SI',
    category: 'outils',
    content: `GUIDE SYSTÈME D'INFORMATION & OUTILS DU CABINET
1. Messagerie & Calendrier : Microsoft Outlook / Google Workspace. Le calendrier professionnel doit être constamment à jour avec la visibilité des créneaux de réunion.
2. Gestion de Projet & Tâches : Trello & Livret d'Intégration Web. Suivi quotidien de l'avancement des phases.
3. Serveur de Fichiers : Serveur partagé sécurisé. Classer scrupuleusement les dossiers selon la nomenclature : [ANNÉE]_[NOM_CLIENT]_[TYPE_LIVRABLE].
4. Communication interne : Microsoft Teams / Slack. Canal #general pour les annonces, #support-it en cas d'incident informatique.
5. Mots de Passe & Sécurité : Utiliser le gestionnaire de mots de passe du cabinet. Activer la double authentification (2FA) sur tous les outils.`,
    fileName: 'Guide_Outils_SI_GRH_Conseil.pdf',
    fileSize: '380 KB',
    uploadedAt: '2026-07-01'
  },
  {
    id: 'doc-4',
    title: 'Procédure des Notes de Frais & Déplacements Professionnels',
    category: 'procedure',
    content: `PROCÉDURE NOTES DE FRAIS ET DEPLACEMENTS
1. Transports en commun : Prise en charge à hauteur de 50% du pass Navigo/abonnement mensuel sur présentation du justificatif.
2. Deplacements en mission : Les frais de transport (train, indemnités kilométriques) sont remboursés sur présentation de la facture acquittée.
3. Repas de mission : Plafond de remboursement fixe à 22€ TTC par repas en déplacement hors des locaux du cabinet.
4. Saisie : Saisir les notes de frais sur le logiciel RH avant le 25 de chaque mois accompagnées des pièces justificatives numérisées.`,
    fileName: 'Note_de_Frais_Et_Procédure.pdf',
    fileSize: '190 KB',
    uploadedAt: '2026-07-01'
  }
];

export const DEFAULT_FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'accueil',
    question: 'Quels sont les horaires de présence recommandés au cabinet ?',
    answer: 'Les horaires de présence sont de 09h00 à 18h00 du lundi au vendredi, avec une pause déjeuner d\'une heure entre 12h30 et 14h00. Une souplesse peut être convenue avec votre tuteur selon les impératifs de mission.',
    keywords: ['horaires', 'présence', 'pause', 'matin', 'soir'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-2',
    category: 'accueil',
    question: 'Comment s\'organise la première semaine d\'accueil et de prise de poste ?',
    answer: 'La première semaine est dédiée à la Phase 1 (Découverte de l\'environnement) : visite des locaux, remise du matériel informatique, présentation aux membres de l\'équipe, lecture des documents de cadrage et premier point de cadrage avec votre tuteur.',
    keywords: ['arrivée', 'première semaine', 'accueil', 'intégration', 'découverte'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-3',
    category: 'reglement',
    question: 'Quelle est la procédure en cas d\'absence ou de retard imprévu ?',
    answer: 'Prévenez impérativement votre tuteur ainsi que le service RH par téléphone ou message Teams avant 08h45. En cas de maladie, transmettez l\'arrêt de travail médical dans les 48 heures au service RH.',
    keywords: ['absence', 'retard', 'maladie', 'arrêt', 'prévenir'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-4',
    category: 'reglement',
    question: 'Quelles sont les règles de tenue vestimentaire chez GRH Conseil ?',
    answer: 'La tenue est "Business Casual" dans les locaux du cabinet (tenue soignée et professionnelle). Lors des rendez-vous clients ou présentations formelles, la tenue "Business" complète (costume/tailleur) est exigée.',
    keywords: ['tenue', 'vestimentaire', 'dress code', 'client', 'vêtements'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-5',
    category: 'outils',
    question: 'Où trouver les modèles officiels de documents et présentations ?',
    answer: 'Tous les modèles officiels (Word, PowerPoint, Excel, compte-rendu) sont accessibles sur le serveur partagé du cabinet dans le dossier "00_TEMPLATES_GRH_CONSEIL". N\'utilisez jamais de modèles vierges non homologués.',
    keywords: ['modèles', 'templates', 'powerpoint', 'word', 'charte', 'fichiers'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-6',
    category: 'outils',
    question: 'Comment fonctionne la validation des étapes sur ce Livret d\'Intégration ?',
    answer: 'Au fur et à mesure que vous réalisez des actions, vous pouvez cocher les tâches. Votre tuteur passe ensuite en "Mode Tuteur" avec son code d\'accès pour signer et valider formellement la phase.',
    keywords: ['validation', 'feuille de route', 'livret', 'tuteur', 'signature'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-7',
    category: 'rituels',
    question: 'Quels sont les rituels d\'équipe hebdomadaires auxquels participer ?',
    answer: 'Les rituels principaux sont : 1) Le "Weekly RH" du lundi matin à 09h15 (tour de table des projets), 2) Le point individuel de fin de semaine avec votre tuteur (bilan hebdomadaire), et 3) Le café d\'équipe du jeudi après-midi.',
    keywords: ['rituels', 'réunion', 'weekly', 'lundi', 'point d\'équipe'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-8',
    category: 'evaluations',
    question: 'Comment se déroule l\'évaluation des Soft Skills (compétences comportementales) ?',
    answer: 'Chaque mois, vous évaluez l\'autonomie, la communication, l\'esprit d\'équipe et la proactivité sur l\'onglet "Soft Skills". Votre tuteur apporte ses commentaires et ajuste les niveaux (À renforcer, En cours, Acquis, Maîtrisé).',
    keywords: ['soft skills', 'évaluation', 'autonomie', 'proactivité', 'compétences'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-9',
    category: 'reglement',
    question: 'Comment sont gérés le remboursement de transport et les notes de frais ?',
    answer: 'Le cabinet prend en charge 50% de votre abonnement de transport. Déposez votre attestation d\'abonnement sur l\'outil RH. Pour les frais de déplacement client, saisissez votre fiche de frais accompagnée des factures avant le 25 du mois.',
    keywords: ['transport', 'navigo', 'notes de frais', 'remboursement', 'déplacement'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-10',
    category: 'outils',
    question: 'Qui contacter en cas de problème technique ou de bug informatique ?',
    answer: 'Ouvrez un ticket sur le canal Teams #support-it ou contactez l\'administrateur réseau interne. Ne téléchargez aucun logiciel non autorisé sur votre poste de travail.',
    keywords: ['bug', 'informatique', 'support', 'it', 'mot de passe', 'ordinateur'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-11',
    category: 'evaluations',
    question: 'Comment préparer l\'entretien individuel hebdomadaire avec mon tuteur ?',
    answer: 'Complétez l\'onglet "Entretiens Hebdo" avant le rendez-vous en listant : vos 3 plus belles réussites de la semaine, les difficultés rencontrées, et vos objectifs pour la semaine suivante.',
    keywords: ['entretien', 'bilan', 'hebdomadaire', 'réussites', 'objectifs'],
    updatedAt: '2026-07-01'
  },
  {
    id: 'faq-12',
    category: 'reglement',
    question: 'Quelle est la politique concernant l\'utilisation du téléphone personnel et des réseaux sociaux ?',
    answer: 'L\'utilisation personnelle du téléphone doit rester discrète et ne pas perturber le travail. L\'accès aux réseaux sociaux personnels sur les ordinateurs du cabinet est restreint durant les heures de bureau.',
    keywords: ['téléphone', 'réseaux sociaux', 'discrétion', 'règles'],
    updatedAt: '2026-07-01'
  }
];
