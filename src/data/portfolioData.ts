/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  TOUT LE CONTENU DU SITE EST ICI.
 *
 *  Textes  : modifie les chaînes ci-dessous.
 *  Photos  : dépose tes fichiers dans public/images/. Une photo est associée à un
 *            élément quand son nom commence par la valeur `imageKey` de cet élément.
 *            Exemple avec imageKey: 'munisys' → munisys.jpg, munisys-2.png, munisys-equipe.webp
 *            Tant qu'aucune photo ne correspond, l'illustration munisys.svg est affichée.
 *            Illustrations numérotées (mizane-1-….svg) : mizane-1.png remplace seulement la n° 1.
 *            Pour choisir toi-même les fichiers et leur ordre, voir `imagePaths` ci-dessous.
 *  CV      : dépose cv-version-1.pdf et cv-version-2.pdf dans public/cv/ (voir `cvVersions`).
 * ─────────────────────────────────────────────────────────────────────────────
 */
import {
  Banknote, BrainCircuit, Building2, Bus, CalendarDays, Cctv, ChartColumn, Code, Droplet, Filter, Gamepad2,
  Gift, GraduationCap, HandHeart, Handshake, HeartPulse, Landmark, Lightbulb, Megaphone, Moon, Network,
  Presentation, Rocket, Send, ShieldCheck, Smartphone, Users, Workflow,
  type LucideIcon,
} from 'lucide-react'

/* ───────────────────────────── Images ───────────────────────────── */

/**
 * Facultatif : impose des fichiers précis (chemins relatifs à public/images/).
 * Le premier sert de couverture. Une clé absente suit la règle automatique décrite plus haut.
 *
 * Exemple :  munisys: ['stage/bureau.jpg', 'stage/soutenance.jpg'],
 *
 * Clés : profile, munisys, neurocare, mizane, optiflow, staysafe, autopilot, harv, visioai, n8n,
 *        rotary, arrd, rotaract-eheim, rotaract-fmpo, bde, nasa, enactus
 */
export const imagePaths: Record<string, string[]> = {}

/**
 * Légendes propres (accents, majuscules) pour les fichiers dont le nom ne suffit pas.
 * Clé : nom du fichier sans extension. Une capture qui reprend ce nom reprend aussi la légende.
 */
export const imageCaptions: Record<string, string> = {
  'mizane-1-budget-par-enveloppes': 'Mizane, budget par enveloppes mensuelles',
  'mizane-2-epargne-et-defis': 'Mizane, objectifs d’épargne et défi Zéro Dépense',
  'mizane-3-dettes-et-build-android': 'Mizane, suivi des dettes et build Android',
  'staysafe': 'StaySafe, analyse de plusieurs caméras',
  'staysafe-1-architecture-9-microservices': 'StaySafe, architecture à 9 microservices',
  'staysafe-2-pipeline-detection': 'StaySafe, pipeline de détection en temps réel',
  'staysafe-3-facturation-pdf': 'StaySafe, abonnements et factures PDF',
  'staysafe-4-accueil': 'StaySafe, page d’accueil (version de mai 2026)',
  'staysafe-5-alerte-urgence': 'StaySafe, alerte de sécurité reçue par l’opérateur (mai 2026)',
  'staysafe-6-alertes': 'StaySafe, liste des alertes détectées (mai 2026)',
  'staysafe-7-offres': 'StaySafe, offres d’abonnement (mai 2026)',
  'staysafe-8-connexion': 'StaySafe, connexion au portail employé (mai 2026)',
  'staysafe-9-architecture-rapport': 'StaySafe, architecture présentée dans le rapport de PFA (mai 2026)',
  'n8n-1-commandes': 'n8n, traitement d’une commande e-commerce',
  'n8n-2-reservations': 'n8n, réservation de restaurant',
  'n8n-3-score-prospects': 'n8n, score automatique des prospects',
  'n8n-4-prospects-immobilier': 'n8n, suivi de prospects immobiliers',
  'n8n-5-veille': 'n8n, veille quotidienne sur l’IA',
  'n8n-6-rapport-hebdo': 'n8n, rapport marketing hebdomadaire',
}

/* ───────────────────────────── Types ───────────────────────────── */

/** Dessin géométrique utilisé tant qu'il n'y a pas de photo. */
export type Motif = 'bars' | 'nodes' | 'scan' | 'layers' | 'orbit' | 'grid' | 'funnel'

export type ProjectCategory = 'fullstack' | 'mobile' | 'ia' | 'data' | 'automatisation'

export interface Project {
  slug: string
  title: string
  /** Titre court pour les espaces réduits. */
  shortTitle?: string
  context: string
  date?: string
  categories: ProjectCategory[]
  summary: string
  /** Étude de cas, dans l'ordre d'affichage de la page du projet. */
  problem: string[]
  /** Ce que j'ai réalisé, regroupé par domaine. */
  role: { area: string; items: string[] }[]
  /** Schéma d'architecture : chaque étape est une colonne, de gauche à droite. */
  architecture: { label: string; nodes: string[] }[]
  /** Schémas affichés dans la section Architecture. Chemins relatifs à public/images/. */
  schemas?: { file: string; caption: string }[]
  /** Parcours d'une donnée, étape par étape. */
  flow: string[]
  /** Communication, sécurité, déploiement… */
  technical: { label: string; text: string }[]
  challenges: { problem: string; solution: string }[]
  results: { metrics: { value: string; label: string }[]; text: string[] }
  stack: string[]
  imageKey: string
  motif: Motif
  icon: LucideIcon
  repo?: string
  /** Affiche « dépôt privé » au lieu d'un lien. À retirer quand le dépôt devient public. */
  repoPrivate?: boolean
  /** Statut affiché quand aucune URL n'est donnée. */
  repoStatus?: string
  featured?: boolean
}

/** Événement rattaché à une seule responsabilité. */
export interface EventItem {
  titre: string
  /** Facultatif : laisser vide plutôt que publier une date non confirmée. */
  dateOuEdition?: string
  /** Participants, nombre d'éditions, public ou lieu. */
  echelle?: string
  monRole: string
  contexte: string
  /** 2 à 4 points concrets. */
  actionsCles: string[]
  icon: LucideIcon
}

export interface Engagement {
  /** Identifiant de l'adresse : #/leadership?mandat=bde-eheim. Ne plus le changer une fois partagé. */
  id: string
  organisation: string
  role: string
  mandat?: string
  statut: 'Actuel' | 'Passé'
  /** Une phrase : mon rôle exact durant ce mandat. */
  missionResume: string
  /** Périmètre d'action, en étiquettes courtes. */
  perimetre: string[]
  /** Lignes de travail d'un mandat, quand elles comptent plus que des événements. */
  axes?: { titre: string; texte: string }[]
  events: EventItem[]
  /** Affiche l'emplacement « à venir » tant que `events` est vide. */
  aVenir?: boolean
  /** Autres événements du mandat, cités sans détail. */
  autres?: string[]
  imageKey: string
  motif: Motif
  icon: LucideIcon
  /** Présenté sur l'accueil. */
  featured?: boolean
}

export type CertCategory = 'gestion' | 'erp' | 'reseau' | 'dev'

export interface Certification {
  title: string
  issuer: string
  date?: string
  category: CertCategory
  kind: 'Certification' | 'Badge' | 'Module' | 'Préparation'
  description: string
  /** Badge dans public/images/certs/. Dessin original : ce n'est pas le logo de l'organisme. */
  badge: string
  url?: string
}

export type GalleryCategory = 'pro' | 'hackathons' | 'rotary' | 'bde'

/* ───────────────────────────── Profil ───────────────────────────── */

export const profile = {
  firstName: 'Ziad',
  lastName: 'El Yazidi',
  title: 'Élève-ingénieur d’État en Informatique & Gestion',
  /** Phrase animée de l'accueil : « Je construis … » */
  typewriterPrefix: 'Je construis',
  typewriter: [
    'des applications full-stack.',
    'des tableaux de bord BI.',
    'des apps mobiles offline-first.',
    'des systèmes de vision par IA.',
    'des automatisations utiles.',
  ],
  summary:
    'En 5ème année à l’EHEIM Oujda, je conçois des logiciels de bout en bout, de la base de données à l’interface. En parallèle, je suis responsable de l’image publique et de l’effectif du Rotary Club Oujda : j’y apprends à faire avancer une équipe.',
  imageKey: 'profile',
  email: 'ziadelyazidi4@gmail.com',
  location: 'Oujda, Maroc',
  linkedin: 'https://www.linkedin.com/in/ziadelyazidi',
  github: 'https://github.com/Ziadelyazidi07',
  githubHandle: 'Ziadelyazidi07',
  credly: 'https://www.credly.com/users/ziad-el-yazidi-07',
  studyYears: 5,
}

export const availability = {
  short: 'Disponible pour un stage PFE dès février 2027',
  full: 'En recherche active d’un stage PFE de 6 mois à partir de Février 2027',
  domains: ['Full-Stack', 'BI', 'Data Engineering', 'IA/Automation', 'ERP/SAP', 'QA'],
}

/**
 * Versions du CV affichées sur la page /cv. Les fichiers se trouvent dans public/cv/.
 * `downloadAs` est le nom du fichier que reçoit le visiteur.
 */
export const cvVersions = [
  { id: '1', label: 'Full-Stack & IA', description: 'Pour un stage PFE en développement full-stack et intelligence artificielle.', file: 'cv-version-1.pdf', downloadAs: 'CV_Ziad_EL_YAZIDI_FullStack_IA_FR.pdf' },
  { id: '2', label: 'Data, BI & ERP', description: 'Pour un stage PFE en analyse de données, business intelligence et ERP.', file: 'cv-version-2.pdf', downloadAs: 'CV_Ziad_EL_YAZIDI_Data_BI_ERP_FR.pdf' },
]

export const contact = {
  /**
   * Laisse vide : le formulaire prépare un e-mail dans la messagerie du visiteur.
   * Pour recevoir les messages sans quitter le site, crée un formulaire gratuit
   * sur https://formspree.io et colle ici son adresse (https://formspree.io/f/xxxxxxx).
   */
  formEndpoint: '',
}

/* ───────────────────────────── À propos ───────────────────────────── */

export const about = {
  intro: [
    'Je suis élève-ingénieur en Informatique & Gestion, en dernière année du cycle Ingénieur d’État à Oujda. Cette double formation me va bien : j’aime autant écrire une API que comprendre pourquoi une entreprise en a besoin.',
    'Mes projets m’ont mené de la vidéosurveillance par IA à une application de santé pour seniors, en passant par des tableaux de bord décisionnels. Pendant l’été 2026, j’ai travaillé chez Munisys sur un outil BI destiné au Directeur du Département Informatique.',
  ],
  vision: {
    title: 'Ma vision d’ingénieur',
    statement: 'Un bon logiciel commence par une question métier bien posée.',
    principles: [
      { title: 'Comprendre avant de coder', text: 'Je pars de l’utilisateur et de la décision à prendre. Le choix technique vient ensuite.' },
      { title: 'Découper pour durer', text: 'Des modules clairs et des responsabilités séparées, pour qu’un système puisse évoluer sans tout casser.' },
      { title: 'Garder l’humain dans la boucle', text: 'J’automatise ce qui est répétitif et je laisse les décisions importantes aux personnes.' },
    ],
  },
}

export interface EducationStep {
  title: string
  place: string
  period: string
  summary: string
  /** Badges mis en avant : statut, responsabilités. */
  badges?: string[]
  subjects?: string[]
  /** true = matières déduites : un rappel s'affiche avec `npm run dev`. */
  subjectsToConfirm?: boolean
  /** `slug` relie le projet à sa fiche. */
  projects?: { label: string; detail: string; slug: string }[]
  engagement?: string[]
}

export const education: EducationStep[] = [
  {
    title: 'Élève-Ingénieur d’État en Informatique & Gestion',
    place: 'École des Hautes Études d’Ingénierie (EHEIM), Oujda',
    period: '2024 – 2027',
    summary: 'Une double formation : concevoir des logiciels et comprendre les organisations qui les utilisent.',
    badges: ['5ème année en cours', 'Diplomation prévue en 2027', 'Responsable de classe de la promotion'],
    // Rappel visible en développement tant que `subjectsToConfirm` vaut true.
    subjectsToConfirm: true,
    subjects: [
      'Développement Java et .NET',
      'Développement web et mobile',
      'Bases de données, UML et Merise',
      'Data & Business Intelligence',
      'IA et vision par ordinateur',
      'ERP et processus de gestion',
      'Gestion de projet agile',
    ],
    projects: [
      { label: 'StaySafe', detail: 'PFA, vidéosurveillance par IA', slug: 'staysafe' },
      { label: 'Munisys', detail: 'Stage PFA, filtres d’un tableau de bord BI', slug: 'munisys' },
      { label: 'HARV', detail: 'Projet de synthèse, gestion scolaire', slug: 'harv' },
    ],
    engagement: ['Rotary Club Oujda, responsable image publique et effectif', 'Rotaract Club EHEIM, fondateur et président de 2024 à 2026', 'BDE EHEIM Leaders, vice-président et responsable général événementiel'],
  },
  {
    title: 'Cycle préparatoire intégré',
    place: 'EHEIM, Oujda',
    period: '2022 – 2024',
    summary: 'Les bases scientifiques et informatiques du cycle ingénieur, et mes premiers pas dans la vie associative de l’école.',
    engagement: ['Entrée au BDE EHEIM en 2023'],
  },
  {
    title: 'Baccalauréat Sciences Mathématiques A',
    place: 'Lycée Mohamed Abed Al Jabiri, Oujda',
    period: '2021 – 2022',
    summary: 'Un bac à dominante mathématique, avant l’entrée à l’EHEIM.',
  },
]

export const experience = [
  {
    title: 'Stage PFA, développement full-stack & BI',
    place: 'Munisys, Bouskoura (Grand Casablanca)',
    period: 'Juil. – Sept. 2026',
    details: ['Filtres avancés d’un tableau de bord décisionnel (React, Java, Spring Boot, SQL Server)'],
    projectSlug: 'munisys',
  },
  {
    title: 'Chef de projet mobile',
    place: 'TechByWe, Casablanca',
    period: 'Avr. – Juil. 2025',
    details: ['Pilotage du projet : fonctionnalités, qualité, délais et communication'],
  },
  {
    title: 'Stage d’initiation',
    place: 'Colaimo, Oujda',
    period: 'Juil. – Août 2023',
    details: ['Découverte de l’entreprise et de ses processus de gestion'],
  },
]

/**
 * Stack technique. Quand un nom est identique à celui utilisé dans `stack` d'un projet,
 * la page À propos relie automatiquement la technologie à ce projet.
 */
export const skills: { id: string; label: string; icon: LucideIcon; summary: string; items: string[] }[] = [
  {
    id: 'fullstack', label: 'Full-Stack', icon: Code,
    summary: 'Des API structurées et des interfaces claires, côté Java comme côté .NET.',
    items: ['React', 'Angular', 'TypeScript', 'Java', 'Spring Boot', 'ASP.NET Core', 'Node.js', 'Express', 'PHP', 'JavaScript', 'SignalR'],
  },
  {
    id: 'mobile', label: 'Mobile', icon: Smartphone,
    summary: 'Des applications React Native pensées pour fonctionner aussi sans réseau.',
    items: ['React Native', 'Expo', 'TypeScript'],
  },
  {
    id: 'data', label: 'Data & BI', icon: ChartColumn,
    summary: 'De la donnée brute au tableau de bord que l’on consulte pour décider.',
    items: ['Power BI', 'DAX', 'Power Query M', 'SQL Server', 'PostgreSQL', 'MySQL', 'Prisma'],
  },
  {
    id: 'ia', label: 'IA & Computer Vision', icon: BrainCircuit,
    summary: 'Détection en temps réel sur des flux vidéo et intégration dans un produit complet.',
    items: ['Python', 'YOLOv8', 'OpenCV', 'TensorFlow'],
  },
  {
    id: 'devops', label: 'DevOps & Architecture', icon: Network,
    summary: 'Des microservices conteneurisés qui communiquent par événements.',
    items: ['Docker', 'RabbitMQ', 'MinIO', 'GitHub Actions', 'Git', 'Microservices', 'UML', 'Scrum'],
  },
  {
    id: 'erp', label: 'ERP / CRM', icon: Workflow,
    summary: 'Les processus métiers et les outils low-code qui les relient.',
    items: ['SAP S/4HANA', 'SAP Analytics Cloud', 'Salesforce', 'Odoo', 'Microsoft Dynamics 365', 'Power Apps', 'n8n'],
  },
]

/* ───────────────────────────── Projets ───────────────────────────── */

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ia', label: 'IA/Computer Vision' },
  { id: 'data', label: 'Data & BI' },
  { id: 'automatisation', label: 'Automatisation' },
]

export const projects: Project[] = [
  {
    slug: 'munisys',
    title: 'Stage PFA chez Munisys',
    context: 'Stage, Bouskoura (Grand Casablanca)',
    date: 'Juil. – Sept. 2026',
    categories: ['fullstack', 'data'],
    summary: 'Gestion avancée des filtres au sein d’un tableau de bord décisionnel BI destiné au Directeur du Département Informatique.',
    problem: [
      'Le Directeur du Département Informatique s’appuie sur un tableau de bord BI pour décider. Mais un tableau de bord n’aide que si l’on isole vite la bonne information : sans filtres adaptés, il faut parcourir toutes les lignes ou refaire le tri dans Excel.',
      'Ma mission portait précisément sur ce point : la gestion avancée des filtres, au sein d’un tableau de bord plus large. Je n’ai pas développé l’ensemble de l’outil.',
    ],
    role: [
      { area: 'Interface', items: ['Panneau de filtres React combinant plusieurs critères à la fois', 'Affichage et masquage dynamiques des colonnes', 'Enregistrement d’une combinaison de filtres sous forme de vue réutilisable'] },
      { area: 'Logique métier', items: ['Vues publiques ou privées, partagées selon le rôle de l’utilisateur', 'Export Excel limité aux données filtrées'] },
      { area: 'API et données', items: ['API REST Spring Boot qui reçoivent les critères et renvoient les lignes correspondantes', 'Interrogation de la base SQL Server à partir des critères choisis'] },
    ],
    architecture: [
      { label: 'Interface', nodes: ['Filtres React', 'Vues enregistrées'] },
      { label: 'API', nodes: ['Spring Boot'] },
      { label: 'Données', nodes: ['SQL Server'] },
    ],
    flow: [
      'L’utilisateur choisit ses critères ou ouvre une vue enregistrée.',
      'React envoie ces critères à l’API REST Spring Boot.',
      'L’API vérifie les droits, puis interroge SQL Server.',
      'Le tableau de bord se met à jour. Le même jeu de données peut partir en export Excel.',
    ],
    technical: [
      { label: 'Communication', text: 'API REST en JSON entre React et Spring Boot.' },
      { label: 'Sécurité', text: 'API sécurisées et visibilité des vues selon le rôle.' },
    ],
    challenges: [
      { problem: 'Combiner de nombreux critères sans rendre l’écran illisible.', solution: 'Des filtres regroupés et des vues enregistrées : une analyse fréquente se rouvre en un clic.' },
      { problem: 'Partager une analyse sans l’imposer à tout le monde.', solution: 'Deux niveaux de visibilité, public et privé, contrôlés par le rôle.' },
    ],
    results: {
      metrics: [
        { value: '3 mois', label: 'de stage, de juillet à septembre 2026' },
        { value: '4', label: 'fonctions livrées : filtres, vues, colonnes, export' },
        { value: '2', label: 'niveaux de visibilité des vues' },
      ],
      text: ['Le Directeur isole l’information utile dans le tableau de bord, enregistre sa sélection et l’exporte sans retraitement manuel.'],
    },
    stack: ['React', 'Java', 'Spring Boot', 'SQL Server'],
    imageKey: 'munisys', motif: 'funnel', icon: Filter, featured: true,
  },
  {
    slug: 'neurocare',
    title: 'neuroCare',
    context: 'Finaliste, Nexus HealthTech Hackathon, Oujda',
    date: 'Nov. 2026',
    categories: ['mobile', 'fullstack'],
    summary: 'Application de santé et de pré-dépistage offline-first pour seniors, en français, arabe et darija, qui rappelle les médicaments avec la voix d’un proche.',
    problem: [
      'Au Maroc, beaucoup de seniors suivent plusieurs traitements, souvent loin de leurs enfants. Les prises sont oubliées et les signes d’alerte repérés tard. Les applications existantes visent plutôt des utilisateurs jeunes, francophones et connectés.',
      'L’objectif : un seul écran et un gros bouton « C’est fait » pour le senior, un suivi en temps réel pour l’aidant, et une règle absolue : ne jamais poser de diagnostic.',
    ],
    role: [
      { area: 'Application mobile', items: ['Espace senior : prochain rappel, message vocal du proche, bouton « C’est fait », appel d’urgence', 'Espace aidant : tableau de bord en direct, traitements, consentements, enregistrement de la voix, rapport PDF', 'Interface français / arabe avec affichage de droite à gauche, sans redémarrage'] },
      { area: 'Modules cliniques', items: ['Diabète : score FINDRISC et signes d’hyperglycémie', 'Humeur : Mini-GDS puis GDS-15', 'Tension (HTA) : seuils d’urgence et automesure sur 3 jours', 'Saturation SpO₂ : seuils standard ou BPCO', 'Alzheimer et mémoire : observation et jeu des 4 mots'] },
      { area: 'Assistant vocal', items: ['Réponses hors ligne à partir de 18 fiches sourcées (OMS, HAS, ESC, FID)', 'Recherche qui comprend le français, l’arabe et la darija', 'Une seule carte à l’écran, sans défilement'] },
      { area: 'Backend', items: ['API Spring Boot, base PostgreSQL et migrations Flyway', 'Moteur de rappels planifiés, avec confirmation sans doublon'] },
    ],
    architecture: [
      { label: 'Mobile', nodes: ['Espace senior', 'Espace aidant', '5 modules hors ligne'] },
      { label: 'Backend', nodes: ['API Spring Boot', 'Temps réel WebSocket'] },
      { label: 'Services', nodes: ['Audio (FastAPI)', 'Assistant santé'] },
      { label: 'Stockage', nodes: ['PostgreSQL', 'MinIO (voix)'] },
    ],
    flow: [
      'L’aidant crée un traitement et enregistre sa voix.',
      'Le fichier audio est stocké dans MinIO et le rappel est planifié par le backend.',
      'À l’heure dite, le téléphone du senior joue le message, même hors ligne.',
      'Le senior appuie sur « C’est fait » et l’aidant voit la confirmation en direct par WebSocket.',
    ],
    technical: [
      { label: 'Communication', text: 'REST pour les données, WebSocket STOMP pour le suivi en direct.' },
      { label: 'Sécurité', text: 'JWT pour l’aidant, jeton d’appareil et code à 6 chiffres pour le senior, consentements explicites (loi 09-08).' },
      { label: 'Déploiement', text: 'Services conteneurisés avec Docker Compose, builds mobiles avec EAS.' },
    ],
    challenges: [
      { problem: 'Un rappel de médicament ne peut pas dépendre du réseau.', solution: 'Des alarmes programmées sur le téléphone et des modules cliniques qui calculent tout localement.' },
      { problem: 'Le décalage horaire du Maroc différait entre mon poste et le serveur, faute de règles de fuseau à jour.', solution: 'Aucun décalage écrit en dur : l’image Docker fait référence et les tests utilisent un fuseau aux règles fixes.' },
      { problem: 'Un outil de santé ne doit jamais laisser croire à un diagnostic.', solution: 'La mention de non-diagnostic figure sur chaque écran et chaque PDF, et des tests automatisés vérifient sa présence.' },
    ],
    results: {
      metrics: [
        { value: 'Finaliste', label: 'du Nexus HealthTech Hackathon' },
        { value: '5', label: 'modules cliniques hors ligne' },
        { value: '3', label: 'langues : français, arabe, darija' },
        { value: '250+', label: 'tests automatisés côté mobile' },
      ],
      text: ['Le parcours complet fonctionne, du rappel vocal au rapport PDF que l’aidant peut remettre au médecin.'],
    },
    stack: ['React Native', 'Expo', 'TypeScript', 'Spring Boot', 'Docker', 'PostgreSQL', 'MinIO'],
    schemas: [{ file: 'schemas/neurocare.svg', caption: 'Architecture de neuroCare, issue de la documentation du dépôt.' }],
    imageKey: 'neurocare', motif: 'orbit', icon: HeartPulse, featured: true,
    repo: 'https://github.com/Ziadelyazidi07/neuroCare',
  },
  {
    slug: 'mizane',
    title: 'Mizane',
    context: 'Application mobile, projet académique',
    categories: ['mobile', 'fullstack'],
    summary: 'Budget personnel et épargne ciblée : enveloppes mensuelles, cagnottes, suivi des dettes et défis sans dépense, pensés pour le quotidien marocain.',
    problem: [
      'Le salaire arrive, les factures tombent, et il est difficile de savoir ce qu’il reste vraiment. Les applications de budget courantes ignorent des usages marocains comme la hssala (cagnotte), le kridi (crédit entre proches) ou les dépenses du Ramadan et de l’Aïd.',
      'Mizane, « la balance », répartit le salaire en enveloppes dès le jour de paie et indique chaque jour ce que l’on peut encore dépenser.',
    ],
    role: [
      { area: 'Fonctionnalités', items: ['Enveloppes fixes et variables, avec alertes à 80 % et 100 %', 'Hssala : objectifs d’épargne, versements programmés et progression', 'Kridi : dettes dans les deux sens, remboursements partiels et message de relance', 'Défi « Zéro Dépense », rapports PDF et Excel'] },
      { area: 'Logique métier', items: ['Ventilation automatique du salaire à chaque cycle de paie', 'Calcul du reste à vivre quotidien', 'Analyse des SMS bancaires et des reçus sur le téléphone, puis confirmation par l’utilisateur'] },
      { area: 'API et base de données', items: ['API Express en TypeScript, organisée par domaine', 'Schéma Prisma sur PostgreSQL, avec contraintes sur les montants', 'Tâches planifiées : paie, prélèvements, versements, bilan mensuel'] },
      { area: 'Interface', items: ['Trois langues : français, anglais et darija de droite à gauche', 'Verrouillage par empreinte, Face ID ou code'] },
    ],
    architecture: [
      { label: 'Mobile', nodes: ['React Native / Expo', 'File hors ligne'] },
      { label: 'API', nodes: ['Node.js / Express', 'Tâches planifiées'] },
      { label: 'Accès données', nodes: ['Prisma'] },
      { label: 'Données', nodes: ['PostgreSQL (Neon)'] },
    ],
    flow: [
      'L’utilisateur saisit une dépense. Sans réseau, elle attend dans une file locale.',
      'L’API vérifie le jeton et valide les données avec Zod.',
      'Prisma enregistre l’opération dans une transaction qui verrouille le compte.',
      'Enveloppes, reste à vivre et alertes sont recalculés et renvoyés à l’application.',
    ],
    technical: [
      { label: 'Communication', text: 'API REST en JSON, versionnée sous /api/v1.' },
      { label: 'Sécurité', text: 'Jeton de 15 minutes et jeton de renouvellement à usage unique, bcrypt, limitation de débit, données isolées par utilisateur.' },
      { label: 'Déploiement', text: 'Base Neon, build Android preview (APK) avec EAS, intégration continue avec GitHub Actions.' },
    ],
    challenges: [
      { problem: 'Deux opérations simultanées pouvaient dépasser le solde.', solution: 'Un verrou par utilisateur dans la transaction SQL, vérifié par un test.' },
      { problem: 'Une saisie hors ligne renvoyée deux fois créait un risque de doublon.', solution: 'Chaque saisie porte une référence unique : la rejouer ne change rien.' },
      { problem: 'Les nombres à virgule faussent les calculs d’argent.', solution: 'Tous les calculs se font en centimes entiers.' },
    ],
    results: {
      metrics: [
        { value: '120', label: 'tests unitaires et d’intégration sur l’API' },
        { value: '3', label: 'langues, dont la darija' },
        { value: '2', label: 'chaînes d’intégration continue' },
        { value: 'APK', label: 'Android preview installable' },
      ],
      text: ['L’application s’installe sur un téléphone Android et couvre tout le cycle, du jour de paie au bilan mensuel.'],
    },
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL'],
    imageKey: 'mizane', motif: 'layers', icon: Banknote,
  },
  {
    slug: 'optiflow-360',
    title: 'OptiFlow 360',
    context: 'Projet BI',
    categories: ['data', 'automatisation'],
    summary: 'Tour de contrôle Dépenses & Opérations : du fichier brut à la décision, avec la Power Platform.',
    problem: [
      'Dans beaucoup de groupes multi-sites, les budgets circulent dans des fichiers Excel, les achats se valident par e-mail et le coût des pannes est suivi à part. Les dépassements se découvrent après la clôture.',
      'OptiFlow 360 réunit dépenses, budgets et maintenance au même endroit. L’entreprise est fictive et les données sont synthétiques, mais la chaîne BI est bien réelle.',
    ],
    role: [
      { area: 'Données', items: ['Générateur Python de données réalistes : saisonnalité, devises, anomalies volontaires', 'Base SQL Server avec clés, contraintes et vues', 'Préparation Power Query M en trois couches : Bronze, Silver, Gold'] },
      { area: 'Modèle et calculs', items: ['Trois tables de faits (achats, budgets, incidents) reliées par des dimensions communes', '117 mesures DAX : Pareto, cumuls, tendances, scénarios', 'Accès aux données limité selon l’utilisateur (RLS dynamique)'] },
      { area: 'Rapport et action', items: ['Rapport Power BI de cinq pages, avec simulation et prévisions', 'Application Power Apps de saisie terrain', 'Flux d’approbation et d’alerte budgétaire spécifiés pour Power Automate'] },
    ],
    architecture: [
      { label: 'Sources', nodes: ['SQL Server', 'Fichiers CSV'] },
      { label: 'Préparation', nodes: ['Power Query M', 'Contrôles qualité'] },
      { label: 'Analyse', nodes: ['Modèle DAX', 'Power BI'] },
      { label: 'Action', nodes: ['Power Apps'] },
    ],
    flow: [
      'Le générateur alimente les fichiers CSV et SQL Server.',
      'Power Query nettoie, contrôle et met de côté les lignes douteuses.',
      'Le modèle Power BI calcule les indicateurs et applique les droits d’accès.',
      'Le responsable repère un écart, puis agit depuis Power Apps.',
    ],
    technical: [
      { label: 'Communication', text: 'Power Query lit les CSV du dépôt en développement et SharePoint en production.' },
      { label: 'Sécurité', text: 'Périmètre site × département appliqué selon l’identité de l’utilisateur.' },
      { label: 'Déploiement', text: 'Projet Power BI au format PBIP, versionné avec Git et utilisable sans abonnement Microsoft 365.' },
    ],
    challenges: [
      { problem: 'Achats, budgets et incidents n’ont pas le même niveau de détail.', solution: 'Un modèle en constellation, avec des dimensions partagées et des relations à sens unique.' },
      { problem: 'Des données sales faussent un indicateur sans que personne ne le voie.', solution: '14 contrôles qualité, avec mise en quarantaine des lignes suspectes.' },
      { problem: 'Repérer les commandes fractionnées pour passer sous le seuil de validation.', solution: 'Une détection dédiée signale les commandes découpées juste sous 5 000 MAD.' },
    ],
    results: {
      metrics: [
        { value: '117', label: 'mesures DAX' },
        { value: '16 673', label: 'commandes analysées (données synthétiques)' },
        { value: '173', label: 'commandes fractionnées détectées' },
        { value: '14', label: 'contrôles qualité' },
      ],
      text: ['Sur l’ensemble du jeu de démonstration, le rapport montre que 37 % des fournisseurs concentrent 80 % de la dépense. La partie Power Apps est compilée ; son exécution demande un environnement Microsoft 365.'],
    },
    stack: ['Power BI', 'Power Query M', 'DAX', 'Power Apps', 'SQL Server'],
    schemas: [{ file: 'schemas/optiflow.svg', caption: 'Chaîne de données d’OptiFlow 360, issue de la documentation du dépôt.' }],
    imageKey: 'optiflow', motif: 'bars', icon: ChartColumn, featured: true,
    repo: 'https://github.com/Ziadelyazidi07/OptiFlow-360-PowerPlatform-BI',
  },
  {
    slug: 'staysafe',
    title: 'StaySafe',
    context: 'PFA, projet d’équipe',
    date: 'Mai 2026',
    categories: ['ia', 'fullstack'],
    summary: 'Plateforme de 9 microservices pour la vidéosurveillance intelligente : elle détecte les incidents en temps réel et alerte aussitôt.',
    problem: [
      'Commerces, PME et particuliers ont des caméras, mais personne ne regarde les écrans en continu. Une intrusion ou une chute se découvre après coup, et les solutions intelligentes du marché restent coûteuses.',
      'StaySafe analyse les flux vidéo à leur place. Le client s’abonne, raccorde ses caméras et reçoit une alerte avec image et vidéo à l’appui.',
    ],
    role: [
      { area: 'Architecture', items: ['Conception des 9 microservices et de leurs échanges par événements', 'Une base par domaine : SQL Server pour la souscription, PostgreSQL pour la surveillance'] },
      { area: 'Module admin (Spring Boot)', items: ['Gestion des utilisateurs et des abonnements de la plateforme de souscription', 'Blocage, suppression et annulation transmis aux autres services par RabbitMQ'] },
      { area: 'Vision par IA (Python)', items: ['Détection avec YOLOv8 et OpenCV, clip vidéo avant et après l’incident', 'Diffusion instantanée des alertes avec SignalR'] },
      { area: 'Interfaces (Angular 17)', items: ['Espace client, administration et console de surveillance reliés aux API'] },
      { area: 'Mise à niveau récente', items: ['Design system unifié pour les trois interfaces', 'Facturation Stripe simulée, sans débit réel', 'Factures générées en PDF', 'Tests automatisés, des services jusqu’au parcours complet dans le navigateur'] },
    ],
    architecture: [
      { label: 'Vision', nodes: ['Flux caméras', 'YOLOv8 / OpenCV'] },
      { label: 'Événements', nodes: ['RabbitMQ', 'MinIO (preuves)'] },
      { label: 'Backend', nodes: ['Passerelle Spring Cloud Gateway', 'Microservices ASP.NET Core', 'Module admin Spring Boot'] },
      { label: 'Interface', nodes: ['SignalR', 'Angular 17'] },
    ],
    flow: [
      'Un service Python analyse le flux et repère un incident.',
      'L’image et la vidéo sont déposées dans MinIO, puis un événement part dans RabbitMQ.',
      'Le service de surveillance ASP.NET Core enregistre l’alerte dans PostgreSQL et la pousse avec SignalR.',
      'L’opérateur la voit dans la console Angular, la prend en charge et donne son verdict.',
    ],
    technical: [
      { label: 'Répartition du backend', text: 'Parmi les 9 microservices, un seul est en Spring Boot : le module admin de la plateforme de souscription. Les comptes, les abonnements et la surveillance sont en ASP.NET Core. L’analyse vidéo et le relais des alertes sont en Python.' },
      { label: 'Communication', text: 'REST à travers une passerelle Spring Cloud Gateway, RabbitMQ entre services, SignalR vers le navigateur.' },
      { label: 'Sécurité', text: 'Jetons signés vérifiés par chaque service, messages de l’IA signés, données filtrées par client.' },
      { label: 'Déploiement', text: 'Toute la plateforme se lance avec Docker Compose.' },
      { label: 'Code sur GitHub', text: 'Le dépôt public présente la version de mai 2026, où le service d’alertes est en Spring Boot. Cette fiche décrit la version restructurée depuis, pas encore publiée.' },
    ],
    challenges: [
      { problem: 'Une panne de RabbitMQ ne doit faire perdre aucune alerte.', solution: 'L’événement est d’abord gardé dans une boîte d’envoi locale, puis republié au retour du service. Un test simule la coupure.' },
      { problem: 'Un même incident déclenchait des alertes en rafale.', solution: 'Un délai par caméra et par type, et un identifiant unique pour chaque alerte.' },
      { problem: 'Montrer la plateforme sans caméra, sans tromper l’utilisateur.', solution: 'Un mode simulation explicite : toute alerte simulée est marquée comme telle.' },
    ],
    results: {
      metrics: [
        { value: '9', label: 'microservices' },
        { value: '3', label: 'interfaces, un seul design system' },
        { value: '120+', label: 'tests automatisés écrits' },
        { value: '0', label: 'alerte perdue lors du test de coupure de RabbitMQ' },
      ],
      text: ['Le parcours complet fonctionne, de l’inscription au traitement d’une alerte. La précision des modèles reste à mesurer sur de vraies vidéos de surveillance.'],
    },
    stack: ['YOLOv8', 'OpenCV', 'Python', 'Angular', 'ASP.NET Core', 'Spring Boot', 'RabbitMQ', 'SignalR', 'MinIO', 'PostgreSQL', 'SQL Server', 'Docker'],
    schemas: [
      { file: 'staysafe-1-architecture-9-microservices.svg', caption: 'Les 9 microservices de StaySafe. Encadré en vert, le seul service Spring Boot : le module admin.' },
      { file: 'schemas/staysafe.svg', caption: 'Trajet d’une alerte dans StaySafe. MS7 et MS8 analysent la vidéo, MS9 transmet les alertes, MS5 gère la surveillance et MS6 affiche la console.' },
    ],
    imageKey: 'staysafe', motif: 'scan', icon: Cctv, featured: true,
    repo: 'https://github.com/Ziadelyazidi07/StaySafe',
  },
  {
    slug: 'pfe-autopilot',
    title: 'PFE-AutoPilot',
    context: 'Projet personnel',
    categories: ['automatisation'],
    summary: 'Prospection de stage PFE automatisée : veille, tri, vérification des adresses, puis envoi Gmail validé depuis Telegram.',
    problem: [
      'Chercher un stage de 6 mois, c’est surveiller plusieurs sites chaque jour, écarter les offres hors cible, adapter chaque lettre et suivre des dizaines de candidatures.',
      'PFE-AutoPilot prend en charge la partie mécanique. Les décisions restent les miennes, et aucune lettre ne doit m’attribuer une compétence que je n’ai pas.',
    ],
    role: [
      { area: 'Veille et tri', items: ['Collecte des offres sur plusieurs sources et suppression des doublons', 'Note de pertinence sur 100 attribuée par un modèle de langage', 'Choix automatique du CV selon le domaine et la langue de l’offre'] },
      { area: 'Rédaction contrôlée', items: ['Lettre et e-mail personnalisés, exportés en PDF', 'Garde-fou qui rejette toute compétence absente de mon profil'] },
      { area: 'Vérification des e-mails', items: ['Contrôle du domaine (MX), puis de l’adresse avec Hunter.io', 'Liste noire alimentée par les messages non distribués'] },
      { area: 'Validation et suivi', items: ['Fiches Telegram avec boutons pour envoyer ou ignorer', 'Envoi depuis Gmail et relances proposées à J+7 et J+14'] },
    ],
    architecture: [
      { label: 'Planification', nodes: ['GitHub Actions'] },
      { label: 'Traitement', nodes: ['Scripts Python', 'Modèle de langage'] },
      { label: 'Contrôle', nodes: ['Garde-fou qualité', 'Hunter.io / MX'] },
      { label: 'Envoi', nodes: ['Bot Telegram', 'Gmail'] },
    ],
    flow: [
      'GitHub Actions lance un cycle toutes les 3 heures.',
      'Les scripts Python collectent les offres, les notent et gardent les meilleures.',
      'La lettre passe le garde-fou et l’adresse est vérifiée.',
      'Je valide sur Telegram, le message part de Gmail et le suivi est mis à jour.',
    ],
    technical: [
      { label: 'Communication', text: 'API Telegram, Gmail et Hunter.io ; un relais Cloudflare Worker transmet les clics en temps réel.' },
      { label: 'Sécurité', text: 'Clés dans les secrets GitHub, et seuls les clics de ma conversation sont acceptés.' },
      { label: 'Déploiement', text: 'Aucun serveur à gérer : tout s’exécute dans GitHub Actions, après une série de tests.' },
    ],
    challenges: [
      { problem: 'Des adresses devinées revenaient en erreur.', solution: 'Une vérification en plusieurs étapes avant l’envoi et une liste noire qui apprend des retours.' },
      { problem: 'Un modèle de langage peut inventer une expérience.', solution: 'Un contrôle par règles, sans IA, renvoie le brouillon avec la liste de ses défauts.' },
      { problem: 'Le bot ne réagissait à un clic qu’au cycle suivant.', solution: 'Un webhook enregistre le clic immédiatement et déclenche le traitement.' },
    ],
    results: {
      metrics: [
        { value: '3 h', label: 'entre deux cycles automatiques' },
        { value: '70/100', label: 'note minimale pour préparer une candidature' },
        { value: '5', label: 'e-mails de prospection par heure au maximum' },
        { value: '3', label: 'workflows GitHub Actions' },
      ],
      text: ['L’outil tourne seul et me sert pour ma propre recherche de stage PFE.'],
    },
    stack: ['Python', 'GitHub Actions', 'Hunter.io', 'Telegram Bot API', 'Gmail'],
    schemas: [{ file: 'schemas/autopilot.svg', caption: 'Chaîne de traitement de PFE-AutoPilot, issue de la documentation du dépôt.' }],
    imageKey: 'autopilot', motif: 'nodes', icon: Send,
    repo: 'https://github.com/Ziadelyazidi07/PFE-AutoPilot',
    repoPrivate: true,
  },
  {
    slug: 'automatisations-n8n',
    title: 'Automatisations n8n',
    context: 'Projets personnels',
    date: 'Avr. 2026',
    categories: ['automatisation'],
    summary: 'Neuf workflows n8n pour les commandes, les réservations, les prospects et la veille : chaque demande est enregistrée, triée et signalée sans ressaisie.',
    problem: [
      'Une petite entreprise reçoit ses commandes, ses réservations et ses demandes par formulaire. Quelqu’un les recopie dans un tableau, prévient l’équipe et répond au client. Chaque étape manuelle est une occasion d’oublier.',
      'J’ai construit une série de workflows n8n qui relient ces étapes, sur des cas concrets : boutique en ligne, restaurant, agence immobilière et suivi commercial.',
    ],
    role: [
      { area: 'Commandes et réservations', items: ['Commande e-commerce : enregistrement, notification Telegram et e-mail de confirmation au client', 'Restaurant : lecture des places disponibles à la date demandée, puis e-mail de confirmation ou de refus'] },
      { area: 'Prospects', items: ['Score sur 100 selon le budget, le secteur et les informations fournies', 'Immobilier : alerte différente quand le budget dépasse 500 000 DH', 'Aiguillage des nouveaux contacts et prototype de relance'] },
      { area: 'Veille et rapports', items: ['Articles sur l’intelligence artificielle chaque matin à 8 h', 'Rapport marketing chaque lundi, avec les cinq premiers articles', 'Suivi horaire du cours du bitcoin, avec alerte au-delà d’un seuil'] },
    ],
    architecture: [
      { label: 'Déclencheur', nodes: ['Webhook', 'Planification'] },
      { label: 'Traitement', nodes: ['Mise en forme', 'Code JavaScript', 'Condition'] },
      { label: 'Enregistrement', nodes: ['Google Sheets'] },
      { label: 'Notification', nodes: ['Telegram', 'Gmail'] },
    ],
    flow: [
      'Un formulaire envoie la commande au webhook n8n.',
      'Le workflow garde les champs utiles et ajoute la date.',
      'La commande devient une ligne dans Google Sheets.',
      'L’équipe reçoit un message Telegram et le client un e-mail de confirmation.',
    ],
    technical: [
      { label: 'Communication', text: 'Webhooks en POST pour les formulaires, API NewsAPI et CoinGecko pour la veille.' },
      { label: 'Stockage', text: 'Google Sheets : l’équipe consulte et corrige les données sans nouvel outil.' },
      { label: 'Réutilisation', text: 'Chaque workflow s’exporte en JSON et s’importe dans une autre instance n8n.' },
    ],
    challenges: [
      { problem: 'Tous les prospects ne méritent pas la même urgence.', solution: 'Un nœud JavaScript calcule un score. À partir de 70, l’équipe reçoit une alerte prioritaire.' },
      { problem: 'Confirmer une table sans vérifier les places crée des mécontents.', solution: 'Le workflow lit les places de la date demandée, puis choisit entre confirmation et refus.' },
    ],
    results: {
      metrics: [
        { value: '9', label: 'workflows construits' },
        { value: '5', label: 'déclenchés par un webhook' },
        { value: '3', label: 'planifiés : heure, jour, semaine' },
        { value: '4', label: 'cas d’usage : boutique, restaurant, immobilier, CRM' },
      ],
      text: ['Ces chiffres décrivent les workflows eux-mêmes. Je n’ai pas mesuré de gain de temps chez un client.'],
    },
    stack: ['n8n', 'JavaScript', 'Google Sheets', 'Telegram Bot API', 'Gmail', 'Webhooks'],
    imageKey: 'n8n', motif: 'nodes', icon: Workflow,
    // Pour afficher un lien, remplace `repoStatus` par `repo`.
    repoStatus: 'Dépôt privé / à vérifier',
  },
  {
    slug: 'harv',
    title: "PROJET DE SYNTHÈSE SYSTÈME DE GESTION D'UNE ETABLISSEMENT SCOLAIRE HARV",
    shortTitle: 'HARV',
    context: 'Projet de synthèse académique',
    categories: ['fullstack'],
    summary: 'Application web de gestion scolaire avec un espace pour l’administration, les enseignants et les étudiants.',
    problem: [
      'Dans un établissement scolaire, l’administration, les enseignants et les étudiants ont besoin des mêmes informations, mais pas des mêmes droits ni des mêmes écrans.',
      'HARV réunit cette gestion dans une seule application web, avec un espace adapté à chaque profil.',
    ],
    role: [
      { area: 'Interface', items: ['Trois espaces distincts : administration, enseignant, étudiant', 'Pages adaptées aux mobiles avec Bootstrap et JavaScript'] },
      { area: 'Logique métier', items: ['Développement du serveur en PHP', 'Fonctions proposées selon le profil connecté'] },
      { area: 'Base de données', items: ['Base MySQL commune aux trois espaces', 'Accès aux données avec PDO'] },
    ],
    architecture: [
      { label: 'Interface', nodes: ['HTML / Bootstrap', 'JavaScript'] },
      { label: 'Serveur', nodes: ['PHP (PDO)'] },
      { label: 'Données', nodes: ['MySQL'] },
    ],
    flow: [
      'L’utilisateur se connecte et arrive dans l’espace de son profil.',
      'Le serveur PHP traite sa demande.',
      'PDO lit ou met à jour la base MySQL.',
      'La page renvoyée affiche les informations de son espace.',
    ],
    technical: [
      { label: 'Communication', text: 'Architecture web classique : le serveur PHP génère les pages et dialogue avec MySQL.' },
      { label: 'Sécurité', text: 'Espaces séparés selon le profil.' },
    ],
    challenges: [
      { problem: 'Servir trois publics différents sans développer trois applications.', solution: 'Une base commune et un espace par profil.' },
      { problem: 'Rester utilisable sur ordinateur comme sur téléphone.', solution: 'Une interface responsive construite avec Bootstrap.' },
    ],
    results: {
      metrics: [
        { value: '3', label: 'espaces utilisateurs' },
        { value: '1', label: 'base de données commune' },
      ],
      text: ['Un système complet, de la base de données à l’interface, réalisé comme projet de synthèse.'],
    },
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML / CSS'],
    imageKey: 'harv', motif: 'grid', icon: GraduationCap,
  },
  {
    slug: 'visioai',
    title: 'VisioAI',
    context: 'Projet individuel',
    categories: ['ia'],
    summary: 'Marketing digital et outils IA autour d’un concept de lunettes intelligentes pour personnes malvoyantes.',
    problem: [
      'Se repérer dans un lieu inconnu ou lire un panneau reste difficile pour une personne malvoyante. VisioAI imagine des lunettes qui analysent l’environnement avec une caméra et le décrivent à voix haute.',
      'Le projet porte sur le marketing : vérifier l’intérêt du concept, lui donner une identité et le présenter en ligne. Les lunettes restent un concept.',
    ],
    role: [
      { area: 'Étude de marché', items: ['Définition du public cible', 'Analyses SWOT et PESTEL', 'Mesure de l’intérêt avec Google Trends'] },
      { area: 'Création', items: ['Identité visuelle', 'Textes et visuels préparés avec des outils IA'] },
      { area: 'Site web', items: ['Site vitrine sous WordPress présentant le concept'] },
    ],
    architecture: [
      { label: 'Étude', nodes: ['Google Trends', 'SWOT / PESTEL'] },
      { label: 'Création', nodes: ['Outils IA'] },
      { label: 'Diffusion', nodes: ['Site WordPress'] },
    ],
    flow: [
      'L’étude de marché précise le public et ses attentes.',
      'Ces conclusions guident le message et l’identité visuelle.',
      'Les outils IA accélèrent la production des contenus.',
      'WordPress publie le tout sur un site vitrine.',
    ],
    technical: [
      { label: 'Contenus', text: 'Textes et visuels produits avec des outils IA, puis intégrés dans WordPress.' },
      { label: 'Publication', text: 'WordPress gère les pages, sans développement spécifique.' },
    ],
    challenges: [
      { problem: 'Présenter un produit qui n’existe pas encore.', solution: 'Un discours centré sur les situations du quotidien, et un concept présenté comme tel.' },
      { problem: 'Mener seul l’étude, la création et le site.', solution: 'Les outils IA pour la production, et du temps gardé pour l’analyse et la cohérence.' },
    ],
    results: {
      metrics: [
        { value: '2', label: 'analyses stratégiques : SWOT et PESTEL' },
        { value: '1', label: 'site vitrine WordPress' },
      ],
      text: ['Une démarche marketing complète, de l’étude de marché à la mise en ligne.'],
    },
    stack: ['WordPress', 'Outils IA', 'Google Trends'],
    imageKey: 'visioai', motif: 'orbit', icon: Megaphone,
  },
]

/* ───────────────────────────── Vie associative ───────────────────────────── */

export const engagements: Engagement[] = [
  {
    id: 'bde-eheim', organisation: 'BDE EHEIM Leaders', role: 'Vice-Président & Responsable Général Événementiel', mandat: 'Depuis 2023', statut: 'Actuel',
    missionResume: 'Je pilote de bout en bout les événements académiques, culturels, sociaux et scientifiques de l’école.',
    perimetre: ['Budget', 'Logistique', 'Prestataires', 'Sécurité', 'Protocole VIP', 'Commissions'],
    events: [
      {
        titre: 'Congrès International de l’Entreprise', icon: Landmark, echelle: '2 000+ participants',
        monRole: 'Responsable général de l’événement pour le BDE, de la préparation au jour J.',
        contexte: 'Un congrès de plus de 2 000 participants, en présence du Wali de la Région de l’Oriental et d’invités officiels.',
        actionsCles: ['Accueil du Wali et des VIP selon le protocole', 'Gestion des flux de participants', 'Gestion des risques et de la sécurité'],
      },
      {
        titre: 'Cérémonies de remise des diplômes', icon: GraduationCap, dateOuEdition: '3 années consécutives', echelle: '3 éditions',
        monRole: 'Responsable de l’organisation et du déroulé de la cérémonie.',
        contexte: 'La cérémonie officielle qui réunit les diplômés de l’EHEIM, leurs familles et des invités VIP.',
        actionsCles: ['Respect du protocole d’État', 'Scénographie de la cérémonie', 'Gestion des flux', 'Accueil des familles et des VIP'],
      },
      {
        titre: 'Journées d’Entreprise & Forum de Recrutement', icon: Building2, echelle: '2 éditions',
        monRole: 'Responsable de l’organisation pour le BDE.',
        contexte: 'Des journées qui mettent en relation les étudiants et les recruteurs.',
        actionsCles: ['Accueil des entreprises et des recruteurs', 'Mise en relation avec les étudiants'],
      },
      {
        titre: 'Cérémonies d’ouverture et de clôture', icon: Megaphone,
        monRole: 'Responsable de l’organisation des deux cérémonies.',
        contexte: 'Les temps officiels qui ouvrent et ferment l’année académique.',
        actionsCles: ['Préparation du déroulé officiel', 'Accueil des invités'],
      },
      {
        titre: 'Séminaires & formations étudiantes', icon: Presentation, echelle: 'Soft skills et technique',
        monRole: 'Responsable de la programmation et de l’organisation.',
        contexte: 'Des sessions destinées aux étudiants, sur les soft skills et sur des sujets techniques.',
        actionsCles: ['Programmation des sessions', 'Organisation pratique des séances'],
      },
      {
        titre: 'Soirées traditionnelles & Ftours étudiants', icon: Moon,
        monRole: 'Responsable de l’organisation pour le BDE.',
        contexte: 'Des soirées et des Ftours collectifs autour de la culture marocaine.',
        actionsCles: ['Organisation des soirées traditionnelles', 'Organisation des Ftours collectifs étudiants'],
      },
      {
        titre: 'Journées Gaming & Soirées Cinéma', icon: Gamepad2,
        monRole: 'Responsable de l’organisation pour le BDE.',
        contexte: 'Des rendez-vous conviviaux pour créer du lien entre les étudiants.',
        actionsCles: ['Organisation des journées Gaming', 'Organisation des soirées Cinéma'],
      },
    ],
    autres: ['Semaine d’intégration', 'Microsoft Tech Day Oujda', 'Tournoi de football', 'Campagne de dépistage du diabète avec Lions Club Oujda Doctors'],
    imageKey: 'bde', motif: 'grid', icon: CalendarDays, featured: true,
  },
  {
    id: 'rotary-oujda', organisation: 'Rotary Club Oujda', role: 'Responsable Image Publique & Responsable Effectif', mandat: 'Depuis 2026', statut: 'Actuel',
    missionResume: 'Je porte la communication et l’image institutionnelle du club, et je développe ses effectifs.',
    perimetre: ['Communication', 'Image institutionnelle', 'Développement des effectifs'],
    axes: [
      { titre: 'Image publique', texte: 'Définir et suivre la communication du club, et veiller à la cohérence de son image institutionnelle.' },
      { titre: 'Effectif', texte: 'Développer les effectifs du club et accompagner l’arrivée de nouveaux membres.' },
    ],
    // Ajoute ici les événements confirmés : ils remplacent le message « à venir ».
    events: [], aVenir: true,
    imageKey: 'rotary', motif: 'orbit', icon: Handshake, featured: true,
  },
  {
    id: 'rotaract-eheim', organisation: 'Rotaract Club EHEIM', role: 'Fondateur, Ex-Président & Conseiller (Advisor)', mandat: 'Président 2024–2026', statut: 'Actuel',
    missionResume: 'J’ai créé le club et je l’ai présidé, puis j’ai passé le relais ; je conseille aujourd’hui son équipe.',
    perimetre: ['Caravanes', 'Actions humanitaires', 'Événements sociaux', 'Encadrement'],
    events: [
      {
        titre: 'Caravanes éducatives & associatives', icon: Bus, echelle: 'Région de l’Oriental',
        monRole: 'Porteur de l’action en tant que fondateur et président du club.',
        contexte: 'Des actions éducatives et associatives menées sur le terrain, dans la Région de l’Oriental.',
        actionsCles: ['Organisation des déplacements', 'Animation des actions éducatives sur place'],
      },
      {
        titre: 'Action Aïd Al-Fitr (Aïd Sghir)', icon: Gift, echelle: 'Écoles en douar',
        monRole: 'Porteur de l’action en tant que fondateur et président du club.',
        contexte: 'Une action pour les élèves d’écoles rurales, dans des douars près d’Oujda.',
        actionsCles: ['Préparation de l’action avec le club', 'Rencontre des élèves dans leurs écoles'],
      },
      {
        titre: 'Ramadan & Solidarité', icon: HandHeart,
        monRole: 'Porteur de l’action en tant que fondateur et président du club.',
        contexte: 'Des actions de solidarité pendant le mois de Ramadan.',
        actionsCles: ['Paniers alimentaires (9offaf)', 'Sachets Ftour', 'Ftours collectifs solidaires'],
      },
      {
        titre: 'Journée de Don de Sang', icon: Droplet,
        monRole: 'Porteur de l’action en tant que fondateur et président du club.',
        contexte: 'Une journée de collecte de sang organisée par le club.',
        actionsCles: ['Mobilisation des donneurs', 'Organisation de la journée'],
      },
    ],
    imageKey: 'rotaract-eheim', motif: 'orbit', icon: Users,
  },
  {
    id: 'rotaract-fmpo', organisation: 'Rotaract Club FMPO', role: 'Conseiller (Advisor)', statut: 'Actuel',
    missionResume: 'J’accompagne l’équipe du club de la Faculté de Médecine et de Pharmacie d’Oujda.',
    perimetre: ['Encadrement stratégique', 'Supervision des événements'],
    axes: [
      { titre: 'Encadrement stratégique', texte: 'Conseiller le comité exécutif dans ses choix et ses priorités.' },
      { titre: 'Supervision', texte: 'Suivre les événements, que le comité exécutif porte et organise lui-même.' },
    ],
    events: [],
    imageKey: 'rotaract-fmpo', motif: 'layers', icon: Lightbulb,
  },
  {
    id: 'arrd-oriental', organisation: 'Rotaract, Région de l’Oriental, District 9010', role: 'Adjoint du Représentant Régional du Rotaract (ARRD)', mandat: 'Depuis 2026', statut: 'Actuel',
    missionResume: 'J’épaule le Représentant Régional et fais le lien entre les clubs Rotaract de l’Oriental.',
    perimetre: ['Coordination régionale', 'Accompagnement des clubs'],
    axes: [
      { titre: 'Coordination régionale', texte: 'Faire circuler l’information entre les clubs et le Représentant Régional.' },
      { titre: 'Accompagnement', texte: 'Rester à l’écoute des clubs de la région et les appuyer dans leurs démarches.' },
    ],
    events: [],
    imageKey: 'arrd', motif: 'nodes', icon: Network, featured: true,
  },
  {
    id: 'nasa-space-apps', organisation: 'NASA Space Apps Challenge Oujda', role: 'Responsable & Co-Lead', mandat: '2022, 2023 et 2024', statut: 'Passé',
    missionResume: 'J’ai participé à l’organisation de trois éditions du hackathon à Oujda, dont celle de 2024 comme co-lead.',
    perimetre: ['Organisation', 'Sponsoring', 'Partenaires institutionnels'],
    events: [
      {
        titre: 'Hackathon NASA Space Apps Challenge', icon: Rocket, dateOuEdition: '2022, 2023 et 2024', echelle: '150+ participants',
        monRole: 'Responsable en 2022 et 2023, puis co-lead en 2024.',
        contexte: 'L’édition d’Oujda d’un hackathon international, avec plus de 150 participants.',
        actionsCles: ['Organisation du hackathon', 'Recherche de sponsors', 'Relations avec les partenaires institutionnels'],
      },
    ],
    imageKey: 'nasa', motif: 'orbit', icon: Rocket,
  },
  {
    id: 'enactus-eheim', organisation: 'Enactus EHEIM', role: 'Team Leader', mandat: 'Depuis 2026', statut: 'Actuel',
    missionResume: 'J’ai fondé l’équipe et je la mène autour de l’entrepreneuriat social.',
    perimetre: ['Entrepreneuriat social', 'Animation d’équipe'],
    events: [],
    imageKey: 'enactus', motif: 'bars', icon: Lightbulb,
  },
]

export const leadershipFigures: { value: number; suffix?: string; label: string; detail: string }[] = [
  { value: 2000, suffix: '+', label: 'participants gérés', detail: 'Congrès International de l’Entreprise' },
  { value: 50, suffix: '+', label: 'bénévoles coordonnés', detail: 'En simultané' },
  { value: 3, label: 'remises de diplômes', detail: 'Éditions consécutives à l’EHEIM' },
  { value: 3, label: 'NASA Space Apps Challenge Oujda', detail: '2022, 2023, puis co-lead en 2024' },
]

export const leadSkills: { title: string; text: string; icon: LucideIcon }[] = [
  { title: 'Direction d’événements', icon: ShieldCheck, text: 'Gestion du stress, des risques et de la sécurité, pour plus de 2 000 personnes.' },
  { title: 'Négociation & sponsoring B2B', icon: Handshake, text: 'Recherche de sponsors et négociation avec les partenaires et les prestataires.' },
  { title: 'Leadership & management d’équipe', icon: Users, text: 'Coordination de plus de 50 bénévoles en même temps.' },
  { title: 'Rigueur & protocole', icon: Landmark, text: 'Codes diplomatiques, cérémonials officiels et accueil de VIP.' },
]

/* ───────────────────────────── Certifications ───────────────────────────── */

export const certCategories: { id: CertCategory; label: string }[] = [
  { id: 'gestion', label: 'Agile & gestion de projet' },
  { id: 'erp', label: 'ERP & CRM' },
  { id: 'reseau', label: 'Réseaux' },
  { id: 'dev', label: 'Développement' },
]

/** `url` est facultatif : colle le lien de vérification d'un badge pour le rendre cliquable. */
export const certifications: Certification[] = [
  { badge: 'scrum-fundamentals.svg', title: 'Scrum Fundamentals Certified (SFC™)', issuer: 'SCRUMstudy', date: 'Sept. 2026', category: 'gestion', kind: 'Certification', description: 'Rôles, événements et artefacts du cadre Scrum.' },
  { badge: 'cisco-networking.svg', title: 'Vérification Cisco Networking', issuer: 'Cisco', date: 'Sept. 2026', category: 'reseau', kind: 'Badge', description: 'Notions fondamentales des réseaux informatiques.' },
  { badge: 'pmi-predictive.svg', title: 'Gestion de projet prédictive', issuer: 'PMI', category: 'gestion', kind: 'Badge', description: 'Planification et suivi d’un projet en cycle prédictif.' },
  { badge: 'pmi-agile.svg', title: 'Stratégies Agile', issuer: 'PMI', category: 'gestion', kind: 'Badge', description: 'Choisir et adapter une approche agile.' },
  { badge: 'pmi-genai.svg', title: 'IA Générative', issuer: 'PMI', category: 'gestion', kind: 'Badge', description: 'Usages de l’IA générative en gestion de projet.' },
  { badge: 'sap-s4hana.svg', title: 'SAP S/4HANA', issuer: 'SAP Learning', category: 'erp', kind: 'Module', description: 'Processus métiers dans l’ERP cloud de SAP.' },
  { badge: 'sap-plm.svg', title: 'Product Lifecycle Management (PLM)', issuer: 'SAP Learning', category: 'erp', kind: 'Module', description: 'Gestion du cycle de vie des produits.' },
  { badge: 'sap-analytics-cloud.svg', title: 'SAP Analytics Cloud', issuer: 'SAP Learning', category: 'erp', kind: 'Module', description: 'Analyse et restitution de données d’entreprise.' },
  { badge: 'sap-joule-studio.svg', title: 'Joule Studio', issuer: 'SAP Learning', category: 'erp', kind: 'Module', description: 'Création d’assistants IA dans l’écosystème SAP.' },
  { badge: 'salesforce-trailhead.svg', title: 'Lightning Experience', issuer: 'Salesforce Trailhead', category: 'erp', kind: 'Badge', description: 'Prise en main de l’interface Lightning de Salesforce.' },
  { badge: 'jobintech-arkx.svg', title: 'Préparation web & coding assessments', issuer: 'Jobintech / Ark-x Academy', category: 'dev', kind: 'Préparation', description: 'Développement web et entraînement aux tests techniques.' },
]

/* ───────────────────────────── Galerie ───────────────────────────── */

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'pro', label: 'Pro' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'rotary', label: 'Rotary/Rotaract' },
  { id: 'bde', label: 'Événements BDE' },
]

/**
 * Chaque album réunit les photos dont le nom commence par `imageKey`.
 * Un album sans photo affiche un seul visuel de remplacement.
 * Une photo qui ne correspond à aucun album n'apparaît que dans « Tous ».
 */
export const albums: { imageKey: string; title: string; category: GalleryCategory; motif: Motif; icon: LucideIcon; ratio: number }[] = [
  { imageKey: 'neurocare', title: 'neuroCare', category: 'hackathons', motif: 'orbit', icon: HeartPulse, ratio: 0.8 },
  { imageKey: 'hackathon', title: 'Nexus HealthTech Hackathon', category: 'hackathons', motif: 'nodes', icon: BrainCircuit, ratio: 1.4 },
  { imageKey: 'rotary', title: 'Rotary Club Oujda', category: 'rotary', motif: 'orbit', icon: Handshake, ratio: 1.3 },
  { imageKey: 'munisys', title: 'Stage chez Munisys', category: 'pro', motif: 'bars', icon: Filter, ratio: 1.5 },
  { imageKey: 'optiflow', title: 'OptiFlow 360', category: 'pro', motif: 'bars', icon: ChartColumn, ratio: 1.8 },
  { imageKey: 'techday', title: 'Microsoft Tech Day Oujda', category: 'bde', motif: 'grid', icon: Code, ratio: 1 },
  { imageKey: 'rotaract', title: 'Rotaract', category: 'rotary', motif: 'nodes', icon: Users, ratio: 0.85 },
  { imageKey: 'arrd', title: 'Rotaract, Région de l’Oriental', category: 'rotary', motif: 'layers', icon: Network, ratio: 1.5 },
  { imageKey: 'integration', title: 'Semaine d’intégration', category: 'bde', motif: 'layers', icon: CalendarDays, ratio: 1.2 },
  { imageKey: 'football', title: 'Tournoi de football', category: 'bde', motif: 'scan', icon: Users, ratio: 0.9 },
  { imageKey: 'diabete', title: 'Dépistage du diabète', category: 'bde', motif: 'orbit', icon: HeartPulse, ratio: 1.4 },
  { imageKey: 'bde', title: 'BDE EHEIM', category: 'bde', motif: 'grid', icon: CalendarDays, ratio: 1.1 },
  { imageKey: 'staysafe', title: 'StaySafe', category: 'pro', motif: 'scan', icon: Cctv, ratio: 1.6 },
  { imageKey: 'mizane', title: 'Mizane', category: 'pro', motif: 'layers', icon: Banknote, ratio: 1.6 },
  { imageKey: 'n8n', title: 'Automatisations n8n', category: 'pro', motif: 'nodes', icon: Workflow, ratio: 2.4 },
]

/* ───────────────────────────── Chiffres de l'accueil ─────────────────────────────
 * Calculés à partir des listes ci-dessus : ils restent exacts quand tu ajoutes un élément. */

export const stats = [
  { value: projects.length, label: 'projets réalisés', to: '/projects' },
  { value: certifications.length, label: 'certifications, badges et modules', to: '/certifications' },
  { value: engagements.length, label: 'responsabilités associatives', to: '/leadership' },
  { value: profile.studyYears, label: 'années d’études supérieures', to: '/about' },
]
