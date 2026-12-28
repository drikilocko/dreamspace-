// Contenu éditorial du site corporate, en français et en anglais.
// Chaque texte est { fr, en } ; la fonction tr() de useLang choisit la bonne langue.
// Modifie librement les textes ici : les pages se mettent à jour toutes seules.
import { projects } from './projects.js'

// ---------------------------------------------------------------------------
// TARIFS — À VALIDER AVANT MISE EN LIGNE.
// Ce sont des estimations tirées de l'étude de marché (pas tes prix réels).
// Mets showPrices à false pour afficher « Sur devis » partout.
// ---------------------------------------------------------------------------
export const showPrices = true

// Projets masqués pour le moment (restent dans data/projects.js : retire le slug d'ici pour les remettre)
export const hiddenProjects = ['insalon']

// Chiffres de l'accueil : uniquement des faits vérifiables
export const figures = [
  { value: String(projects.filter(p => !hiddenProjects.includes(p.slug)).length), label: { fr: 'marques accompagnées', en: 'brands delivered' } },
  { value: '5', label: { fr: 'secteurs servis', en: 'sectors served' } },
  { value: '2', label: { fr: 'pays : Togo, Bénin', en: 'countries: Togo, Benin' } },
  { value: 'FR/EN', label: { fr: 'sites bilingues', en: 'bilingual websites' } },
]

// Projets mis en avant sur l'accueil (slugs de data/projects.js)
export const featured = ['ntcl', 'sprukfield', 'artech']

// Ordre d'affichage des réalisations : les références corporate d'abord
export const projectOrder = [
  'ntcl', 'sprukfield', 'artech', 'coco-miracles', 'sbpl',
  'veloute', 'lydluxe', 'made-in-lo', 'vicki-studio',
]

// ---------------------------------------------------------------------------
// Secteurs (pages /expertises/<slug>)
// ---------------------------------------------------------------------------
export const sectors = [
  {
    slug: 'finance-institutions',
    title: { fr: 'Finance & Institutions', en: 'Finance & Institutions' },
    short: {
      fr: 'Banques, assurances, microfinance de premier rang, institutions régionales.',
      en: 'Banks, insurers, tier-one microfinance and regional institutions.',
    },
    intro: {
      fr: 'Lomé est l’une des places financières majeures de l’Afrique de l’Ouest. Vos clients, vos investisseurs et vos régulateurs vous jugent aussi sur votre présence en ligne : elle doit être irréprochable, rapide et sécurisée.',
      en: 'Lomé is one of West Africa’s major financial hubs. Your clients, investors and regulators also judge you by your online presence: it has to be flawless, fast and secure.',
    },
    challenges: [
      { fr: 'Inspirer confiance dès la première seconde, sur mobile comme sur ordinateur.', en: 'Inspire trust from the first second, on mobile and desktop.' },
      { fr: 'Publier rapports annuels, communiqués et offres sans dépendre d’un prestataire.', en: 'Publish annual reports, press releases and offers without relying on a vendor.' },
      { fr: 'Répondre aux exigences de sécurité de la direction des systèmes d’information.', en: 'Meet the security requirements of your IT department.' },
    ],
    deliverables: [
      { fr: 'Site corporate bilingue FR / EN', en: 'Bilingual FR / EN corporate website' },
      { fr: 'Espace investisseurs et rapports', en: 'Investor relations and reports area' },
      { fr: 'Pages produits et landing pages de campagne', en: 'Product pages and campaign landing pages' },
      { fr: 'Pages carrières et recrutement', en: 'Careers and recruitment pages' },
    ],
    cases: [],
    faq: [
      {
        q: { fr: 'Pouvez-vous répondre à notre questionnaire de sécurité ?', en: 'Can you answer our security questionnaire?' },
        a: { fr: 'Oui. Nous documentons l’hébergement, les sauvegardes, les accès et les mises à jour, et nous adaptons l’infrastructure à vos exigences.', en: 'Yes. We document hosting, backups, access and updates, and we adapt the infrastructure to your requirements.' },
      },
      {
        q: { fr: 'Pouvons-nous mettre à jour le contenu nous-mêmes ?', en: 'Can we update the content ourselves?' },
        a: { fr: 'Oui. Nous livrons une interface d’administration simple et nous formons vos équipes.', en: 'Yes. We deliver a simple admin interface and train your teams.' },
      },
    ],
  },
  {
    slug: 'logistique-industrie',
    title: { fr: 'Logistique & Industrie', en: 'Logistics & Industry' },
    short: {
      fr: 'Transitaires, agents maritimes, zones industrielles, entrepôts.',
      en: 'Freight forwarders, shipping agents, industrial zones, warehouses.',
    },
    intro: {
      fr: 'Avec le Port autonome de Lomé et les plateformes industrielles de la région, vos clients comparent leurs partenaires en ligne avant d’appeler. Un site clair et bilingue transforme ces visites en demandes de devis.',
      en: 'With the Port of Lomé and the region’s industrial platforms, your clients compare partners online before calling. A clear, bilingual website turns those visits into quote requests.',
    },
    challenges: [
      { fr: 'Présenter clairement vos services : maritime, aérien, routier, dédouanement.', en: 'Present your services clearly: sea, air, road, customs clearance.' },
      { fr: 'Recevoir des demandes de devis qualifiées, directement exploitables.', en: 'Receive qualified, ready-to-use quote requests.' },
      { fr: 'Rassurer des clients internationaux, en anglais comme en français.', en: 'Reassure international clients, in English and French.' },
    ],
    deliverables: [
      { fr: 'Site corporate bilingue', en: 'Bilingual corporate website' },
      { fr: 'Formulaire de devis qualifié', en: 'Qualified quote request form' },
      { fr: 'Suivi d’expédition et espace client', en: 'Shipment tracking and client portal' },
      { fr: 'Pages agences et implantations', en: 'Branch and location pages' },
    ],
    cases: ['ntcl', 'sbpl'],
    faq: [
      {
        q: { fr: 'Pouvez-vous intégrer un suivi de conteneur ?', en: 'Can you integrate container tracking?' },
        a: { fr: 'Oui, en nous connectant à votre outil existant ou à celui de vos partenaires. Nous étudions la solution la plus simple lors de l’appel de cadrage.', en: 'Yes, by connecting to your existing tool or your partners’. We look at the simplest option during the scoping call.' },
      },
      {
        q: { fr: 'Combien de temps faut-il pour un site corporate ?', en: 'How long does a corporate website take?' },
        a: { fr: 'En général 4 à 8 semaines, selon le nombre de pages et de langues.', en: 'Usually 4 to 8 weeks, depending on the number of pages and languages.' },
      },
    ],
  },
  {
    slug: 'sante-pharma',
    title: { fr: 'Santé & Pharma', en: 'Health & Pharma' },
    short: {
      fr: 'Groupes pharmaceutiques, cliniques privées, laboratoires.',
      en: 'Pharmaceutical groups, private clinics, laboratories.',
    },
    intro: {
      fr: 'En santé, la crédibilité ne se négocie pas. Votre site doit refléter la rigueur de vos équipes, expliquer clairement vos activités et faciliter le contact avec patients, partenaires et autorités.',
      en: 'In healthcare, credibility is non-negotiable. Your website must reflect your teams’ rigour, explain your activities clearly and make contact easy for patients, partners and authorities.',
    },
    challenges: [
      { fr: 'Rendre lisibles des activités complexes : R&D, qualité, production, distribution.', en: 'Make complex activities readable: R&D, quality, manufacturing, distribution.' },
      { fr: 'Mettre en avant vos certifications et votre conformité.', en: 'Showcase your certifications and compliance.' },
      { fr: 'Faciliter la prise de rendez-vous et le contact.', en: 'Make booking and contact easy.' },
    ],
    deliverables: [
      { fr: 'Site corporate de groupe et de filiales', en: 'Group and subsidiary corporate website' },
      { fr: 'Pages qualité, conformité et certifications', en: 'Quality, compliance and certification pages' },
      { fr: 'Prise de rendez-vous en ligne', en: 'Online appointment booking' },
      { fr: 'Pages équipes et médecins', en: 'Team and doctor pages' },
    ],
    cases: ['sprukfield'],
    faq: [
      {
        q: { fr: 'Gérez-vous plusieurs filiales sur un même site ?', en: 'Can you handle several subsidiaries on one site?' },
        a: { fr: 'Oui. Nous structurons le site par entité, avec une identité commune et des pages propres à chaque filiale.', en: 'Yes. We structure the site by entity, with a shared identity and dedicated pages for each subsidiary.' },
      },
    ],
  },
  {
    slug: 'immobilier-luxe',
    title: { fr: 'Immobilier, BTP & Luxe', en: 'Real Estate, Construction & Luxury' },
    short: {
      fr: 'Promoteurs, matériaux nobles, hôtellerie, événementiel haut de gamme.',
      en: 'Developers, premium materials, hospitality, high-end events.',
    },
    intro: {
      fr: 'Vos clients, souvent dans la diaspora, achètent avant d’avoir visité. Votre site doit faire ressentir la qualité de vos réalisations et donner toutes les garanties pour franchir le pas.',
      en: 'Your clients, often in the diaspora, buy before visiting. Your website must convey the quality of your work and provide every guarantee they need to commit.',
    },
    challenges: [
      { fr: 'Montrer la qualité des matériaux et des finitions à distance.', en: 'Show the quality of materials and finishes remotely.' },
      { fr: 'Rassurer la diaspora : titres, avancement, interlocuteur dédié.', en: 'Reassure the diaspora: titles, progress, a dedicated contact.' },
      { fr: 'Transformer l’envie en rendez-vous ou en réservation.', en: 'Turn desire into a meeting or a booking.' },
    ],
    deliverables: [
      { fr: 'Site vitrine immersif, vidéo et 3D', en: 'Immersive showcase site, video and 3D' },
      { fr: 'Pages programmes et catalogues', en: 'Programme and catalogue pages' },
      { fr: 'Formulaire de réservation ou de visite', en: 'Booking or viewing request form' },
      { fr: 'Boutique en ligne', en: 'Online shop' },
    ],
    cases: ['artech', 'coco-miracles', 'veloute', 'lydluxe'],
    faq: [
      {
        q: { fr: 'Pouvez-vous présenter un programme en 3D ?', en: 'Can you present a programme in 3D?' },
        a: { fr: 'Oui. Nous maîtrisons le WebGL et pouvons intégrer des visites ou des présentations 3D, tout en gardant un site rapide.', en: 'Yes. We master WebGL and can integrate 3D tours or presentations while keeping the site fast.' },
      },
    ],
  },
  {
    slug: 'ong-fondations',
    title: { fr: 'ONG & Fondations', en: 'NGOs & Foundations' },
    short: {
      fr: 'Fondations, ONG internationales, projets financés par des bailleurs.',
      en: 'Foundations, international NGOs, donor-funded projects.',
    },
    intro: {
      fr: 'Bailleurs, partenaires et bénéficiaires doivent comprendre votre impact en quelques minutes. Nous construisons des sites qui racontent vos actions, mobilisent et rendent compte.',
      en: 'Donors, partners and beneficiaries need to understand your impact in minutes. We build websites that tell your story, mobilise and report.',
    },
    challenges: [
      { fr: 'Rendre votre impact visible et mesurable.', en: 'Make your impact visible and measurable.' },
      { fr: 'Faciliter dons, inscriptions et candidatures.', en: 'Make donations, sign-ups and applications easy.' },
      { fr: 'Publier facilement actualités, rapports et vidéos de terrain.', en: 'Publish news, reports and field videos easily.' },
    ],
    deliverables: [
      { fr: 'Site institutionnel bilingue', en: 'Bilingual institutional website' },
      { fr: 'Rapports d’impact interactifs', en: 'Interactive impact reports' },
      { fr: 'Inscriptions, dons et boutique solidaire', en: 'Sign-ups, donations and charity shop' },
      { fr: 'Maintenance pluriannuelle', en: 'Multi-year maintenance' },
    ],
    cases: [],
    faq: [
      {
        q: { fr: 'Pouvez-vous facturer en euros ou en dollars ?', en: 'Can you invoice in euros or dollars?' },
        a: { fr: 'Oui. Nous facturons en FCFA, en euros ou en dollars, selon les règles de votre bailleur.', en: 'Yes. We invoice in CFA francs, euros or dollars, according to your donor’s rules.' },
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
export const services = [
  {
    id: 'corporate',
    title: { fr: 'Site corporate bilingue', en: 'Bilingual corporate website' },
    text: {
      fr: 'Le site qui présente votre entreprise à vos clients, partenaires et investisseurs. Conçu sur mesure, rapide, en français et en anglais.',
      en: 'The website that presents your company to clients, partners and investors. Custom-designed, fast, in French and English.',
    },
    items: [
      { fr: 'Stratégie et arborescence', en: 'Strategy and sitemap' },
      { fr: 'Design sur mesure', en: 'Custom design' },
      { fr: 'Développement et mise en ligne', en: 'Development and launch' },
      { fr: 'Référencement Google de base', en: 'Basic Google SEO' },
    ],
    price: { fr: 'À partir de 2 500 000 FCFA', en: 'From 2,500,000 XOF' },
  },
  {
    id: 'refonte',
    title: { fr: 'Refonte & mise à niveau', en: 'Redesign & upgrade' },
    text: {
      fr: 'Votre site existe mais ne vous ressemble plus : nous le modernisons, l’accélérons et le sécurisons, sans perdre votre référencement.',
      en: 'Your site exists but no longer reflects you: we modernise, speed up and secure it, without losing your search ranking.',
    },
    items: [
      { fr: 'Audit performance et sécurité', en: 'Performance and security audit' },
      { fr: 'Nouveau design', en: 'New design' },
      { fr: 'Migration des contenus', en: 'Content migration' },
      { fr: 'Redirections et suivi SEO', en: 'Redirects and SEO tracking' },
    ],
    price: { fr: 'À partir de 1 800 000 FCFA', en: 'From 1,800,000 XOF' },
  },
  {
    id: 'portail',
    title: { fr: 'Portails & espaces clients', en: 'Portals & client areas' },
    text: {
      fr: 'Demandes de devis, suivi de dossiers, documents réservés : un espace sécurisé qui fait gagner du temps à vos équipes et à vos clients.',
      en: 'Quote requests, case tracking, restricted documents: a secure area that saves time for your teams and clients.',
    },
    items: [
      { fr: 'Comptes et accès sécurisés', en: 'Secure accounts and access' },
      { fr: 'Formulaires et tableaux de bord', en: 'Forms and dashboards' },
      { fr: 'Connexion à vos outils', en: 'Integration with your tools' },
      { fr: 'Notifications e-mail et WhatsApp', en: 'Email and WhatsApp notifications' },
    ],
    price: { fr: 'Sur devis', en: 'On quotation' },
  },
  {
    id: 'landing',
    title: { fr: 'Landing pages de campagne', en: 'Campaign landing pages' },
    text: {
      fr: 'Une page dédiée à un produit, un lancement ou un événement, pensée pour convertir les visiteurs de vos campagnes.',
      en: 'A page dedicated to a product, launch or event, designed to convert visitors from your campaigns.',
    },
    items: [
      { fr: 'Message et structure', en: 'Message and structure' },
      { fr: 'Design et animation', en: 'Design and motion' },
      { fr: 'Formulaire et suivi des conversions', en: 'Form and conversion tracking' },
      { fr: 'Livraison rapide', en: 'Fast delivery' },
    ],
    price: { fr: 'À partir de 600 000 FCFA', en: 'From 600,000 XOF' },
  },
  {
    id: 'identite',
    title: { fr: 'Identité digitale', en: 'Digital identity' },
    text: {
      fr: 'Une image cohérente sur tous vos supports en ligne : charte, design system, modèles pour vos réseaux sociaux.',
      en: 'A consistent image across all your online channels: guidelines, design system, social media templates.',
    },
    items: [
      { fr: 'Charte graphique digitale', en: 'Digital brand guidelines' },
      { fr: 'Design system', en: 'Design system' },
      { fr: 'Modèles réseaux sociaux', en: 'Social media templates' },
      { fr: 'Déclinaisons print', en: 'Print adaptations' },
    ],
    price: { fr: 'À partir de 1 200 000 FCFA', en: 'From 1,200,000 XOF' },
  },
]

// Contrats de maintenance mensuels
export const plans = [
  {
    id: 'essentiel',
    title: { fr: 'Essentiel', en: 'Essential' },
    price: { fr: '75 000 FCFA / mois', en: '75,000 XOF / month' },
    items: [
      { fr: 'Hébergement et certificat SSL', en: 'Hosting and SSL certificate' },
      { fr: 'Sauvegardes automatiques', en: 'Automatic backups' },
      { fr: 'Mises à jour de sécurité', en: 'Security updates' },
      { fr: 'Support par e-mail et WhatsApp', en: 'Email and WhatsApp support' },
    ],
  },
  {
    id: 'business',
    title: { fr: 'Business', en: 'Business' },
    price: { fr: '200 000 FCFA / mois', en: '200,000 XOF / month' },
    highlight: true,
    items: [
      { fr: 'Tout l’Essentiel', en: 'Everything in Essential' },
      { fr: '4 h de modifications par mois', en: '4 hours of changes per month' },
      { fr: 'Rapport mensuel de fréquentation', en: 'Monthly traffic report' },
      { fr: 'Suivi du référencement Google', en: 'Google SEO monitoring' },
    ],
  },
  {
    id: 'corporate',
    title: { fr: 'Corporate', en: 'Corporate' },
    price: { fr: 'À partir de 450 000 FCFA / mois', en: 'From 450,000 XOF / month' },
    items: [
      { fr: 'Tout le Business', en: 'Everything in Business' },
      { fr: 'Réponse garantie en moins de 4 h', en: 'Guaranteed response within 4 hours' },
      { fr: 'Surveillance du site 24 h / 24', en: '24/7 site monitoring' },
      { fr: 'Contenus FR / EN et rapport à la direction', en: 'FR / EN content and executive report' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Méthode
// ---------------------------------------------------------------------------
export const process = [
  {
    title: { fr: 'Cadrage', en: 'Scoping' },
    text: { fr: 'Un appel de 30 minutes pour comprendre vos objectifs, vos publics et vos contraintes. Vous recevez une proposition chiffrée sous 72 h.', en: 'A 30-minute call to understand your goals, audiences and constraints. You receive a costed proposal within 72 hours.' },
  },
  {
    title: { fr: 'Conception', en: 'Design' },
    text: { fr: 'Arborescence, contenus et maquettes. Vous validez chaque écran avant le développement.', en: 'Sitemap, content and mock-ups. You approve every screen before development.' },
  },
  {
    title: { fr: 'Développement', en: 'Development' },
    text: { fr: 'Un site rapide, sécurisé et bilingue, testé sur mobile, tablette et ordinateur.', en: 'A fast, secure, bilingual website, tested on mobile, tablet and desktop.' },
  },
  {
    title: { fr: 'Lancement & suivi', en: 'Launch & support' },
    text: { fr: 'Mise en ligne, formation de vos équipes, puis maintenance pour que votre site reste à jour.', en: 'Launch, team training, then maintenance to keep your website up to date.' },
  },
]

// ---------------------------------------------------------------------------
// Engagements (À propos) et page Confiance
// ---------------------------------------------------------------------------
export const commitments = [
  {
    title: { fr: 'Des délais tenus', en: 'Deadlines met' },
    text: { fr: 'Un planning validé ensemble au départ, et un point d’avancement chaque semaine.', en: 'A schedule agreed at the start, and a progress update every week.' },
  },
  {
    title: { fr: 'Vous êtes propriétaire', en: 'You own it' },
    text: { fr: 'Le nom de domaine, les contenus et le code vous appartiennent. Aucune dépendance cachée.', en: 'The domain, content and code are yours. No hidden lock-in.' },
  },
  {
    title: { fr: 'Un interlocuteur unique', en: 'One point of contact' },
    text: { fr: 'La même personne suit votre projet du premier appel à la mise en ligne, et après.', en: 'The same person follows your project from the first call to launch, and beyond.' },
  },
  {
    title: { fr: 'Facturation flexible', en: 'Flexible invoicing' },
    text: { fr: 'Devis et factures en FCFA, en euros ou en dollars. Paiement échelonné par étapes.', en: 'Quotes and invoices in CFA francs, euros or dollars. Staged payments by milestone.' },
  },
]

export const trust = [
  {
    title: { fr: 'Hébergement', en: 'Hosting' },
    text: { fr: 'Sites hébergés sur des infrastructures cloud mondiales, avec réseau de diffusion (CDN) pour un chargement rapide partout, y compris en 4G.', en: 'Websites hosted on global cloud infrastructure with a CDN for fast loading everywhere, including on 4G.' },
  },
  {
    title: { fr: 'Sécurité', en: 'Security' },
    text: { fr: 'HTTPS sur toutes les pages, accès d’administration protégés, mises à jour régulières et principe du moindre privilège.', en: 'HTTPS on every page, protected admin access, regular updates and least-privilege access.' },
  },
  {
    title: { fr: 'Sauvegardes', en: 'Backups' },
    text: { fr: 'Le code est versionné et chaque version peut être restaurée. Les contenus sont sauvegardés automatiquement avec les contrats de maintenance.', en: 'Code is versioned and every version can be restored. Content is backed up automatically under maintenance contracts.' },
  },
  {
    title: { fr: 'Données personnelles', en: 'Personal data' },
    text: { fr: 'Formulaires limités aux informations utiles, mentions légales et politique de confidentialité livrées avec le site.', en: 'Forms limited to the information needed; legal notice and privacy policy delivered with the site.' },
  },
  {
    title: { fr: 'Contrat & SLA', en: 'Contract & SLA' },
    text: { fr: 'Contrat écrit pour chaque projet. Le contrat Corporate inclut un engagement de temps de réponse.', en: 'A written contract for every project. The Corporate plan includes a response-time commitment.' },
  },
  {
    title: { fr: 'Documents administratifs', en: 'Company documents' },
    text: { fr: 'RCCM, NIF et attestations transmis sur simple demande pour vos dossiers fournisseurs et appels d’offres.', en: 'Company registration, tax ID and certificates sent on request for your vendor files and tenders.' },
  },
]

// Témoignages : laissés vides tant qu'on n'a pas de vrais avis clients.
// Format : { quote: { fr, en }, name: 'Prénom Nom', role: { fr, en }, company: 'Entreprise' }
export const testimonials = []
