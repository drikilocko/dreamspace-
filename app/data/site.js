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
  { value: '4', label: { fr: 'pays : Togo, Bénin, Nigeria, Ghana', en: 'countries: Togo, Benin, Nigeria, Ghana' } },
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
    // référencement : titre et description de la page (Google, partages)
    seo: {
      title: { fr: 'Site web pour banques, assurances et institutions financières', en: 'Website design for banks, insurers and financial institutions' },
      description: {
        fr: 'Sites corporate bilingues FR / EN pour banques, assurances, microfinance et institutions : espace investisseurs, rapports, carrières, sécurité documentée.',
        en: 'Bilingual FR / EN corporate websites for banks, insurers, microfinance and institutions: investor relations, reports, careers and documented security.',
      },
    },
    title: { fr: 'Finance & Institutions', en: 'Finance & Institutions' },
    short: {
      fr: 'Banques, assurances, microfinance de premier rang, institutions régionales.',
      en: 'Banks, insurers, tier-one microfinance and regional institutions.',
    },
    intro: {
      fr: 'Clients, investisseurs et régulateurs vous jugent aussi sur votre site. Il doit inspirer confiance au premier regard.',
      en: 'Clients, investors and regulators also judge you by your website. It has to inspire trust at first glance.',
    },
    challenges: [
      { fr: 'Publier rapports, communiqués et offres sans dépendre d’un prestataire.', en: 'Publish reports, press releases and offers without relying on a vendor.' },
      { fr: 'Passer la revue sécurité de votre DSI.', en: 'Pass your IT department’s security review.' },
    ],
    deliverables: [
      { fr: 'Espace investisseurs et rapports', en: 'Investor relations and reports area' },
      { fr: 'Pages produits et campagnes', en: 'Product and campaign pages' },
      { fr: 'Pages carrières', en: 'Careers pages' },
    ],
    cases: [],
    faq: [
      {
        q: { fr: 'Pouvez-vous répondre à notre questionnaire de sécurité ?', en: 'Can you answer our security questionnaire?' },
        a: { fr: 'Oui. Hébergement, sauvegardes, accès et mises à jour sont documentés et adaptés à vos exigences.', en: 'Yes. Hosting, backups, access and updates are documented and adapted to your requirements.' },
      },
    ],
  },
  {
    slug: 'logistique-industrie',
    // référencement : titre et description de la page (Google, partages)
    seo: {
      title: { fr: 'Site web pour transitaires, logistique et industrie', en: 'Website design for logistics, freight and industrial companies' },
      description: {
        fr: 'Sites corporate bilingues pour transitaires, agents maritimes et industriels : services clairs, demande de devis détaillée, suivi d’expédition.',
        en: 'Bilingual corporate websites for freight forwarders, shipping agents and industrial firms: clear services, detailed quote requests, shipment tracking.',
      },
    },
    title: { fr: 'Logistique & Industrie', en: 'Logistics & Industry' },
    short: {
      fr: 'Transitaires, agents maritimes, zones industrielles, entrepôts.',
      en: 'Freight forwarders, shipping agents, industrial zones, warehouses.',
    },
    intro: {
      fr: 'Vos clients comparent leurs partenaires en ligne avant d’appeler. Votre site doit transformer ces visites en demandes de devis.',
      en: 'Your clients compare partners online before calling. Your website has to turn those visits into quote requests.',
    },
    challenges: [
      { fr: 'Maritime, aérien, routier, dédouanement : tout comprendre en un coup d’œil.', en: 'Sea, air, road, customs: clear at a glance.' },
      { fr: 'Recevoir des demandes de devis directement exploitables.', en: 'Receive quote requests you can act on straight away.' },
    ],
    deliverables: [
      { fr: 'Formulaire de devis détaillé', en: 'Detailed quote request form' },
      { fr: 'Suivi d’expédition et espace client', en: 'Shipment tracking and client portal' },
      { fr: 'Pages agences et implantations', en: 'Branch and location pages' },
    ],
    cases: ['ntcl', 'sbpl'],
    faq: [
      {
        q: { fr: 'Pouvez-vous intégrer un suivi de conteneur ?', en: 'Can you integrate container tracking?' },
        a: { fr: 'Oui, en nous connectant à votre outil ou à celui de vos partenaires.', en: 'Yes, by connecting to your tool or your partners’.' },
      },
    ],
  },
  {
    slug: 'sante-pharma',
    // référencement : titre et description de la page (Google, partages)
    seo: {
      title: { fr: 'Site web pour groupes pharmaceutiques, cliniques et laboratoires', en: 'Website design for pharmaceutical groups, clinics and laboratories' },
      description: {
        fr: 'Sites corporate pour la santé et la pharma : R&D, qualité et certifications, filiales, équipes médicales et prise de rendez-vous en ligne.',
        en: 'Corporate websites for healthcare and pharma: R&D, quality and certifications, subsidiaries, medical teams and online appointment booking.',
      },
    },
    title: { fr: 'Santé & Pharma', en: 'Health & Pharma' },
    short: {
      fr: 'Groupes pharmaceutiques, cliniques privées, laboratoires.',
      en: 'Pharmaceutical groups, private clinics, laboratories.',
    },
    intro: {
      fr: 'En santé, la crédibilité ne se négocie pas : votre site doit refléter la rigueur de vos équipes.',
      en: 'In healthcare, credibility is non-negotiable: your website must reflect your teams’ rigour.',
    },
    challenges: [
      { fr: 'Rendre lisibles R&D, qualité, production et distribution.', en: 'Make R&D, quality, manufacturing and distribution easy to follow.' },
      { fr: 'Être joint facilement par patients, partenaires et autorités.', en: 'Be easy to reach for patients, partners and authorities.' },
    ],
    deliverables: [
      { fr: 'Pages qualité et certifications', en: 'Quality and certification pages' },
      { fr: 'Prise de rendez-vous en ligne', en: 'Online appointment booking' },
      { fr: 'Pages équipes et médecins', en: 'Team and doctor pages' },
    ],
    cases: ['sprukfield'],
    faq: [
      {
        q: { fr: 'Gérez-vous plusieurs filiales sur un même site ?', en: 'Can you handle several subsidiaries on one site?' },
        a: { fr: 'Oui : une identité commune, des pages propres à chaque filiale.', en: 'Yes: one shared identity, dedicated pages for each subsidiary.' },
      },
    ],
  },
  {
    slug: 'immobilier-luxe',
    // référencement : titre et description de la page (Google, partages)
    seo: {
      title: { fr: 'Site web pour l’immobilier, le BTP et les marques de luxe', en: 'Website design for real estate, construction and luxury brands' },
      description: {
        fr: 'Sites immersifs pour promoteurs, matériaux nobles, hôtellerie et événementiel haut de gamme : vidéo, catalogues, 3D, réservation et boutique en ligne.',
        en: 'Immersive websites for developers, premium materials, hospitality and high-end events: video, catalogues, 3D, booking and online shop.',
      },
    },
    title: { fr: 'Immobilier, BTP & Luxe', en: 'Real Estate, Construction & Luxury' },
    short: {
      fr: 'Promoteurs, matériaux nobles, hôtellerie, événementiel haut de gamme.',
      en: 'Developers, premium materials, hospitality, high-end events.',
    },
    intro: {
      fr: 'Vos clients, souvent dans la diaspora, achètent avant d’avoir visité. Votre site doit leur donner envie, et confiance.',
      en: 'Your clients, often in the diaspora, buy before visiting. Your website must make them want it, and trust you.',
    },
    challenges: [
      { fr: 'Montrer matériaux et finitions à distance.', en: 'Show materials and finishes remotely.' },
      { fr: 'Rassurer : titres, avancement des travaux, interlocuteur dédié.', en: 'Reassure: titles, construction progress, a dedicated contact.' },
    ],
    deliverables: [
      { fr: 'Site immersif avec vidéo', en: 'Immersive site with video' },
      { fr: 'Programmes et catalogues', en: 'Programmes and catalogues' },
      { fr: 'Demande de visite ou réservation', en: 'Viewing or booking requests' },
      { fr: 'Boutique en ligne', en: 'Online shop' },
    ],
    cases: ['artech', 'coco-miracles', 'veloute', 'lydluxe'],
    faq: [
      {
        q: { fr: 'Pouvez-vous présenter un programme en 3D ?', en: 'Can you present a programme in 3D?' },
        a: { fr: 'Oui, en WebGL : visites et présentations 3D, sans ralentir le site.', en: 'Yes, with WebGL: 3D tours and presentations, without slowing the site down.' },
      },
    ],
  },
  {
    slug: 'ong-fondations',
    // référencement : titre et description de la page (Google, partages)
    seo: {
      title: { fr: 'Site web pour ONG et fondations', en: 'Website design for NGOs and foundations' },
      description: {
        fr: 'Sites pour ONG, fondations et projets financés par des bailleurs : rapports d’impact interactifs, dons, actualités de terrain, maintenance pluriannuelle.',
        en: 'Websites for NGOs, foundations and donor-funded projects: interactive impact reports, donations, field news and multi-year maintenance.',
      },
    },
    title: { fr: 'ONG & Fondations', en: 'NGOs & Foundations' },
    short: {
      fr: 'Fondations, ONG internationales, projets financés par des bailleurs.',
      en: 'Foundations, international NGOs, donor-funded projects.',
    },
    intro: {
      fr: 'Bailleurs, partenaires et bénéficiaires doivent comprendre votre impact en quelques minutes.',
      en: 'Donors, partners and beneficiaries need to understand your impact in minutes.',
    },
    challenges: [
      { fr: 'Rendre compte à vos bailleurs, chiffres à l’appui.', en: 'Report to your donors, with figures.' },
      { fr: 'Publier actualités et vidéos de terrain sans aide.', en: 'Publish news and field videos on your own.' },
    ],
    deliverables: [
      { fr: 'Rapports d’impact interactifs', en: 'Interactive impact reports' },
      { fr: 'Dons, inscriptions et boutique solidaire', en: 'Donations, sign-ups and charity shop' },
      { fr: 'Maintenance pluriannuelle', en: 'Multi-year maintenance' },
    ],
    cases: [],
    faq: [
      {
        q: { fr: 'Pouvez-vous facturer selon les règles de notre bailleur ?', en: 'Can you invoice according to our donor’s rules?' },
        a: { fr: 'Oui, en FCFA, en euros ou en dollars.', en: 'Yes, in CFA francs, euros or dollars.' },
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
      fr: 'Votre entreprise présentée à vos clients, partenaires et investisseurs, en français et en anglais.',
      en: 'Your company presented to clients, partners and investors, in French and English.',
    },
    items: [
      { fr: 'Stratégie et arborescence', en: 'Strategy and sitemap' },
      { fr: 'Design sur mesure', en: 'Custom design' },
      { fr: 'Référencement Google de base', en: 'Basic Google SEO' },
    ],
    price: { fr: 'À partir de 1 750 000 FCFA', en: 'From 1,750,000 XOF' },
  },
  {
    id: 'refonte',
    title: { fr: 'Refonte & mise à niveau', en: 'Redesign & upgrade' },
    text: {
      fr: 'Votre site ne vous ressemble plus : nous le modernisons sans perdre votre référencement.',
      en: 'Your site no longer reflects you: we modernise it without losing your search ranking.',
    },
    items: [
      { fr: 'Audit performance et sécurité', en: 'Performance and security audit' },
      { fr: 'Migration des contenus', en: 'Content migration' },
      { fr: 'Redirections SEO', en: 'SEO redirects' },
    ],
    price: { fr: 'À partir de 1 260 000 FCFA', en: 'From 1,260,000 XOF' },
  },
  {
    id: 'portail',
    title: { fr: 'Portails & espaces clients', en: 'Portals & client areas' },
    text: {
      fr: 'Devis, suivi de dossiers, documents réservés : un espace sécurisé pour vos clients et vos équipes.',
      en: 'Quotes, case tracking, restricted documents: a secure area for your clients and teams.',
    },
    items: [
      { fr: 'Tableaux de bord', en: 'Dashboards' },
      { fr: 'Connexion à vos outils', en: 'Integration with your tools' },
      { fr: 'Notifications e-mail et WhatsApp', en: 'Email and WhatsApp notifications' },
    ],
    price: { fr: 'Sur devis', en: 'On quotation' },
  },
  {
    id: 'landing',
    title: { fr: 'Landing pages de campagne', en: 'Campaign landing pages' },
    text: {
      fr: 'Une page pour un produit, un lancement ou un événement, pensée pour convertir.',
      en: 'One page for a product, launch or event, built to convert.',
    },
    items: [
      { fr: 'Message et structure', en: 'Message and structure' },
      { fr: 'Design et animation', en: 'Design and motion' },
      { fr: 'Suivi des conversions', en: 'Conversion tracking' },
    ],
    price: { fr: 'À partir de 420 000 FCFA', en: 'From 420,000 XOF' },
  },
  {
    id: 'identite',
    title: { fr: 'Identité digitale', en: 'Digital identity' },
    text: {
      fr: 'Une image cohérente sur tous vos supports, en ligne comme imprimés.',
      en: 'A consistent image across all your channels, online and in print.',
    },
    items: [
      { fr: 'Charte graphique digitale', en: 'Digital brand guidelines' },
      { fr: 'Design system', en: 'Design system' },
      { fr: 'Modèles réseaux sociaux et print', en: 'Social media and print templates' },
    ],
    price: { fr: 'À partir de 840 000 FCFA', en: 'From 840,000 XOF' },
  },
]

// Contrats de maintenance mensuels
export const plans = [
  {
    id: 'essentiel',
    title: { fr: 'Essentiel', en: 'Essential' },
    price: { fr: '52 500 FCFA / mois', en: '52,500 XOF / month' },
    items: [
      { fr: 'Hébergement et SSL', en: 'Hosting and SSL' },
      { fr: 'Sauvegardes automatiques', en: 'Automatic backups' },
      { fr: 'Mises à jour de sécurité', en: 'Security updates' },
      { fr: 'Support par e-mail et WhatsApp', en: 'Email and WhatsApp support' },
    ],
  },
  {
    id: 'business',
    title: { fr: 'Business', en: 'Business' },
    price: { fr: '140 000 FCFA / mois', en: '140,000 XOF / month' },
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
    price: { fr: 'À partir de 315 000 FCFA / mois', en: 'From 315,000 XOF / month' },
    items: [
      { fr: 'Tout le Business', en: 'Everything in Business' },
      { fr: 'Réponse garantie sous 4 h', en: 'Response guaranteed within 4 hours' },
      { fr: 'Surveillance 24 h / 24', en: '24/7 monitoring' },
      { fr: 'Contenus FR / EN, rapport à la direction', en: 'FR / EN content, executive report' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Méthode
// ---------------------------------------------------------------------------
export const process = [
  {
    title: { fr: 'Cadrage', en: 'Scoping' },
    text: { fr: 'Un appel de 30 minutes, puis une proposition chiffrée sous 72 h.', en: 'A 30-minute call, then a costed proposal within 72 hours.' },
  },
  {
    title: { fr: 'Conception', en: 'Design' },
    text: { fr: 'Arborescence, contenus, maquettes. Vous validez chaque écran.', en: 'Sitemap, content, mock-ups. You approve every screen.' },
  },
  {
    title: { fr: 'Développement', en: 'Development' },
    text: { fr: 'Testé sur mobile, tablette et ordinateur avant la mise en ligne.', en: 'Tested on mobile, tablet and desktop before launch.' },
  },
  {
    title: { fr: 'Lancement & suivi', en: 'Launch & support' },
    text: { fr: 'Mise en ligne, formation de vos équipes, puis maintenance.', en: 'Launch, team training, then maintenance.' },
  },
]

// ---------------------------------------------------------------------------
// Engagements (À propos) et page Confiance
// ---------------------------------------------------------------------------
export const commitments = [
  {
    title: { fr: 'Des délais tenus', en: 'Deadlines met' },
    text: { fr: 'Un planning fixé au départ, un point d’avancement chaque semaine.', en: 'A schedule set at the start, a progress update every week.' },
  },
  {
    title: { fr: 'Un interlocuteur unique', en: 'One point of contact' },
    text: { fr: 'La même personne, du premier appel à l’après-lancement.', en: 'The same person, from the first call to after launch.' },
  },
  {
    title: { fr: 'Facturation flexible', en: 'Flexible invoicing' },
    text: { fr: 'En FCFA, en euros ou en dollars, payée par étapes.', en: 'In CFA francs, euros or dollars, paid by milestone.' },
  },
]

export const trust = [
  {
    title: { fr: 'Hébergement', en: 'Hosting' },
    text: { fr: 'Infrastructure cloud et CDN : chargement rapide partout, y compris en 4G.', en: 'Cloud infrastructure and CDN: fast loading everywhere, including on 4G.' },
  },
  {
    title: { fr: 'Sécurité', en: 'Security' },
    text: { fr: 'HTTPS partout, accès d’administration protégés, mises à jour régulières, moindre privilège.', en: 'HTTPS everywhere, protected admin access, regular updates, least privilege.' },
  },
  {
    title: { fr: 'Sauvegardes', en: 'Backups' },
    text: { fr: 'Code versionné et restaurable. Contenus sauvegardés automatiquement sous contrat de maintenance.', en: 'Versioned, restorable code. Content backed up automatically under a maintenance contract.' },
  },
  {
    title: { fr: 'Données personnelles', en: 'Personal data' },
    text: { fr: 'Formulaires réduits au nécessaire. Mentions légales et politique de confidentialité fournies.', en: 'Forms kept to what is needed. Legal notice and privacy policy provided.' },
  },
  {
    title: { fr: 'Contrat & SLA', en: 'Contract & SLA' },
    text: { fr: 'Un contrat écrit par projet. Avec le contrat Corporate : réponse en moins de 4 h.', en: 'A written contract for every project. With the Corporate plan: response within 4 hours.' },
  },
  {
    title: { fr: 'Vous êtes propriétaire', en: 'You own it' },
    text: { fr: 'Nom de domaine, contenus et code vous appartiennent. Aucune dépendance cachée.', en: 'Domain, content and code are yours. No hidden lock-in.' },
  },
]

// Témoignages : laissés vides tant qu'on n'a pas de vrais avis clients.
// Format : { quote: { fr, en }, name: 'Prénom Nom', role: { fr, en }, company: 'Entreprise' }
export const testimonials = []
