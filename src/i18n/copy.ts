import { COMMERCE, CONTACT, LEGAL, SITE } from '../config/company.ts'
import { PRODUCT } from '../data/site.ts'
import type { Lang, PageId } from '../data/site.ts'

export type { Lang } from '../data/site.ts'

/** Host shown in the legal copy, derived from the canonical production URL. */
const SITE_HOST = SITE.url.replace(/^https?:\/\//, '').replace(/\/+$/, '')
const RETENTION_MONTHS = COMMERCE.dataRetentionMonths

export type BenefitIcon = 'parfum' | 'nettoyant' | 'adoucissant' | 'anti-taches'
export type ServiceIcon = 'spark' | 'box' | 'message' | 'grid'

export type NavItem = { label: string; page: PageId; section?: string }
export type BenefitItem = { icon: BenefitIcon; title: string; text: string }
export type FeatureItem = { icon: ServiceIcon; title: string; text: string }
export type StepItem = { index: string; title: string; text: string }
export type FaqItem = { question: string; answer: string }
export type VolumePackage = { cartons: number; bottles: number; litres: number; label: string }
export type LegalSectionCopy = { title: string; paragraphs: string[]; list?: string[] }
export type LegalDocumentCopy = {
  title: string
  description: string
  updated: string
  sections: LegalSectionCopy[]
}

const fr = {
  meta: {
    accueil: {
      title: 'SEALSI — Lessive liquide 5 L Oceanic Scent | Grossistes & Hôtels',
      description:
        'SEALSI Oceanic Scent, lessive liquide 5 L 4-en-1 : 100 lavages par bouteille, 4 bouteilles par carton (20 L). Commandes en volume pour revendeurs, grossistes, hôtels et professionnels. Tarif sur devis.',
    },
    produit: {
      title: 'Oceanic Scent 5 L — Lessive liquide 4-en-1 | SEALSI',
      description:
        'Découvrez SEALSI Oceanic Scent 5 L : lessive liquide 4-en-1 (parfum, nettoyant, adoucissant, anti-taches), 100 lavages par bouteille à 50 ml, carton de 4 bouteilles = 20 L. Fiche produit et demande de devis.',
    },
    faq: {
      title: 'Questions fréquentes — SEALSI Oceanic Scent 5 L',
      description:
        'Réponses aux questions des revendeurs, grossistes, hôtels et professionnels sur SEALSI Oceanic Scent 5 L : commande minimum, tarifs, livraison, essais et facturation.',
    },
    selection: {
      title: 'Votre commande — SEALSI',
      description:
        'Choisissez votre nombre de cartons SEALSI Oceanic Scent. 1 carton = 4 bouteilles de 5 L = 20 litres. Tarif et livraison sur confirmation.',
    },
    demande: {
      title: 'Votre commande — SEALSI',
      description:
        'Choisissez votre nombre de cartons et laissez vos coordonnées sur une seule page. SEALSI confirme ensuite le tarif, la disponibilité et la livraison.',
    },
    revendeurs: {
      title: 'Offre Revendeurs & Grossistes — SEALSI',
      description:
        'Commercialisez la lessive liquide 5 L Oceanic Scent dans votre magasin. Cartons de 4 bouteilles, conditions commerciales confirmées selon vos volumes et livraison selon votre ville.',
    },
    professionnels: {
      title: 'Hôtels & Professionnels — SEALSI',
      description:
        'Solution linge pour hôtels, riads, résidences et blanchisseries : format 5 L concentré 4-en-1, 100 lavages, fraîcheur marine et devis sur-mesure.',
    },
    'professionnels-infos': {
      title: 'Demande d’information professionnels — SEALSI',
      description:
        'Transmettez vos coordonnées : SEALSI revient vers vous avec une proposition adaptée aux volumes de votre établissement.',
    },
    'revendeurs-infos': {
      title: 'Demande d’information revendeurs — SEALSI',
      description:
        'Transmettez vos coordonnées de commerce : SEALSI vous contacte au sujet des tarifs, volumes et conditions de livraison.',
    },
    contact: {
      title: 'Contact — SEALSI',
      description:
        'Contactez SEALSI par téléphone ou par e-mail, ou préparez votre demande pour être rappelé au sujet d’Oceanic Scent 5 L.',
    },
    dashboard: {
      title: 'Tableau de bord — SEALSI',
      description: 'Suivi interne des demandes clients SEALSI.',
    },
    'mentions-legales': {
      title: 'Mentions légales — SEALSI',
      description:
        'Éditeur, hébergement, propriété intellectuelle et informations légales du site SEALSI.',
    },
    confidentialite: {
      title: 'Politique de confidentialité — SEALSI',
      description:
        'Données collectées via le formulaire SEALSI, finalités, durée de conservation et droits des personnes.',
    },
    'conditions-de-vente': {
      title: 'Conditions générales de vente — SEALSI',
      description:
        'Devis, prix, livraison, paiement, rétractation et garanties des produits SEALSI.',
    },
    introuvable: {
      title: 'Page introuvable — SEALSI',
      description: 'La page demandée n’existe pas ou a été déplacée.',
    },
  },
  nav: [
    { label: 'Accueil', page: 'accueil' as PageId },
    { label: 'Produit', page: 'produit' as PageId },
    { label: 'Revendeurs', page: 'revendeurs' as PageId },
    { label: 'Demander un devis', page: 'professionnels' as PageId },
    { label: 'FAQ', page: 'faq' as PageId },
    { label: 'Contact', page: 'contact' as PageId },
  ] as NavItem[],
  header: {
    homeAria: 'SEALSI — Accueil',
    mainNavAria: 'Navigation principale',
    languageAria: 'Langue du site',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mobileNavAria: 'Navigation mobile',
  },
  skipLink: 'Aller au contenu principal',
  hero: {
    eyebrow: 'SEALSI / OCEANIC SCENT 5 L',
    context: 'SEALSI Oceanic Scent 5 L — lessive liquide 4-en-1.',
    line1: 'Le propre.',
    line2: 'Une vague',
    line3: 'de fraîcheur.',
    lead:
      'SEALSI Oceanic Scent, la lessive liquide 5 L 4-en-1 : 100 lavages par bouteille et 4 bouteilles par carton (20 L). Pour le linge du quotidien comme pour les commandes en volume des commerces et des hôtels.',
    primary: 'Préparer ma commande',
    secondary: 'Découvrir Oceanic',
    resellers: 'Offre Revendeurs',
    professionals: 'Demander un devis',
    meta: ['5 L par bouteille', '100 lavages*', 'Formule 4 en 1'],
    footnote: `Dosage indicatif : ${PRODUCT.doseMl} ml par lavage, selon la charge du linge et la dureté de l’eau.`,
    caption: 'OCEANIC SCENT / LA SIGNATURE SEALSI',
  },
  benefits: {
    aria: 'Les quatre fonctions de la formule',
    items: [
      { icon: 'parfum', title: 'Parfum', text: 'Une inspiration marine' },
      { icon: 'nettoyant', title: 'Nettoyant', text: 'Le soin du linge' },
      { icon: 'adoucissant', title: 'Adoucissant', text: 'Une touche de douceur' },
      { icon: 'anti-taches', title: 'Anti-taches', text: 'Au cœur de la formule' },
    ],
  },
  home: {
    signatureEyebrow: 'NOTRE SIGNATURE',
    signatureTitle1: 'Un univers marin.',
    signatureTitle2: 'Un quotidien plus doux.',
    signatureLead:
      'Une étoile lumineuse, l’eau en mouvement et un tissu blanc : les signes du propre, de la fraîcheur et du confort SEALSI.',
    signatureAlt:
      'La signature SEALSI : étoile bleue, vague et tissu blanc',
    signatureLink: 'Explorer notre lessive',
    productEyebrow: 'LE PRODUIT',
    productLead:
      'Le format 5 litres, pensé pour durer : jusqu’à 100 lavages par bouteille, une formule 4 en 1 et un parfum marin qui accompagne chaque cycle. Un carton réunit 4 bouteilles, soit 20 litres.',
    productAlt:
      'Bouteille SEALSI Oceanic Scent 5 litres, bleue avec bouchon doré',
    productLink: 'Préparer ma commande',
    proEyebrow: 'POUR LES PROFESSIONNELS',
    proTitle1: 'Vos quantités.',
    proTitle2: 'Notre attention.',
    proLead:
      'Un approvisionnement en volume ? Construisons une demande adaptée à vos besoins.',
    proButton: 'Découvrir nos services',
    proFeatures: [
      {
        icon: 'box',
        title: 'Un conditionnement clair',
        text: '1 carton = 4 bouteilles de 5 litres.',
      },
      {
        icon: 'grid',
        title: 'Des commandes en volume',
        text: 'Choisissez votre nombre de cartons.',
      },
      {
        icon: 'message',
        title: 'Une proposition adaptée',
        text: 'Tarif et modalités confirmés avec SEALSI.',
      },
    ],
    whyEyebrow: 'POURQUOI CHOISIR SEALSI',
    whyTitle1: 'Une lessive pensée',
    whyTitle2: 'pour le quotidien et les volumes.',
    whyLead:
      'De la formule 4-en-1 au carton de 4 bouteilles de 5 L, chaque détail simplifie le lavage, le stockage et l’approvisionnement.',
    whyPillars: [
      {
        title: '4 fonctions en 1',
        text: 'Parfum, nettoyant, adoucissant et anti-taches dans une seule lessive liquide.',
      },
      {
        title: '100 lavages par bouteille',
        text: 'Un format 5 L concentré, avec un dosage indicatif de 50 ml par lavage.',
      },
      {
        title: 'Un carton lisible : 4 × 5 L',
        text: '20 litres par carton, faciles à stocker et à répartir en rayon ou en réserve.',
      },
      {
        title: 'Un interlocuteur direct',
        text: 'Tarif, disponibilité et livraison confirmés avec SEALSI avant toute commande.',
      },
    ],
    whyProduct: 'Voir la fiche produit',
    whyFaq: 'Consulter les questions fréquentes',
  },
  product: {
    breadcrumbCurrent: 'Oceanic Scent 5 L',
    eyebrow: 'FICHE PRODUIT / OCEANIC SCENT 5 L',
    title: 'Oceanic Scent 5 L',
    titleLine2: 'La lessive liquide 4-en-1.',
    lead:
      'Un parfum marin, une propreté profonde et une touche de douceur dans un seul format 5 L. Pensée pour le linge du quotidien comme pour les commandes en volume, SEALSI Oceanic Scent réunit quatre fonctions essentielles dans chaque lavage.',
    meta: ['5 L par bouteille', '100 lavages par bouteille*', 'Formule 4 en 1'],
    footnote: `Dosage indicatif : ${PRODUCT.doseMl} ml par lavage, selon la charge du linge et la dureté de l’eau.`,
    primaryCta: 'Préparer ma demande',
    secondaryCta: 'Offre Revendeurs',
    prosCta: 'Devis hôtels & professionnels',
    specsEyebrow: 'CARACTÉRISTIQUES',
    specsTitle: 'Le format 5 L en un coup d’œil.',
    specsLead:
      'Des informations simples et vérifiables pour préparer votre commande ou votre réassort.',
    specs: [
      { label: 'Format bouteille', value: '5 L' },
      { label: 'Conditionnement', value: 'Carton de 4 bouteilles' },
      { label: 'Volume par carton', value: '20 L' },
      { label: 'Rendement', value: '100 lavages par bouteille' },
      { label: 'Rendement par carton', value: '400 lavages par carton' },
      { label: 'Dosage indicatif', value: '50 ml par lavage' },
    ],
    dosageEyebrow: 'DOSAGE & UTILISATION',
    dosageTitle: 'Un dosage simple, un linge soigné.',
    dosageLead:
      'Le dosage indicatif est de 50 ml par lavage. Une bouteille de 5 L permet ainsi jusqu’à 100 lavages, et un carton de 4 bouteilles jusqu’à 400 lavages. Ajustez la dose à la charge de linge et à la dureté de l’eau, en suivant les indications de l’emballage.',
    dosageSteps: [
      {
        title: 'Dose indicative',
        text: '50 ml par lavage pour un rendement pouvant atteindre 100 lavages par bouteille.',
      },
      {
        title: 'Selon votre linge',
        text: 'Adaptez la quantité à la charge, au degré de salissure et à la dureté de l’eau.',
      },
      {
        title: 'Machines & lavage',
        text: 'Formule liquide soluble, adaptée aux lave-linges ménagers et professionnels.',
      },
    ],
    dosageAlt:
      'Bouteille SEALSI Oceanic Scent 5 L présentée sur un halo océanique',
    packagingEyebrow: 'CONDITIONNEMENT',
    packagingTitle: 'Le carton de 4 × 5 L, pensé pour le stockage.',
    packagingLead:
      'Chaque carton réunit 4 bouteilles de 5 L, soit 20 litres et jusqu’à 400 lavages. Un format clair à ranger en réserve, à présenter en rayon ou à prévoir pour un établissement.',
    packagingPoints: [
      '1 carton = 4 bouteilles de 5 L = 20 L',
      'Jusqu’à 400 lavages par carton (base 50 ml par lavage)',
      'Des bouteilles de 5 L faciles à repérer et à stocker',
      'Tarif et modalités de livraison confirmés avec SEALSI',
    ],
    whyEyebrow: 'POURQUOI CHOISIR SEALSI',
    whyTitle: 'La qualité du détail, sans complication.',
    whyLead:
      'SEALSI Oceanic Scent associe une formule 4-en-1 à un format généreux et à un approvisionnement sur devis, pour les particuliers comme pour les professionnels.',
    whyItems: [
      {
        title: 'Formule 4-en-1',
        text: 'Parfum, nettoyant, adoucissant et anti-taches réunis dans chaque lavage.',
      },
      {
        title: 'Rendement généreux',
        text: '100 lavages par bouteille avec un dosage indicatif de 50 ml.',
      },
      {
        title: 'Signature marine',
        text: 'Un parfum inspiré de l’océan qui accompagne le linge au quotidien.',
      },
      {
        title: 'Approvisionnement flexible',
        text: 'De 1 carton pour découvrir aux volumes adaptés aux commerces et établissements.',
      },
    ],
    usageNote:
      'Respectez l’étiquette du produit et les instructions de votre appareil. Les informations détaillées sur la composition et les précautions figurent sur l’emballage.',
    faqLink: 'Voir les questions fréquentes',
  },
  request: {
    breadcrumbAria: 'Fil d’Ariane',
    breadcrumbHome: 'Accueil',
    breadcrumbCurrent: 'Ma commande',
    stepsAria: 'Étapes de la commande',
    steps: ['Quantité', 'Coordonnées', 'Confirmation SEALSI'],
    title: 'Votre commande, simplement.',
    lead: 'Choisissez vos cartons et laissez vos coordonnées. Nous confirmons ensemble le tarif et la livraison avant validation.',
    quantityTitle: 'Votre quantité',
    liquidBottle: 'Lessive liquide · Bouteille 5 L',
    cartonContents: (bottles: number, litres: number) =>
      `1 carton = ${bottles} bouteilles = ${litres} L`,
    cartonsLabel: 'Nombre de cartons',
    presetsAria: 'Quantités rapides',
    cartonsOption: (n: number) => `${n} carton${n > 1 ? 's' : ''}`,
    selectAtLeastOne: 'Choisissez au moins un carton pour continuer.',
    selected: (n: number) =>
      `${n} carton${n > 1 ? 's' : ''} sélectionné${n > 1 ? 's' : ''}`,
    bottlesLitres: (bottles: number, litres: number) =>
      `${bottles} bouteilles · ${litres} L`,
    contactTitle: 'Où vous contacter ?',
    formAlert: 'Vérifiez les champs signalés ci-dessous.',
    fields: {
      nameLabel: 'Nom et prénom *',
      namePlaceholder: 'Votre nom',
      companyLabel: 'Société / commerce',
      companyPlaceholder: 'Votre établissement',
      optional: 'facultatif',
      phoneLabel: 'Téléphone *',
      phonePlaceholder: '06 XX XX XX XX',
      addressLabel: 'Adresse *',
      addressPlaceholder: 'Rue, numéro, quartier',
      cityLabel: 'Ville *',
      cityPlaceholder: 'Votre ville',
      emailLabel: 'E-mail',
      emailPlaceholder: 'Votre adresse e-mail',
      messageLabel: 'Un détail à préciser ?',
      messagePlaceholder: 'Livraison, quantité régulière, question…',
    },
    consent:
      'J’accepte que mes coordonnées soient utilisées pour traiter cette demande et me recontacter à ce sujet.',
    consentNote: (months: number) =>
      `Les informations sont conservées ${months} mois après le dernier contact et ne sont ni vendues ni utilisées pour de la prospection non sollicitée. Consultez la `,
    privacyLink: 'politique de confidentialité',
    submit: 'Demander la confirmation',
    submitting: 'Envoi en cours…',
    footnote:
      'Aucun paiement à cette étape. La commande devient définitive après votre accord sur le tarif et les modalités.',
    directTitle: 'Vous préférez échanger de vive voix ?',
    directLead:
      'Notre équipe peut répondre à vos questions sur la quantité, la livraison ou les conditions professionnelles.',
    directContact: 'Page contact',
    dialog: {
      sentEyebrow: 'DEMANDE ENREGISTRÉE',
      sentTitle: 'Merci, nous vous rappelons.',
      reference: 'Référence :',
      sentNote:
        'Notre équipe vous appelle pour confirmer votre quantité, le tarif et les modalités de livraison.',
      sentSmall:
        'Conservez cette référence pour faciliter nos échanges. Aucun paiement n’a été demandé.',
      errorEyebrow: 'ENVOI INTERROMPU',
      errorTitle: 'La transmission a échoué.',
      errorLead:
        'Vos informations restent dans le formulaire. Vérifiez vos coordonnées puis réessayez.',
      close: 'Fermer',
    },
    errors: {
      name: 'Indiquez votre nom et prénom.',
      company: 'Indiquez le nom de votre société ou commerce.',
      phone: 'Indiquez un numéro de téléphone valide (8 à 20 caractères).',
      address: 'Indiquez votre adresse.',
      city: 'Indiquez votre ville.',
      email: 'Indiquez une adresse e-mail valide.',
      consent: 'Veuillez accepter l’utilisation de vos coordonnées pour cette demande.',
      submit: 'L’envoi a échoué. Vérifiez vos informations puis réessayez.',
    },
    typePro: 'Professionnel',
    typeReseller: 'Revendeur',
    typeIndividual: 'Particulier',
  },
  infoRequest: {
    eyebrow: 'DEMANDE D’INFORMATION',
    breadcrumbCurrent: 'Demande d’information',
    title: 'Parlons de votre établissement.',
    lead:
      'Laissez vos coordonnées : nous revenons vers vous avec une proposition adaptée à vos volumes et à votre ville.',
    nameLabel: 'Nom complet',
    namePlaceholder: 'Votre nom et prénom',
    companyLabel: 'Nom de la société',
    companyLabelReseller: 'Nom du commerce',
    companyPlaceholder: 'Votre établissement',
    emailLabel: 'E-mail',
    emailPlaceholder: 'Votre adresse e-mail',
    phoneLabel: 'Téléphone',
    phonePlaceholder: '06 XX XX XX XX',
    addressLabel: 'Adresse',
    addressPlaceholder: 'Rue et numéro',
    cityLabel: 'Ville',
    cityPlaceholder: 'Votre ville',
    submit: 'Envoyer ma demande',
    footnote:
      'Ces informations servent uniquement à répondre à votre demande. Aucun paiement n’est demandé.',
    sentNote:
      'Notre équipe vous appelle pour préciser votre besoin et vous proposer une offre adaptée à votre établissement.',
    errors: {
      name: 'Indiquez votre nom complet.',
      company: 'Indiquez le nom de votre société.',
      address: 'Indiquez votre adresse.',
    },
  },
  resellers: {
    heroEyebrow: 'SEALSI POUR LES REVENDEURS & COMMERCES',
    heroTitle1: 'Développez vos ventes',
    heroTitle2: 'avec Oceanic Scent 5 L.',
    heroLead:
      'Épiceries, drogueries, supérettes et grossistes : proposez à vos clients une lessive liquide 5 L haut de gamme, conditionnée par cartons de 4 bouteilles. Les conditions commerciales sont confirmées selon vos volumes.',
    heroButton: 'Commander pour mon commerce',
    contactButton: 'Nous contacter',
    perCarton: 'par carton (4 × 5 L = 20 L)',
    servicesEyebrow: 'LES ATOUTS REVENDEURS',
    servicesTitle1: 'Un format lisible en rayon,',
    servicesTitle2: 'des conditions adaptées.',
    servicesLead:
      'Une formule 4 en 1 et un conditionnement de 4 × 5 L pensés pour la présentation en rayon. Les conditions commerciales sont confirmées selon vos volumes.',
    services: [
      {
        icon: 'spark',
        title: 'Un format lisible en rayon',
        text: 'Le format 5 L se présente facilement en rayon, avec un conditionnement clair et une contenance adaptée aux achats de volume.',
      },
      {
        icon: 'grid',
        title: 'Conditions d’achat adaptées',
        text: 'Les tarifs et remises sont confirmés selon les volumes retenus et les modalités convenues ensemble.',
      },
      {
        icon: 'box',
        title: 'Cartons 4 × 5 L',
        text: 'Conditionnement de 20 L, facile à empiler en réserve et à manipuler au quotidien.',
      },
      {
        icon: 'message',
        title: 'Approvisionnement direct',
        text: 'Un contact direct avec notre équipe commerciale pour organiser vos réassorts et confirmer les modalités de livraison.',
      },
    ],
    packagesEyebrow: 'ESTIMEZ VOTRE COMMANDE',
    packagesTitle: 'Des volumes adaptés à votre commerce',
    packagesLead:
      'Choisissez le volume de cartons correspondant à la taille de votre rayon ou magasin.',
    packages: [
      { cartons: 5, bottles: 20, litres: 100, label: 'Découverte / Test en rayon' },
      { cartons: 10, bottles: 40, litres: 200, label: 'Réassort régulier commerce' },
      { cartons: 30, bottles: 120, litres: 600, label: 'Approvisionnement supérette' },
      { cartons: 50, bottles: 200, litres: 1000, label: 'Volume grossiste & distributeur' },
    ],
    selectVolume: 'Sélectionner ce volume',
    faqEyebrow: 'QUESTIONS REVENDEURS',
    faqTitle1: 'Tout savoir avant',
    faqTitle2: 'votre première commande.',
    faq: [
      {
        question: 'Quel est le minimum de commande pour les revendeurs ?',
        answer:
          'Vous pouvez démarrer dès 1 à 5 cartons pour tester la demande de vos clients avant d’engager des volumes plus importants.',
      },
      {
        question: 'Comment obtenir les tarifs revendeurs et les conditions de remise ?',
        answer:
          'Remplissez le formulaire : notre équipe vous appelle pour confirmer les tarifs et les conditions selon le nom de votre commerce et votre ville.',
      },
      {
        question: 'Quels sont les délais et zones de livraison ?',
        answer:
          'Les livraisons sont organisées sur les principales agglomérations. Le délai exact et les modalités d’acheminement sont confirmés selon votre localisation.',
      },
      {
        question: 'Fournissez-vous une facture avec mention légale ?',
        answer:
          'Oui, toute commande commerciale fait l’objet d’une facturation en bonne et due forme pour votre comptabilité.',
      },
    ],
  },
  pros: {
    heroEyebrow: 'SEALSI POUR LES HÔTELS & PROFESSIONNELS',
    heroTitle1: 'L’exigence du propre',
    heroTitle2: 'pour votre établissement.',
    heroLead:
      'Hôtels, riads, résidences, blanchisseries et collectivités : garantissez à vos résidents un linge d’une douceur irréprochable et un parfum marin signature, tout en maîtrisant votre coût par cycle de lavage.',
    heroButton: 'Demander un devis établissement',
    contactButton: 'Nous contacter',
    perCarton: 'par carton (4 × 5 L = 400 lavages)',
    servicesEyebrow: 'SOLUTIONS ÉTABLISSEMENTS',
    servicesTitle1: 'Soin du linge, rentabilité,',
    servicesTitle2: 'fraîcheur hôtelière.',
    servicesLead:
      'Une lessive professionnelle 4 en 1 conçue pour répondre aux exigences élevées de l’hôtellerie et du nettoyage de gros volumes.',
    services: [
      {
        icon: 'spark',
        title: 'Éclat du linge blanc & fibres préservées',
        text: 'Draps, serviettes, peignoirs et nappes : propreté profonde dès 30°C sans agresser les textiles, préservant la longévité de votre linge.',
      },
      {
        icon: 'grid',
        title: '100 lavages par bidon (50 ml/cycle)',
        text: 'Un coût par lavage maîtrisé grâce à une concentration optimale. La formule intègre adoucissant et détachant pour simplifier vos achats.',
      },
      {
        icon: 'box',
        title: 'Signature parfumée Oceanic',
        text: 'Une fraîcheur marine raffinée qui sublime l’atmosphère de vos chambres et valorise la qualité perçue par vos clients.',
      },
      {
        icon: 'message',
        title: 'Livraison sur site & régularité',
        text: 'Approvisionnements programmés selon votre taux d’occupation, avec suivi personnalisé et facturation professionnelle adaptée.',
      },
    ],
    packagesEyebrow: 'VOS BESOINS EN VOLUME',
    packagesTitle: 'Adapté à votre capacité d’accueil',
    packagesLead:
      'Estimez vos besoins selon le nombre de chambres ou de cycles quotidiens.',
    packages: [
      { cartons: 5, bottles: 20, litres: 100, label: 'Maison d’hôtes / Riad (10-15 chambres)' },
      { cartons: 10, bottles: 40, litres: 200, label: 'Hôtel boutique (20-40 chambres)' },
      { cartons: 25, bottles: 100, litres: 500, label: 'Hôtel grande capacité / Blanchisserie' },
      { cartons: 50, bottles: 200, litres: 1000, label: 'Approvisionnement mensuel groupe' },
    ],
    selectVolume: 'Sélectionner ce volume',
    faqEyebrow: 'QUESTIONS PROFESSIONNELS',
    faqTitle1: 'Conçu pour vos',
    faqTitle2: 'exigences d’exploitation.',
    faq: [
      {
        question: 'La formule est-elle adaptée aux lave-linges professionnels ?',
        answer:
          'Oui, la formule liquide est parfaitement soluble, ne laisse aucun dépôt dans les bacs de dosage et s’adapte aux machines professionnelles et semi-professionnelles.',
      },
      {
        question: 'Peut-on réaliser un essai avant un approvisionnement régulier ?',
        answer:
          'Oui, nous pouvons vous fournir un échantillon ou un premier carton de test afin que votre équipe d’étages ou buanderie valide le rendu sur votre linge.',
      },
      {
        question: 'Proposez-vous des livraisons échelonnées ?',
        answer:
          'Absolument. Nous planifions des livraisons récurrentes adaptées à la saisonnalité et à la fréquence de lavage de votre établissement.',
      },
      {
        question: 'Comment obtenir un devis pro avec facturation TVA ?',
        answer:
          'Remplissez le formulaire : notre équipe vous appelle pour établir votre devis selon le nom de votre établissement et votre besoin mensuel estimé.',
      },
    ],
  },
  faq: {
    breadcrumbCurrent: 'Questions fréquentes',
    eyebrow: 'FAQ / SEALSI OCEANIC SCENT 5 L',
    title: 'Vos questions, nos réponses.',
    lead:
      'Commande minimum, tarifs, livraison, essais ou facturation : retrouvez les réponses aux questions les plus fréquentes des revendeurs, des hôtels et des professionnels.',
    resellersEyebrow: 'REVENDEURS & GROSSISTES',
    resellersTitle: 'Avant votre première commande.',
    professionalsEyebrow: 'HÔTELS & PROFESSIONNELS',
    professionalsTitle: 'Pour vos exigences d’exploitation.',
    productTitle: 'Envie d’en savoir plus sur le produit ?',
    productText:
      'Format 5 L, formule 4-en-1, dosage indicatif et conditionnement par carton de 4 bouteilles : la fiche produit réunit l’essentiel.',
    productLink: 'Voir la fiche Oceanic Scent 5 L',
    quoteTitle: 'Un besoin précis en volume ?',
    quoteText:
      'Préparez votre demande de devis : nous confirmons avec vous le tarif, la disponibilité et la livraison.',
    quoteLink: 'Préparer ma demande',
  },
  notFound: {
    eyebrow: 'ERREUR 404',
    title: 'Cette page a pris le large.',
    lead:
      'L’adresse demandée n’existe pas ou a été déplacée. Retrouvez l’accueil, votre commande ou nos offres.',
    home: 'Retour à l’accueil',
    usefulPages: 'Pages utiles',
    order: 'Préparer ma commande',
    resellers: 'Offre Revendeurs',
    pros: 'Hôtels & Professionnels',
    legal: 'Mentions légales',
  },
  footer: {
    tagline1: 'Le propre. La fraîcheur.',
    tagline2: 'Et un peu de sérénité au quotidien.',
    discover: 'Découvrir',
    order: 'Commander',
    contact: 'Restons en contact',
    contactIntro: 'Votre projet commence par une conversation.',
    oceanic: 'Oceanic Scent 5 L',
    universe: 'Notre univers',
    orderLink: 'Préparer ma demande',
    reseller: 'Offre Revendeurs',
    pros: 'Hôtels & Professionnels',
    faq: 'Questions fréquentes',
    whatsapp: 'Écrire sur WhatsApp',
    write: 'Nous contacter',
    rights: '© 2026 SEALSI. Tous droits réservés.',
    mentions: 'Mentions légales',
    privacy: 'Confidentialité',
    terms: 'Conditions de vente',
  },
  contactRibbon: {
    title: 'Une question, un besoin en quantité ?',
    lead: 'Parlons de votre prochain approvisionnement.',
    button: 'Nous contacter',
  },
  contact: {
    eyebrow: 'CONTACT',
    breadcrumbCurrent: 'Contact',
    title: 'Parlons de votre besoin.',
    lead:
      'Une question sur Oceanic Scent 5 L, une quantité précise ou un projet pour votre établissement ? Notre équipe vous répond et vous appelle pour confirmer les tarifs et la livraison.',
    phoneTitle: 'Par téléphone',
    phoneText: 'Appelez-nous directement pour échanger sur votre commande.',
    emailTitle: 'Par e-mail',
    emailText: 'Écrivez-nous : nous revenons vers vous rapidement.',
    orderTitle: 'Préparer ma demande',
    orderText:
      'Indiquez votre quantité et vos coordonnées : notre équipe vous appelle pour confirmer la commande.',
    orderButton: 'Préparer ma demande',
    processTitle: 'Comment ça se passe ?',
    processSteps: [
      'Vous choisissez votre quantité et laissez vos coordonnées.',
      'Notre équipe vous appelle pour confirmer les détails.',
      'Vous validez le tarif et la livraison avant toute commande.',
    ],
    note:
      'Aucun paiement n’est demandé en ligne. Les informations transmises servent uniquement à traiter votre demande.',
  },
  dashboard: {
    eyebrow: 'ESPACE ÉQUIPE',
    breadcrumbCurrent: 'Tableau de bord',
    title: 'Demandes clients',
    lead:
      'Appelez chaque client, confirmez sa demande puis indiquez le résultat pour garder le suivi à jour.',
    localNotice:
      'Les demandes envoyées depuis ce navigateur sont enregistrées sur cet appareil. Un backend partagé est nécessaire pour les retrouver sur plusieurs appareils.',
    remoteNotice:
      'Les demandes sont synchronisées avec la base partagée. Les modifications sont enregistrées pour toute l’équipe.',
    loading: 'Chargement des demandes…',
    loadError:
      'Impossible de charger les demandes. Vérifiez votre connexion puis réessayez.',
    updateError: 'La mise à jour a échoué. Vérifiez votre connexion puis réessayez.',
    retry: 'Réessayer',
    loginTitle: 'Connexion à l’espace équipe',
    loginLead:
      'Connectez-vous pour consulter les demandes clients et mettre à jour leur suivi.',
    loginEmail: 'E-mail',
    loginPassword: 'Mot de passe',
    loginSubmit: 'Se connecter',
    loggingIn: 'Connexion…',
    authInvalid: 'E-mail ou mot de passe incorrect.',
    authError: 'Connexion impossible pour le moment. Réessayez.',
    authExpired: 'Votre session a expiré. Reconnectez-vous.',
    logout: 'Se déconnecter',
    loggingOut: 'Déconnexion…',
    loggedInAs: 'Connecté en tant que',
    stats: {
      total: 'Demandes reçues',
      toCall: 'À rappeler',
      confirmed: 'Confirmées',
      cancelled: 'Annulées',
    },
    filtersAria: 'Filtrer les demandes par statut',
    categoryFiltersAria: 'Filtrer les demandes par type de client',
    categoryAll: 'Tous les profils',
    filterAll: 'Toutes',
    searchLabel: 'Rechercher un client',
    searchPlaceholder: 'Nom, téléphone, référence, ville…',
    refresh: 'Actualiser',
    emptyTitle: 'Aucune demande pour le moment.',
    emptyLead: 'Les demandes envoyées depuis le formulaire apparaîtront ici.',
    emptyCta: 'Ouvrir la page de commande',
    noResultsTitle: 'Aucune demande ne correspond.',
    noResultsLead: 'Modifiez la recherche ou choisissez un autre filtre.',
    kindOrder: 'Commande',
    kindInfo: 'Demande d’information',
    reference: 'Référence',
    received: 'Reçue le',
    company: 'Société / commerce',
    phone: 'Téléphone',
    email: 'E-mail',
    address: 'Adresse',
    city: 'Ville',
    message: 'Message',
    quantity: 'Quantité',
    cartons: (n: number) => `${n} carton${n > 1 ? 's' : ''}`,
    volume: (bottles: number, litres: number) => `${bottles} bouteilles · ${litres} L`,
    note: 'Note interne',
    notePlaceholder: 'Ex. : rappelé, attend une confirmation…',
    call: 'Appeler',
    copyPhone: 'Copier le numéro',
    copied: 'Numéro copié',
    confirm: 'Marquer confirmée',
    cancel: 'Annuler',
    reopen: 'Remettre à rappeler',
    notificationsEnable: 'Activer les alertes navigateur',
    notificationsOn: 'Alertes navigateur activées',
    notificationsBlocked: 'Notifications bloquées par le navigateur',
    newRequestAlert: 'Nouvelle demande client',
    newRequestAlertBody: (detail: string, city: string) =>
      `${detail}${city ? ` · ${city}` : ''}`,
    dismissAlert: 'Masquer l’alerte',
    statuses: {
      new: 'À rappeler',
      confirmed: 'Confirmée',
      cancelled: 'Annulée',
    },
    typeLabels: {
      professional: 'Devis',
      reseller: 'Revendeur',
      individual: 'Particulier',
    },
  },
  summary: {
    title: 'Votre récapitulatif',
    product: 'Produit',
    cartons: 'Cartons',
    bottles: 'Bouteilles',
    volume: 'Volume total',
    price: 'Tarif',
    onConfirmation: 'Sur confirmation',
    delivery: 'Livraison',
    byCity: 'Selon votre ville',
    amount: 'Montant de la commande',
    quote: 'Sur devis',
    continue: 'Continuer',
    disclaimer:
      'Votre demande permet de confirmer le prix et les modalités avant validation de la commande.',
  },
  stepper: {
    remove: 'Retirer un carton',
    add: 'Ajouter un carton',
    inputAria: 'Nombre de cartons',
    help: (min: number, max: number) =>
      `Entier compris entre ${min} et ${max} cartons.`,
    error: (min: number, max: number) =>
      `Indiquez un nombre entier entre ${min} et ${max} cartons.`,
  },
  common: {
    breadcrumbAria: 'Fil d’Ariane',
    home: 'Accueil',
    packshotAlt:
      'Bouteille SEALSI Oceanic Scent 5 litres, bleue avec bouchon doré et étiquette étoile',
    cartonWord: (n: number): string => (n === 1 ? 'carton' : 'cartons'),
    bottleWord: (n: number): string => (n === 1 ? 'bouteille' : 'bouteilles'),
    litreWord: (): string => 'L',
    washWord: (n: number): string => (n === 1 ? 'lavage' : 'lavages'),
  },
  legal: {
    eyebrow: 'INFORMATIONS LÉGALES',
    updatedPrefix: (date: string) => `Dernière mise à jour : ${date}`,
    noticeBefore: 'Les champs marqués ',
    noticeTag: '[À COMPLÉTER]',
    noticeAfter:
      ' doivent être renseignés avec les informations validées de l’entreprise avant la mise en ligne. Ils ne constituent pas des données définitives.',
    back: 'Retour à l’accueil',
    docs: {
      'mentions-legales': {
        title: 'Mentions légales',
        description:
          'Informations relatives à l’éditeur du site SEALSI, à son hébergement et à la propriété intellectuelle.',
        updated: '4 novembre 2026',
        sections: [
          {
            title: 'Éditeur du site',
            paragraphs: [
              `Le site ${SITE_HOST} est édité par ${LEGAL.companyName}, ${LEGAL.legalForm}, au capital de ${LEGAL.capital}.`,
              `Siège social : ${LEGAL.address}.`,
              `Immatriculation : ${LEGAL.registration}. Numéro de TVA intracommunautaire : ${LEGAL.vat}.`,
              `Contact : ${CONTACT.email} — ${CONTACT.phoneDisplay}.`,
            ],
          },
          {
            title: 'Responsable de la publication',
            paragraphs: [
              `Le responsable de la publication est ${LEGAL.publicationDirector}.`,
            ],
          },
          {
            title: 'Hébergement',
            paragraphs: [
              `Le site est hébergé par ${LEGAL.hostName}, dont l’adresse est ${LEGAL.hostAddress}. Téléphone : ${LEGAL.hostPhone}.`,
            ],
          },
          {
            title: 'Propriété intellectuelle',
            paragraphs: [
              'L’ensemble des éléments du site (textes, visuels, photographies, logos, marques, graphismes et mise en page) est protégé par le droit de la propriété intellectuelle.',
              'Toute reproduction, représentation, modification ou exploitation, totale ou partielle, sans autorisation écrite préalable de l’éditeur est interdite, sous réserve des exceptions prévues par la loi.',
            ],
          },
          {
            title: 'Liens et responsabilité',
            paragraphs: [
              'Le site peut contenir des liens vers des sites tiers. L’éditeur n’exerce aucun contrôle sur leur contenu et décline toute responsabilité à leur égard.',
              'L’éditeur s’efforce de maintenir les informations du site à jour. Les caractéristiques, disponibilités et modalités commerciales sont toutefois confirmées dans le devis remis au client.',
            ],
          },
          {
            title: 'Données personnelles',
            paragraphs: [
              'Le traitement des données transmises via le formulaire de demande est décrit dans la politique de confidentialité.',
            ],
          },
          {
            title: 'Droit applicable',
            paragraphs: [
              'Le présent site et les présentes mentions sont soumis au droit applicable au siège de l’éditeur, sous réserve des règles impératives applicables aux consommateurs. Tout litige relève des juridictions compétentes.',
            ],
          },
        ],
      },
      confidentialite: {
        title: 'Politique de confidentialité',
        description:
          'Comment SEALSI collecte, utilise et conserve les données transmises via le formulaire de demande de devis.',
        updated: '4 novembre 2026',
        sections: [
          {
            title: 'Responsable du traitement',
            paragraphs: [
              `Le responsable du traitement est ${LEGAL.companyName}, ${LEGAL.legalForm}, dont le siège social est situé ${LEGAL.address}.`,
              `Pour toute question relative à vos données : ${CONTACT.email}.`,
            ],
          },
          {
            title: 'Données collectées',
            paragraphs: [
              'Lorsque vous envoyez une demande de devis, nous collectons les informations que vous renseignez : type de demande, nom et prénom, société le cas échéant, téléphone, ville, adresse e-mail le cas échéant et contenu de votre message.',
              'La quantité de cartons sélectionnée et la référence de la demande sont associées à ces informations. Aucun paiement ni numéro de carte bancaire n’est demandé sur ce site.',
            ],
          },
          {
            title: 'Finalités et base légale',
            paragraphs: [
              'Les données sont utilisées pour répondre à votre demande, préparer une proposition commerciale, organiser la livraison et assurer le suivi de la relation.',
              'Ce traitement repose sur les mesures précontractuelles prises à votre demande et, le cas échéant, sur votre consentement. Les données nécessaires à la gestion d’une commande peuvent également être traitées pour respecter nos obligations légales.',
            ],
          },
          {
            title: 'Destinataires',
            paragraphs: [
              'Les données sont accessibles aux personnes de SEALSI chargées de traiter la demande. Elles peuvent être transmises à des prestataires techniques (hébergement, messagerie, logistique) agissant pour notre compte et uniquement dans la mesure nécessaire.',
              'Vos données ne sont ni vendues ni louées à des tiers à des fins commerciales.',
            ],
          },
          {
            title: 'Durée de conservation',
            paragraphs: [
              `Les données liées à une demande sont conservées pendant ${RETENTION_MONTHS} mois à compter du dernier contact, sauf obligation légale de conservation plus longue ou demande d’effacement anticipée.`,
              'Les documents comptables et commerciaux sont conservés pour la durée légale applicable.',
            ],
          },
          {
            title: 'Vos droits',
            paragraphs: [
              'Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et, lorsque la loi le prévoit, de portabilité de vos données. Vous pouvez également retirer votre consentement à tout moment.',
              `Pour exercer ces droits, écrivez à ${CONTACT.email} en précisant votre demande. Une réponse vous sera apportée dans les délais prévus par la réglementation.`,
              'Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à l’autorité de contrôle compétente. En France, il s’agit de la Commission nationale de l’informatique et des libertés (CNIL), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, ou cnil.fr.',
            ],
          },
          {
            title: 'Cookies et stockage local',
            paragraphs: [
              'Ce site n’utilise pas de cookie publicitaire ou de mesure d’audience. Aucun traceur tiers n’est déposé sans votre accord.',
              'Votre nombre de cartons est enregistré dans le stockage local de votre navigateur (clé « sealsi-cartons ») uniquement pour conserver votre sélection. Vous pouvez le supprimer à tout moment en effaçant les données du site dans votre navigateur.',
            ],
          },
          {
            title: 'Sécurité',
            paragraphs: [
              'Des mesures techniques et organisationnelles raisonnables sont mises en œuvre pour protéger les données contre la perte, l’accès non autorisé et la modification. Aucun système ne pouvant garantir une sécurité absolue, nous vous invitons à ne pas transmettre d’informations sensibles via le formulaire.',
            ],
          },
          {
            title: 'Modifications',
            paragraphs: [
              'Cette politique peut être mise à jour pour tenir compte de l’évolution du site ou de la réglementation. La date de dernière mise à jour figure en haut de cette page.',
            ],
          },
        ],
      },
      'conditions-de-vente': {
        title: 'Conditions générales de vente',
        description:
          'Cadre commercial des demandes de devis et des commandes SEALSI : prix, livraison, paiement et garanties.',
        updated: '4 novembre 2026',
        sections: [
          {
            title: 'Objet et champ d’application',
            paragraphs: [
              'Les présentes conditions encadrent les demandes de devis et les ventes de produits SEALSI réalisées auprès de professionnels et, le cas échéant, de particuliers.',
              'Toute demande implique l’acceptation des présentes conditions. Les conditions particulières figurant dans le devis accepté prévalent sur les présentes conditions générales.',
            ],
          },
          {
            title: 'Devis et formation de la commande',
            paragraphs: [
              'La sélection effectuée sur le site ne constitue pas une commande ferme. Elle permet de préparer une demande de devis.',
              'Une proposition précisant le tarif, les disponibilités, les modalités de livraison et, le cas échéant, les conditions de paiement est adressée au demandeur. La vente est formée lorsque le devis est accepté et confirmé par SEALSI.',
            ],
          },
          {
            title: 'Prix',
            paragraphs: [
              'Aucun prix public n’est affiché sur le site. Les prix applicables sont ceux du devis accepté, dans la devise qui y est indiquée.',
              'Sauf mention contraire, les prix sont indiqués hors taxes. Les taxes, droits et frais de livraison applicables sont précisés dans le devis.',
            ],
          },
          {
            title: 'Livraison',
            paragraphs: [
              'Les zones desservies, les délais et les frais de livraison sont confirmés dans le devis. Les délais sont donnés à titre indicatif et peuvent dépendre des disponibilités et du transporteur.',
              'Le client doit vérifier l’état du colis à la réception et signaler sans délai toute anomalie au transporteur et à SEALSI.',
            ],
          },
          {
            title: 'Paiement',
            paragraphs: [
              'Aucun paiement en ligne n’est effectué sur ce site. Les modalités de paiement sont celles indiquées dans le devis accepté.',
              'En cas de retard de paiement, les pénalités et indemnités prévues par la loi et par le devis peuvent s’appliquer.',
            ],
          },
          {
            title: 'Rétractation',
            paragraphs: [
              'Lorsque le client est un consommateur, il bénéficie du droit de rétractation prévu par les articles L. 221-18 et suivants du code de la consommation, dans les conditions et délais légaux.',
              'Les modalités pratiques de retour et les exceptions applicables, notamment lorsque le produit a été descellé ou utilisé, sont rappelées dans le devis. Ce droit ne s’applique pas aux commandes conclues dans le cadre d’une activité professionnelle.',
            ],
          },
          {
            title: 'Garanties',
            paragraphs: [
              'Les produits bénéficient des garanties légales de conformité et des vices cachés dans les conditions prévues par la loi.',
              'Les conseils d’utilisation, de dosage et de conservation figurent sur l’emballage. Le client est invité à les respecter.',
            ],
          },
          {
            title: 'Réclamations et litiges',
            paragraphs: [
              `Toute réclamation peut être adressée à ${CONTACT.email} ou au ${CONTACT.phoneDisplay}, en précisant la référence de la demande ou du devis.`,
              `Le client consommateur peut recourir gratuitement à un médiateur de la consommation : ${LEGAL.mediator}.`,
              'À défaut de résolution amiable, le litige sera soumis aux juridictions compétentes selon les règles légales applicables.',
            ],
          },
          {
            title: 'Droit applicable',
            paragraphs: [
              'Les présentes conditions sont soumises au droit applicable au siège de l’éditeur. Les dispositions impératives protégeant les consommateurs demeurent applicables lorsque le client est un consommateur.',
            ],
          },
        ],
      },
    },
  },
}

export type Copy = typeof fr

const ar: Copy = {
  meta: {
    accueil: {
      title: 'SEALSI — سائل غسيل 5 لتر Oceanic Scent | للموزعين والفنادق',
      description:
        'اكتشف SEALSI Oceanic Scent، سائل غسيل 5 لتر بتقنية 4 في 1: 100 غسلة لكل زجاجة، 4 زجاجات في الكرتونة (20 لترًا). طلبات بالجملة للموزعين والفنادق والمحترفين. السعر حسب العرض.',
    },
    produit: {
      title: 'Oceanic Scent 5 لتر — سائل غسيل 4 في 1 | SEALSI',
      description:
        'تعرّف على SEALSI Oceanic Scent 5 لتر: سائل غسيل 4 في 1 (عطر، منظّف، منعّم، ضد البقع)، 100 غسلة للزجاجة بجرعة 50 مل، كرتونة من 4 زجاجات = 20 لترًا. المواصفات وطلب العرض.',
    },
    faq: {
      title: 'الأسئلة الشائعة — SEALSI Oceanic Scent 5 لتر',
      description:
        'إجابات لأسئلة الموزعين والفنادق والمحترفين حول SEALSI Oceanic Scent 5 لتر: الحد الأدنى للطلب، الأسعار، التوصيل، التجربة والفوترة.',
    },
    selection: {
      title: 'طلبك — SEALSI',
      description:
        'اختر عدد كراتين SEALSI Oceanic Scent. كرتونة واحدة = 4 زجاجات سعة 5 لترات = 20 لترًا. السعر والتوصيل عند التأكيد.',
    },
    demande: {
      title: 'طلبك — SEALSI',
      description:
        'اختر عدد الكراتين واترك بياناتك في صفحة واحدة. تؤكد SEALSI بعد ذلك السعر والتوفر والتوصيل.',
    },
    revendeurs: {
      title: 'عرض الموزعين ونقاط البيع — SEALSI',
      description:
        'بيع غسول أوشيانيك 5 لتر في محلاتكم: تعبئة كرتونية من 4 زجاجات، وشروط تجارية تُؤكَّد حسب كمياتكم، وتوصيل يُؤكَّد حسب مدينتكم.',
    },
    professionnels: {
      title: 'الفنادق والمحترفين — SEALSI',
      description:
        'حلول الغسيل للفنادق، الرياضات، دور الضيافة والمغاسل: غسول 5 لتر 4 في 1، 100 غسلة وانتعاش بحري مع عروض أسعار مخصصة.',
    },
    'professionnels-infos': {
      title: 'طلب معلومات للمهنيين — SEALSI',
      description:
        'أرسل بيانات مؤسستك وسيعود إليك فريق SEALSI بعرض يناسب حجم أعمالك واحتياجاتك.',
    },
    'revendeurs-infos': {
      title: 'طلب معلومات للموزعين — SEALSI',
      description:
        'أرسل بيانات متجرك ليتواصل معك فريق SEALSI بخصوص الأسعار والكميات وشروط التوصيل.',
    },
    contact: {
      title: 'اتصل بنا — SEALSI',
      description:
        'تواصل مع SEALSI هاتفيًا أو عبر البريد الإلكتروني، أو حضّر طلبك ليتم الاتصال بك بخصوص Oceanic Scent 5 لتر.',
    },
    dashboard: {
      title: 'لوحة المتابعة — SEALSI',
      description: 'متابعة داخلية لطلبات العملاء لدى SEALSI.',
    },
    'mentions-legales': {
      title: 'المعلومات القانونية — SEALSI',
      description: 'الناشر والاستضافة والملكية الفكرية والمعلومات القانونية لموقع SEALSI.',
    },
    confidentialite: {
      title: 'سياسة الخصوصية — SEALSI',
      description:
        'البيانات المجمّعة عبر نموذج SEALSI، والأغراض، ومدة الحفظ، وحقوق الأشخاص.',
    },
    'conditions-de-vente': {
      title: 'الشروط العامة للبيع — SEALSI',
      description: 'العروض والأسعار والتوصيل والدفع وحق التراجع والضمانات لمنتجات SEALSI.',
    },
    introuvable: {
      title: 'الصفحة غير موجودة — SEALSI',
      description: 'الصفحة المطلوبة غير موجودة أو تم نقلها.',
    },
  },
  nav: [
    { label: 'الرئيسية', page: 'accueil' as PageId },
    { label: 'المنتج', page: 'produit' as PageId },
    { label: 'الموزعون', page: 'revendeurs' as PageId },
    { label: 'اطلب عرض سعر', page: 'professionnels' as PageId },
    { label: 'الأسئلة الشائعة', page: 'faq' as PageId },
    { label: 'اتصل بنا', page: 'contact' as PageId },
  ] as NavItem[],
  header: {
    homeAria: 'SEALSI — الرئيسية',
    mainNavAria: 'التنقل الرئيسي',
    languageAria: 'لغة الموقع',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    mobileNavAria: 'قائمة التنقل للجوال',
  },
  skipLink: 'انتقل إلى المحتوى الرئيسي',
  hero: {
    eyebrow: 'SEALSI / OCEANIC SCENT 5 لترات',
    context: 'SEALSI Oceanic Scent 5 لترات — سائل غسيل 4 في 1.',
    line1: 'النقاء.',
    line2: 'موجة من',
    line3: 'الانتعاش.',
    lead:
      'SEALSI Oceanic Scent، سائل الغسيل 5 لترات 4 في 1: 100 غسلة لكل زجاجة و4 زجاجات في الكرتونة (20 لترًا). للغسيل اليومي وللطلبات بالكميات الكبيرة للمحلات والفنادق.',
    primary: 'حضّر طلبي',
    secondary: 'اكتشف Oceanic',
    resellers: 'عرض الموزعين',
    professionals: 'اطلب عرض سعر',
    meta: ['5 لترات للزجاجة', '100 غسلة*', 'تركيبة 4 في 1'],
    footnote: `جرعة إرشادية: ${PRODUCT.doseMl} مل لكل غسلة، حسب كمية الغسيل وعُسر الماء.`,
    caption: 'OCEANIC SCENT / توقيع SEALSI',
  },
  benefits: {
    aria: 'الوظائف الأربع للتركيبة',
    items: [
      { icon: 'parfum', title: 'عطر', text: 'إلهام بحري' },
      { icon: 'nettoyant', title: 'منظّف', text: 'عناية بالغسيل' },
      { icon: 'adoucissant', title: 'منعّم', text: 'لمسة نعومة' },
      { icon: 'anti-taches', title: 'ضد البقع', text: 'في قلب التركيبة' },
    ],
  },
  home: {
    signatureEyebrow: 'توقيعنا',
    signatureTitle1: 'عالم بحري.',
    signatureTitle2: 'ويوم أكثر نعومة.',
    signatureLead:
      'نجمة مضيئة، وماء متحرك، وقماش أبيض: علامات النقاء والانتعاش والراحة من SEALSI.',
    signatureAlt: 'توقيع SEALSI: نجمة زرقاء وموجة وقماش أبيض',
    signatureLink: 'اكتشف غسولنا',
    productEyebrow: 'المنتج',
    productLead:
      'عبوة سعة 5 لترات مصممة لتدوم: حتى 100 غسلة للزجاجة، وتركيبة 4 في 1 وعطر بحري يرافق كل دورة غسيل. تضم الكرتونة 4 زجاجات، أي 20 لترًا.',
    productAlt: 'زجاجة SEALSI Oceanic Scent سعة 5 لترات، زرقاء بغطاء ذهبي',
    productLink: 'حضّر طلبي',
    proEyebrow: 'للمحترفين',
    proTitle1: 'كمياتك.',
    proTitle2: 'وعنايتنا.',
    proLead:
      'هل تحضّر تموينًا بكميات كبيرة؟ لنضع معًا طلبًا يناسب احتياجاتك.',
    proButton: 'اكتشف خدماتنا',
    proFeatures: [
      {
        icon: 'box',
        title: 'تغليف واضح',
        text: 'كرتونة واحدة = 4 زجاجات سعة 5 لترات.',
      },
      {
        icon: 'grid',
        title: 'طلبات بكميات كبيرة',
        text: 'اختر عدد الكراتين.',
      },
      {
        icon: 'message',
        title: 'عرض مناسب',
        text: 'يُؤكَّد السعر والشروط مع SEALSI.',
      },
    ],
    whyEyebrow: 'لماذا تختار SEALSI',
    whyTitle1: 'سائل غسيل مصمم',
    whyTitle2: 'لليومي والكميات الكبيرة.',
    whyLead:
      'من تركيبة 4 في 1 إلى كرتونة 4 زجاجات سعة 5 لترات، كل تفصيل يسهّل الغسل والتخزين والتموين.',
    whyPillars: [
      {
        title: '4 وظائف في 1',
        text: 'عطر ومنظّف ومنعّم وضد البقع في سائل غسيل واحد.',
      },
      {
        title: '100 غسلة لكل زجاجة',
        text: 'عبوة 5 لترات بتركيز مناسب وجرعة إرشادية 50 مل لكل غسلة.',
      },
      {
        title: 'كرتونة واضحة: 4 × 5 لترات',
        text: '20 لترًا في كل كرتونة يسهل تخزينها وتوزيعها في الرف أو المستودع.',
      },
      {
        title: 'تواصل مباشر',
        text: 'السعر والتوفر والتوصيل تُؤكَّد مع SEALSI قبل أي طلب.',
      },
    ],
    whyProduct: 'اطّلع على بطاقة المنتج',
    whyFaq: 'تصفّح الأسئلة الشائعة',
  },
  product: {
    breadcrumbCurrent: 'Oceanic Scent 5 لتر',
    eyebrow: 'بطاقة المنتج / OCEANIC SCENT 5 لتر',
    title: 'Oceanic Scent 5 لتر',
    titleLine2: 'سائل الغسيل 4 في 1.',
    lead:
      'عطر بحري ونظافة عميقة ولمسة نعومة في عبوة واحدة سعة 5 لترات. صُمم SEALSI Oceanic Scent للغسيل اليومي وللطلبات بالكميات الكبيرة، ويجمع أربع وظائف أساسية في كل غسلة.',
    meta: ['5 لترات للزجاجة', '100 غسلة للزجاجة*', 'تركيبة 4 في 1'],
    footnote: `جرعة إرشادية: ${PRODUCT.doseMl} مل لكل غسلة، حسب كمية الغسيل وعُسر الماء.`,
    primaryCta: 'حضّر طلبي',
    secondaryCta: 'عرض الموزعين',
    prosCta: 'عرض أسعار الفنادق والمحترفين',
    specsEyebrow: 'المواصفات',
    specsTitle: 'عبوة 5 لترات في لمحة.',
    specsLead: 'معلومات واضحة لتحضير طلبك أو إعادة التموين.',
    specs: [
      { label: 'حجم الزجاجة', value: '5 لترات' },
      { label: 'التعبئة', value: 'كرتونة من 4 زجاجات' },
      { label: 'الحجم لكل كرتونة', value: '20 لترًا' },
      { label: 'المردود', value: '100 غسلة لكل زجاجة' },
      { label: 'المردود لكل كرتونة', value: '400 غسلة لكل كرتونة' },
      { label: 'الجرعة الإرشادية', value: '50 مل لكل غسلة' },
    ],
    dosageEyebrow: 'الجرعة والاستعمال',
    dosageTitle: 'جرعة بسيطة وعناية بالغسيل.',
    dosageLead:
      'الجرعة الإرشادية هي 50 مل لكل غسلة. تتيح زجاجة 5 لترات حتى 100 غسلة، وتتيح كرتونة 4 زجاجات حتى 400 غسلة. عدّل الجرعة حسب كمية الغسيل وعُسر الماء، مع اتباع إرشادات العبوة.',
    dosageSteps: [
      {
        title: 'جرعة إرشادية',
        text: '50 مل لكل غسلة لمردود يصل إلى 100 غسلة للزجاجة.',
      },
      {
        title: 'حسب غسيلك',
        text: 'عدّل الكمية حسب الحمل ودرجة الاتساخ وعُسر الماء.',
      },
      {
        title: 'الغسالات والغسل',
        text: 'تركيبة سائلة قابلة للذوبان تناسب الغسالات المنزلية والمهنية.',
      },
    ],
    dosageAlt:
      'زجاجة SEALSI Oceanic Scent 5 لترات معروضة على هالة بحرية',
    packagingEyebrow: 'التعبئة',
    packagingTitle: 'كرتونة 4 × 5 لترات، مهيأة للتخزين.',
    packagingLead:
      'تضم كل كرتونة 4 زجاجات سعة 5 لترات، أي 20 لترًا وحتى 400 غسلة. تغليف واضح للتخزين في المستودع أو العرض في الرف أو التموين للمؤسسات.',
    packagingPoints: [
      'كرتونة واحدة = 4 زجاجات سعة 5 لترات = 20 لترًا',
      'حتى 400 غسلة لكل كرتونة (على أساس 50 مل لكل غسلة)',
      'زجاجات سعة 5 لترات يسهل تمييزها وتخزينها',
      'السعر وشروط التوصيل تُؤكَّد مع SEALSI',
    ],
    whyEyebrow: 'لماذا تختار SEALSI',
    whyTitle: 'جودة في التفاصيل، بلا تعقيد.',
    whyLead:
      'يجمع SEALSI Oceanic Scent بين تركيبة 4 في 1 وحجم كبير وتزويد حسب العرض، للأفراد والمحترفين على حد سواء.',
    whyItems: [
      {
        title: 'تركيبة 4 في 1',
        text: 'عطر ومنظّف ومنعّم وضد البقع في كل غسلة.',
      },
      {
        title: 'مردود كبير',
        text: '100 غسلة لكل زجاجة بجرعة إرشادية قدرها 50 مل.',
      },
      {
        title: 'توقيع بحري',
        text: 'عطر مستوحى من المحيط يرافق الغسيل اليومي.',
      },
      {
        title: 'تزويد مرن',
        text: 'من كرتونة واحدة للتجربة إلى كميات تناسب المحلات والمؤسسات.',
      },
    ],
    usageNote:
      'اتبع ملصق المنتج وتعليمات الجهاز. ترد المعلومات التفصيلية حول المكوّنات والاحتياطات على العبوة.',
    faqLink: 'اطّلع على الأسئلة الشائعة',
  },
  request: {
    breadcrumbAria: 'مسار التنقل',
    breadcrumbHome: 'الرئيسية',
    breadcrumbCurrent: 'طلبي',
    stepsAria: 'خطوات الطلب',
    steps: ['الكمية', 'بيانات التواصل', 'تأكيد SEALSI'],
    title: 'طلبك، ببساطة.',
    lead: 'اختر كراتينك واترك بياناتك. نؤكد معًا السعر والتوصيل قبل الاعتماد.',
    quantityTitle: 'كميتك',
    liquidBottle: 'سائل غسيل · زجاجة 5 لترات',
    cartonContents: (bottles: number, litres: number) =>
      `1 كرتونة = ${bottles} زجاجات = ${litres} لترًا`,
    cartonsLabel: 'عدد الكراتين',
    presetsAria: 'كميات سريعة',
    cartonsOption: (n: number) => `${n} كرتونة`,
    selectAtLeastOne: 'اختر كرتونة واحدة على الأقل للمتابعة.',
    selected: (n: number) => `تم اختيار ${n} كرتونة`,
    bottlesLitres: (bottles: number, litres: number) =>
      `${bottles} زجاجة · ${litres} لترًا`,
    contactTitle: 'أين نتواصل معك؟',
    formAlert: 'تحقق من الحقول المشار إليها أدناه.',
    fields: {
      nameLabel: 'الاسم الكامل *',
      namePlaceholder: 'اسمك',
      companyLabel: 'الشركة / المتجر',
      companyPlaceholder: 'مؤسستك',
      optional: 'اختياري',
      phoneLabel: 'الهاتف *',
      phonePlaceholder: '06 XX XX XX XX',
      addressLabel: 'العنوان *',
      addressPlaceholder: 'الشارع، الرقم، الحي',
      cityLabel: 'المدينة *',
      cityPlaceholder: 'مدينتك',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'بريدك الإلكتروني',
      messageLabel: 'هل هناك تفصيل تودّ توضيحه؟',
      messagePlaceholder: 'التوصيل، كمية منتظمة، سؤال…',
    },
    consent:
      'أوافق على استخدام بياناتي لمعالجة هذا الطلب والتواصل معي بشأنه.',
    consentNote: (months: number) =>
      `تُحفظ المعلومات لمدة ${months} شهرًا بعد آخر تواصل، ولا تُباع ولا تُستخدم لمراسلات غير مرغوب فيها. اطّلع على `,
    privacyLink: 'سياسة الخصوصية',
    submit: 'اطلب التأكيد',
    submitting: 'جارٍ الإرسال…',
    footnote:
      'لا يوجد دفع في هذه المرحلة. يصبح الطلب نهائيًا بعد موافقتك على السعر والشروط.',
    directTitle: 'تفضّل التحدث معنا هاتفيًا؟',
    directLead:
      'يمكن لفريقنا الإجابة عن أسئلتك حول الكمية أو التوصيل أو الشروط المهنية.',
    directContact: 'صفحة الاتصال',
    dialog: {
      sentEyebrow: 'تم تسجيل الطلب',
      sentTitle: 'شكرًا، سنتصل بك.',
      reference: 'المرجع:',
      sentNote:
        'سيتصل بك فريقنا لتأكيد الكمية والسعر وشروط التوصيل.',
      sentSmall: 'احتفظ بهذا المرجع لتسهيل تواصلنا. لم يُطلب أي دفع.',
      errorEyebrow: 'توقف الإرسال',
      errorTitle: 'فشل إرسال الطلب.',
      errorLead:
        'تبقى معلوماتك في النموذج. تحقق من بياناتك ثم أعد المحاولة.',
      close: 'إغلاق',
    },
    errors: {
      name: 'أدخل اسمك الكامل.',
      company: 'أدخل اسم شركتك أو متجرك.',
      phone: 'أدخل رقم هاتف صالحًا (من 8 إلى 20 حرفًا).',
      address: 'أدخل عنوانك.',
      city: 'أدخل مدينتك.',
      email: 'أدخل بريدًا إلكترونيًا صالحًا.',
      consent: 'يرجى الموافقة على استخدام بياناتك لهذا الطلب.',
      submit: 'فشل الإرسال. تحقق من معلوماتك ثم أعد المحاولة.',
    },
    typePro: 'محترف',
    typeReseller: 'موزّع',
    typeIndividual: 'فرد',
  },
  infoRequest: {
    eyebrow: 'طلب معلومات',
    breadcrumbCurrent: 'طلب معلومات',
    title: 'لنتحدث عن مؤسستك.',
    lead: 'اترك بياناتك وسنعود إليك بعرض يناسب كمياتك ومدينتك.',
    nameLabel: 'الاسم الكامل',
    namePlaceholder: 'اسمك ونسبك',
    companyLabel: 'اسم الشركة',
    companyLabelReseller: 'اسم المتجر',
    companyPlaceholder: 'مؤسستك',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'بريدك الإلكتروني',
    phoneLabel: 'الهاتف',
    phonePlaceholder: '06 XX XX XX XX',
    addressLabel: 'العنوان',
    addressPlaceholder: 'الشارع والرقم',
    cityLabel: 'المدينة',
    cityPlaceholder: 'مدينتك',
    submit: 'أرسل طلبي',
    footnote: 'تُستخدم هذه المعلومات للرد على طلبك فقط. لا يُطلب أي دفع.',
    sentNote:
      'سيتصل بك فريقنا لمعرفة احتياجاتك وتقديم عرض مناسب لمؤسستك.',
    errors: {
      name: 'أدخل اسمك الكامل.',
      company: 'أدخل اسم الشركة.',
      address: 'أدخل عنوانك.',
    },
  },
  resellers: {
    heroEyebrow: 'SEALSI للموزعين ونقاط البيع',
    heroTitle1: 'طوّروا مبيعاتكم',
    heroTitle2: 'مع غسول أوشيانيك 5 لتر.',
    heroLead:
      'محلات البقالة، مستودعات المنظفات، الأسواق الممتازة والموزعون: وفروا لزبائنكم غسولاً سائلاً ممتازاً سعة 5 لتر، معبأ في كراتين من 4 زجاجات. وتُؤكَّد الشروط التجارية حسب كمياتكم.',
    heroButton: 'طلب كراتين لمحلي التجاري',
    contactButton: 'تواصل معنا',
    perCarton: 'لكل كرتونة (4 × 5 لتر = 20 لتر)',
    servicesEyebrow: 'مزايا الموزعين',
    servicesTitle1: 'صيغة واضحة في الرف،',
    servicesTitle2: 'وأسعار تُؤكَّد حسب الكميات.',
    servicesLead:
      'تركيبة 4 في 1 وتعبئة من 4 × 5 لتر مناسبة للعرض في نقطة بيعكم. وتُؤكَّد الشروط التجارية حسب كمياتكم.',
    services: [
      {
        icon: 'spark',
        title: 'تغليف واضح في الرف',
        text: 'حجم 5 لتر يسهل عرضه في الرف، مع تعبئة واضحة وسهلة القراءة.',
      },
      {
        icon: 'grid',
        title: 'شروط شراء مرنة',
        text: 'تُؤكَّد الأسعار والتخفيضات حسب الكميات والترتيبات المتفق عليها.',
      },
      {
        icon: 'box',
        title: 'كراتين 4 × 5 لتر',
        text: 'تعبئة سعة 20 لتر يسهل تخزينها وترتيبها في المستودع.',
      },
      {
        icon: 'message',
        title: 'تزويد مباشر',
        text: 'تواصل مباشر مع فريقنا التجاري لتنظيم تموينكم المنتظم وتأكيد شروط التوصيل.',
      },
    ],
    packagesEyebrow: 'قدّر طلبيتك',
    packagesTitle: 'كميات تناسب حجم نشاطكم',
    packagesLead: 'اختر كمية الكراتين المناسبة لحجم متجرك أو مستودعك.',
    packages: [
      { cartons: 5, bottles: 20, litres: 100, label: 'تجربة / اختبار الرف' },
      { cartons: 10, bottles: 40, litres: 200, label: 'تموين منتظم للمحل' },
      { cartons: 30, bottles: 120, litres: 600, label: 'تموين سوبرماركت' },
      { cartons: 50, bottles: 200, litres: 1000, label: 'كميات الجملة والتوزيع' },
    ],
    selectVolume: 'اختر هذه الكمية',
    faqEyebrow: 'أسئلة الموزعين',
    faqTitle1: 'كل ما تحتاج معرفته',
    faqTitle2: 'قبل أول طلبية.',
    faq: [
      {
        question: 'ما هو الحد الأدنى للطلب للموزعين؟',
        answer: 'يمكنك البدء من 1 إلى 5 كراتين لاختبار إقبال الزبائن قبل الانتقال إلى كميات أكبر.',
      },
      {
        question: 'كيف أحصل على لائحة أسعار الموزعين وشروط التخفيض؟',
        answer:
          'املأ النموذج: سيتصل بك فريقنا لتأكيد الأسعار والشروط حسب اسم محلك ومدينتك.',
      },
      {
        question: 'ما هي مواعيد ومناطق التوصيل؟',
        answer: 'يُرتَّب التوصيل إلى المدن الرئيسية، ويتم تأكيد الموعد المحدد بناءً على موقعكم.',
      },
      {
        question: 'هل تقدمون فواتير قانونية؟',
        answer: 'نعم، نوفر فواتير رسمية مطابقة لكافة المعاملات التجارية لمحاسبتكم.',
      },
    ],
  },
  pros: {
    heroEyebrow: 'SEALSI للفنادق والمحترفين',
    heroTitle1: 'نظافة استثنائية',
    heroTitle2: 'لمؤسستكم الفندقية.',
    heroLead:
      'فنادق، رياضات، دور ضيافة، مصبغات ومؤسسات: اضمنوا لزبائنكم غسيلاً فائق النعومة بعطر بحري مميز، مع التحكم الكامل في تكلفة كل دورة غسيل.',
    heroButton: 'طلب عرض أسعار للمؤسسات',
    contactButton: 'تواصل معنا',
    perCarton: 'لكل كرتونة (4 × 5 لتر = 400 غسلة)',
    servicesEyebrow: 'حلول المؤسسات',
    servicesTitle1: 'العناية بالأقمشة، المردودية،',
    servicesTitle2: 'وانتعاش فندقي رفيع.',
    servicesLead:
      'غسول احترافي 4 في 1 مصمم ليلبي المعايير العالية للفندقة والمغاسل ذات الحجم الكبير.',
    services: [
      {
        icon: 'spark',
        title: 'نصاعة البياض وحماية الألياف',
        text: 'ملاءات، مناشف، أرواب وأغطية: نظافة عميقة من 30 درجة مئوية دون إتلاف الأقمشة، للحفاظ على متانة بياضاتكم.',
      },
      {
        icon: 'grid',
        title: '100 غسلة للزجاجة (50 مل/دورة)',
        text: 'تحكم مثالي في تكلفة كل غسلة بفضل التركيز الفعال. تركيبة متكاملة تشمل المنعم ومزيل البقع لتسهيل مشترياتكم.',
      },
      {
        icon: 'box',
        title: 'عطر أوشيانيك المميز',
        text: 'انتعاش بحري راقٍ يضفي لمسة نقاء ونظافة داخل الغرف، مما يعزز رضا ضيوفكم.',
      },
      {
        icon: 'message',
        title: 'توصيل مباشر وتزويد دوري',
        text: 'تزويد مبرمج حسب نسبة إشغال مؤسستكم مع متابعة مخصصة وفواتير مهنية متكاملة.',
      },
    ],
    packagesEyebrow: 'احتياجاتكم حسب الحجم',
    packagesTitle: 'مخصص لقدرة استيعاب مؤسستكم',
    packagesLead: 'قدّروا احتياجكم حسب عدد الغرف أو دورات الغسيل اليومية.',
    packages: [
      { cartons: 5, bottles: 20, litres: 100, label: 'دار ضيافة / رياض (10-15 غرفة)' },
      { cartons: 10, bottles: 40, litres: 200, label: 'فندق بوتيك (20-40 غرفة)' },
      { cartons: 25, bottles: 100, litres: 500, label: 'فندق كبير / مصبغة احترافية' },
      { cartons: 50, bottles: 200, litres: 1000, label: 'تموين شهري لمجموعة فندقية' },
    ],
    selectVolume: 'اختر هذه الكمية',
    faqEyebrow: 'أسئلة المحترفين',
    faqTitle1: 'مصمم لمتطلبات',
    faqTitle2: 'نشاطكم الفندقي.',
    faq: [
      {
        question: 'هل التركيبة متوافقة مع الغسالات الاحترافية؟',
        answer: 'نعم، التركيبة السائلة تذوب فورياً دون ترك أي رواسب وتلائم الغسالات المنزلية وشبه الاحترافية والصناعية.',
      },
      {
        question: 'هل يمكن طلب عينة تجريبية للمغسلة؟',
        answer: 'بالتأكيد، يمكننا توفير كرتونة تجريبية لتقييم النتيجة وجودة النظافة على بياضاتكم.',
      },
      {
        question: 'هل توفرون جدول تموين دوري؟',
        answer: 'نعم، نقوم بجدولة شحنات منتظمة تتوافق مع موسمية ونشاط مؤسستكم.',
      },
      {
        question: 'كيف أحصل على عرض أسعار مهني مع فاتورة ضريبية؟',
        answer:
          'املأ النموذج: سيتصل بك فريقنا لإعداد عرضك حسب اسم المؤسسة وحجم الاستهلاك التقديري.',
      },
    ],
  },
  faq: {
    breadcrumbCurrent: 'الأسئلة الشائعة',
    eyebrow: 'الأسئلة الشائعة / SEALSI OCEANIC SCENT 5 لتر',
    title: 'أسئلتكم، وأجوبتنا.',
    lead:
      'الحد الأدنى للطلب، الأسعار، التوصيل، التجربة أو الفوترة: تجدون هنا أجوبة عن أكثر الأسئلة شيوعًا لدى الموزعين والفنادق والمحترفين.',
    resellersEyebrow: 'الموزعون والجملة',
    resellersTitle: 'قبل طلبيتكم الأولى.',
    professionalsEyebrow: 'الفنادق والمحترفون',
    professionalsTitle: 'لمتطلبات نشاطكم.',
    productTitle: 'تريدون معرفة المزيد عن المنتج؟',
    productText:
      'عبوة 5 لترات، تركيبة 4 في 1، جرعة إرشادية وتعبئة في كراتين من 4 زجاجات: بطاقة المنتج تجمع الأساسيات.',
    productLink: 'اطّلع على بطاقة Oceanic Scent 5 لتر',
    quoteTitle: 'هل لديكم حاجة محددة بكميات كبيرة؟',
    quoteText:
      'حضّروا طلب عرض السعر: نؤكد معكم السعر والتوفر والتوصيل.',
    quoteLink: 'حضّر طلبي',
  },
  notFound: {
    eyebrow: 'خطأ 404',
    title: 'هذه الصفحة أبحرت بعيدًا.',
    lead:
      'العنوان المطلوب غير موجود أو تم نقله. عُد إلى الصفحة الرئيسية أو طلبك أو عروضنا.',
    home: 'العودة إلى الرئيسية',
    usefulPages: 'صفحات مفيدة',
    order: 'حضّر طلبي',
    resellers: 'عرض الموزعين',
    pros: 'الفنادق والمحترفين',
    legal: 'المعلومات القانونية',
  },
  footer: {
    tagline1: 'النقاء. الانتعاش.',
    tagline2: 'وقليل من السكينة في كل يوم.',
    discover: 'اكتشف',
    order: 'اطلب',
    contact: 'لنبقَ على تواصل',
    contactIntro: 'مشروعك يبدأ بمحادثة.',
    oceanic: 'Oceanic Scent 5 لتر',
    universe: 'عالمنا',
    orderLink: 'حضّر طلب العرض',
    reseller: 'عرض الموزعين',
    pros: 'الفنادق والمحترفين',
    faq: 'الأسئلة الشائعة',
    whatsapp: 'راسلنا على واتساب',
    write: 'تواصل معنا',
    rights: '© 2026 SEALSI. جميع الحقوق محفوظة.',
    mentions: 'المعلومات القانونية',
    privacy: 'الخصوصية',
    terms: 'شروط البيع',
  },
  contactRibbon: {
    title: 'لديك سؤال أو حاجة بكميات كبيرة؟',
    lead: 'لنتحدث عن تموينك القادم.',
    button: 'تواصل معنا',
  },
  contact: {
    eyebrow: 'اتصل بنا',
    breadcrumbCurrent: 'اتصال',
    title: 'لنتحدث عن احتياجك.',
    lead:
      'هل لديك سؤال حول Oceanic Scent 5 لتر أو كمية محددة أو مشروع لمؤسستك؟ يجيبك فريقنا ويتصل بك لتأكيد الأسعار والتوصيل.',
    phoneTitle: 'عبر الهاتف',
    phoneText: 'اتصل بنا مباشرة للحديث عن طلبك.',
    emailTitle: 'عبر البريد الإلكتروني',
    emailText: 'اكتب إلينا وسنعود إليك في أقرب وقت.',
    orderTitle: 'تحضير طلبي',
    orderText: 'اختر الكمية واترك بياناتك: سيتصل بك فريقنا لتأكيد الطلب.',
    orderButton: 'حضّر طلبي',
    processTitle: 'كيف تسير العملية؟',
    processSteps: [
      'تختار الكمية وتترك بيانات التواصل.',
      'يتصل بك فريقنا لتأكيد التفاصيل.',
      'توافق على السعر والتوصيل قبل أي طلب.',
    ],
    note: 'لا يُطلب أي دفع إلكتروني. تُستخدم المعلومات المرسلة لمعالجة طلبك فقط.',
  },
  dashboard: {
    eyebrow: 'فضاء الفريق',
    breadcrumbCurrent: 'لوحة المتابعة',
    title: 'طلبات العملاء',
    lead: 'اتصل بكل عميل، أكّد طلبه ثم سجّل النتيجة لتبقى المتابعة محدّثة.',
    localNotice:
      'تُحفظ الطلبات المرسلة من هذا المتصفح على هذا الجهاز. يلزم ربط خادم مشترك لرؤيتها على عدة أجهزة.',
    remoteNotice:
      'تتم مزامنة الطلبات مع قاعدة البيانات المشتركة. تُحفظ التعديلات لفريق العمل بالكامل.',
    loading: 'جارٍ تحميل الطلبات…',
    loadError: 'تعذّر تحميل الطلبات. تحقق من اتصالك ثم أعد المحاولة.',
    updateError: 'فشل التحديث. تحقق من اتصالك ثم أعد المحاولة.',
    retry: 'إعادة المحاولة',
    loginTitle: 'تسجيل الدخول إلى فضاء الفريق',
    loginLead: 'سجّل الدخول لعرض طلبات العملاء وتحديث متابعتها.',
    loginEmail: 'البريد الإلكتروني',
    loginPassword: 'كلمة المرور',
    loginSubmit: 'تسجيل الدخول',
    loggingIn: 'جارٍ تسجيل الدخول…',
    authInvalid: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    authError: 'تعذّر تسجيل الدخول حاليًا. أعد المحاولة.',
    authExpired: 'انتهت صلاحية الجلسة. سجّل الدخول من جديد.',
    logout: 'تسجيل الخروج',
    loggingOut: 'جارٍ تسجيل الخروج…',
    loggedInAs: 'متصل باسم',
    stats: {
      total: 'الطلبات الواردة',
      toCall: 'للاتصال',
      confirmed: 'مؤكدة',
      cancelled: 'ملغاة',
    },
    filtersAria: 'تصفية الطلبات حسب الحالة',
    categoryFiltersAria: 'تصفية الطلبات حسب نوع العميل',
    categoryAll: 'جميع الفئات',
    filterAll: 'الكل',
    searchLabel: 'البحث عن عميل',
    searchPlaceholder: 'الاسم، الهاتف، المرجع، المدينة…',
    refresh: 'تحديث',
    emptyTitle: 'لا توجد طلبات حاليًا.',
    emptyLead: 'ستظهر هنا الطلبات المرسلة عبر النماذج.',
    emptyCta: 'فتح صفحة الطلب',
    noResultsTitle: 'لا يوجد طلب مطابق.',
    noResultsLead: 'عدّل البحث أو اختر تصفية أخرى.',
    kindOrder: 'طلب شراء',
    kindInfo: 'طلب معلومات',
    reference: 'المرجع',
    received: 'تاريخ الاستلام',
    company: 'الشركة / المتجر',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    address: 'العنوان',
    city: 'المدينة',
    message: 'الرسالة',
    quantity: 'الكمية',
    cartons: (n: number) => `${n} كرتونة`,
    volume: (bottles: number, litres: number) => `${bottles} زجاجة · ${litres} لترًا`,
    note: 'ملاحظة داخلية',
    notePlaceholder: 'مثال: تم الاتصال، بانتظار التأكيد…',
    call: 'اتصل',
    copyPhone: 'نسخ الرقم',
    copied: 'تم نسخ الرقم',
    confirm: 'تحديد كمؤكد',
    cancel: 'إلغاء',
    reopen: 'إعادة إلى قائمة الاتصال',
    notificationsEnable: 'تفعيل تنبيهات المتصفح',
    notificationsOn: 'تنبيهات المتصفح مفعّلة',
    notificationsBlocked: 'التنبيهات محظورة من المتصفح',
    newRequestAlert: 'طلب عميل جديد',
    newRequestAlertBody: (detail: string, city: string) =>
      `${detail}${city ? `، ${city}` : ''}`,
    dismissAlert: 'إخفاء التنبيه',
    statuses: {
      new: 'للاتصال',
      confirmed: 'مؤكدة',
      cancelled: 'ملغاة',
    },
    typeLabels: {
      professional: 'عرض سعر',
      reseller: 'موزّع',
      individual: 'فرد',
    },
  },
  summary: {
    title: 'ملخصك',
    product: 'المنتج',
    cartons: 'الكراتين',
    bottles: 'الزجاجات',
    volume: 'الحجم الإجمالي',
    price: 'السعر',
    onConfirmation: 'عند التأكيد',
    delivery: 'التوصيل',
    byCity: 'حسب مدينتك',
    amount: 'قيمة الطلب',
    quote: 'حسب العرض',
    continue: 'متابعة',
    disclaimer:
      'يتيح طلبك تأكيد السعر والشروط قبل اعتماد الطلب.',
  },
  stepper: {
    remove: 'إزالة كرتونة',
    add: 'إضافة كرتونة',
    inputAria: 'عدد الكراتين',
    help: (min: number, max: number) =>
      `عدد صحيح بين ${min} و${max} كرتونة.`,
    error: (min: number, max: number) =>
      `أدخل عددًا صحيحًا بين ${min} و${max} كرتونة.`,
  },
  common: {
    breadcrumbAria: 'مسار التنقل',
    home: 'الرئيسية',
    packshotAlt: 'زجاجة SEALSI Oceanic Scent 5 لترات، زرقاء بغطاء ذهبي وملصق نجمة',
    cartonWord: (n: number): string => (n <= 2 ? 'كرتونة' : n <= 10 ? 'كراتين' : 'كرتونة'),
    bottleWord: (n: number): string => (n <= 2 ? 'زجاجة' : n <= 10 ? 'زجاجات' : 'زجاجة'),
    litreWord: (): string => 'لتر',
    washWord: (n: number): string => (n <= 2 ? 'غسلة' : n <= 10 ? 'غسلات' : 'غسلة'),
  },
  legal: {
    eyebrow: 'معلومات قانونية',
    updatedPrefix: (date: string) => `آخر تحديث: ${date}`,
    noticeBefore: 'يجب تعبئة الحقول المعلّمة بـ ',
    noticeTag: '[À COMPLÉTER]',
    noticeAfter:
      ' بمعلومات الشركة المعتمدة قبل النشر. وهي ليست بيانات نهائية.',
    back: 'العودة إلى الرئيسية',
    docs: {
      'mentions-legales': {
        title: 'المعلومات القانونية',
        description:
          'معلومات تتعلق بناشر موقع SEALSI واستضافته والملكية الفكرية.',
        updated: '4 نوفمبر 2026',
        sections: [
          {
            title: 'ناشر الموقع',
            paragraphs: [
              `موقع ${SITE_HOST} ينشره ${LEGAL.companyName}، ${LEGAL.legalForm}، برأس مال قدره ${LEGAL.capital}.`,
              `المقر الاجتماعي: ${LEGAL.address}.`,
              `التسجيل: ${LEGAL.registration}. رقم ضريبة القيمة المضافة: ${LEGAL.vat}.`,
              `التواصل: ${CONTACT.email} — ${CONTACT.phoneDisplay}.`,
            ],
          },
          {
            title: 'مسؤول النشر',
            paragraphs: [`مسؤول النشر هو ${LEGAL.publicationDirector}.`],
          },
          {
            title: 'الاستضافة',
            paragraphs: [
              `يُستضاف الموقع لدى ${LEGAL.hostName}، وعنوانه ${LEGAL.hostAddress}. الهاتف: ${LEGAL.hostPhone}.`,
            ],
          },
          {
            title: 'الملكية الفكرية',
            paragraphs: [
              'جميع عناصر الموقع (النصوص والصور والرسوم والشعارات والعلامات والتنسيق) محمية بموجب قانون الملكية الفكرية.',
              'يُحظر أي نسخ أو تمثيل أو تعديل أو استغلال كلي أو جزئي دون إذن كتابي مسبق من الناشر، مع مراعاة الاستثناءات التي يقررها القانون.',
            ],
          },
          {
            title: 'الروابط والمسؤولية',
            paragraphs: [
              'قد يحتوي الموقع على روابط لمواقع خارجية. لا يمارس الناشر أي رقابة على محتواها ويرفض أي مسؤولية عنها.',
              'يسعى الناشر إلى إبقاء معلومات الموقع محدّثة. غير أن الخصائص والتوفر والشروط التجارية تُؤكَّد في العرض المقدّم إلى العميل.',
            ],
          },
          {
            title: 'البيانات الشخصية',
            paragraphs: [
              'تُوصف معالجة البيانات المرسلة عبر نموذج الطلب في سياسة الخصوصية.',
            ],
          },
          {
            title: 'القانون المطبق',
            paragraphs: [
              'يخضع هذا الموقع وهذه المعلومات للقانون المطبق في مقر الناشر، مع مراعاة القواعد الآمرة المتعلقة بالمستهلكين. ويختص القضاء المختص بأي نزاع.',
            ],
          },
        ],
      },
      confidentialite: {
        title: 'سياسة الخصوصية',
        description:
          'كيف تجمع SEALSI البيانات المرسلة عبر نموذج طلب العرض وتستخدمها وتحفظها.',
        updated: '4 نوفمبر 2026',
        sections: [
          {
            title: 'مسؤول المعالجة',
            paragraphs: [
              `مسؤول المعالجة هو ${LEGAL.companyName}، ${LEGAL.legalForm}، ومقره الاجتماعي ${LEGAL.address}.`,
              `لأي سؤال يتعلق ببياناتك: ${CONTACT.email}.`,
            ],
          },
          {
            title: 'البيانات المجمّعة',
            paragraphs: [
              'عند إرسال طلب عرض، نجمع المعلومات التي تدخلها: نوع الطلب، الاسم الكامل، الشركة عند الاقتضاء، الهاتف، المدينة، البريد الإلكتروني عند الاقتضاء، ومحتوى رسالتك.',
              'يُربط عدد الكراتين المختار ومرجع الطلب بهذه المعلومات. لا يُطلب أي دفع أو رقم بطاقة بنكية على هذا الموقع.',
            ],
          },
          {
            title: 'الأغراض والأساس القانوني',
            paragraphs: [
              'تُستخدم البيانات للرد على طلبك وإعداد عرض تجاري وتنظيم التوصيل ومتابعة العلاقة.',
              'تستند هذه المعالجة إلى التدابير السابقة للتعاقد المتخذة بناءً على طلبك، وإلى موافقتك عند الاقتضاء. وقد تُعالج البيانات اللازمة لإدارة الطلب للوفاء بالتزاماتنا القانونية.',
            ],
          },
          {
            title: 'المتلقون',
            paragraphs: [
              'تطّلع على البيانات الأشخاص المكلفون بمعالجة الطلب داخل SEALSI. وقد تُنقل إلى متعهدين تقنيين (الاستضافة، المراسلة، الخدمات اللوجستية) يعملون لحسابنا وفي حدود الضرورة فقط.',
              'لا تُباع بياناتك ولا تُؤجَّر لأطراف ثالثة لأغراض تجارية.',
            ],
          },
          {
            title: 'مدة الحفظ',
            paragraphs: [
              `تُحفظ البيانات المرتبطة بالطلب لمدة ${RETENTION_MONTHS} شهرًا من آخر تواصل، إلا إذا كان هناك التزام قانوني بحفظ أطول أو طلب محو مسبق.`,
              'تُحفظ الوثائق المحاسبية والتجارية للمدة القانونية المطبقة.',
            ],
          },
          {
            title: 'حقوقك',
            paragraphs: [
              'لديك حق الوصول والتصحيح والمحو والتقييد والاعتراض، وعند ما ينص القانون عليه، حق نقل بياناتك. يمكنك أيضًا سحب موافقتك في أي وقت.',
              `لممارسة هذه الحقوق، اكتب إلى ${CONTACT.email} مع توضيح طلبك. ستُقدَّم لك إجابة في المدد التي ينص عليها القانون.`,
              'إذا رأيت، بعد التواصل معنا، أن حقوقك غير محترمة، يمكنك تقديم شكوى إلى السلطة الرقابية المختصة. في فرنسا تتعلق الأمر باللجنة الوطنية للمعلوماتية والحريات (CNIL)، 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07، أو cnil.fr.',
            ],
          },
          {
            title: 'ملفات تعريف الارتباط والتخزين المحلي',
            paragraphs: [
              'لا يستخدم هذا الموقع ملفات تعريف ارتباط إعلانية أو لقياس الجمهور. ولا يُودَع أي متتبّع خارجي دون موافقتك.',
              'يُسجَّل عدد الكراتين في التخزين المحلي لمتصفحك (المفتاح «sealsi-cartons») فقط للحفاظ على اختيارك. يمكنك حذفه في أي وقت بمسح بيانات الموقع من متصفحك.',
            ],
          },
          {
            title: 'الأمان',
            paragraphs: [
              'تُتخذ تدابير تقنية وتنظيمية معقولة لحماية البيانات من الفقد والوصول غير المصرح به والتعديل. وبما أنه لا يوجد نظام يضمن أمانًا مطلقًا، ندعوك إلى عدم إرسال معلومات حساسة عبر النموذج.',
            ],
          },
          {
            title: 'التعديلات',
            paragraphs: [
              'قد تُحدَّث هذه السياسة لمواكبة تطور الموقع أو التشريع. يظهر تاريخ آخر تحديث أعلى هذه الصفحة.',
            ],
          },
        ],
      },
      'conditions-de-vente': {
        title: 'الشروط العامة للبيع',
        description:
          'الإطار التجاري لطلبات العروض وطلبات SEALSI: السعر والتوصيل والدفع والضمانات.',
        updated: '4 نوفمبر 2026',
        sections: [
          {
            title: 'الموضوع ونطاق التطبيق',
            paragraphs: [
              'تنظم هذه الشروط طلبات العروض وبيوع منتجات SEALSI المبرمة مع المحترفين، وعند الاقتضاء مع الأفراد.',
              'كل طلب يعني قبول هذه الشروط. وتُرجَّح الشروط الخاصة الواردة في العرض المقبول على هذه الشروط العامة.',
            ],
          },
          {
            title: 'العرض وتكوين الطلب',
            paragraphs: [
              'الاختيار المنجز على الموقع لا يشكّل طلبًا نهائيًا. بل يتيح إعداد طلب عرض.',
              'يُرسَل إلى مقدّم الطلب عرض يحدد السعر والتوفر وشروط التوصيل، وعند الاقتضاء شروط الدفع. ويُبرَم البيع عند قبول العرض وتأكيده من SEALSI.',
            ],
          },
          {
            title: 'السعر',
            paragraphs: [
              'لا يُعرض أي سعر للعموم على الموقع. الأسعار المطبقة هي أسعار العرض المقبول، بالعملة المذكورة فيه.',
              'ما لم يُذكر خلاف ذلك، تُعرض الأسعار دون ضرائب. وتُحدَّد الضرائب والرسوم وتكاليف التوصيل المطبقة في العرض.',
            ],
          },
          {
            title: 'التوصيل',
            paragraphs: [
              'تُؤكَّد مناطق الخدمة والمدد وتكاليف التوصيل في العرض. وتُقدَّم المدد على سبيل الإرشاد وقد تتوقف على التوفر والناقل.',
              'على العميل التحقق من حالة الطرد عند الاستلام والإبلاغ فورًا عن أي خلل للناقل ولـ SEALSI.',
            ],
          },
          {
            title: 'الدفع',
            paragraphs: [
              'لا يتم أي دفع إلكتروني على هذا الموقع. شروط الدفع هي تلك المذكورة في العرض المقبول.',
              'في حالة تأخر الدفع، قد تُطبَّق العقوبات والتعويضات المنصوص عليها في القانون وفي العرض.',
            ],
          },
          {
            title: 'حق التراجع',
            paragraphs: [
              'عندما يكون العميل مستهلكًا، يستفيد من حق التراجع المنصوص عليه في المواد L. 221-18 وما يليها من قانون الاستهلاك، وفق الشروط والمدد القانونية.',
              'تُذكَّر في العرض الشروط العملية للإرجاع والاستثناءات المطبقة، خاصة عندما يكون المنتج مفتوحًا أو مستعملًا. ولا ينطبق هذا الحق على الطلبات المبرمة في إطار نشاط مهني.',
            ],
          },
          {
            title: 'الضمانات',
            paragraphs: [
              'تستفيد المنتجات من الضمانات القانونية للمطابقة والعيوب الخفية وفق الشروط التي ينص عليها القانون.',
              'تظهر نصائح الاستخدام والجرعة والحفظ على العبوة. ويُدعى العميل إلى احترامها.',
            ],
          },
          {
            title: 'الشكاوى والنزاعات',
            paragraphs: [
              `يمكن إرسال أي شكوى إلى ${CONTACT.email} أو إلى ${CONTACT.phoneDisplay}، مع ذكر مرجع الطلب أو العرض.`,
              `يمكن للعميل المستهلك اللجوء مجانًا إلى وسيط استهلاكي: ${LEGAL.mediator}.`,
              'وفي حال عدم التوصل إلى حل ودي، يُحال النزاع إلى المحاكم المختصة وفق القواعد القانونية المطبقة.',
            ],
          },
          {
            title: 'القانون المطبق',
            paragraphs: [
              'تخضع هذه الشروط للقانون المطبق في مقر الناشر. وتبقى الأحكام الآمرة التي تحمي المستهلكين مطبقة عندما يكون العميل مستهلكًا.',
            ],
          },
        ],
      },
    },
  },
}

export const COPY: Record<Lang, Copy> = { fr, ar }
