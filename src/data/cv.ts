import type { DeepWiden, Lang } from '../lib/types';

/**
 * Online CV content and interface copy, kept separate from the portfolio data
 * in `site.ts` so the CV is the source of truth for its own page, ATS text,
 * Markdown copy, PDF and metadata without changing the portfolio.
 */
const en = {
  meta: {
    title: 'Angel Cánovas Mula — Full-Stack Java Engineer (Online CV)',
    description:
      'Online CV of Angel Cánovas Mula, Full-Stack Java Engineer with 5+ years at Capgemini: Spring Boot, Angular, application security and AI-assisted engineering. Remote (EU CET or international) or hybrid in Spain.',
  },
  role: 'Full-Stack Java Engineer',
  location: 'Murcia, Spain',
  workModel: 'Remote (EU CET or international) or hybrid in Spain',
  summaryTitle: 'Professional summary',
  summary: [
    'Full-stack Java engineer with 5+ years at Capgemini, building education applications for France’s Ministry of National Education with Java, Spring Boot, Spring Security, Angular and IBM DB2.',
    'Since 2025 I specialise in application security, authentication and access control, and apply AI-assisted engineering with manual review.',
    'I work daily in English (C1) and French (B2). Authorised to work in the EU, I am looking for a permanent full-stack Java role in an international team, remote (EU CET or international) or hybrid in Spain.',
  ],
  highlightsTitle: 'Selected highlights',
  highlights: [
    'LPI: 1.2 million student support records in September 2026 and over 170,000 new users since.',
    'Contributed to raising client satisfaction from 3.5 to 4.23/5 in year one.',
    'Implemented most fixes from a production application security audit.',
  ],
  index: {
    summary: 'Summary',
    highlights: 'Highlights',
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    certifications: 'Certifications',
    languages: 'Languages',
    homeLab: 'Home lab',
  },
  experienceTitle: 'Professional Experience',
  experience: [
    {
      title: 'Software Engineer',
      company: 'Capgemini',
      location: 'Murcia, Spain',
      period: 'Jun 2021 — present',
      context:
        'Full-stack Java developer · French Ministry of National Education · LPI, Faits Établissement',
      projects: [
        {
          title: 'Livret de Parcours Inclusif (LPI)',
          highlights: [
            'Delivered accessibility features for teachers across France who plan support for students with special educational needs.',
            'Implemented most fixes from a production security audit: SAML2, role-based access control, secure sessions and stronger PIN generation; contributed to CSRF protection and code hardening.',
            'Adapted schemas and wrote Liquibase changesets for the MySQL to IBM DB2 migration, supported data transfer and resolved production issues.',
            'Resolved 1-2 production blockers per month in a 10-person team serving thousands of active users and mentored two new colleagues.',
            'Contributed to raising client satisfaction from 3.5 to 4.23/5 in year one.',
          ],
        },
        {
          title: 'API testing & production support · Telia Sweden / Finland',
          highlights: [
            'Tested APIs with Postman and the client’s internal Spock-based tooling.',
            'Monitored production and resolved B2B incidents to keep critical telecom services stable.',
          ],
        },
      ],
      stack: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'JPA/Hibernate',
        'Angular',
        'Thymeleaf',
        'IBM DB2',
        'MySQL',
        'Liquibase',
        'GitLab',
        'Jira/Confluence',
        'Scrum / SAFe',
      ],
    },
    {
      title: 'Junior Java Programmer (internship)',
      company: 'Capgemini',
      location: 'Murcia, Spain',
      period: 'Mar 2021 — May 2021',
      context: 'French Ministry of Culture',
      projects: [
        {
          title: 'Cultural-events reporting application',
          highlights: [
            'Supported the ministry’s cultural-events reporting application, improving data accuracy and report generation.',
          ],
        },
      ],
      stack: [],
    },
  ],
  projectTitle: 'Open-source project',
  project: {
    summary:
      'I designed a JavaScript plugin for OpenCode Desktop showing AI writing speed, provider-reported plan usage and active agents. I built a token-stats tab to compare models, coordinated AI agents and tested the plugin in my sessions. Version 1.5.0 (MIT, nine interface languages) passed 59 tests on Node.js 22 and 24.',
    screenshotsLabel: 'See TPS Stats screenshots',
  },
  skillsTitle: 'Skills',
  skillGroups: [
    {
      title: 'Core',
      skills: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'JPA/Hibernate',
        'REST APIs',
        'Angular',
        'SQL',
        'IBM DB2',
        'MySQL',
        'Liquibase',
        'Thymeleaf',
        'Linux',
      ],
    },
    {
      title: 'Secure development',
      skills: ['SAML2', 'Access control', 'CSRF', 'Secure cookies & sessions'],
    },
    {
      title: 'Testing & support',
      skills: ['Postman', 'API testing', 'Production monitoring', 'Incident troubleshooting'],
    },
    {
      title: 'AI-assisted engineering',
      skills: ['OpenCode', 'GitHub Copilot', 'AI agent orchestration'],
    },
    {
      title: 'Also used',
      skills: ['PostgreSQL', 'Docker'],
    },
  ],
  educationTitle: 'Education',
  education: [
    {
      degree: 'Specialisation Course in Cybersecurity for IT Environments',
      school: 'IES Ingeniero de la Cierva',
      period: '2025',
      detail: 'Official Vocational Training specialisation course · Grade: 8.83 / 10',
    },
    {
      degree: 'Higher Vocational Diploma in Multiplatform Application Development (EQF 5)',
      school: 'IES Ingeniero de la Cierva',
      period: '',
      detail: 'First year credited from the Web Development diploma',
    },
    {
      degree: 'Higher Vocational Diploma in Web Application Development (EQF 5)',
      school: 'IES Ingeniero de la Cierva',
      period: '',
      detail: '',
    },
  ],
  certificationsTitle: 'Certifications',
  certifications: [
    'AWS Academy Cloud Foundations — Amazon Web Services',
    'Generative AI on AWS Essentials (Discover IaaS Products) — AWS / Capgemini',
    'ACTIVATE AI Foundation Badge — Capgemini',
  ],
  languagesTitle: 'Languages',
  languages: [
    { language: 'Spanish', level: 'Native' },
    {
      language: 'English',
      level: 'C1 — daily working language for 5 years; interviews in English',
    },
    {
      language: 'French',
      level: 'B2 — daily work with French public-sector clients; improved through company training',
    },
  ],
  homeLab: {
    title: 'Home Lab / Self-hosted Systems',
    intro: 'I also run my own infrastructure:',
    points: [
      'I provision and operate my own Linux servers, cloud and home hardware, with containers, VPN, SSH tunnelling, security hardening and resource tuning on deliberately small machines.',
      'Personal, limited use of Oracle Cloud: I set up a VPS with firewall rules, open ports and backups.',
      'I run self-hosted network services and have experimented with local language models, gaining practical operational judgement.',
    ],
  },
  ui: {
    back: 'Back to experience',
    contents: 'CV sections',
    actions: 'CV actions',
    download: 'Download CV (PDF)',
    pdfShort: 'PDF',
    print: 'Print',
    printTitle: 'Print / Save as PDF',
    copyText: 'Copy CV text',
    copyMarkdown: 'Copy Markdown',
    share: 'Share link',
    backToTop: 'Back to top',
    copied: 'CV copied to clipboard',
    copyFailed: 'Could not copy the CV',
    markdownCopied: 'Markdown copied to clipboard',
    markdownCopyFailed: 'Could not copy Markdown',
    shared: 'Link shared',
    linkCopied: 'Link copied to clipboard',
    shareFailed: 'Could not share this link',
    stack: 'Stack',
    updatedPrefix: 'Updated',
    contact: 'Contact me',
    newTab: '(opens in a new tab)',
    languageLabel: 'Language',
  },
} as const;

type CvContent = DeepWiden<typeof en>;

const es: CvContent = {
  meta: {
    title: 'Angel Cánovas Mula — Ingeniero Full-Stack Java (CV online)',
    description:
      'CV online de Angel Cánovas Mula, Ingeniero Full-Stack Java con más de 5 años en Capgemini: Spring Boot, Angular, seguridad de aplicaciones e ingeniería asistida por IA. Remoto (UE CET o internacional) o híbrido en España.',
  },
  role: 'Ingeniero Full-Stack Java',
  location: 'Murcia, España',
  workModel: 'Remoto (UE CET o internacional) o híbrido en España',
  summaryTitle: 'Resumen profesional',
  summary: [
    'Ingeniero Full-Stack Java con más de 5 años en Capgemini, desarrollando aplicaciones educativas para el Ministerio de Educación Nacional de Francia con Java, Spring Boot, Spring Security, Angular e IBM DB2.',
    'Desde 2025 me especializo en seguridad de aplicaciones, autenticación y control de acceso, y aplico ingeniería asistida por IA con revisión manual.',
    'Trabajo a diario en inglés (C1) y francés (B2). Con permiso de trabajo en la UE, busco un puesto indefinido de Full-Stack Java en un equipo internacional, en remoto (UE CET o internacional) o híbrido en España.',
  ],
  highlightsTitle: 'Aspectos destacados',
  highlights: [
    'LPI: 1,2 M de expedientes de apoyo al alumnado en septiembre de 2026 y más de 170.000 usuarios nuevos.',
    'Contribuí a elevar la satisfacción del cliente de 3,5 a 4,23/5 el primer año.',
    'Implementé la mayoría de las correcciones de una auditoría de seguridad en producción.',
  ],
  index: {
    summary: 'Resumen',
    highlights: 'Logros',
    experience: 'Experiencia',
    skills: 'Habilidades',
    education: 'Formación',
    certifications: 'Certificaciones',
    languages: 'Idiomas',
    homeLab: 'Home lab',
  },
  experienceTitle: 'Experiencia profesional',
  experience: [
    {
      title: 'Ingeniero de Software',
      company: 'Capgemini',
      location: 'Murcia, España',
      period: 'Jun 2021 — actualidad',
      context:
        'Desarrollador Full-Stack Java · Ministerio de Educación Nacional de Francia · LPI, Faits Établissement',
      projects: [
        {
          title: 'Livret de Parcours Inclusif (LPI)',
          highlights: [
            'Entregué mejoras de accesibilidad para el profesorado de toda Francia que planifica apoyo al alumnado con necesidades especiales.',
            'Implementé la mayoría de las correcciones de una auditoría de seguridad en producción: SAML2, control de acceso por roles, sesiones seguras y PIN más robusto; contribuí a la protección CSRF y al endurecimiento del código.',
            'Adapté esquemas y escribí changesets de Liquibase para la migración de MySQL a IBM DB2, apoyé el traslado de datos y resolví incidencias en producción.',
            'Resolví 1-2 bloqueos de producción al mes en un equipo de 10 personas con miles de usuarios activos y formé a dos compañeros.',
            'Contribuí a elevar la satisfacción del cliente de 3,5 a 4,23/5 el primer año.',
          ],
        },
        {
          title: 'Pruebas de API y soporte en producción · Telia Suecia / Finlandia',
          highlights: [
            'Probé APIs con Postman y la herramienta interna basada en Spock del cliente.',
            'Monitoricé producción y resolví incidentes B2B para mantener estables los servicios de telecomunicaciones críticos.',
          ],
        },
      ],
      stack: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'JPA/Hibernate',
        'Angular',
        'Thymeleaf',
        'IBM DB2',
        'MySQL',
        'Liquibase',
        'GitLab',
        'Jira/Confluence',
        'Scrum / SAFe',
      ],
    },
    {
      title: 'Programador Java Junior (prácticas)',
      company: 'Capgemini',
      location: 'Murcia, España',
      period: 'Mar 2021 — May 2021',
      context: 'Ministerio de Cultura de Francia',
      projects: [
        {
          title: 'Aplicación de informes de eventos culturales',
          highlights: [
            'Presté soporte a la aplicación de informes de eventos culturales del ministerio, mejorando la precisión de los datos y los informes.',
          ],
        },
      ],
      stack: [],
    },
  ],
  projectTitle: 'Proyecto de código abierto',
  project: {
    summary:
      'Diseñé un plugin en JavaScript para OpenCode Desktop que muestra la velocidad de escritura de la IA, el consumo que comunica el proveedor y los agentes activos. Creé una pestaña de estadísticas para comparar modelos, coordiné agentes de IA y lo probé en mis sesiones. La versión 1.5.0 (MIT, nueve idiomas) superó 59 pruebas en Node.js 22 y 24.',
    screenshotsLabel: 'Ver capturas de TPS Stats',
  },
  skillsTitle: 'Habilidades',
  skillGroups: [
    {
      title: 'Principal',
      skills: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'JPA/Hibernate',
        'REST APIs',
        'Angular',
        'SQL',
        'IBM DB2',
        'MySQL',
        'Liquibase',
        'Thymeleaf',
        'Linux',
      ],
    },
    {
      title: 'Desarrollo seguro',
      skills: ['SAML2', 'Control de acceso', 'CSRF', 'Cookies y sesiones seguras'],
    },
    {
      title: 'Testing y soporte',
      skills: [
        'Postman',
        'Pruebas de API',
        'Monitorización en producción',
        'Resolución de incidentes',
      ],
    },
    {
      title: 'Ingeniería asistida por IA',
      skills: ['OpenCode', 'GitHub Copilot', 'Coordinación de agentes de IA'],
    },
    {
      title: 'También usado',
      skills: ['PostgreSQL', 'Docker'],
    },
  ],
  educationTitle: 'Formación',
  education: [
    {
      degree:
        'Curso de Especialización en Ciberseguridad en Entornos de las Tecnologías de la Información',
      school: 'IES Ingeniero de la Cierva',
      period: '2025',
      detail: 'Curso oficial de FP · Nota: 8,83 / 10',
    },
    {
      degree: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (EQF 5)',
      school: 'IES Ingeniero de la Cierva',
      period: '',
      detail: 'Primer curso convalidado desde Desarrollo de Aplicaciones Web',
    },
    {
      degree: 'Técnico Superior en Desarrollo de Aplicaciones Web (EQF 5)',
      school: 'IES Ingeniero de la Cierva',
      period: '',
      detail: '',
    },
  ],
  certificationsTitle: 'Certificaciones',
  certifications: [
    'AWS Academy Cloud Foundations — Amazon Web Services',
    'Generative AI on AWS Essentials (Discover IaaS Products) — AWS / Capgemini',
    'ACTIVATE AI Foundation Badge — Capgemini',
  ],
  languagesTitle: 'Idiomas',
  languages: [
    { language: 'Español', level: 'Nativo' },
    {
      language: 'Inglés',
      level: 'C1 — lengua de trabajo diaria durante 5 años; entrevistas en inglés',
    },
    {
      language: 'Francés',
      level:
        'B2 — trabajo diario con clientes públicos franceses; mejorado con formación de empresa',
    },
  ],
  homeLab: {
    title: 'Laboratorio propio / Sistemas autoalojados',
    intro: 'También opero mi propia infraestructura:',
    points: [
      'Aprovisiono y opero mis propios servidores Linux (cloud y en casa) con contenedores, VPN, túneles SSH, endurecimiento y ajuste de recursos en máquinas modestas.',
      'Uso personal y puntual de Oracle Cloud: creé un VPS con firewall, puertos abiertos y copias de seguridad.',
      'Ejecuto servicios de red autoalojados y he probado modelos de lenguaje locales, con criterio práctico de operación.',
    ],
  },
  ui: {
    back: 'Volver a la experiencia',
    contents: 'Secciones del CV',
    actions: 'Acciones del CV',
    download: 'Descargar CV (PDF)',
    pdfShort: 'PDF',
    print: 'Imprimir',
    printTitle: 'Imprimir / Guardar como PDF',
    copyText: 'Copiar texto del CV',
    copyMarkdown: 'Copiar Markdown',
    share: 'Compartir enlace',
    backToTop: 'Volver arriba',
    copied: 'CV copiado al portapapeles',
    copyFailed: 'No se pudo copiar el CV',
    markdownCopied: 'Markdown copiado al portapapeles',
    markdownCopyFailed: 'No se pudo copiar Markdown',
    shared: 'Enlace compartido',
    linkCopied: 'Enlace copiado al portapapeles',
    shareFailed: 'No se pudo compartir el enlace',
    stack: 'Tecnologías',
    updatedPrefix: 'Actualizado en',
    contact: 'Contactar',
    newTab: '(se abre en una pestaña nueva)',
    languageLabel: 'Idioma',
  },
};

const fr: CvContent = {
  meta: {
    title: 'Angel Cánovas Mula — Ingénieur Full-Stack Java (CV en ligne)',
    description:
      'CV en ligne d’Angel Cánovas Mula, ingénieur Full-Stack Java avec plus de 5 ans chez Capgemini : Spring Boot, Angular, sécurité applicative et ingénierie assistée par IA. Télétravail (UE CET ou international) ou hybride en Espagne.',
  },
  role: 'Ingénieur Full-Stack Java',
  location: 'Murcie, Espagne',
  workModel: 'Télétravail (UE CET ou international) ou hybride en Espagne',
  summaryTitle: 'Résumé professionnel',
  summary: [
    'Ingénieur Full-Stack Java avec plus de 5 ans chez Capgemini, où je développe des applications pour le ministère de l’Éducation nationale avec Java, Spring Boot, Spring Security, Angular et IBM DB2.',
    'Depuis 2025, je me spécialise en sécurité applicative, authentification et contrôle d’accès, et j’applique l’ingénierie assistée par IA avec revue manuelle.',
    'Je travaille au quotidien en anglais (C1) et en français (B2). Autorisé à travailler dans l’UE, je recherche un CDI de Full-Stack Java dans une équipe internationale, en télétravail (UE CET ou international) ou en hybride en Espagne.',
  ],
  highlightsTitle: 'Points forts',
  highlights: [
    'LPI : 1,2 million de livrets d’accompagnement en septembre 2026 et plus de 170 000 nouveaux utilisateurs.',
    'J’ai contribué à faire passer la satisfaction client de 3,5 à 4,23/5 la première année.',
    'J’ai réalisé la majorité des correctifs d’un audit de sécurité en production.',
  ],
  index: {
    summary: 'Résumé',
    highlights: 'Points forts',
    experience: 'Expérience',
    skills: 'Compétences',
    education: 'Formation',
    certifications: 'Certifications',
    languages: 'Langues',
    homeLab: 'Home lab',
  },
  experienceTitle: 'Expérience professionnelle',
  experience: [
    {
      title: 'Ingénieur logiciel',
      company: 'Capgemini',
      location: 'Murcie, Espagne',
      period: 'Juin 2021 — aujourd’hui',
      context:
        'Développeur Full-Stack Java · Ministère de l’Éducation nationale · LPI, Faits Établissement',
      projects: [
        {
          title: 'Livret de Parcours Inclusif (LPI)',
          highlights: [
            'J’ai livré des améliorations d’accessibilité pour les enseignants qui organisent l’accompagnement des élèves à besoins particuliers en France.',
            'J’ai mis en œuvre la majorité des correctifs d’un audit de sécurité en production : SAML2, contrôle d’accès par rôle, sessions sécurisées et PIN renforcé ; contribution à la protection CSRF et au durcissement du code.',
            'J’ai adapté les schémas et écrit les changesets Liquibase pour la migration de MySQL à IBM DB2, accompagné le transfert des données et résolu des incidents en production.',
            'J’ai résolu 1 à 2 blocages de production par mois dans une équipe de 10 personnes servant des milliers d’utilisateurs actifs et formé deux collègues.',
            'J’ai contribué à faire passer la satisfaction client de 3,5 à 4,23/5 la première année.',
          ],
        },
        {
          title: 'Tests d’API et support de production · Telia Suède / Finlande',
          highlights: [
            'J’ai testé des API avec Postman et les outils internes du client basés sur Spock.',
            'J’ai surveillé la production et résolu des incidents B2B pour maintenir la stabilité des services télécoms critiques.',
          ],
        },
      ],
      stack: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'JPA/Hibernate',
        'Angular',
        'Thymeleaf',
        'IBM DB2',
        'MySQL',
        'Liquibase',
        'GitLab',
        'Jira/Confluence',
        'Scrum / SAFe',
      ],
    },
    {
      title: 'Développeur Java junior (stage)',
      company: 'Capgemini',
      location: 'Murcie, Espagne',
      period: 'Mars 2021 — Mai 2021',
      context: 'Ministère français de la Culture',
      projects: [
        {
          title: 'Application de reporting des événements culturels',
          highlights: [
            'J’ai assuré le support de l’application de reporting des événements culturels du ministère, améliorant la précision des données et des rapports.',
          ],
        },
      ],
      stack: [],
    },
  ],
  projectTitle: 'Projet open source',
  project: {
    summary:
      'J’ai conçu un plugin JavaScript pour OpenCode Desktop qui indique la vitesse de rédaction de l’IA, la consommation signalée par le fournisseur et les agents actifs. J’ai créé un onglet de statistiques pour comparer les modèles, coordonné des agents IA et testé le plugin dans mes sessions. La version 1.5.0 (MIT, neuf langues) a passé 59 tests sur Node.js 22 et 24.',
    screenshotsLabel: 'Voir les captures de TPS Stats',
  },
  skillsTitle: 'Compétences',
  skillGroups: [
    {
      title: 'Principales',
      skills: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'JPA/Hibernate',
        'REST APIs',
        'Angular',
        'SQL',
        'IBM DB2',
        'MySQL',
        'Liquibase',
        'Thymeleaf',
        'Linux',
      ],
    },
    {
      title: 'Développement sécurisé',
      skills: ['SAML2', 'Contrôle d’accès', 'CSRF', 'Cookies et sessions sécurisés'],
    },
    {
      title: 'Tests et support',
      skills: ['Postman', 'Tests d’API', 'Surveillance de production', 'Résolution d’incidents'],
    },
    {
      title: 'Ingénierie assistée par IA',
      skills: ['OpenCode', 'GitHub Copilot', 'Coordination d’agents IA'],
    },
    {
      title: 'Également utilisé',
      skills: ['PostgreSQL', 'Docker'],
    },
  ],
  educationTitle: 'Formation',
  education: [
    {
      degree: 'Cours de spécialisation en cybersécurité pour les environnements informatiques',
      school: 'IES Ingeniero de la Cierva',
      period: '2025',
      detail: 'Formation officielle spécialisée · Note : 8,83 / 10',
    },
    {
      degree: 'Diplôme supérieur en développement d’applications multiplateformes (EQF 5)',
      school: 'IES Ingeniero de la Cierva',
      period: '',
      detail: 'Première année validée depuis le diplôme de développement web',
    },
    {
      degree: 'Diplôme supérieur en développement d’applications web (EQF 5)',
      school: 'IES Ingeniero de la Cierva',
      period: '',
      detail: '',
    },
  ],
  certificationsTitle: 'Certifications',
  certifications: [
    'AWS Academy Cloud Foundations — Amazon Web Services',
    'Generative AI on AWS Essentials (Discover IaaS Products) — AWS / Capgemini',
    'ACTIVATE AI Foundation Badge — Capgemini',
  ],
  languagesTitle: 'Langues',
  languages: [
    { language: 'Espagnol', level: 'Langue maternelle' },
    {
      language: 'Anglais',
      level: 'C1 — langue de travail quotidienne depuis 5 ans ; entretiens en anglais',
    },
    {
      language: 'Français',
      level:
        'B2 — travail quotidien avec des clients publics français ; perfectionné en formation en entreprise',
    },
  ],
  homeLab: {
    title: 'Home lab / systèmes auto-hébergés',
    intro: 'J’exploite aussi ma propre infrastructure :',
    points: [
      'Je provisionne et j’exploite mes propres serveurs Linux (cloud et domicile) avec conteneurs, VPN, tunnels SSH, durcissement et optimisation des ressources sur des machines modestes.',
      'Usage personnel et limité d’Oracle Cloud : j’ai créé un VPS avec pare-feu, ports ouverts et sauvegardes.',
      'J’exploite des services réseau auto-hébergés et j’ai expérimenté des modèles de langage locaux, avec un jugement pratique sur l’exploitation.',
    ],
  },
  ui: {
    back: 'Retour à l’expérience',
    contents: 'Rubriques du CV',
    actions: 'Actions du CV',
    download: 'Télécharger le CV (PDF)',
    pdfShort: 'PDF',
    print: 'Imprimer',
    printTitle: 'Imprimer / Enregistrer en PDF',
    copyText: 'Copier le texte du CV',
    copyMarkdown: 'Copier en Markdown',
    share: 'Partager le lien',
    backToTop: 'Remonter en haut',
    copied: 'CV copié dans le presse-papiers',
    copyFailed: 'Impossible de copier le CV',
    markdownCopied: 'Markdown copié dans le presse-papiers',
    markdownCopyFailed: 'Impossible de copier le Markdown',
    shared: 'Lien partagé',
    linkCopied: 'Lien copié dans le presse-papiers',
    shareFailed: 'Impossible de partager ce lien',
    stack: 'Stack',
    updatedPrefix: 'Mis à jour en',
    contact: 'Me contacter',
    newTab: '(s’ouvre dans un nouvel onglet)',
    languageLabel: 'Langue',
  },
};

export const cvContent: Record<Lang, CvContent> = { en, es, fr };
export type { CvContent };
