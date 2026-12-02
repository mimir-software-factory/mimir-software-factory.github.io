import type { SiteContent } from '../types'
import { articleSlugs, caseStudySlugs } from '../routes'

export const en: SiteContent = {
  locale: 'en',
  brand: {
    name: 'Mímir Software Factory',
    descriptor: 'Data & AI engineering',
    tagline: 'Data & AI, built for production.',
  },
  nav: {
    services: 'Services',
    product: 'Product',
    about: 'About',
    lab: 'Lab',
    insights: 'Insights',
    caseStudies: 'Case studies',
    resources: 'Resources',
    contact: 'Contact',
    cta: 'Start a conversation',
    menu: 'Open menu',
    close: 'Close menu',
    language: 'Language',
    home: 'Home',
    primaryLabel: 'Primary navigation',
    footerLabel: 'Footer navigation',
  },
  common: {
    skipToContent: 'Skip to content',
    startConversation: 'Start a conversation',
    exploreAudit: 'Explore the audit',
    seeServices: 'See services',
    readMore: 'Read article',
    readAll: 'Read all articles',
    backToInsights: 'Back to insights',
    talkToFounder: 'More about us',
    viewLab: 'See the lab',
    emailUs: 'Email us',
    basedIn: 'Sydney, Australia · Brazil (remote)',
    responseTime: 'We reply within one business day.',
    learnMore: 'Learn more',
    takeaway: 'Takeaway',
    download: 'Download',
    browseResources: 'Browse resources',
    locations: 'Sydney · Brazil · Latin America',
  },
  footer: {
    blurb:
      'A Sydney-based data and AI engineering practice. We build the platforms, pipelines and models that make AI work outside the demo.',
    explore: 'Explore',
    services: 'Services',
    company: 'Company',
    legal: 'Legal',
    contact: 'Contact',
    location: 'Sydney, Australia · Brazil (remote)',
    rights: 'All rights reserved.',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    linkedin: 'LinkedIn',
    instagram: 'Instagram',
    github: 'GitHub',
  },
  home: {
    hero: {
      eyebrow: 'Data & AI engineering · Sydney & Latin America',
      title: 'AI that makes it to production.',
      intro:
        'Mímir Software Factory designs and builds the data platforms, pipelines and models that turn AI pilots into reliable business systems for growing companies in Australia and Latin America.',
      note: 'Senior engineering · 9+ years · AWS, Azure & GCP',
    ticker: [
      'plan: 14 resources · estimate ok',
      'policy: 15/15 rules pass',
      'apply: 22/22 steps green',
      'handover: runbook ready',
    ],
    stackLabel: 'Components across the lanes',
    },
    proof: [
      'Data Engineering',
      'Platform Engineering',
      'Machine Learning',
      'Agentic AI',
    ],
    diagram: {
      caption: 'A production path, not a demo.',
      nodes: ['Sources', 'Ingestion', 'Lakehouse', 'Models', 'Production', 'Monitoring'],
    },
    survey: {
      eyebrow: 'Guided survey',
      title: 'Not sure where to start?',
      intro:
        'Answer four questions and the advisor suggests the engagement that fits your situation, with the reasoning behind it. The whole conversation runs right here on the page.',
      notes: [
        'Four multiple-choice questions, about a minute',
        'Nothing required to start; email is optional at the end',
        'You finish with a specific starting point and why',
      ],
      advisorName: 'Mímir advisor',
      statusLabel: 'Online now',
      transcriptLabel: 'Advisor conversation',
      greeting:
        "Hi. I'm the Mímir advisor. Four questions, about a minute, and I'll suggest the right place for you to start. Ready?",
      startLabel: 'Start the survey',
      questionLabel: 'Question',
      questionOfLabel: 'of',
      typingLabel: 'The advisor is typing',
      botLabel: 'Mímir advisor',
      userLabel: 'You',
      resultIntro: 'Thanks. Based on your answers, here is where I would start.',
      resultEyebrow: 'Your starting point',
      discussLabel: 'Talk to our team',
      exploreAllLabel: 'Explore all services',
      restartLabel: 'Start over',
      questions: [
        {
          id: 'stage',
          question: 'First, where are you today with data and AI?',
          choices: [
            { id: 'exploring', label: 'Exploring. Nothing in production yet.' },
            { id: 'useCase', label: 'We have a use case in mind, nothing built.' },
            { id: 'fragile', label: 'Something is built, but it is fragile.' },
            { id: 'lost', label: 'Honestly, not sure. That is why I am here.' },
          ],
        },
        {
          id: 'data',
          question: 'How solid is your data today?',
          choices: [
            { id: 'scattered', label: 'Scattered across tools and spreadsheets.' },
            { id: 'breaking', label: 'Some pipelines exist, but they break.' },
            { id: 'solid', label: 'A governed platform we trust.' },
            { id: 'unknown', label: 'We genuinely do not know.' },
          ],
        },
        {
          id: 'goal',
          question: 'What outcome would make this a win?',
          choices: [
            { id: 'roadmap', label: 'A clear, costed roadmap before we invest.' },
            { id: 'foundation', label: 'A foundation analytics and AI can rely on.' },
            { id: 'model', label: 'One high-value model in production.' },
            { id: 'agent', label: 'An agent running a real operation.' },
          ],
        },
        {
          id: 'path',
          question: 'Last one. How do you want to get there?',
          choices: [
            { id: 'packaged', label: 'A fixed, productized package.' },
            { id: 'custom', label: 'A custom build for our stack and team.' },
            { id: 'advise', label: 'Advise us first, then decide.' },
          ],
        },
      ],
      results: {
        audit: {
          headline: 'Your best starting point: the AI & Data Audit',
          reason:
            'You want clarity before committing budget, and the state of your data is still the open question. The audit scores your opportunities, exposes the data gaps and leaves you with a costed roadmap you can act on or park.',
          bullets: [
            'Use cases scored by value, feasibility and risk',
            'A data readiness review with priorities',
            'A delivery roadmap with phases and decision points',
          ],
          meta: '2 weeks · fixed scope · written readout',
          cta: 'See the AI & Data Audit',
        },
        dataPlatforms: {
          headline: 'Your best starting point: a Data Platforms build',
          reason:
            'The ambition is clear, but the foundation is what keeps breaking. A fixed-scope platform build gives you a pragmatic lakehouse or warehouse, reliable pipelines and ownership your team can live with after handover.',
          bullets: [
            'Architecture decisions written down',
            'Ingestion and transformation pipelines',
            'Quality checks and observability from day one',
          ],
          meta: 'Fixed scope · designed for handover',
          cta: 'See Data Platforms',
        },
        aiMl: {
          headline: 'Your best starting point: an AI/ML build sprint',
          reason:
            'You have a use case and data you can trust, which is exactly what a focused build needs. One high-value model taken to production with evaluation, monitoring and a runbook your team owns.',
          bullets: [
            'An evaluation set agreed before building',
            'A model or LLM pipeline, deployed',
            'Monitoring and a runbook for handover',
          ],
          meta: 'One model · production, not a demo',
          cta: 'See AI/ML Engineering',
        },
        agenticAi: {
          headline: 'Your best starting point: an Agentic AI engagement',
          reason:
            'The operation you want to automate is the right first target for an agent. A fixed-scope engagement ships one agent with scoped tools, guardrails and an operating model your team can run.',
          bullets: [
            'Use case and risk framing first',
            'An agent with scoped tools and guardrails',
            'Evaluation and a runbook for operations',
          ],
          meta: 'One agent · designed to be operated',
          cta: 'See Agentic AI',
        },
        product: {
          headline: 'Your best starting point: the data-foundation product',
          reason:
            'You prefer a fixed, productized package over a custom build, and the priority is a foundation analytics and AI can rely on. data-foundation delivers that governed lakehouse in your own accounts, configured by one file per environment.',
          bullets: [
            'A governed lakehouse in your accounts',
            'Pipelines and governance across every layer',
            'Cost known before every change',
          ],
          meta: 'Productized · fixed scope · in your accounts',
          cta: 'See data-foundation',
        },
      },
      email: {
        question:
          'One last thing. Would you like this recommendation by email? Leave your name and address and we will send it over and follow up from there.',
        nameInputLabel: 'Your name',
        namePlaceholder: 'Your name',
        nameRequiredLabel: 'Please tell us your name.',
        inputLabel: 'Your email',
        placeholder: 'you@company.com',
        sendLabel: 'Send',
        skipLabel: 'No thanks',
        invalidLabel: 'That does not look like a valid email address.',
        pendingLabel: 'Sending',
        doneMessage:
          'Done, thank you. Your recommendation is on its way to our team and we will be in touch from there.',
        errorMessage:
          'That did not go through. Please try again, or talk to our team directly.',
        skippedMessage:
          'No problem. The recommendation above is yours to keep, and you can start over at any time.',
        privacyNote:
          'Your name and email are only used to follow up on this recommendation.',
        privacyLinkLabel: 'Privacy policy',
      },
    },
    gap: {
      eyebrow: 'The gap',
      title: 'Most AI projects stall between the demo and production.',
      intro:
        'The model is rarely the problem. The data foundation, the handover and the operating model usually are.',
      items: [
        {
          number: '01',
          title: 'Pilots without a path to production',
          body: 'A promising notebook becomes a stalled initiative because no one owns the pipelines, evaluation, deployment or monitoring.',
        },
        {
          number: '02',
          title: 'Data foundations that cannot carry the load',
          body: 'Fragmented sources, manual extracts and unclear ownership make every model harder to build and harder to trust.',
        },
        {
          number: '03',
          title: 'Handovers that lose the context',
          body: 'Agencies leave, contractors rotate, and the team inherits a system nobody can operate or explain.',
        },
      ],
    },
    audit: {
      eyebrow: 'Start here',
      title: 'A two-week AI & Data Audit.',
      intro:
        'A fixed-scope engagement to find the use cases worth building, expose the data gaps and leave you with a costed roadmap you can act on.',
      duration: '2 weeks · fixed scope',
      deliverablesTitle: 'What you get',
      deliverables: [
        'Opportunity map: use cases scored by value, feasibility and risk',
        'Data readiness review: gaps, ownership and remediation priorities',
        'Reference architecture: a pragmatic target for your stack and team',
        'Delivery roadmap: phases, dependencies and decision points',
        'Executive readout: a clear recommendation, not a slide dump',
      ],
      cta: 'Discuss an audit',
      note: 'Every engagement is scoped and quoted individually. You receive a written proposal after a 20-minute call.',
    },
    services: {
      eyebrow: 'Services',
      title: 'From data ambition to a working system.',
      intro:
        'Start with an audit, build the foundation, take one model to production or put an agent to work. Each engagement is fixed-scope and designed to leave your team with something it can operate.',
      items: [
        {
          key: 'audit',
          number: '01',
          title: 'AI & Data Audit',
          outcome: 'Find the use cases worth building.',
          description:
            'A two-week, fixed-scope audit that scores opportunities, exposes data gaps and produces a costed roadmap.',
          deliverables: ['Opportunity map', 'Data readiness review', 'Target architecture', 'Delivery roadmap'],
        },
        {
          key: 'dataPlatforms',
          number: '02',
          title: 'Data Platforms',
          outcome: 'Build the foundation analytics and AI depend on.',
          description:
            'A pragmatic lakehouse or warehouse, reliable pipelines and clear ownership, designed for the team that has to run it.',
          deliverables: ['Architecture decisions', 'Ingestion & transformation', 'Quality & observability', 'Handover'],
        },
        {
          key: 'aiMl',
          number: '03',
          title: 'AI/ML Engineering',
          outcome: 'Take one high-value model to production.',
          description:
            'A focused build sprint with evaluation, deployment, monitoring and a runbook your team can own.',
          deliverables: ['Evaluation set', 'Model or LLM pipeline', 'Deployment & monitoring', 'Runbook'],
        },
        {
          key: 'agenticAi',
          number: '04',
          title: 'Agentic AI',
          outcome: 'Put agents to work on real operations.',
          description:
            'Design and ship one AI agent with scoped tools, guardrails, evaluation and an operating model your team can run.',
          deliverables: ['Use case & risk framing', 'Agent architecture', 'Guardrails & evaluation', 'Runbook'],
        },
      ],
    },
    founder: {
      eyebrow: 'Who you work with',
      title: 'Senior hands, direct access.',
      quote:
        'You do not need another layer of account managers. You need someone who has built and operated the system.',
      body: 'Mímir is a senior data and AI engineering practice led by Leandro Alves, an engineer with 9+ years designing cloud data platforms, real-time pipelines and production ML systems across finance, retail and industrial teams. You work directly with the engineer building your platform, from first call to handover.',
      name: 'Leandro Alves',
      role: 'Founder & principal consultant',
      credentials: [
        '9+ years in data engineering, analytics and ML',
        'Multi-cloud: AWS, Azure and GCP',
        'Finance, retail and industrial systems',
        'Based in Sydney, working across Australia and Latin America',
      ],
      languages: 'We work in English, Portuguese and Spanish.',
      cta: 'Read the full story',
    },
    approach: {
      eyebrow: 'How we work',
      title: 'Small, senior and accountable.',
      intro: 'A simple operating model designed to reduce risk and leave your team stronger.',
      steps: [
        {
          number: '01',
          title: 'Diagnose',
          body: 'We map the problem, the data and the constraints before proposing a build.',
        },
        {
          number: '02',
          title: 'Design',
          body: 'We agree on the smallest system that can prove value, with explicit trade-offs.',
        },
        {
          number: '03',
          title: 'Build',
          body: 'We deliver in short cycles with working software, weekly demos and written decisions.',
        },
        {
          number: '04',
          title: 'Operate',
          body: 'We document, monitor and hand over. You own the code, infrastructure and knowledge.',
        },
      ],
    },
    lab: {
      eyebrow: 'Lab',
      title: 'Reference work, not stock claims.',
      intro:
        'We publish the architectures and engineering patterns we use, so you can judge the thinking before you hire us.',
      items: [
        {
          title: 'Mid-market lakehouse on AWS',
          body: 'S3 and Iceberg, dbt transformations, Athena for exploration, Redshift for serving, orchestration and cost controls.',
          tag: 'Reference architecture',
        },
        {
          title: 'LLM evaluation harness',
          body: 'A repeatable way to test retrieval, prompts and model changes against a business-specific evaluation set before shipping.',
          tag: 'Engineering pattern',
        },
      ],
      cta: 'See the lab',
    },
    insights: {
      eyebrow: 'Insights',
      title: 'Practical notes from production work.',
      intro:
        'Short, specific writing on data platforms, AI delivery and the decisions that determine whether a system survives contact with reality.',
    },
    caseStudy: {
      eyebrow: 'Delivered work',
      title: 'From four silos to one governed lakehouse.',
      intro:
        'Four lending systems across two countries, no data team and no shared numbers. We delivered one governed platform as code, with a read-only AI assistant on governed metrics, in the client AWS account.',
      meta: 'Financial services · Australia and the US · AWS-native lane',
      stackLabel: 'Stack',
      stack: [
        'AWS Redshift',
        'dbt',
        'Terraform',
        'GitHub Actions',
        'Semantic layer',
        'MCP assistant',
      ],
      cta: 'Read the case study',
    },
    faq: {
      eyebrow: 'Questions',
      title: 'The things buyers usually ask.',
      items: [
        {
          question: 'What does a typical engagement look like?',
          answer:
            'Most start with the two-week AI & Data Audit. If the case is strong, we move into a fixed-scope build sprint. We also support teams on an ongoing MLOps or fractional data lead basis.',
        },
        {
          question: 'How much does it cost?',
          answer:
            'Every engagement is scoped individually. After a 20-minute call, you receive a written proposal with deliverables, timeline and a fixed fee. No surprises.',
        },
        {
          question: 'Do you work with our existing team and vendors?',
          answer:
            'Yes. We work alongside internal engineers, analytics teams and existing cloud or BI vendors. We document decisions and avoid lock-in.',
        },
        {
          question: 'How do you handle data security and IP?',
          answer:
            'We agree on access, environments and data handling before work starts. You own the code, infrastructure and documentation we produce. We can work inside your cloud account and under your security policies.',
        },
        {
          question: 'We are not sure we have the data for AI. Is that a problem?',
          answer:
            'That is often the real finding. The audit is designed to expose data gaps early, so you can fix the foundation before spending on models.',
        },
        {
          question: 'Do you work remotely?',
          answer:
            'Yes. We work with clients in Australia and Latin America, with async communication and scheduled overlap. Sydney is our base.',
        },
      ],
    },
    cta: {
      title: 'Bring us the problem, not a polished brief.',
      body: 'A 20-minute conversation is enough to tell whether there is a fit. If there is not, we will say so.',
      primary: 'Start a conversation',
      secondary: 'Read about the audit',
    },
  },
  services: {
    hub: {
      eyebrow: 'Services',
      title: 'Four ways to move from data ambition to a working system.',
      intro:
        'Start with an audit, build the foundation, take one model to production or put an agent to work. Each engagement is fixed-scope and designed to leave your team with something it can operate.',
      items: [
        {
          key: 'audit',
          number: '01',
          title: 'AI & Data Audit',
          outcome: 'Find the use cases worth building.',
          description:
            'A two-week, fixed-scope audit that scores opportunities, exposes data gaps and produces a costed roadmap.',
          deliverables: ['Opportunity map', 'Data readiness review', 'Target architecture', 'Delivery roadmap'],
        },
        {
          key: 'dataPlatforms',
          number: '02',
          title: 'Data Platforms',
          outcome: 'Build the foundation analytics and AI depend on.',
          description:
            'A pragmatic lakehouse or warehouse, reliable pipelines and clear ownership, designed for the team that has to run it.',
          deliverables: ['Architecture decisions', 'Ingestion & transformation', 'Quality & observability', 'Handover'],
        },
        {
          key: 'aiMl',
          number: '03',
          title: 'AI/ML Engineering',
          outcome: 'Take one high-value model to production.',
          description:
            'A focused build sprint with evaluation, deployment, monitoring and a runbook your team can own.',
          deliverables: ['Evaluation set', 'Model or LLM pipeline', 'Deployment & monitoring', 'Runbook'],
        },
        {
          key: 'agenticAi',
          number: '04',
          title: 'Agentic AI',
          outcome: 'Put agents to work on real operations.',
          description:
            'One agent in production with scoped tools, guardrails, evaluation and a runbook your team can own.',
          deliverables: ['Use case & risk framing', 'Agent architecture', 'Guardrails & evaluation', 'Runbook'],
        },
      ],
      processTitle: 'How scoping works',
      processIntro: 'Every engagement is scoped individually. A short conversation is enough to define the work properly.',
      process: [
        {
          number: '01',
          title: '20-minute call',
          body: 'We discuss the problem, constraints, timeline and who needs to be involved.',
        },
        {
          number: '02',
          title: 'Written proposal',
          body: 'Within two business days you receive scope, deliverables, timeline and a fixed fee.',
        },
        {
          number: '03',
          title: 'Fixed-fee SOW',
          body: 'We agree on success criteria, access and a start date. No hourly surprises.',
        },
      ],
      faqTitle: 'Common questions',
      faqs: [
        {
          question: 'Do you offer staff augmentation?',
          answer:
            'Not as a default. We prefer fixed-scope outcomes. For ongoing work, we offer a monthly MLOps or fractional data lead arrangement.',
        },
        {
          question: 'Can you start with a small piece of work?',
          answer:
            'Yes. The audit is designed as a low-risk first step. It produces a roadmap you can act on with us or with another team.',
        },
        {
          question: 'Which industries do you know best?',
          answer:
            'Finance, retail and industrial operations, with additional experience in consulting and technology teams. The engineering patterns transfer; the domain context is part of the diagnosis.',
        },
      ],
      ctaTitle: 'Not sure which engagement fits?',
      ctaBody: 'Tell us what you are trying to solve. We will recommend the smallest useful next step.',
    },
    audit: {
      eyebrow: 'AI & Data Audit',
      title: 'Find the use cases worth building.',
      intro:
        'A two-week, fixed-scope audit for teams that need a clear answer on where AI and data can create value, and what it will take to get there.',
      forWhoTitle: 'Who it is for',
      forWho: [
        'Leadership teams evaluating an AI investment',
        'Data teams with fragmented sources and unclear priorities',
        'Companies that have run a pilot and need a path to production',
      ],
      problemTitle: 'The problem',
      problem:
        'AI proposals often start with a technology looking for a problem. The audit starts with the business outcome, then tests whether the data, operating model and economics support it.',
      deliverablesTitle: 'Deliverables',
      deliverables: [
        {
          title: 'Opportunity map',
          body: 'Use cases scored by business value, data readiness, effort and risk.',
        },
        {
          title: 'Data readiness review',
          body: 'Source inventory, quality gaps, ownership and remediation priorities.',
        },
        {
          title: 'Target architecture',
          body: 'A pragmatic reference architecture that fits your stack, team and constraints.',
        },
        {
          title: 'Delivery roadmap',
          body: 'A phased plan with dependencies, decision points and a recommended first build.',
        },
        {
          title: 'Executive readout',
          body: 'A clear recommendation and the trade-offs behind it.',
        },
      ],
      processTitle: 'How the two weeks run',
      process: [
        {
          number: '01',
          title: 'Frame',
          body: 'Interviews with business and technical stakeholders. Success criteria, constraints and decision timeline.',
        },
        {
          number: '02',
          title: 'Inspect',
          body: 'Data, systems, access and existing initiatives. We look for evidence, not opinions.',
        },
        {
          number: '03',
          title: 'Score',
          body: 'Use cases assessed against value, feasibility, risk and time to evidence.',
        },
        {
          number: '04',
          title: 'Recommend',
          body: 'A written roadmap and executive readout. You leave with a decision, not a deck.',
        },
      ],
      outcomesTitle: 'What changes',
      outcomes: [
        'A ranked shortlist of use cases',
        'A realistic view of data readiness',
        'A target architecture and first build',
        'A roadmap your team can own',
      ],
      faqTitle: 'Questions about the audit',
      faqs: [
        {
          question: 'Is this a technical audit or a business audit?',
          answer:
            'Both. We assess business value and technical feasibility together, because either one alone produces bad decisions.',
        },
        {
          question: 'Do we need clean data first?',
          answer:
            'No. We expect gaps. The audit tells you which gaps matter and which can wait.',
        },
        {
          question: 'What do you need from us?',
          answer:
            'A sponsor, access to the people who know the data and systems, and a few hours of stakeholder time across two weeks.',
        },
        {
          question: 'What happens after the audit?',
          answer:
            'You can act on the roadmap with your team, with us, or with another vendor. If we build it together, the audit fee is credited toward the implementation.',
        },
      ],
      ctaTitle: 'Start with a clear decision.',
      ctaBody: 'A 20-minute call is enough to tell whether an audit is the right next step.',
    },
    dataPlatforms: {
      eyebrow: 'Data Platforms',
      title: 'Build the foundation analytics and AI depend on.',
      intro:
        'Design and deliver a pragmatic data platform, whether lakehouse or warehouse, batch or streaming, that your team can run, afford and extend.',
      forWhoTitle: 'Who it is for',
      forWho: [
        'Companies outgrowing spreadsheets and manual extracts',
        'Teams with fragmented warehouses, lakes and BI tools',
        'Organisations preparing for AI but blocked by data quality and access',
      ],
      problemTitle: 'The problem',
      problem:
        'A platform is not a tool purchase. It is a set of decisions about ownership, modelling, ingestion, quality, cost and access. Get those wrong and every downstream project pays for it.',
      deliverablesTitle: 'Deliverables',
      deliverables: [
        {
          title: 'Architecture and decision record',
          body: 'A target design with the trade-offs written down, not implied.',
        },
        {
          title: 'Ingestion and transformation',
          body: 'Pipelines for the sources that matter, with schemas, tests and clear ownership.',
        },
        {
          title: 'Data modelling and quality',
          body: 'A model your analysts can trust, with checks that fail loudly.',
        },
        {
          title: 'Orchestration and observability',
          body: 'Schedules, retries, alerts and the small operational details that decide whether a platform survives.',
        },
        {
          title: 'Documentation and handover',
          body: 'Runbooks, diagrams and a walkthrough with the team that will operate it.',
        },
      ],
      processTitle: 'How we build it',
      process: [
        {
          number: '01',
          title: 'Diagnose',
          body: 'Inventory sources, consumers, current pain and the decisions that are already constrained.',
        },
        {
          number: '02',
          title: 'Design',
          body: 'Choose the smallest architecture that meets the next 12 months, not the next five years.',
        },
        {
          number: '03',
          title: 'Build',
          body: 'Deliver in vertical slices with working data, tests and weekly demos.',
        },
        {
          number: '04',
          title: 'Hand over',
          body: 'Document, monitor and train the team. The platform should not depend on us.',
        },
      ],
      outcomesTitle: 'What changes',
      outcomes: [
        'A platform your team can operate',
        'Fewer manual extracts and silent failures',
        'Clear ownership and quality checks',
        'A cost model you can defend',
      ],
      faqTitle: 'Questions about platforms',
      faqs: [
        {
          question: 'Which cloud do you work with?',
          answer:
            'AWS, Azure and GCP. We choose based on your existing investments, team and constraints, not a partnership.',
        },
        {
          question: 'Can you work with our current stack?',
          answer:
            'Yes. We prefer to improve what you have before adding tools. Replacing everything is rarely the cheapest path.',
        },
        {
          question: 'Do you build dashboards?',
          answer:
            'We build the models and, when needed, the semantic layer and dashboards. We are not a dashboard factory; the goal is a reliable decision layer.',
        },
        {
          question: 'How do you control cloud cost?',
          answer:
            'Cost is a design constraint from day one: storage layout, query patterns, warehouse sizing, retention and workload isolation. We leave a cost model, not a surprise invoice.',
        },
      ],
      ctaTitle: 'Fix the foundation before the next model.',
      ctaBody: 'Tell us what is breaking. We will tell you whether it is a platform problem or something smaller.',
    },
    aiMl: {
      eyebrow: 'AI/ML Engineering',
      title: 'Take one high-value model to production.',
      intro:
        'A focused build sprint that turns a validated use case into a monitored, documented system your team can operate.',
      forWhoTitle: 'Who it is for',
      forWho: [
        'Teams with a promising prototype and no path to production',
        'Companies that need a repeatable evaluation and deployment process',
        'Product and data teams adding ML or LLM features to an existing product',
      ],
      problemTitle: 'The problem',
      problem:
        'A notebook is not a product. Production requires evaluation, data contracts, deployment, monitoring, rollback and a clear owner. We build those pieces around one use case.',
      deliverablesTitle: 'Deliverables',
      deliverables: [
        {
          title: 'Problem framing and success metrics',
          body: 'A measurable definition of what good looks like, including the cost of being wrong.',
        },
        {
          title: 'Baseline and evaluation set',
          body: 'A simple baseline first, then a representative evaluation set you can reuse.',
        },
        {
          title: 'Model or LLM pipeline',
          body: 'The smallest pipeline that meets the quality bar, with data and prompt contracts.',
        },
        {
          title: 'Deployment and monitoring',
          body: 'A production path with rollback, quality checks and cost visibility.',
        },
        {
          title: 'Runbook and handover',
          body: 'What to watch, what to change and how to investigate a regression.',
        },
      ],
      processTitle: 'How we build it',
      process: [
        {
          number: '01',
          title: 'Frame',
          body: 'Define the user, the decision, the metric and the acceptable failure modes.',
        },
        {
          number: '02',
          title: 'Baseline',
          body: 'Build the simplest credible baseline and an evaluation set before optimising.',
        },
        {
          number: '03',
          title: 'Build',
          body: 'Iterate on the model or pipeline with weekly evidence, not opinions.',
        },
        {
          number: '04',
          title: 'Operate',
          body: 'Deploy, monitor, document and hand over. Leave the team able to run it.',
        },
      ],
      outcomesTitle: 'What changes',
      outcomes: [
        'A working system with measurable quality',
        'An evaluation set you can reuse',
        'Monitoring and rollback',
        'A team that understands the system',
      ],
      faqTitle: 'Questions about AI/ML delivery',
      faqs: [
        {
          question: 'Do you build LLM applications?',
          answer:
            'Yes, when they are the right tool. We focus on retrieval, evaluation, cost and reliability, not demos.',
        },
        {
          question: 'Do you provide ongoing support?',
          answer:
            'Yes, through a monthly MLOps or fractional data lead arrangement when it makes sense.',
        },
        {
          question: 'Who owns the model and code?',
          answer:
            'You do. We document and hand over everything we build, including evaluation sets and runbooks.',
        },
        {
          question: 'What if the model does not reach the target?',
          answer:
            'We agree on kill criteria before the build. If the evidence says stop, we stop and give you the findings rather than extending the project.',
        },
      ],
      ctaTitle: 'One use case, taken seriously.',
      ctaBody: 'Bring the prototype or the problem. We will tell you what production actually requires.',
    },
    agenticAi: {
      eyebrow: 'Agentic AI',
      title: 'Put agents to work on real operations.',
      intro:
        'A focused engagement to design, build and operate one AI agent that uses your tools and data, with the guardrails and evaluation a production system needs.',
      forWhoTitle: 'Who it is for',
      forWho: [
        'Teams exploring agents for support, operations or internal knowledge work',
        'Companies with a validated use case and no safe way to deploy it',
        'Platform teams that need an agent architecture the organisation can govern',
      ],
      problemTitle: 'The problem',
      problem:
        'An agent demo is easy. Production is not. Agents need scoped tools, permissions, retries, human escalation, evaluation, cost controls and an owner when something goes wrong. Most pilots skip those pieces and stall.',
      deliverablesTitle: 'Deliverables',
      deliverables: [
        {
          title: 'Use case and risk framing',
          body: 'One workflow worth automating, the decisions the agent may take and the ones it may not.',
        },
        {
          title: 'Agent architecture',
          body: 'Orchestration, tools, memory and retrieval, with clear boundaries between them.',
        },
        {
          title: 'Guardrails and permissions',
          body: 'Scoped tool access, confirmation steps, human escalation and audit logs.',
        },
        {
          title: 'Evaluation harness',
          body: 'A business-specific test set, regression checks and a release gate.',
        },
        {
          title: 'Deployment and runbook',
          body: 'Monitoring, cost limits, rollback and a documented handover.',
        },
      ],
      processTitle: 'How we build it',
      process: [
        {
          number: '01',
          title: 'Frame',
          body: 'Define the workflow, the decisions and the cost of a wrong action.',
        },
        {
          number: '02',
          title: 'Scope',
          body: 'Give the agent the smallest set of tools and data it needs, with explicit permissions.',
        },
        {
          number: '03',
          title: 'Evaluate',
          body: 'Build the test set before tuning the agent, then iterate against evidence.',
        },
        {
          number: '04',
          title: 'Operate',
          body: 'Deploy with monitoring, escalation and a runbook the team can follow.',
        },
      ],
      outcomesTitle: 'What changes',
      outcomes: [
        'One agent in production, not ten demos',
        'Clear permissions and escalation paths',
        'Evidence that quality holds over time',
        'Visibility into cost and failures',
      ],
      faqTitle: 'Questions about agentic AI',
      faqs: [
        {
          question: 'Do we need a specific model or vendor?',
          answer:
            'No. We choose models and frameworks based on the task, data residency, cost and your existing stack.',
        },
        {
          question: 'How do you stop an agent doing something wrong?',
          answer:
            'By limiting tools and permissions, adding confirmation steps for irreversible actions and monitoring outcomes. Autonomy is earned, not assumed.',
        },
        {
          question: 'Can this connect to our internal systems?',
          answer:
            'Yes, through scoped APIs or tools. We start with read-only access and expand only where the evidence supports it.',
        },
        {
          question: 'What about cost?',
          answer:
            'Token and tool costs are part of the design. We set budgets, track usage and leave a cost model with the runbook.',
        },
      ],
      ctaTitle: 'Start with one workflow, not a platform.',
      ctaBody: 'Bring a process you want to automate. We will tell you whether an agent is the right tool and what production requires.',
    },
  },
  about: {
    eyebrow: 'About Mímir',
    title: 'A small studio for serious data and AI work.',
    intro:
      'Mímir Software Factory is a senior data and AI engineering practice based in Sydney, working with clients across Australia and Latin America.',
    storyTitle: 'Why Mímir',
    story: [
      'The name comes from Norse mythology: Mímir was the keeper of the well of wisdom. The idea is simple: good decisions start with a deep, honest understanding of the data.',
      'We are deliberately small. You work directly with the engineer building your platform, not a rotating delivery team. That means fewer handovers, faster decisions and accountability for the outcome.',
      'Our work sits where data engineering, analytics and machine learning meet: the unglamorous foundations that determine whether an AI system survives production.',
    ],
    valuesTitle: 'What we value',
    values: [
      {
        title: 'Evidence over hype',
        body: 'We test the business case before writing model code.',
      },
      {
        title: 'Boring where it matters',
        body: 'Reliable pipelines, clear ownership and documented decisions beat clever demos.',
      },
      {
        title: 'No lock-in',
        body: 'You own the code, infrastructure and knowledge. We document as we go.',
      },
      {
        title: 'Direct communication',
        body: 'Plain language, clear trade-offs and no account-manager layer.',
      },
    ],
    guaranteesTitle: 'How we de-risk the work',
    guarantees: [
      'Fixed scope and fixed fee agreed before work starts',
      'Weekly demos and written decision records',
      'You own the code, infrastructure and documentation',
      'A documented handover, not a dependency',
      'Explicit kill criteria for every build',
    ],
    founderTitle: 'Who you work with',
    founderName: 'Leandro Alves',
    founderRole: 'Founder & principal consultant',
    founderBody:
      'Data and AI engineer with 9+ years designing cloud data platforms, real-time pipelines and production ML systems. Engineering degree from UFSC, Brazil. Based in Sydney, working with clients across Australia and Latin America.',
    credentialsTitle: 'Background',
    credentials: [
      'AWS, Azure and GCP',
      'Data engineering, analytics and MLOps',
      'Finance, retail and industrial systems',
      'Engineering degree from UFSC, Brazil',
    ],
    languagesTitle: 'Languages',
    languagesBody: 'We work in English, Portuguese and Spanish.',
    ctaTitle: 'A direct conversation, not a sales process.',
    ctaBody: 'Tell us what you are trying to solve. We will tell you whether we are the right fit.',
  },
  lab: {
    eyebrow: 'Lab',
    title: 'Reference work you can inspect.',
    intro:
      'We publish the architectures and engineering patterns behind our work. It is a way to judge the thinking before a paid engagement.',
    architecturesTitle: 'Reference architectures',
    problemLabel: 'Problem',
    approachLabel: 'Approach',
    resultLabel: 'Result',
    architectures: [
      {
        title: 'Mid-market lakehouse on AWS',
        tag: 'Reference architecture',
        problem:
          'Analytics scattered across operational databases, spreadsheets and a legacy warehouse, with no shared definition of truth.',
        approach:
          'S3 and Iceberg for storage, dbt for transformation, Athena for exploration, Redshift for serving, orchestration and cost guardrails.',
        result:
          'A reference design for a small data team that needs reliability without a platform department.',
      },
      {
        title: 'LLM evaluation harness',
        tag: 'Engineering pattern',
        problem:
          'Teams ship prompt and retrieval changes without a repeatable way to measure whether quality improved or regressed.',
        approach:
          'A business-specific evaluation set, automated scoring, regression checks and a release gate tied to the metric that matters.',
        result:
          'A pattern for treating LLM changes like software changes, with evidence instead of vibes.',
      },
    ],
    sampleTitle: 'What a sample audit looks like',
    sampleBody:
      'The audit output is a working document, not a slide deck. A typical package includes:',
    sampleItems: [
      'Executive summary and recommendation',
      'Use-case scoring model',
      'Data readiness findings',
      'Target architecture',
      'Phased roadmap and decision points',
      'Risks, assumptions and open questions',
    ],
    note: 'These are reference designs, not client case studies. Client work is confidential unless we have written permission to publish it.',
    ctaTitle: 'Want to pressure-test the thinking?',
    ctaBody: 'Bring a real problem. We will walk through how we would approach it before you commit to a build.',
  },
  insights: {
    eyebrow: 'Insights',
    title: 'Practical notes from production work.',
    intro:
      'Short, specific writing on data platforms, AI delivery and the decisions that determine whether a system survives contact with reality.',
    articles: [
      {
        slug: articleSlugs.pilots.en,
        title: 'Why AI pilots stall before production',
        excerpt:
          'The model is rarely the reason. The operating model, data contracts and ownership usually are.',
        date: '2026-11-20',
        readingTime: '7 min read',
        category: 'AI delivery',
        intro:
          'Most AI pilots do not fail because the model is bad. They fail because the organisation cannot carry the model into production.',
        sections: [
          {
            heading: 'The demo is the easy part',
            paragraphs: [
              'A demo works because someone curated the data, chose the happy path and removed the operational constraints. Production is the opposite: messy inputs, partial failures, latency budgets, security reviews and a team that has to answer questions at 9am on a Monday.',
              'The gap is not usually a better algorithm. It is the unglamorous work around the model: data contracts, evaluation, deployment, monitoring and ownership.',
            ],
          },
          {
            heading: 'Failure point one: data contracts',
            paragraphs: [
              'A model is only as reliable as the data it receives. In a pilot, the data is often a static extract. In production, it arrives from systems that change without warning.',
              'A data contract makes the assumptions explicit: schema, freshness, quality thresholds, ownership and what happens when a check fails. Without it, every upstream change becomes a silent model regression.',
            ],
            bullets: [
              'Who owns each source and who is called when it breaks?',
              'What freshness and completeness are required for the model to be valid?',
              'Which quality checks block a run, and which only warn?',
            ],
          },
          {
            heading: 'Failure point two: ownership',
            paragraphs: [
              'Pilots often have a temporary owner: a data scientist, a contractor or a small innovation team. Production needs a permanent one. Someone must own the model, the pipeline, the monitoring and the decision to retrain or retire it.',
              'If that owner is unclear, the system decays quietly. Alerts go to a shared inbox, dashboards are ignored, and the model stays live long after its assumptions have expired.',
            ],
          },
          {
            heading: 'Failure point three: evaluation',
            paragraphs: [
              'A single accuracy number is not an evaluation strategy. Production needs a representative evaluation set, a baseline, segment-level results and a clear link to the business metric.',
              'For LLM systems, evaluation is even more important because the output is open-ended. You need a way to detect regressions in retrieval, prompts and model versions before users do.',
            ],
            bullets: [
              'What is the baseline, and what does “better” mean?',
              'Which user segments or edge cases must not regress?',
              'What evidence would make you stop or roll back?',
            ],
          },
          {
            heading: 'A smaller path to production',
            paragraphs: [
              'The safest path is usually smaller than the original roadmap: one use case, one owner, one evaluation set and one production constraint at a time.',
              'Start with the decision the system supports, not the model. Define the failure cost. Build the simplest baseline. Put it behind a real interface. Measure it in the place where it creates value.',
            ],
            bullets: [
              'Choose one use case with a measurable business outcome.',
              'Write the data contract and the evaluation set before optimising.',
              'Deploy to a limited audience with a rollback path.',
              'Monitor quality, cost and usage from day one.',
              'Hand over with a runbook and a named owner.',
            ],
          },
          {
            heading: 'Questions to ask before the next pilot',
            paragraphs: [
              'If a proposal cannot answer these questions, it is a demo plan, not a production plan.',
            ],
            bullets: [
              'Who owns the data, the model and the service after launch?',
              'What is the evaluation set, and who maintains it?',
              'What happens when the model is wrong, slow or expensive?',
              'Which system will be decommissioned if this works?',
              'What would make us stop?',
            ],
          },
        ],
        takeaway:
          'Production AI is an operating-model problem as much as a modelling problem. The teams that succeed make the boring parts explicit early.',
      },
      {
        slug: articleSlugs.lakehouse.en,
        title: 'A pragmatic lakehouse reference architecture for mid-market teams',
        excerpt:
          'A small team does not need a platform department. It needs a small number of decisions made well.',
        date: '2026-11-12',
        readingTime: '9 min read',
        category: 'Data platforms',
        intro:
          'Most mid-market data platforms fail for the same reason: they copy an enterprise architecture without the enterprise team to run it. A smaller, clearer design is usually better.',
        sections: [
          {
            heading: 'Start with decisions, not tools',
            paragraphs: [
              'A data platform is a set of decisions about ownership, storage, modelling, ingestion, quality, access and cost. Tools are how those decisions are implemented, not a substitute for making them.',
              'Before choosing a warehouse or a table format, write down the next three questions the business needs to answer. If the architecture does not make those questions easier, it is probably overbuilt.',
            ],
          },
          {
            heading: 'A reference architecture that fits a small team',
            paragraphs: [
              'A pragmatic lakehouse for a mid-market team can be small: object storage, an open table format, a transformation layer, a SQL serving layer and a scheduler. The goal is a platform one or two people can operate without a dedicated platform department.',
              'The design below assumes batch-first ingestion, a handful of important sources and a BI layer that already exists. Streaming can be added later when a real latency requirement appears.',
            ],
          },
          {
            heading: 'Ingestion: make the source contract explicit',
            paragraphs: [
              'Ingestion is where most platform debt begins. Every source should have an owner, a schema, a freshness expectation and a failure path.',
              'Start with the sources that feed a real decision. Avoid ingesting everything “just in case”; unused data still costs money, attention and security surface.',
            ],
            bullets: [
              'Land raw data immutably before transforming it.',
              'Record schema changes instead of silently coercing them.',
              'Separate ingestion failures from transformation failures.',
              'Make backfills a normal operation, not an incident.',
            ],
          },
          {
            heading: 'Storage and transformation: keep the layers honest',
            paragraphs: [
              'Use open formats and a medallion-style layering only if the team understands why. A raw layer preserves source truth. A modelled layer serves decisions. Everything in between should earn its place.',
              'dbt or an equivalent transformation layer gives you version control, tests and documentation. That matters more than the specific warehouse.',
            ],
            bullets: [
              'Raw: immutable landing zone with lineage.',
              'Staging: typed, deduplicated and lightly cleaned.',
              'Marts: business concepts with tests and owners.',
              'Avoid a “misc” schema; it becomes the new spreadsheet.',
            ],
          },
          {
            heading: 'Serving: separate the warehouse from the workspace',
            paragraphs: [
              'Analysts need a stable semantic layer; data scientists need room to explore. Putting both on the same oversized warehouse creates cost and contention.',
              'Use a serving layer for governed metrics and dashboards, and a separate exploration path for ad-hoc work with guardrails. The exact tools matter less than the separation of concerns.',
            ],
          },
          {
            heading: 'Orchestration, observability and cost',
            paragraphs: [
              'A scheduler is not observability. You need to know whether data arrived, whether it is valid and whether anyone is using it.',
              'Cost is a design constraint. Storage layout, query patterns, warehouse sizing, retention and workload isolation all matter. A cost model your finance team can understand is part of the deliverable.',
            ],
            bullets: [
              'Alert on freshness and quality, not only on job failure.',
              'Track cost by domain or workload, not just by account.',
              'Set retention deliberately and delete data you do not need.',
              'Review the top ten queries monthly.',
            ],
          },
          {
            heading: 'What a small team should skip',
            paragraphs: [
              'Skip the real-time streaming layer until a decision actually depends on seconds. Skip the data catalog until there are enough assets to be lost. Skip the multi-tenant platform until there is a second tenant.',
              'Complexity is a loan against future velocity. Take it only when the interest is clearly worth paying.',
            ],
          },
          {
            heading: 'A 90-day sequence',
            paragraphs: [
              'A realistic first phase is not a six-month platform programme. It is a narrow slice that proves the operating model.',
            ],
            bullets: [
              'Weeks 1 to 2: inventory sources, consumers and decisions; agree on ownership.',
              'Weeks 3 to 5: land two or three critical sources; add freshness and schema checks.',
              'Weeks 6 to 8: build the first governed marts and migrate one decision from spreadsheets.',
              'Weeks 9 to 12: add cost reporting, a runbook and a handover; retire one legacy extract.',
            ],
          },
        ],
        takeaway:
          'A good mid-market platform is judged by what the team can operate next quarter, not by how closely it resembles a conference architecture diagram.',
      },
      {
        slug: articleSlugs.contracts.en,
        title: 'Data contracts in practice',
        excerpt:
          'A data contract is a small agreement that prevents silent failures. Here is what to include and what to leave out.',
        date: '2026-11-26',
        readingTime: '6 min read',
        category: 'Data platforms',
        intro:
          'Most data incidents are not dramatic. A column changes type, a refresh arrives late and a dashboard keeps rendering a number that is no longer true. A data contract makes those assumptions visible.',
        sections: [
          {
            heading: 'What a data contract is',
            paragraphs: [
              'A data contract is an agreement between the team that produces a dataset and the teams that consume it. It describes the schema, the quality expectations, the ownership and the process for change.',
              'It is not a tool, a platform or a legal document. A table in a shared repository can be enough. The value comes from the conversation and from writing the assumptions down.',
            ],
          },
          {
            heading: 'The four parts that matter',
            paragraphs: [
              'Most contracts can stay short. Four things do the work: what the data means, how fresh it must be, who owns it and how it may change.',
            ],
            bullets: [
              'Semantics: columns, types, keys, grain, units and the definition of ambiguous fields.',
              'Quality: freshness, volume, uniqueness and completeness thresholds that are checked automatically.',
              'Ownership: a named team and person, plus a channel for incidents.',
              'Change: notice period, deprecation window and a migration path.',
            ],
          },
          {
            heading: 'What to leave out',
            paragraphs: [
              'A contract is not a specification of every downstream use. Do not list every dashboard, every query or every consumer preference. That document will be stale within a month.',
              'Avoid promises the producer cannot keep. If freshness depends on an upstream vendor, say so and define what happens when that vendor is late. A contract that is always violated trains people to ignore contracts.',
            ],
          },
          {
            heading: 'When a contract is worth it',
            paragraphs: [
              'Not every dataset needs one. Start where a silent failure would be expensive: the tables behind financial reporting, operational decisions or a production model.',
              'A useful test is the blast radius. If a column changes and nobody notices for a week, write the contract. If a consumer can inspect the data in minutes and recover, a simple check may be enough.',
            ],
          },
          {
            heading: 'Enforcement without bureaucracy',
            paragraphs: [
              'The contract should fail loudly and early. Wire the quality rules into the pipeline, route failures to the owner and keep the results visible where consumers work.',
              'Review contracts quarterly, not in a yearly workshop. The useful review question is simple: which assumption changed since the last review, and did anyone notice?',
            ],
          },
          {
            heading: 'A short starting template',
            paragraphs: [
              'Begin with one page: dataset, owner, consumers, schema, four quality rules and a change process. Add detail only when a real incident shows the need.',
            ],
            bullets: [
              'Dataset and owner at the top.',
              'Keys and grain, not every column.',
              'Quality rules that can be automated today.',
              'A named contact and a response expectation.',
              'A deprecation and migration note.',
            ],
          },
        ],
        takeaway:
          'A data contract is cheap to write and expensive to skip. Start with the dataset whose failure would be hardest to explain.',
      },
    ],
    ctaTitle: 'Have a platform decision coming up?',
    ctaBody: 'We can review the architecture and the trade-offs before you commit to a build.',
  },
  resources: {
    eyebrow: 'Resources',
    title: 'Working templates, free to use.',
    intro:
      'The checklists and templates we use on real engagements. Download them, adapt them and keep them. No email required.',
    items: [
      {
        slug: 'audit-readiness-checklist',
        title: 'AI & data audit readiness checklist',
        description:
          'The questions we ask before an audit so the two weeks are spent on evidence, not discovery.',
        includes: ['Stakeholder map', 'Source inventory', 'Decision timeline', 'Access checklist'],
        format: 'Excel · editable',
      },
      {
        slug: 'data-platform-readiness',
        title: 'Data platform readiness checklist',
        description:
          'Twelve questions that predict whether a lakehouse or warehouse will survive its first year.',
        includes: ['Ownership and funding', 'Modelling decisions', 'Quality and monitoring', 'Cost guardrails'],
        format: 'Excel · editable',
      },
      {
        slug: 'ai-use-case-scoring',
        title: 'AI use case scoring template',
        description:
          'A simple value, feasibility and readiness matrix for ranking candidates before you build.',
        includes: ['Scoring criteria', 'Weighting', 'Decision notes', 'Example rows'],
        format: 'Excel · editable',
      },
      {
        slug: 'llm-evaluation-checklist',
        title: 'LLM evaluation checklist',
        description:
          'What a useful evaluation set looks like, how to score it and when to block a release.',
        includes: ['Test set design', 'Scoring rubric', 'Regression checks', 'Release gate'],
        format: 'Excel · editable',
      },
      {
        slug: 'data-contract-template',
        title: 'Data contract template',
        description:
          'A short contract for schema, quality, ownership and change management between teams.',
        includes: ['Schema and semantics', 'Quality rules', 'Ownership', 'Change process'],
        format: 'Excel · editable',
      },
      {
        slug: 'architecture-decision-record',
        title: 'Architecture decision record template',
        description:
          'A one-page format for recording the decisions that are expensive to reverse.',
        includes: ['Context', 'Options considered', 'Decision', 'Consequences'],
        format: 'Excel · editable',
      },
    ],
    note: 'These are generic templates, not client deliverables. Adapt them to your context and keep the decisions written down.',
    ctaTitle: 'Want help applying them?',
    ctaBody: 'A short call is enough to tell which template fits your situation.',
  },
  caseStudies: {
    eyebrow: 'Case studies',
    title: 'Delivered work, described honestly.',
    intro:
      'Anonymised notes from real engagements: the situation, the intervention, the evidence and what changed. Client names are withheld by agreement.',
    note: 'Numbers cited in each note are counts of delivered artefacts, not client business results.',
    readCaseStudy: 'Read the case study',
    backLabel: 'Back to case studies',
    factLabels: {
      client: 'Client',
      industry: 'Industry',
      region: 'Region',
      scope: 'Scope',
      platform: 'Platform',
    },
    items: [
      {
        slug: caseStudySlugs.lender.en,
        title: 'From four siloed systems to one governed lakehouse',
        excerpt:
          'A financial services company with no data team replaced manual reporting with a governed lakehouse as code, and added a read-only AI assistant on governed metrics.',
        date: '2026-12-02',
        readingTime: '8 min read',
        category: 'Case study',
        clientLine: 'Australian financial services company · confidential',
        industry: 'Financial services',
        region: 'Australia and the United States',
        scope: 'Warehouse, semantic layer and read-only assistant',
        platform: 'data-foundation · AWS-native lane',
        intro:
          'The client lends working capital to small and medium businesses across multiple products and two countries. It had no data team, its information lived in four operational systems, and no two products agreed on a balance. We delivered the complete platform with data-foundation, our governed data platform as code, in the client AWS account, and opened it with a read-only AI assistant on governed metrics.',
        sections: [
          {
            heading: 'The situation: four systems, no shared numbers',
            paragraphs: [
              'The client provides working-capital and lending products to small and medium businesses in Australia and the United States. Operational data lived in four separate systems: a cloud lending platform, two regional lending databases, one per country, and a product catalogue. Each system had its own account structures, its own status codes and its own idea of what a balance means.',
              'There was no data team. Reporting meant manual extracts, spreadsheet consolidation and long arguments about whose number was right. Every new product added another silo, and leadership had no single view of exposure across the portfolio.',
            ],
            bullets: [
              'Four operational systems across two countries, none of them reconciled',
              'Manual, spreadsheet-based reporting with no shared metric definitions',
              'No data team and no platform for one to stand on',
            ],
          },
          {
            heading: 'The intervention: one governed lakehouse, as code',
            paragraphs: [
              'We delivered the platform with data-foundation, our governed data platform as code, in the client AWS account. The repository, the infrastructure state and the data belong to the client, and every layer is described in code and deployed by the pipeline.',
              'The stamped repository carries the three integrated layers we deliver for every platform: infrastructure as code in Terraform across development, UAT and production; a complete dbt project from raw to curated models; and CI/CD pipelines that build, test and deploy both together.',
            ],
            bullets: [
              'More than 130 raw source tables consolidated from four systems',
              'Close to 250 dbt models across raw, conformed and curated layers',
              'Over 1,000 data tests enforced on every build in CI',
              'A curated star schema of 7 dimension families and 9 fact families',
            ],
          },
          {
            heading: 'One definition per metric',
            paragraphs: [
              'The curated layer gives every metric one definition. Balances are modelled as daily snapshots and handled as semi-additive measures, so totalling a balance over time does not inflate the numbers. Repayments, write-offs, fees and interest are unified across products, with sign conventions standardised once, in the model layer.',
              'Reconciliation is part of the build, not a report written later. A dedicated audit layer re-computes ledger running sums and compares them with the daily balance snapshots. When recorded cash movements disagreed with balance changes, the audit layer surfaced the gap, and the investigation traced it to a modelling defect and a definition mismatch between products. Both were fixed in the curated layer, with tests that keep them fixed.',
              'The result is a warehouse where the numbers are defensible because the pipeline proves them on every run.',
            ],
          },
          {
            heading: 'An assistant that cannot break anything',
            paragraphs: [
              'The same curated models feed a governed semantic layer: business metrics defined once, with dimensions and measures that the data team controls. A read-only assistant exposes those metrics through the Model Context Protocol, so tools like Claude answer questions in plain language against the governed definitions.',
              'The assistant has no path to raw data. It queries through the semantic layer, it never writes SQL, and behind it the warehouse connection runs as a read-only database user with an application-level guard that rejects any statement that tries to change data. Access is token-gated on an internal network, and every query is logged.',
            ],
            bullets: [
              'Answers compiled from governed metrics, not free-form SQL',
              'Read-only at the database layer and the application layer',
              'Every query logged, every metric versioned in code',
              'Adding a metric is a code change, reviewed like any other',
            ],
          },
          {
            heading: 'How the delivery ran',
            paragraphs: [
              'The engagement followed the sequence we run for every platform: a readiness assessment and target architecture first, then the raw and conformed layers, then the curated star schema with reconciliation sign-off, and only then the assistant, evaluated against agreed questions before release.',
              'Everything is versioned and reproducible. Terraform describes the AWS environments. GitHub Actions builds the images, runs the transformations as on-demand tasks and fails the pipeline when tests, lint or policy checks fail. The pipeline, not a person with a laptop, deploys every change.',
              'The client team owns the result: the code, the infrastructure state, the tests and the definitions. Keeping the platform healthy does not depend on us.',
            ],
          },
          {
            heading: 'What changed',
            paragraphs: [
              'The spreadsheet cycle is gone. Questions that used to start with an export now start at the warehouse or, increasingly, with a plain-language question to the assistant.',
            ],
            bullets: [
              'Four siloed systems across two countries consolidated into one governed warehouse',
              'Manual reporting replaced by tested pipelines with a running reconciliation audit',
              'Balances, cash movements and write-offs defined once and reconciled by construction',
              'Business questions answered in plain language from governed metrics, read-only',
              'The client owns the code, the state and the definitions; expansion is a unit of work, not a rebuild',
            ],
          },
        ],
        stack: [
          'AWS Redshift',
          'dbt',
          'Terraform',
          'GitHub Actions',
          'Semantic layer',
          'MCP assistant',
          'Claude',
        ],
        architectureTitle: 'The architecture that landed',
        architectureIntro:
          'Four source systems, one governed path, entirely in the client AWS account. Ingestion lands daily snapshots in a raw zone, dbt models conform and curate them, and the semantic layer serves BI and the assistant.',
        architectureCaption:
          'Sources to raw to conformed to curated metrics, serving BI and a read-only assistant',
        takeaway:
          'A data platform is not a product you install. It is a set of decisions, made in code, that keep answering the next product, the next market and the next question.',
        confidentiality:
          'This note describes a real engagement delivered by Mímir. The client name, its systems and commercial figures are withheld by agreement. The counts above describe the delivered artefacts, not client business results.',
      },
    ],
    ctaTitle: 'Want a platform like this?',
    ctaBody:
      'A 20-minute conversation is enough to map your sources, systems and the first domain worth governing.',
  },
  product: {
    eyebrow: 'Product · data-foundation',
    title: 'A governed data platform as code.',
    intro:
      'data-foundation by Mímir Software Factory is the full data platform product: a governed lakehouse in your own AWS accounts or Kubernetes cluster, from ingestion to governed metrics, BI and a read-only assistant, with orchestration and governance across every layer.',
    note: 'The full platform · Every lane · Every layer',
    chips: [
      'AWS-native',
      'Databricks',
      'Open lakehouse',
      'Governed metrics',
      'Agentic BI',
      'Run service',
    ],
    problemTitle: 'Why data platforms stall',
    problemIntro:
      'Mid-market teams usually choose between assembling many services without a data team and buying a large programme. Both leave the same gaps.',
    problemItems: [
      'Data lives in application databases, SaaS tools and spreadsheets, with no shared definition of a metric.',
      'Dashboards exist, but pipelines are unreliable and nobody owns quality.',
      'Warehouse cost, access and governance drift after the first release.',
      'Leadership wants AI, but the data and controls are not ready.',
      'Platform cost surprises appear after the bill, not before the change.',
    ],
    pillarsTitle: 'What the product gives you',
    pillarsIntro:
      'Every capability is designed to be checkable, operable and owned by your team.',
    pillars: [
      {
        title: 'In your accounts',
        body: 'The platform runs in your AWS accounts or Kubernetes cluster. Your repository, your state, your data.',
      },
      {
        title: 'One configuration file',
        body: 'Each environment is configured by one HCL file in the Foundation layout. Everything else is a typed interface.',
      },
      {
        title: 'Cost known before change',
        body: 'A cost estimate runs before commit and before apply. A resource we cannot price is flagged, never counted as zero.',
      },
      {
        title: 'One definition per metric',
        body: 'Curated models, tests, contracts and reconciliation make the numbers defensible. The curated layer is the source for BI and AI.',
      },
      {
        title: 'AI with guardrails',
        body: 'The assistant answers from governed metrics. The model never writes SQL, and agent access is read-only by design.',
      },
      {
        title: 'Run, not just build',
        body: 'Monitoring, signals, FinOps and a monthly health report are part of the offer. You can run it or we can.',
      },
    ],
    promiseTitle: 'Our promise',
    promiseStatement: 'One governed platform. Every lane. Every layer.',
    promiseBody:
      'You get the same modules behind typed interfaces, configured by one file per environment, in your accounts and under your ownership. We bring the full platform, not a collection of scripts, and we can run it with you.',
    promisePoints: [
      'Your accounts, your code, your state',
      'One configuration file per environment',
      'Policy, quality, access, residency and cost in every layer',
      'One stamped repository: infrastructure, dbt and agentic development on the same gates',
    ],
    visionTitle: 'The full version we are building',
    visionIntro:
      'data-foundation is not a single pipeline or a one-off build. It is the complete platform vision: every lane, every layer, and the operating model that keeps it healthy.',
    visionPhases: [
      {
        phase: 'Foundation',
        badge: 'The product',
        title: 'A governed lakehouse in every lane',
        body: 'Sources, ingestion, raw and curated layers, governed metrics, BI, policy, quality, access, residency and cost controls in one product.',
      },
      {
        phase: 'Agentic BI',
        badge: 'Next',
        title: 'An assistant on your governed metrics',
        body: 'A read-only assistant with per-user access, evaluated on your golden questions before release.',
      },
      {
        phase: 'Operations',
        badge: 'Vision',
        title: 'MLOps, AIOps and a run service',
        body: 'Model productionisation, AI operations, monitoring and a monthly health report under one operating model.',
      },
    ],
    visionNote:
      'The phases describe the full product direction. The platform grows with your estate.',
    architectureTitle: 'The architecture in one view',
    architectureIntro:
      'Sources land in a raw zone, become a curated layer, then governed metrics. BI and a read-only assistant sit on top. Orchestration runs the pipeline, and data governance applies policy, quality, access and cost controls across every layer.',
    architectureCaption:
      'Sources → ingestion → lakehouse → serving, with orchestration and governance across every layer',
    chartTitle: 'Where a readiness sprint starts',
    chartIntro:
      'Six dimensions are scored from zero to five, plus demand. The profile shows where the gaps are before anything is built.',
    chartCaption: 'Illustrative readiness profile',
    chartNote:
      'Illustrative only. A readiness sprint replaces it with evidence from your estate.',
    howTitle: 'How a delivery runs',
    howIntro: 'A fixed sequence, with a decision and an artefact at every step.',
    howSteps: [
      {
        number: '01',
        title: 'Assess',
        body: 'A readiness sprint scores six capability dimensions plus demand, then drafts the target configuration and a Starter scope.',
      },
      {
        number: '02',
        title: 'Stamp',
        body: 'A versioned data-foundation release is stamped into your repository: infrastructure, a dbt project and the agentic development pipeline.',
      },
      {
        number: '03',
        title: 'Configure',
        body: 'One HCL file per environment. Tool-native files keep their own formats for dbt, metrics and data contracts.',
      },
      {
        number: '04',
        title: 'Gate',
        body: 'Policy as code, the cost estimate and quality checks run before anything is applied.',
      },
      {
        number: '05',
        title: 'Apply',
        body: 'Agents propose, CI applies. Delivery agents hold no apply credentials.',
      },
      {
        number: '06',
        title: 'Prove',
        body: 'Acceptance checks, reconciliation sign-off and a readiness page show what is true.',
      },
      {
        number: '07',
        title: 'Run',
        body: 'Monitoring, signals, FinOps and a monthly health report keep the platform healthy after go-live.',
      },
      {
        number: '08',
        title: 'Expand',
        body: 'Priced units add a source, a domain, governed metrics with the assistant, or a governance pack.',
      },
    ],
    lanesTitle: 'Four lanes, one complete solution',
    lanesIntro:
      'The lane is the technology choice. The complete solution is the same: a governed foundation, quality gates, agentic BI, MLOps and agentic development, under one operating model.',
    lanes: [
      {
        id: 'aws-native',
        short: 'AWS-native',
        name: 'AWS-native lakehouse',
        tagline: 'AWS managed services; the default lane.',
        detail: 'S3, Glue, Lake Formation, Athena, Redshift and Bedrock.',
        badge: 'Default',
        stack: [
          { label: 'Glue ingestion', icon: 'logos-aws-glue' },
          { label: 'S3 and Iceberg', icon: 'logos-aws-s3' },
          { label: 'Lake Formation', icon: 'logos-aws-lake-formation' },
          { label: 'Athena and Redshift', icon: 'logos-aws-athena' },
          { label: 'Bedrock assistant', icon: 'logos-aws-bedrock' },
        ],
      },
      {
        id: 'databricks',
        short: 'Databricks',
        name: 'AWS Databricks lakehouse',
        tagline: 'Databricks with Unity Catalog on AWS.',
        detail: 'For estates that already standardise on Databricks.',
        stack: [
          { label: 'Lakeflow', icon: 'logos-databricks' },
          { label: 'Delta Lake', icon: 'mdi-layers' },
          { label: 'Unity Catalog', icon: 'mdi-shield-check' },
          { label: 'Databricks SQL', icon: 'mdi-chart-line' },
          { label: 'Mosaic AI', icon: 'mdi-robot' },
        ],
      },
      {
        id: 'open-aws',
        short: 'Open on EKS',
        name: 'Open lakehouse on EKS',
        tagline: 'Open source components on Amazon EKS in your accounts.',
        detail: 'EKS, Trino, Polaris and Iceberg.',
        badge: 'Technical preview',
        stack: [
          { label: 'EKS', icon: 'logos-kubernetes' },
          { label: 'S3 storage', icon: 'logos-aws-s3' },
          { label: 'Iceberg tables', icon: 'mdi-layers' },
          { label: 'Polaris catalog', icon: 'mdi-shield-check' },
          { label: 'Trino SQL', icon: 'mdi-chart-line' },
        ],
      },
      {
        id: 'open',
        short: 'Open on Kubernetes',
        name: 'Open lakehouse on Kubernetes',
        tagline: 'Open source on any Kubernetes cluster, no AWS account required.',
        detail: 'K3s or any Kubernetes, SeaweedFS, Trino and Polaris.',
        badge: 'Technical preview',
        stack: [
          { label: 'K3s or Kubernetes', icon: 'logos-kubernetes' },
          { label: 'SeaweedFS', icon: 'mdi-server' },
          { label: 'Iceberg tables', icon: 'mdi-layers' },
          { label: 'Polaris catalog', icon: 'mdi-shield-check' },
          { label: 'Trino SQL', icon: 'mdi-chart-line' },
        ],
      },
    ],
    solutionTitle: 'The complete solution, together',
    solutionIntro:
      'Every lane carries the same complete solution. The foundation differs; the quality gates, agentic BI, MLOps, agentic development and operating model do not.',
    solutionLayers: [
      {
        icon: 'mdi-check-decagram',
        title: 'Quality gates',
        body: 'Contracts, compatibility and reconciliation run as release gates, not after-the-fact reports.',
        includes: [
          'Schema compatibility',
          'Freshness and volume',
          'Reconciliation',
          'Block or quarantine',
        ],
      },
      {
        icon: 'mdi-chart-line',
        title: 'Agentic BI',
        body: 'Answers come from governed metrics, with permissions applied when the query is compiled.',
        includes: [
          'Governed metrics',
          'Compile-time permissions',
          'Lineage with every answer',
          'Golden-question evals',
        ],
      },
      {
        icon: 'mdi-brain',
        title: 'MLOps and LLMOps',
        body: 'Models and LLM features ship through evaluation gates, with traces, cost and rollback.',
        includes: [
          'Versioned prompts and models',
          'Evaluation gates',
          'Tracing and cost per task',
          'Canary and rollback',
        ],
      },
      {
        icon: 'lucide-git-branch',
        title: 'Agentic development',
        body: 'People own the spec and the merge; agents plan, build and verify inside the gates.',
        includes: [
          'Spec and acceptance criteria',
          'Isolated worktrees',
          'CI and independent checks',
          'Human review and merge',
        ],
      },
    ],
    operationsLabel: 'Across every lane',
    operations: ['Data governance', 'FinOps', 'Run service'],
    solutionNote:
      'The layers reinforce each other: quality gates make the assistant trustworthy, MLOps keeps models healthy, agentic development accelerates delivery without bypassing review, and governance keeps every lane accountable.',
    repoTitle: 'One stamped repository, three integrated layers',
    repoIntro:
      'After the assessment we stamp a versioned data-foundation release into your repository. Infrastructure, data transformation and orchestration, and delivery live together, so every change follows the same gates.',
    repoLayers: [
      {
        number: '01',
        icon: 'mdi-server',
        title: 'Infrastructure as code',
        body: 'The complete environment: network, storage, catalog, access, policy, cost and the lane stack.',
        includes: [
          'Terraform or OpenTofu',
          'One HCL file per environment',
          'Policy and cost gates',
          'State in your accounts',
        ],
      },
      {
        number: '02',
        icon: 'mdi-table-large',
        title: 'A full-batteries dbt project',
        body: 'A generic project ready for your first domain: transformation and orchestration, from staging to curated models, metrics, tests and contracts.',
        includes: [
          'Transformation models and SCD2',
          'Orchestration and schedules',
          'Tests and data contracts',
          'Reconciliation and metrics',
        ],
      },
      {
        number: '03',
        icon: 'lucide-git-branch',
        title: 'An agentic development pipeline',
        body: 'Specs, agents, isolated worktrees, CI and independent checks, with a human merge.',
        includes: [
          'Spec and acceptance criteria',
          'Agent plan and build',
          'CI and independent checks',
          'Human review and merge',
        ],
      },
    ],
    repoPipelineLabel: 'The same loop for every change',
    repoPipeline: [
      {
        number: '01',
        title: 'Specify',
        body: 'A person writes the outcome and acceptance criteria; the agent cannot change them.',
      },
      {
        number: '02',
        title: 'Build',
        body: 'Agents plan, implement and verify in isolated worktrees.',
      },
      {
        number: '03',
        title: 'Gate',
        body: 'CI runs lint, unit, contract, policy, cost and security checks.',
      },
      {
        number: '04',
        title: 'Merge and apply',
        body: 'A person reviews the evidence and merges; CI applies to your accounts.',
      },
    ],
    repoNote:
      'The same pipeline changes infrastructure, dbt models, orchestration and agent behaviour. There is no separate side door for AI-generated work.',
    offersTitle: 'Ways to start',
    offersIntro:
      'Fixed-scope units. Every engagement ends with something your team can operate.',
    offers: [
      {
        id: 'readiness',
        name: 'Readiness Sprint',
        outcome: 'Know where you are and what to build first.',
        description:
          'A short assessment of six capability dimensions plus demand, with a target architecture and a Starter scope.',
        includes: ['Six-dimension score', 'Target architecture', 'Starter scope', 'Roadmap'],
      },
      {
        id: 'health-check',
        name: 'Data Platform Health Check',
        outcome: 'Find what is slowing the platform down.',
        description:
          'A ranked review of reliability, cost, access and governance, with priced remediation.',
        includes: ['Ranked findings', 'Cost quick wins', 'Remediation plan', 'Run proposal'],
      },
      {
        id: 'starter',
        name: 'Data Platform Starter',
        outcome: 'A governed platform, live.',
        description:
          'The first platform: lake, warehouse, ingestion, one domain and dashboards, with Run Essentials.',
        includes: ['Lake and warehouse', 'Included source units', 'One domain', 'Run Essentials'],
      },
      {
        id: 'expansion',
        name: 'Expansion units',
        outcome: 'Grow one governed unit at a time.',
        description:
          'One more source, one more domain, or governed metrics with the assistant.',
        includes: ['Source unit', 'Domain unit', 'Metrics and assistant', 'Fixed scope'],
      },
      {
        id: 'run',
        name: 'Run subscription',
        outcome: 'Keep it healthy after go-live.',
        description:
          'Monitoring, business-hours incidents, FinOps, a monthly health report and a quarterly review.',
        includes: ['Monitoring', 'Incident response', 'FinOps', 'Health report'],
      },
      {
        id: 'ai-lab',
        name: 'AI Proof Lab',
        outcome: 'Test one use case against signed criteria.',
        description:
          'A readiness gate in week one, an evaluation set signed before the build, and a stop-early option.',
        includes: ['Readiness gate', 'Evaluation set', 'Proof or stop', 'Production path'],
      },
      {
        id: 'governance',
        name: 'Governance Pack',
        outcome: 'Make access and evidence real.',
        description:
          'Classification, masking, access reviews, lineage and audit evidence for one domain set.',
        includes: ['Classification', 'Masking', 'Access reviews', 'Audit evidence'],
      },
    ],
    offersNote:
      'Every offer is scoped and quoted individually. No price is published; you receive a written proposal after a short call.',
    notThisTitle: 'What it is not',
    notThis: [
      'Not a SaaS. Everything runs in your accounts or cluster.',
      'Not a single technology. The lane is the choice; the framework is the code around it.',
      'Not a single component. The vision covers the whole platform and its operation.',
      'Not legal or compliance advice. We make evidence real; your assessor attests.',
      'Lock-in differs by lane. Catalog and engine choices are stated in the proposal.',
    ],
    faqTitle: 'Questions about data-foundation',
    faqs: [
      {
        question: 'Do we need to move to a new cloud?',
        answer:
          'No. The default lane runs on the AWS you already have. The open lanes run on Kubernetes.',
      },
      {
        question: 'Who owns the code and the state?',
        answer:
          'You do. The repository is stamped for you, and the infrastructure state stays in your accounts.',
      },
      {
        question: 'Which lane should we choose?',
        answer:
          'We decide on scan volume, existing skills and the estate you already run. The default is AWS-native; Databricks is one lane, not the only one.',
      },
      {
        question: 'How is cost controlled?',
        answer:
          'A cost estimate runs before commit and before apply. You set the thresholds, and a resource we cannot price is flagged rather than counted as zero.',
      },
      {
        question: 'Can the assistant change our data?',
        answer:
          'No. The model never writes SQL, and agent access is read-only by design.',
      },
    ],
    ctaTitle: 'Start with a readiness sprint.',
    ctaBody:
      'A short engagement tells you where you are, what to build first and what it will take.',
    crossLink: 'Built on data-foundation',
    seo: {
      title: 'data-foundation: the full governed data platform',
      description:
        'The full data platform product: a governed lakehouse, BI and a read-only assistant in your accounts, with orchestration and governance across every layer.',
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Tell us what you are trying to solve.',
    intro:
      'A short message is enough. We will reply within one business day and tell you whether a conversation makes sense.',
    formTitle: 'Send a message',
    form: {
      name: 'Full name',
      email: 'Work email',
      company: 'Company',
      country: 'Country',
      message: 'What are you trying to solve?',
      messagePlaceholder:
        'A sentence or two about the problem, the data, and what a good outcome looks like.',
      consent: 'I agree to the',
      consentLink: 'privacy policy',
      submit: 'Send message',
      submitting: 'Sending...',
      required: 'Please complete the required fields.',
      invalidEmail: 'Please enter a valid email address.',
      shortMessage: 'Please add a little more detail (at least 20 characters).',
      serverError:
        'We could not send your message. Please email us directly at mimirsoftwarefactory@gmail.com.',
      emailFallback: 'Email us directly',
      privacyNote:
        'We use your details only to respond to this enquiry. No newsletter, no sharing.',
    },
    infoTitle: 'Direct contact',
    emailLabel: 'Email',
    locationLabel: 'Location',
    responseLabel: 'Response time',
    responseValue: 'Within one business day',
    bookingTitle: 'Prefer a call?',
    bookingBody:
      'Send a message with two time windows and we will confirm a 20-minute call.',
    bookingCta: 'Ask for a time',
    nextTitle: 'What happens next',
    nextSteps: [
      {
        number: '01',
        title: 'We reply',
        body: 'Within one business day, with a straight answer on fit.',
      },
      {
        number: '02',
        title: '20-minute call',
        body: 'We discuss the problem, constraints, timeline and who needs to be involved.',
      },
      {
        number: '03',
        title: 'Written proposal',
        body: 'Scope, deliverables, timeline and a fixed fee. No surprises.',
      },
    ],
  },
  thankYou: {
    eyebrow: 'Message received',
    title: 'Thank you. We have your message.',
    body: 'We will reply within one business day. If your enquiry is urgent, email us directly.',
    nextTitle: 'While you wait',
    nextSteps: [
      'Read how the two-week AI & Data Audit works.',
      'Look at the reference architectures in the lab.',
      'Follow Mímir on LinkedIn.',
    ],
  },
  notFound: {
    title: 'This page is not here.',
    body: 'The link may be old, or the page may have moved. Try one of the routes below.',
  },
  legal: {
    privacy: {
      title: 'Privacy policy',
      updated: 'Last updated: 29 November 2026',
      intro:
        'This policy explains how Mímir Software Factory handles personal information when you use this website or contact us.',
      sections: [
        {
          heading: 'Who we are',
          paragraphs: [
            'Mímir Software Factory is a data and AI engineering practice based in Sydney, Australia, working with clients in Australia and Latin America. For privacy questions, contact us at mimirsoftwarefactory@gmail.com.',
          ],
        },
        {
          heading: 'Information we collect',
          paragraphs: [
            'We collect the information you choose to provide through the contact form: your name, email address, company, country and message. If you email us, we receive the contents of that email and any attachments.',
            'Our hosting and analytics providers may collect technical information such as your IP address, browser type, pages visited and referring URL. We use this to keep the site working and understand which pages are useful.',
          ],
        },
        {
          heading: 'How we use your information',
          paragraphs: [
            'We use your information to respond to your enquiry, assess whether there is a fit, provide services if we work together, improve the website, and meet legal or accounting obligations. We do not sell personal information.',
          ],
        },
        {
          heading: 'Legal bases',
          paragraphs: [
            'Depending on your location, we rely on your consent, our legitimate interests in responding to enquiries and operating the website, the performance of a contract, or compliance with legal obligations. This includes the Australian Privacy Principles, the Brazilian LGPD and applicable Latin American data protection laws.',
          ],
        },
        {
          heading: 'Sharing and processors',
          paragraphs: [
            'We use service providers to run the website and communications, including hosting, form processing, scheduling and analytics. These providers process information on our instructions and under their own privacy terms.',
            'We may also share information with professional advisers or authorities when required by law. We do not sell or rent personal information.',
          ],
        },
        {
          heading: 'International transfers',
          paragraphs: [
            'Our providers may process information in Australia, the United States, the European Union or other countries. Where required, we use contractual or other safeguards for international transfers.',
          ],
        },
        {
          heading: 'Retention',
          paragraphs: [
            'We keep enquiry information for up to 24 months unless we become a client relationship, in which case we keep records for the period required by law and our engagement terms. Analytics data is kept in aggregated or de-identified form where possible.',
          ],
        },
        {
          heading: 'Security',
          paragraphs: [
            'We use access controls, least-privilege access and encryption in transit. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
          ],
        },
        {
          heading: 'Your rights',
          paragraphs: [
            'Depending on your location, you may have the right to access, correct, delete or restrict the use of your personal information, object to processing, or request portability. You may also complain to your local data protection authority.',
            'To exercise a right, email mimirsoftwarefactory@gmail.com. We may need to verify your identity before responding.',
          ],
        },
        {
          heading: 'Cookies and analytics',
          paragraphs: [
            'This site does not use advertising cookies. If privacy-friendly analytics is enabled, it is designed to work without tracking cookies. Our hosting provider may keep standard server logs for security and reliability.',
          ],
        },
        {
          heading: 'Children',
          paragraphs: [
            'This website is intended for business audiences and is not directed to children under 16. We do not knowingly collect personal information from children.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: [
            'We may update this policy as the business or the law changes. The updated date at the top shows the latest version.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            'Questions or requests: mimirsoftwarefactory@gmail.com. You can also contact the Office of the Australian Information Commissioner (OAIC), the Brazilian National Data Protection Authority (ANPD) or your local authority.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of use',
      updated: 'Last updated: 29 November 2026',
      intro:
        'These terms govern your use of the Mímir Software Factory website. By using the site, you agree to them.',
      sections: [
        {
          heading: 'Website information',
          paragraphs: [
            'The content on this site is general information about our services and approach. It is not professional, legal, financial or technical advice, and it is not a substitute for a written engagement agreement.',
          ],
        },
        {
          heading: 'Engagements',
          paragraphs: [
            'Nothing on this website is an offer capable of acceptance. Any engagement is governed by a separate written agreement that sets out scope, deliverables, fees, intellectual property and liability.',
          ],
        },
        {
          heading: 'Intellectual property',
          paragraphs: [
            'Unless stated otherwise, the content, brand and design on this site are owned by Mímir Software Factory. You may view and share links to the site for normal business purposes. You may not copy, republish or use the content commercially without written permission.',
            'Reference architectures and code samples published in the lab may have their own licence, which will be stated with the material.',
          ],
        },
        {
          heading: 'Third-party links',
          paragraphs: [
            'The site may link to third-party websites and services. We do not control them and are not responsible for their content, availability or privacy practices.',
          ],
        },
        {
          heading: 'No guarantee of outcomes',
          paragraphs: [
            'Case studies, examples and reference designs describe approaches, not promises. Results depend on your data, team, systems and decisions. We do not guarantee a particular business outcome unless a written agreement says so.',
          ],
        },
        {
          heading: 'Limitation of liability',
          paragraphs: [
            'To the extent permitted by law, Mímir Software Factory is not liable for indirect, incidental or consequential loss arising from your use of this website. Nothing in these terms excludes rights that cannot be excluded by law.',
          ],
        },
        {
          heading: 'Privacy',
          paragraphs: [
            'Our handling of personal information is described in the privacy policy. By using the site, you acknowledge that policy.',
          ],
        },
        {
          heading: 'Governing law',
          paragraphs: [
            'These terms are governed by the laws of New South Wales, Australia. The courts of New South Wales have non-exclusive jurisdiction over disputes relating to the website.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: [
            'We may update these terms from time to time. The updated date at the top shows the latest version. Continued use of the site means you accept the updated terms.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            'Questions about these terms: mimirsoftwarefactory@gmail.com.',
          ],
        },
      ],
    },
  },
  seo: {
    home: {
      title: 'Mímir Software Factory: Data & AI engineering',
      description:
        'A senior data and AI engineering practice in Sydney, working across Australia and Latin America. Data platforms, analytics and production ML.',
    },
    services: {
      title: 'Data & AI consulting services',
      description:
        'AI and data audits, data platforms and AI/ML engineering. Fixed-scope engagements designed to leave your team with a system it can operate.',
    },
    audit: {
      title: 'AI & Data Audit',
      description:
        'A two-week, fixed-scope audit that scores AI use cases, reviews data readiness and produces a costed delivery roadmap.',
    },
    dataPlatforms: {
      title: 'Data platform consulting',
      description:
        'Pragmatic lakehouse and warehouse design, reliable pipelines, data quality and handover for mid-market teams.',
    },
    aiMl: {
      title: 'AI & ML engineering',
      description:
        'Take one high-value model or LLM use case to production with evaluation, deployment, monitoring and a documented handover.',
    },
    agenticAi: {
      title: 'Agentic AI engineering',
      description:
        'Put one AI agent into production with scoped tools, guardrails, evaluation and a runbook your team can operate.',
    },
    about: {
      title: 'About Mímir',
      description:
        'A deliberately small engineering practice based in Sydney, working with clients across Australia and Latin America.',
    },
    lab: {
      title: 'Lab & reference architectures',
      description:
        'Reference architectures and engineering patterns for data platforms and production AI, published for inspection.',
    },
    insights: {
      title: 'Insights on data platforms & AI',
      description:
        'Practical notes on data platforms, AI delivery and the decisions that determine whether a system survives production.',
    },
    resources: {
      title: 'Free templates and checklists',
      description:
        'Download the checklists and templates we use on data platform, AI audit and LLM evaluation engagements.',
    },
    caseStudies: {
      title: 'Case studies: delivered data platforms',
      description:
        'Anonymised notes from real data platform and AI engagements: the situation, the intervention, the evidence and what changed.',
    },
    contact: {
      title: 'Contact Mímir',
      description:
        'Tell us what you are trying to solve. A 20-minute conversation is enough to tell whether there is a fit.',
    },
    privacy: {
      title: 'Privacy policy',
      description:
        'How Mímir Software Factory collects, uses and protects personal information.',
    },
    terms: {
      title: 'Terms of use',
      description: 'The terms that govern use of the Mímir Software Factory website.',
    },
  },
}
