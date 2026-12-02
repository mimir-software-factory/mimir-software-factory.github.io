export type Locale = 'en' | 'pt' | 'es'

export type RouteKey =
  | 'home'
  | 'services'
  | 'audit'
  | 'dataPlatforms'
  | 'aiMl'
  | 'agenticAi'
  | 'product'
  | 'about'
  | 'lab'
  | 'insights'
  | 'resources'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'thankYou'
  | 'articlePilots'
  | 'articleLakehouse'
  | 'articleContracts'
  | 'caseStudies'
  | 'caseStudyLender'

export interface LocaleConfig {
  label: string
  short: string
  htmlLang: string
  ogLocale: string
  dateLocale: string
}

export interface Faq {
  question: string
  answer: string
}

export type SurveyOutcomeKey =
  | 'audit'
  | 'dataPlatforms'
  | 'aiMl'
  | 'agenticAi'
  | 'product'

export interface SurveyChoice {
  id: string
  label: string
}

export interface SurveyQuestion {
  id: string
  question: string
  choices: SurveyChoice[]
}

export interface SurveyResultContent {
  headline: string
  reason: string
  bullets: string[]
  meta: string
  cta: string
}

export interface SurveyEmailContent {
  question: string
  nameInputLabel: string
  namePlaceholder: string
  nameRequiredLabel: string
  inputLabel: string
  placeholder: string
  sendLabel: string
  skipLabel: string
  invalidLabel: string
  pendingLabel: string
  doneMessage: string
  errorMessage: string
  skippedMessage: string
  privacyNote: string
  privacyLinkLabel: string
}

export interface SurveyContent {
  eyebrow: string
  title: string
  intro: string
  notes: string[]
  advisorName: string
  statusLabel: string
  transcriptLabel: string
  greeting: string
  startLabel: string
  questionLabel: string
  questionOfLabel: string
  typingLabel: string
  botLabel: string
  userLabel: string
  resultIntro: string
  resultEyebrow: string
  discussLabel: string
  exploreAllLabel: string
  restartLabel: string
  questions: SurveyQuestion[]
  results: Record<SurveyOutcomeKey, SurveyResultContent>
  email: SurveyEmailContent
}

export interface ServiceCardContent {
  key: 'audit' | 'dataPlatforms' | 'aiMl' | 'agenticAi'
  number: string
  title: string
  outcome: string
  description: string
  deliverables: string[]
}

export interface StepContent {
  number: string
  title: string
  body: string
}

export interface DeliverableContent {
  title: string
  body: string
}

export interface ServiceDetailContent {
  eyebrow: string
  title: string
  intro: string
  forWhoTitle: string
  forWho: string[]
  problemTitle: string
  problem: string
  deliverablesTitle: string
  deliverables: DeliverableContent[]
  processTitle: string
  process: StepContent[]
  outcomesTitle: string
  outcomes: string[]
  faqTitle: string
  faqs: Faq[]
  ctaTitle: string
  ctaBody: string
}

export interface ArticleSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface ArticleContent {
  slug: string
  title: string
  excerpt: string
  date: string
  readingTime: string
  category: string
  intro: string
  sections: ArticleSection[]
  takeaway: string
}

export interface CaseStudyContent {
  slug: string
  title: string
  excerpt: string
  date: string
  readingTime: string
  category: string
  clientLine: string
  industry: string
  region: string
  scope: string
  platform: string
  intro: string
  sections: ArticleSection[]
  stack: string[]
  architectureTitle: string
  architectureIntro: string
  architectureCaption: string
  takeaway: string
  confidentiality: string
}

export interface CaseStudiesContent {
  eyebrow: string
  title: string
  intro: string
  note: string
  readCaseStudy: string
  backLabel: string
  factLabels: {
    client: string
    industry: string
    region: string
    scope: string
    platform: string
  }
  items: CaseStudyContent[]
  ctaTitle: string
  ctaBody: string
}

export interface LegalSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface LegalDoc {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}

export interface ResourceItem {
  slug: string
  title: string
  description: string
  includes: string[]
  format: string
}

export interface ProductPillar {
  title: string
  body: string
}

export interface ProductLane {
  id: string
  short: string
  name: string
  tagline: string
  detail: string
  badge?: string
  stack: { label: string; icon: string }[]
}

export interface ProductOffer {
  id: string
  name: string
  outcome: string
  description: string
  includes: string[]
}

export interface ProductContent {
  eyebrow: string
  title: string
  intro: string
  note: string
  chips: string[]
  problemTitle: string
  problemIntro: string
  problemItems: string[]
  pillarsTitle: string
  pillarsIntro: string
  pillars: ProductPillar[]
  promiseTitle: string
  promiseStatement: string
  promiseBody: string
  promisePoints: string[]
  visionTitle: string
  visionIntro: string
  visionPhases: { phase: string; badge: string; title: string; body: string }[]
  visionNote: string
  architectureTitle: string
  architectureIntro: string
  architectureCaption: string
  chartTitle: string
  chartIntro: string
  chartCaption: string
  chartNote: string
  howTitle: string
  howIntro: string
  howSteps: StepContent[]
  lanesTitle: string
  lanesIntro: string
  lanes: ProductLane[]
  solutionTitle: string
  solutionIntro: string
  solutionLayers: { icon: string; title: string; body: string; includes: string[] }[]
  operationsLabel: string
  operations: string[]
  solutionNote: string
  repoTitle: string
  repoIntro: string
  repoLayers: { number: string; icon: string; title: string; body: string; includes: string[] }[]
  repoPipelineLabel: string
  repoPipeline: { number: string; title: string; body: string }[]
  repoNote: string
  offersTitle: string
  offersIntro: string
  offers: ProductOffer[]
  offersNote: string
  notThisTitle: string
  notThis: string[]
  faqTitle: string
  faqs: Faq[]
  ctaTitle: string
  ctaBody: string
  crossLink: string
  seo: SeoEntry
}

export interface SeoEntry {
  title: string
  description: string
}

export interface SiteContent {
  locale: Locale
  brand: {
    name: string
    descriptor: string
    tagline: string
  }
  nav: {
    services: string
    product: string
    about: string
    lab: string
    insights: string
    caseStudies: string
    resources: string
    contact: string
    cta: string
    menu: string
    close: string
    language: string
    home: string
    primaryLabel: string
    footerLabel: string
  }
  common: {
    skipToContent: string
    startConversation: string
    exploreAudit: string
    seeServices: string
    readMore: string
    readAll: string
    backToInsights: string
    talkToFounder: string
    viewLab: string
    emailUs: string
    basedIn: string
    responseTime: string
    learnMore: string
    takeaway: string
    download: string
    browseResources: string
    locations: string
  }
  footer: {
    blurb: string
    explore: string
    services: string
    company: string
    legal: string
    contact: string
    location: string
    rights: string
    privacy: string
    terms: string
    linkedin: string
    instagram: string
    github: string
  }
  home: {
    hero: {
      eyebrow: string
      title: string
      intro: string
      note: string
      ticker: string[]
      stackLabel: string
    }
    proof: string[]
    diagram: {
      caption: string
      nodes: string[]
    }
    survey: SurveyContent
    gap: {
      eyebrow: string
      title: string
      intro: string
      items: StepContent[]
    }
    audit: {
      eyebrow: string
      title: string
      intro: string
      duration: string
      deliverablesTitle: string
      deliverables: string[]
      cta: string
      note: string
    }
    services: {
      eyebrow: string
      title: string
      intro: string
      items: ServiceCardContent[]
    }
    founder: {
      eyebrow: string
      title: string
      quote: string
      body: string
      name: string
      role: string
      credentials: string[]
      languages: string
      cta: string
    }
    approach: {
      eyebrow: string
      title: string
      intro: string
      steps: StepContent[]
    }
    lab: {
      eyebrow: string
      title: string
      intro: string
      items: { title: string; body: string; tag: string }[]
      cta: string
    }
    insights: {
      eyebrow: string
      title: string
      intro: string
    }
    caseStudy: {
      eyebrow: string
      title: string
      intro: string
      meta: string
      stackLabel: string
      stack: string[]
      cta: string
    }
    faq: {
      eyebrow: string
      title: string
      items: Faq[]
    }
    cta: {
      title: string
      body: string
      primary: string
      secondary: string
    }
  }
  services: {
    hub: {
      eyebrow: string
      title: string
      intro: string
      items: ServiceCardContent[]
      processTitle: string
      processIntro: string
      process: StepContent[]
      faqTitle: string
      faqs: Faq[]
      ctaTitle: string
      ctaBody: string
    }
    audit: ServiceDetailContent
    dataPlatforms: ServiceDetailContent
    aiMl: ServiceDetailContent
    agenticAi: ServiceDetailContent
  }
  about: {
    eyebrow: string
    title: string
    intro: string
    storyTitle: string
    story: string[]
    valuesTitle: string
    values: { title: string; body: string }[]
    guaranteesTitle: string
    guarantees: string[]
    founderTitle: string
    founderName: string
    founderRole: string
    founderBody: string
    credentialsTitle: string
    credentials: string[]
    languagesTitle: string
    languagesBody: string
    ctaTitle: string
    ctaBody: string
  }
  lab: {
    eyebrow: string
    title: string
    intro: string
    architecturesTitle: string
    problemLabel: string
    approachLabel: string
    resultLabel: string
    architectures: {
      title: string
      tag: string
      problem: string
      approach: string
      result: string
    }[]
    sampleTitle: string
    sampleBody: string
    sampleItems: string[]
    note: string
    ctaTitle: string
    ctaBody: string
  }
  insights: {
    eyebrow: string
    title: string
    intro: string
    articles: ArticleContent[]
    ctaTitle: string
    ctaBody: string
  }
  resources: {
    eyebrow: string
    title: string
    intro: string
    items: ResourceItem[]
    note: string
    ctaTitle: string
    ctaBody: string
  }
  caseStudies: CaseStudiesContent
  product?: ProductContent
  contact: {
    eyebrow: string
    title: string
    intro: string
    formTitle: string
    form: {
      name: string
      email: string
      company: string
      country: string
      message: string
      messagePlaceholder: string
      consent: string
      consentLink: string
      submit: string
      submitting: string
      required: string
      invalidEmail: string
      shortMessage: string
      serverError: string
      emailFallback: string
      privacyNote: string
    }
    infoTitle: string
    emailLabel: string
    locationLabel: string
    responseLabel: string
    responseValue: string
    bookingTitle: string
    bookingBody: string
    bookingCta: string
    nextTitle: string
    nextSteps: StepContent[]
  }
  thankYou: {
    eyebrow: string
    title: string
    body: string
    nextTitle: string
    nextSteps: string[]
  }
  notFound: {
    title: string
    body: string
  }
  legal: {
    privacy: LegalDoc
    terms: LegalDoc
  }
  seo: {
    home: SeoEntry
    services: SeoEntry
    audit: SeoEntry
    dataPlatforms: SeoEntry
    aiMl: SeoEntry
    agenticAi: SeoEntry
    about: SeoEntry
    lab: SeoEntry
    insights: SeoEntry
    resources: SeoEntry
    caseStudies: SeoEntry
    product?: SeoEntry
    contact: SeoEntry
    privacy: SeoEntry
    terms: SeoEntry
  }
}
