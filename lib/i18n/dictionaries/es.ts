import type { SiteContent } from '../types'
import { articleSlugs, caseStudySlugs } from '../routes'

export const es: SiteContent = {
  locale: 'es',
  brand: {
    name: 'Mímir Software Factory',
    descriptor: 'Ingeniería de datos e IA',
    tagline: 'Datos e IA, hechos para producción.',
  },
  nav: {
    services: 'Servicios',
    product: 'Producto',
    about: 'Sobre nosotros',
    lab: 'Laboratorio',
    insights: 'Artículos',
    caseStudies: 'Casos de estudio',
    resources: 'Recursos',
    contact: 'Contacto',
    cta: 'Iniciar conversación',
    menu: 'Abrir menú',
    close: 'Cerrar menú',
    language: 'Idioma',
    home: 'Inicio',
    primaryLabel: 'Navegación principal',
    footerLabel: 'Navegación del pie de página',
  },
  common: {
    skipToContent: 'Saltar al contenido',
    startConversation: 'Iniciar conversación',
    exploreAudit: 'Conocer la auditoría',
    seeServices: 'Ver servicios',
    readMore: 'Leer artículo',
    readAll: 'Leer todos los artículos',
    backToInsights: 'Volver a artículos',
    talkToFounder: 'Más sobre nosotros',
    viewLab: 'Ver el laboratorio',
    emailUs: 'Enviar correo',
    basedIn: 'Sydney, Australia · América Latina (remoto)',
    responseTime: 'Respondemos dentro de un día hábil.',
    learnMore: 'Saber más',
    takeaway: 'Conclusión',
    download: 'Descargar',
    browseResources: 'Ver recursos',
    locations: 'Sydney · Brasil · América Latina',
  },
  footer: {
    blurb:
      'Una consultoría de ingeniería de datos e IA con base en Sydney. Construimos las plataformas, pipelines y modelos que hacen que la IA funcione fuera del demo.',
    explore: 'Explorar',
    services: 'Servicios',
    company: 'Empresa',
    legal: 'Legal',
    contact: 'Contacto',
    location: 'Sydney, Australia · América Latina (remoto)',
    rights: 'Todos los derechos reservados.',
    privacy: 'Política de privacidad',
    terms: 'Términos de uso',
    linkedin: 'LinkedIn',
    instagram: 'Instagram',
    github: 'GitHub',
  },
  home: {
    hero: {
      eyebrow: 'Ingeniería de datos e IA · Sydney y América Latina',
      title: 'IA que llega a producción.',
      intro:
        'Mímir Software Factory diseña y construye plataformas de datos, pipelines y modelos que convierten pilotos de IA en sistemas confiables para empresas en crecimiento en Australia y América Latina.',
      note: 'Ingeniería senior · 9+ años · AWS, Azure y GCP',
    ticker: [
      'plan: 14 recursos · estimación ok',
      'política: 15/15 reglas ok',
      'apply: 22/22 pasos verdes',
      'entrega: runbook listo',
    ],
    stackLabel: 'Componentes usados en los carriles',
    },
    proof: [
      'Ingeniería de Datos',
      'Ingeniería de Plataforma',
      'Machine Learning',
      'IA Agéntica',
    ],
    diagram: {
      caption: 'Un camino de producción, no un demo.',
      nodes: ['Fuentes', 'Ingestión', 'Lakehouse', 'Modelos', 'Producción', 'Monitoreo'],
    },
    survey: {
      eyebrow: 'Cuestionario guiado',
      title: '¿No sabes por dónde empezar?',
      intro:
        'Responde cuatro preguntas y el asistente sugiere el proyecto que encaja con tu situación, con el razonamiento detrás de la recomendación. La conversación entera ocurre aquí en la página.',
      notes: [
        'Cuatro preguntas de opción múltiple, alrededor de un minuto',
        'No se necesita nada para empezar; el correo es opcional al final',
        'Terminas con un punto de partida específico y el porqué',
      ],
      advisorName: 'Asistente Mímir',
      statusLabel: 'En línea ahora',
      transcriptLabel: 'Conversación con el asistente',
      greeting:
        'Hola. Soy el asistente de Mímir. Cuatro preguntas, alrededor de un minuto, y te sugiero el mejor lugar para empezar. ¿Empezamos?',
      startLabel: 'Comenzar el cuestionario',
      questionLabel: 'Pregunta',
      questionOfLabel: 'de',
      typingLabel: 'El asistente está escribiendo',
      botLabel: 'Asistente Mímir',
      userLabel: 'Tú',
      resultIntro: 'Gracias. Con base en tus respuestas, aquí es donde yo empezaría.',
      resultEyebrow: 'Tu punto de partida',
      discussLabel: 'Hablar con nuestro equipo',
      exploreAllLabel: 'Ver todos los servicios',
      restartLabel: 'Empezar de nuevo',
      questions: [
        {
          id: 'stage',
          question: 'Primero, ¿dónde estás hoy con datos e IA?',
          choices: [
            { id: 'exploring', label: 'Explorando. Nada en producción todavía.' },
            { id: 'useCase', label: 'Tenemos un caso de uso en mente, nada construido.' },
            { id: 'fragile', label: 'Algo está construido, pero es frágil.' },
            { id: 'lost', label: 'Sinceramente, no lo sé. Por eso estoy aquí.' },
          ],
        },
        {
          id: 'data',
          question: '¿Qué tan sólidos están tus datos hoy?',
          choices: [
            { id: 'scattered', label: 'Dispersos entre herramientas y hojas de cálculo.' },
            { id: 'breaking', label: 'Ya hay pipelines, pero fallan.' },
            { id: 'solid', label: 'Una plataforma gobernada en la que confiamos.' },
            { id: 'unknown', label: 'Sinceramente, no lo sabemos.' },
          ],
        },
        {
          id: 'goal',
          question: '¿Qué resultado convertiría esto en un éxito?',
          choices: [
            { id: 'roadmap', label: 'Una hoja de ruta clara y con costos antes de invertir.' },
            { id: 'foundation', label: 'Una base en la que análisis e IA puedan confiar.' },
            { id: 'model', label: 'Un modelo de alto valor en producción.' },
            { id: 'agent', label: 'Un agente corriendo una operación real.' },
          ],
        },
        {
          id: 'path',
          question: 'Última pregunta. ¿Cómo quieres llegar allí?',
          choices: [
            { id: 'packaged', label: 'Un paquete fijo, listo para usar.' },
            { id: 'custom', label: 'Una construcción a medida para nuestro stack y equipo.' },
            { id: 'advise', label: 'Aconséjanos primero, luego decidimos.' },
          ],
        },
      ],
      results: {
        audit: {
          headline: 'Tu mejor punto de partida: la Auditoría de IA y Datos',
          reason:
            'Quieres claridad antes de comprometer presupuesto, y el estado de tus datos sigue siendo la pregunta abierta. La auditoría puntúa tus oportunidades, expone las brechas de datos y entrega una hoja de ruta con costos que puedes ejecutar o dejar para después.',
          bullets: [
            'Casos de uso puntuados por valor, viabilidad y riesgo',
            'Diagnóstico de madurez de datos con prioridades',
            'Hoja de ruta de entrega con fases y puntos de decisión',
          ],
          meta: '2 semanas · alcance fijo · lectura ejecutiva',
          cta: 'Ver la Auditoría de IA y Datos',
        },
        dataPlatforms: {
          headline: 'Tu mejor punto de partida: un proyecto de Plataformas de Datos',
          reason:
            'La ambición está clara, pero la base es lo que sigue fallando. Un proyecto de alcance fijo entrega un lakehouse o warehouse pragmático, pipelines confiables y responsabilidades que tu equipo puede sostener después de la transición.',
          bullets: [
            'Decisiones de arquitectura registradas por escrito',
            'Pipelines de ingesta y transformación',
            'Controles de calidad y observabilidad desde el inicio',
          ],
          meta: 'Alcance fijo · diseñado para la transición',
          cta: 'Ver Plataformas de Datos',
        },
        aiMl: {
          headline: 'Tu mejor punto de partida: un sprint de IA/ML',
          reason:
            'Tienes un caso de uso y datos en los que confías, exactamente lo que un build enfocado necesita. Un modelo de alto valor llevado a producción con evaluación, monitoreo y un runbook que tu equipo domina.',
          bullets: [
            'Un conjunto de evaluación acordado antes de construir',
            'Un pipeline de modelo o LLM, en producción',
            'Monitoreo y runbook para la transición',
          ],
          meta: 'Un modelo · producción, no un demo',
          cta: 'Ver Ingeniería de IA/ML',
        },
        agenticAi: {
          headline: 'Tu mejor punto de partida: un proyecto de IA Agéntica',
          reason:
            'La operación que quieres automatizar es el objetivo correcto para un primer agente. Un proyecto de alcance fijo entrega un agente con herramientas delimitadas, guardrails y un modelo operativo que tu equipo puede operar.',
          bullets: [
            'Encuadre del caso de uso y de los riesgos primero',
            'Un agente con herramientas delimitadas y guardrails',
            'Evaluación y runbook para la operación',
          ],
          meta: 'Un agente · diseñado para ser operado',
          cta: 'Ver IA Agéntica',
        },
        product: {
          headline: 'Tu mejor punto de partida: el producto data-foundation',
          reason:
            'Prefieres un paquete fijo a una construcción a medida, y la prioridad es una base en la que análisis e IA puedan confiar. data-foundation entrega ese lakehouse gobernado en tus propias cuentas, configurado por un archivo por ambiente.',
          bullets: [
            'Un lakehouse gobernado en tus cuentas',
            'Pipelines y gobernanza en todas las capas',
            'Costo estimado antes de cada cambio',
          ],
          meta: 'Producto · alcance fijo · en tus cuentas',
          cta: 'Ver data-foundation',
        },
      },
      email: {
        question:
          'Una última cosa. ¿Quieres esta recomendación por correo? Deja tu nombre y tu dirección y la enviamos, y seguimos desde ahí.',
        nameInputLabel: 'Tu nombre',
        namePlaceholder: 'Tu nombre',
        nameRequiredLabel: 'Por favor, dinos tu nombre.',
        inputLabel: 'Tu correo',
        placeholder: 'tu@empresa.com',
        sendLabel: 'Enviar',
        skipLabel: 'No, gracias',
        invalidLabel: 'Eso no parece una dirección de correo válida.',
        pendingLabel: 'Enviando',
        doneMessage:
          'Listo, gracias. Tu recomendación llegó a nuestro equipo y te contactamos desde ahí.',
        errorMessage:
          'El envío no funcionó. Inténtalo de nuevo en un momento, o habla directamente con nuestro equipo.',
        skippedMessage:
          'Sin problema. La recomendación de arriba es tuya, y puedes empezar de nuevo cuando quieras.',
        privacyNote:
          'Tu nombre y tu correo solo se usan para dar seguimiento a esta recomendación.',
        privacyLinkLabel: 'Política de privacidad',
      },
    },
    gap: {
      eyebrow: 'La brecha',
      title: 'La mayoría de los proyectos de IA se estancan entre el demo y producción.',
      intro:
        'El modelo rara vez es el problema. La base de datos, la transición y el modelo operativo suelen serlo.',
      items: [
        {
          number: '01',
          title: 'Pilotos sin camino a producción',
          body: 'Un notebook prometedor se convierte en una iniciativa estancada porque nadie es responsable de los pipelines, la evaluación, el despliegue o el monitoreo.',
        },
        {
          number: '02',
          title: 'Bases de datos que no soportan la carga',
          body: 'Fuentes fragmentadas, extracciones manuales y responsabilidades poco claras hacen que cada modelo sea más difícil de construir y de confiar.',
        },
        {
          number: '03',
          title: 'Transiciones que pierden el contexto',
          body: 'Las agencias se van, los consultores rotan y el equipo hereda un sistema que nadie puede operar ni explicar.',
        },
      ],
    },
    audit: {
      eyebrow: 'Comienza aquí',
      title: 'Una auditoría de IA y datos de dos semanas.',
      intro:
        'Un proyecto de alcance fijo para encontrar los casos de uso que vale la pena construir, exponer las brechas de datos y entregarte una hoja de ruta con costos que puedes ejecutar.',
      duration: '2 semanas · alcance fijo',
      deliverablesTitle: 'Lo que recibes',
      deliverables: [
        'Mapa de oportunidades: casos de uso puntuados por valor, viabilidad y riesgo',
        'Diagnóstico de madurez de datos: brechas, responsables y prioridades de remediación',
        'Arquitectura de referencia: un objetivo pragmático para tu stack y tu equipo',
        'Hoja de ruta de entrega: fases, dependencias y puntos de decisión',
        'Presentación ejecutiva: una recomendación clara, no una pila de diapositivas',
      ],
      cta: 'Conversar sobre la auditoría',
      note: 'Cada proyecto se dimensiona y cotiza de forma individual. Recibes una propuesta escrita después de una llamada de 20 minutos.',
    },
    services: {
      eyebrow: 'Servicios',
      title: 'De la ambición con datos a un sistema funcionando.',
      intro:
        'Comienza con una auditoría, construye la base, lleva un modelo a producción o pon un agente a trabajar. Cada proyecto tiene alcance fijo y está diseñado para dejar algo que tu equipo pueda operar.',
      items: [
        {
          key: 'audit',
          number: '01',
          title: 'Auditoría de IA y Datos',
          outcome: 'Encuentra los casos de uso que vale la pena construir.',
          description:
            'Una auditoría de dos semanas, con alcance fijo, que puntúa oportunidades, expone brechas de datos y produce una hoja de ruta con costos.',
          deliverables: ['Mapa de oportunidades', 'Diagnóstico de datos', 'Arquitectura objetivo', 'Hoja de ruta'],
        },
        {
          key: 'dataPlatforms',
          number: '02',
          title: 'Plataformas de Datos',
          outcome: 'Construye la base de la que dependen analytics e IA.',
          description:
            'Un lakehouse o warehouse pragmático, pipelines confiables y responsabilidades claras, diseñado para el equipo que lo va a operar.',
          deliverables: ['Decisiones de arquitectura', 'Ingestión y transformación', 'Calidad y observabilidad', 'Transición'],
        },
        {
          key: 'aiMl',
          number: '03',
          title: 'Ingeniería de IA y ML',
          outcome: 'Lleva un modelo de alto valor a producción.',
          description:
            'Un sprint enfocado con evaluación, despliegue, monitoreo y un runbook que tu equipo puede asumir.',
          deliverables: ['Conjunto de evaluación', 'Pipeline de modelo o LLM', 'Despliegue y monitoreo', 'Runbook'],
        },
        {
          key: 'agenticAi',
          number: '04',
          title: 'IA Agéntica',
          outcome: 'Pon agentes a trabajar en operaciones reales.',
          description:
            'Diseña y despliega un agente de IA con herramientas acotadas, guardrails, evaluación y un modelo operativo que tu equipo pueda ejecutar.',
          deliverables: ['Caso de uso y riesgos', 'Arquitectura del agente', 'Guardrails y evaluación', 'Runbook'],
        },
      ],
    },
    founder: {
      eyebrow: 'Con quién trabajas',
      title: 'Talento sénior, acceso directo.',
      quote:
        'No necesitas otra capa de gerentes de cuenta. Necesitas a alguien que haya construido y operado el sistema.',
      body: 'Mímir es una consultora senior de ingeniería de datos e IA liderada por Leandro Alves, ingeniero con más de 9 años diseñando plataformas de datos en la nube, pipelines en tiempo real y sistemas de ML en producción en equipos de finanzas, retail e industria. Trabajas directamente con el ingeniero que construye tu plataforma, desde la primera conversación hasta la transición.',
      name: 'Leandro Alves',
      role: 'Fundador y consultor principal',
      credentials: [
        '9+ años en ingeniería de datos, analytics y ML',
        'Multi-cloud: AWS, Azure y GCP',
        'Sistemas financieros, retail e industria',
        'Base en Sydney, trabajando en Australia y América Latina',
      ],
      languages: 'Trabajamos en inglés, portugués y español.',
      cta: 'Leer la historia completa',
    },
    approach: {
      eyebrow: 'Cómo trabajamos',
      title: 'Pequeño, sénior y responsable.',
      intro: 'Un modelo operativo simple, diseñado para reducir riesgo y dejar a tu equipo más fuerte.',
      steps: [
        {
          number: '01',
          title: 'Diagnosticar',
          body: 'Mapeamos el problema, los datos y las restricciones antes de proponer una construcción.',
        },
        {
          number: '02',
          title: 'Diseñar',
          body: 'Acordamos el sistema más pequeño capaz de probar valor, con trade-offs explícitos.',
        },
        {
          number: '03',
          title: 'Construir',
          body: 'Entregamos en ciclos cortos, con software funcionando, demos semanales y decisiones escritas.',
        },
        {
          number: '04',
          title: 'Operar',
          body: 'Documentamos, monitoreamos y hacemos la transición. El código, la infraestructura y el conocimiento son tuyos.',
        },
      ],
    },
    lab: {
      eyebrow: 'Laboratorio',
      title: 'Trabajo de referencia, no promesas de catálogo.',
      intro:
        'Publicamos las arquitecturas y los patrones de ingeniería que usamos, para que puedas evaluar el razonamiento antes de contratarnos.',
      items: [
        {
          title: 'Lakehouse para empresas medianas en AWS',
          body: 'S3 e Iceberg, transformaciones con dbt, Athena para exploración, Redshift para servir, orquestación y control de costos.',
          tag: 'Arquitectura de referencia',
        },
        {
          title: 'Harness de evaluación de LLMs',
          body: 'Una forma repetible de probar recuperación, prompts y cambios de modelo contra un conjunto de evaluación específico del negocio antes de publicar.',
          tag: 'Patrón de ingeniería',
        },
      ],
      cta: 'Ver el laboratorio',
    },
    insights: {
      eyebrow: 'Artículos',
      title: 'Notas prácticas de trabajo en producción.',
      intro:
        'Textos cortos y específicos sobre plataformas de datos, entrega de IA y las decisiones que determinan si un sistema sobrevive al contacto con la realidad.',
    },
    caseStudy: {
      eyebrow: 'Trabajo entregado',
      title: 'De cuatro silos a un lakehouse gobernado.',
      intro:
        'Cuatro sistemas de crédito en dos países, sin equipo de datos y sin números compartidos. Entregamos una plataforma gobernada como código, con un asistente de IA de solo lectura sobre métricas gobernadas, en la cuenta AWS del cliente.',
      meta: 'Servicios financieros · Australia y EE. UU. · lane AWS-nativa',
      stackLabel: 'Stack',
      stack: [
        'AWS Redshift',
        'dbt',
        'Terraform',
        'GitHub Actions',
        'Capa semántica',
        'Asistente MCP',
      ],
      cta: 'Leer el caso de estudio',
    },
    faq: {
      eyebrow: 'Preguntas',
      title: 'Lo que suelen preguntar los compradores.',
      items: [
        {
          question: '¿Cómo es un proyecto típico?',
          answer:
            'La mayoría comienza con la auditoría de IA y datos de dos semanas. Si el caso es fuerte, avanzamos a un sprint de construcción con alcance fijo. También apoyamos equipos de forma continua en MLOps o liderazgo de datos fraccional.',
        },
        {
          question: '¿Cuánto cuesta?',
          answer:
            'Cada proyecto se define de forma individual. Después de una llamada de 20 minutos, recibes una propuesta escrita con entregables, cronograma y honorarios fijos. Sin sorpresas.',
        },
        {
          question: '¿Trabajan con nuestro equipo y proveedores actuales?',
          answer:
            'Sí. Trabajamos junto a ingenieros internos, equipos de analytics y proveedores de nube o BI. Documentamos decisiones y evitamos dependencias.',
        },
        {
          question: '¿Cómo manejan la seguridad de datos y la propiedad intelectual?',
          answer:
            'Acordamos accesos, entornos y tratamiento de datos antes de empezar. El código, la infraestructura y la documentación son tuyos. Podemos trabajar dentro de tu cuenta de nube y bajo tus políticas de seguridad.',
        },
        {
          question: 'No estamos seguros de tener datos para IA. ¿Es un problema?',
          answer:
            'A menudo ese es el hallazgo real. La auditoría expone las brechas temprano, para que corrijas la base antes de gastar en modelos.',
        },
        {
          question: '¿Trabajan remotamente?',
          answer:
            'Sí. Trabajamos con clientes en Australia y América Latina, con comunicación asíncrona y solapamiento agendado. Nuestra base es Sydney.',
        },
      ],
    },
    cta: {
      title: 'Trae el problema, no un brief pulido.',
      body: 'Una conversación de 20 minutos alcanza para saber si hay encaje. Si no lo hay, lo diremos.',
      primary: 'Iniciar conversación',
      secondary: 'Leer sobre la auditoría',
    },
  },
  services: {
    hub: {
      eyebrow: 'Servicios',
      title: 'Cuatro formas de pasar de la ambición con datos a un sistema funcionando.',
      intro:
        'Comienza con una auditoría, construye la base, lleva un modelo a producción o pon un agente a trabajar. Cada proyecto tiene alcance fijo y está diseñado para dejar algo que tu equipo pueda operar.',
      items: [
        {
          key: 'audit',
          number: '01',
          title: 'Auditoría de IA y Datos',
          outcome: 'Encuentra los casos de uso que vale la pena construir.',
          description:
            'Una auditoría de dos semanas, con alcance fijo, que puntúa oportunidades, expone brechas de datos y produce una hoja de ruta con costos.',
          deliverables: ['Mapa de oportunidades', 'Diagnóstico de datos', 'Arquitectura objetivo', 'Hoja de ruta'],
        },
        {
          key: 'dataPlatforms',
          number: '02',
          title: 'Plataformas de Datos',
          outcome: 'Construye la base de la que dependen analytics e IA.',
          description:
            'Un lakehouse o warehouse pragmático, pipelines confiables y responsabilidades claras, diseñado para el equipo que lo va a operar.',
          deliverables: ['Decisiones de arquitectura', 'Ingestión y transformación', 'Calidad y observabilidad', 'Transición'],
        },
        {
          key: 'aiMl',
          number: '03',
          title: 'Ingeniería de IA y ML',
          outcome: 'Lleva un modelo de alto valor a producción.',
          description:
            'Un sprint enfocado con evaluación, despliegue, monitoreo y un runbook que tu equipo puede asumir.',
          deliverables: ['Conjunto de evaluación', 'Pipeline de modelo o LLM', 'Despliegue y monitoreo', 'Runbook'],
        },
        {
          key: 'agenticAi',
          number: '04',
          title: 'IA Agéntica',
          outcome: 'Pon agentes a trabajar en operaciones reales.',
          description:
            'Un agente en producción con herramientas acotadas, guardrails, evaluación y un runbook que tu equipo puede asumir.',
          deliverables: ['Caso de uso y riesgos', 'Arquitectura del agente', 'Guardrails y evaluación', 'Runbook'],
        },
      ],
      processTitle: 'Cómo definimos el alcance',
      processIntro: 'Cada proyecto se dimensiona de forma individual. Una conversación corta alcanza para definir bien el trabajo.',
      process: [
        {
          number: '01',
          title: 'Llamada de 20 minutos',
          body: 'Hablamos del problema, las restricciones, el plazo y quiénes deben estar involucrados.',
        },
        {
          number: '02',
          title: 'Propuesta escrita',
          body: 'Dentro de dos días hábiles recibes alcance, entregables, cronograma y honorarios fijos.',
        },
        {
          number: '03',
          title: 'Contrato de alcance fijo',
          body: 'Acordamos criterios de éxito, accesos y fecha de inicio. Sin sorpresas por hora.',
        },
      ],
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          question: '¿Hacen asignación de personal?',
          answer:
            'No por defecto. Preferimos resultados con alcance fijo. Para trabajo continuo, ofrecemos un acuerdo mensual de MLOps o liderazgo de datos fraccional.',
        },
        {
          question: '¿Podemos empezar con algo pequeño?',
          answer:
            'Sí. La auditoría está diseñada como un primer paso de bajo riesgo. Produce una hoja de ruta que puedes ejecutar con nosotros o con otro equipo.',
        },
        {
          question: '¿Qué industrias conocen mejor?',
          answer:
            'Finanzas, retail y operaciones industriales, con experiencia adicional en consultoría y equipos de tecnología. Los patrones de ingeniería se transfieren; el contexto del dominio es parte del diagnóstico.',
        },
      ],
      ctaTitle: '¿No sabes qué proyecto encaja?',
      ctaBody: 'Cuéntanos qué estás tratando de resolver. Recomendamos el siguiente paso más pequeño y útil.',
    },
    audit: {
      eyebrow: 'Auditoría de IA y Datos',
      title: 'Encuentra los casos de uso que vale la pena construir.',
      intro:
        'Una auditoría de dos semanas, con alcance fijo, para equipos que necesitan una respuesta clara sobre dónde la IA y los datos pueden crear valor, y qué hará falta para llegar ahí.',
      forWhoTitle: 'Para quién es',
      forWho: [
        'Liderazgos evaluando una inversión en IA',
        'Equipos de datos con fuentes fragmentadas y prioridades poco claras',
        'Empresas que ya corrieron un piloto y necesitan un camino a producción',
      ],
      problemTitle: 'El problema',
      problem:
        'Las propuestas de IA suelen empezar con una tecnología buscando un problema. La auditoría empieza por el resultado de negocio y luego prueba si los datos, el modelo operativo y la economía lo sostienen.',
      deliverablesTitle: 'Entregables',
      deliverables: [
        {
          title: 'Mapa de oportunidades',
          body: 'Casos de uso puntuados por valor de negocio, madurez de datos, esfuerzo y riesgo.',
        },
        {
          title: 'Diagnóstico de madurez de datos',
          body: 'Inventario de fuentes, brechas de calidad, responsables y prioridades de remediación.',
        },
        {
          title: 'Arquitectura objetivo',
          body: 'Una arquitectura de referencia pragmática que encaja con tu stack, equipo y restricciones.',
        },
        {
          title: 'Hoja de ruta de entrega',
          body: 'Un plan por fases, con dependencias, puntos de decisión y la primera construcción recomendada.',
        },
        {
          title: 'Presentación ejecutiva',
          body: 'Una recomendación clara y los trade-offs detrás de ella.',
        },
      ],
      processTitle: 'Cómo funcionan las dos semanas',
      process: [
        {
          number: '01',
          title: 'Enmarcar',
          body: 'Entrevistas con stakeholders de negocio y tecnología. Criterios de éxito, restricciones y plazo de decisión.',
        },
        {
          number: '02',
          title: 'Inspeccionar',
          body: 'Datos, sistemas, accesos e iniciativas existentes. Buscamos evidencia, no opiniones.',
        },
        {
          number: '03',
          title: 'Puntuar',
          body: 'Casos de uso evaluados por valor, viabilidad, riesgo y tiempo hasta la evidencia.',
        },
        {
          number: '04',
          title: 'Recomendar',
          body: 'Una hoja de ruta escrita y una presentación ejecutiva. Sales con una decisión, no con un deck.',
        },
      ],
      outcomesTitle: 'Qué cambia',
      outcomes: [
        'Una lista priorizada de casos de uso',
        'Una visión realista de la madurez de los datos',
        'Una arquitectura objetivo y la primera construcción',
        'Una hoja de ruta que tu equipo puede asumir',
      ],
      faqTitle: 'Preguntas sobre la auditoría',
      faqs: [
        {
          question: '¿Es una auditoría técnica o de negocio?',
          answer:
            'Ambas. Evaluamos valor de negocio y viabilidad técnica juntos, porque cada uno por separado lleva a malas decisiones.',
        },
        {
          question: '¿Necesitamos datos limpios primero?',
          answer:
            'No. Esperamos brechas. La auditoría muestra cuáles importan y cuáles pueden esperar.',
        },
        {
          question: '¿Qué necesitan de nosotros?',
          answer:
            'Un patrocinador, acceso a las personas que conocen los datos y sistemas, y algunas horas de tiempo de los stakeholders durante dos semanas.',
        },
        {
          question: '¿Qué pasa después de la auditoría?',
          answer:
            'Puedes ejecutar la hoja de ruta con tu equipo, con nosotros o con otro proveedor. Si construimos juntos, el valor de la auditoría se descuenta de la implementación.',
        },
      ],
      ctaTitle: 'Empieza con una decisión clara.',
      ctaBody: 'Una llamada de 20 minutos alcanza para saber si una auditoría es el siguiente paso correcto.',
    },
    dataPlatforms: {
      eyebrow: 'Plataformas de Datos',
      title: 'Construye la base de la que dependen analytics e IA.',
      intro:
        'Diseña y entrega una plataforma de datos pragmática, ya sea lakehouse o warehouse, batch o streaming, que tu equipo pueda operar, pagar y extender.',
      forWhoTitle: 'Para quién es',
      forWho: [
        'Empresas que crecieron más allá de planillas y extracciones manuales',
        'Equipos con warehouses, lakes y herramientas de BI fragmentados',
        'Organizaciones que se preparan para IA pero están bloqueadas por calidad y acceso a datos',
      ],
      problemTitle: 'El problema',
      problem:
        'Una plataforma no es una compra de herramienta. Es un conjunto de decisiones sobre responsabilidad, modelado, ingestión, calidad, costo y acceso. Si esas decisiones están mal, cada proyecto posterior paga la cuenta.',
      deliverablesTitle: 'Entregables',
      deliverables: [
        {
          title: 'Arquitectura y registro de decisiones',
          body: 'Un diseño objetivo con los trade-offs escritos, no implícitos.',
        },
        {
          title: 'Ingestión y transformación',
          body: 'Pipelines para las fuentes que importan, con schemas, pruebas y responsables claros.',
        },
        {
          title: 'Modelado y calidad de datos',
          body: 'Un modelo en el que tus analistas puedan confiar, con controles que fallen de forma visible.',
        },
        {
          title: 'Orquestación y observabilidad',
          body: 'Agendas, reintentos, alertas y los pequeños detalles operativos que deciden si una plataforma sobrevive.',
        },
        {
          title: 'Documentación y transición',
          body: 'Runbooks, diagramas y una transferencia de conocimiento con el equipo que va a operar.',
        },
      ],
      processTitle: 'Cómo construimos',
      process: [
        {
          number: '01',
          title: 'Diagnosticar',
          body: 'Inventariar fuentes, consumidores, dolores actuales y las decisiones ya restringidas.',
        },
        {
          number: '02',
          title: 'Diseñar',
          body: 'Elegir la arquitectura más pequeña que cubra los próximos 12 meses, no los próximos cinco años.',
        },
        {
          number: '03',
          title: 'Construir',
          body: 'Entregar en porciones verticales con datos funcionando, pruebas y demos semanales.',
        },
        {
          number: '04',
          title: 'Transición',
          body: 'Documentar, monitorear y entrenar al equipo. La plataforma no debe depender de nosotros.',
        },
      ],
      outcomesTitle: 'Qué cambia',
      outcomes: [
        'Una plataforma que tu equipo puede operar',
        'Menos extracciones manuales y fallas silenciosas',
        'Responsabilidades y controles de calidad claros',
        'Un modelo de costo que puedes defender',
      ],
      faqTitle: 'Preguntas sobre plataformas',
      faqs: [
        {
          question: '¿Con qué nube trabajan?',
          answer:
            'AWS, Azure y GCP. Elegimos según tus inversiones, equipo y restricciones actuales, no según una alianza.',
        },
        {
          question: '¿Trabajan con nuestro stack actual?',
          answer:
            'Sí. Preferimos mejorar lo que tienes antes de agregar herramientas. Reemplazar todo rara vez es el camino más barato.',
        },
        {
          question: '¿Construyen dashboards?',
          answer:
            'Construimos los modelos y, cuando hace falta, la capa semántica y los dashboards. No somos una fábrica de dashboards; el objetivo es una capa de decisión confiable.',
        },
        {
          question: '¿Cómo controlan el costo de nube?',
          answer:
            'El costo es una restricción de diseño desde el primer día: layout de almacenamiento, patrones de consulta, dimensionamiento del warehouse, retención y aislamiento de workloads. Dejamos un modelo de costo, no una factura sorpresa.',
        },
      ],
      ctaTitle: 'Corrige la base antes del próximo modelo.',
      ctaBody: 'Cuéntanos qué está fallando. Diremos si es un problema de plataforma o algo más pequeño.',
    },
    aiMl: {
      eyebrow: 'Ingeniería de IA y ML',
      title: 'Lleva un modelo de alto valor a producción.',
      intro:
        'Un sprint de construcción enfocado que convierte un caso de uso validado en un sistema monitoreado y documentado que tu equipo puede operar.',
      forWhoTitle: 'Para quién es',
      forWho: [
        'Equipos con un prototipo prometedor y ningún camino a producción',
        'Empresas que necesitan un proceso repetible de evaluación y despliegue',
        'Equipos de producto y datos que agregan funciones de ML o LLM a un producto existente',
      ],
      problemTitle: 'El problema',
      problem:
        'Un notebook no es un producto. Producción exige evaluación, contratos de datos, despliegue, monitoreo, rollback y un responsable claro. Construimos esas piezas alrededor de un caso de uso.',
      deliverablesTitle: 'Entregables',
      deliverables: [
        {
          title: 'Encuadre del problema y métricas de éxito',
          body: 'Una definición medible de lo que es bueno, incluyendo el costo de equivocarse.',
        },
        {
          title: 'Baseline y conjunto de evaluación',
          body: 'Un baseline simple primero, luego un conjunto de evaluación representativo que puedes reutilizar.',
        },
        {
          title: 'Pipeline de modelo o LLM',
          body: 'El pipeline más pequeño que cumple el estándar de calidad, con contratos de datos y prompts.',
        },
        {
          title: 'Despliegue y monitoreo',
          body: 'Un camino a producción con rollback, controles de calidad y visibilidad de costos.',
        },
        {
          title: 'Runbook y transición',
          body: 'Qué observar, qué cambiar y cómo investigar una regresión.',
        },
      ],
      processTitle: 'Cómo construimos',
      process: [
        {
          number: '01',
          title: 'Enmarcar',
          body: 'Definir el usuario, la decisión, la métrica y los modos de falla aceptables.',
        },
        {
          number: '02',
          title: 'Baseline',
          body: 'Construir el baseline más simple y creíble, y un conjunto de evaluación antes de optimizar.',
        },
        {
          number: '03',
          title: 'Construir',
          body: 'Iterar en el modelo o pipeline con evidencia semanal, no con opiniones.',
        },
        {
          number: '04',
          title: 'Operar',
          body: 'Desplegar, monitorear, documentar y hacer la transición. Dejar al equipo capaz de operar.',
        },
      ],
      outcomesTitle: 'Qué cambia',
      outcomes: [
        'Un sistema funcionando con calidad medible',
        'Un conjunto de evaluación que puedes reutilizar',
        'Monitoreo y rollback',
        'Un equipo que entiende el sistema',
      ],
      faqTitle: 'Preguntas sobre entrega de IA/ML',
      faqs: [
        {
          question: '¿Construyen aplicaciones con LLM?',
          answer:
            'Sí, cuando es la herramienta correcta. Nos enfocamos en recuperación, evaluación, costo y confiabilidad, no en demos.',
        },
        {
          question: '¿Ofrecen soporte continuo?',
          answer:
            'Sí, mediante un acuerdo mensual de MLOps o liderazgo de datos fraccional cuando tiene sentido.',
        },
        {
          question: '¿Quién es dueño del modelo y del código?',
          answer:
            'Tú. Documentamos y transferimos todo lo que construimos, incluyendo conjuntos de evaluación y runbooks.',
        },
        {
          question: '¿Y si el modelo no alcanza la meta?',
          answer:
            'Acordamos criterios de interrupción antes de la construcción. Si la evidencia dice parar, paramos y entregamos los hallazgos en lugar de extender el proyecto.',
        },
      ],
      ctaTitle: 'Un caso de uso, tomado en serio.',
      ctaBody: 'Trae el prototipo o el problema. Diremos qué exige producción realmente.',
    },
    agenticAi: {
      eyebrow: 'IA Agéntica',
      title: 'Pon agentes a trabajar en operaciones reales.',
      intro:
        'Un proyecto enfocado para diseñar, construir y operar un agente de IA que usa tus herramientas y datos, con los guardrails y la evaluación que exige un sistema de producción.',
      forWhoTitle: 'Para quién es',
      forWho: [
        'Equipos que exploran agentes para soporte, operaciones o conocimiento interno',
        'Empresas con un caso de uso validado y sin una forma segura de desplegarlo',
        'Equipos de plataforma que necesitan una arquitectura de agentes gobernable',
      ],
      problemTitle: 'El problema',
      problem:
        'Un demo de agente es fácil. Producción no lo es. Los agentes necesitan herramientas acotadas, permisos, reintentos, escalamiento humano, evaluación, control de costos y un responsable cuando algo falla. La mayoría de los pilotos omite esas piezas y se estanca.',
      deliverablesTitle: 'Entregables',
      deliverables: [
        {
          title: 'Caso de uso y riesgos',
          body: 'Un flujo que vale automatizar, las decisiones que el agente puede tomar y las que no.',
        },
        {
          title: 'Arquitectura del agente',
          body: 'Orquestación, herramientas, memoria y recuperación, con límites claros entre ellas.',
        },
        {
          title: 'Guardrails y permisos',
          body: 'Acceso acotado a herramientas, pasos de confirmación, escalamiento humano y logs de auditoría.',
        },
        {
          title: 'Harness de evaluación',
          body: 'Un conjunto de pruebas del negocio, chequeos de regresión y un gate de release.',
        },
        {
          title: 'Despliegue y runbook',
          body: 'Monitoreo, límites de costo, rollback y una transición documentada.',
        },
      ],
      processTitle: 'Cómo lo construimos',
      process: [
        {
          number: '01',
          title: 'Enmarcar',
          body: 'Define el flujo, las decisiones y el costo de una acción incorrecta.',
        },
        {
          number: '02',
          title: 'Acotar',
          body: 'Dale al agente el menor conjunto de herramientas y datos que necesita, con permisos explícitos.',
        },
        {
          number: '03',
          title: 'Evaluar',
          body: 'Construye el conjunto de pruebas antes de ajustar el agente, luego itera con evidencia.',
        },
        {
          number: '04',
          title: 'Operar',
          body: 'Despliega con monitoreo, escalamiento y un runbook que el equipo pueda seguir.',
        },
      ],
      outcomesTitle: 'Qué cambia',
      outcomes: [
        'Un agente en producción, no diez demos',
        'Permisos y rutas de escalamiento claras',
        'Evidencia de que la calidad se mantiene en el tiempo',
        'Visibilidad de costos y fallas',
      ],
      faqTitle: 'Preguntas sobre IA agéntica',
      faqs: [
        {
          question: '¿Necesitamos un modelo o proveedor específico?',
          answer:
            'No. Elegimos modelos y frameworks según la tarea, la residencia de los datos, el costo y tu stack actual.',
        },
        {
          question: '¿Cómo evitan que un agente haga algo incorrecto?',
          answer:
            'Limitando herramientas y permisos, agregando pasos de confirmación para acciones irreversibles y monitoreando resultados. La autonomía se gana, no se asume.',
        },
        {
          question: '¿Esto se conecta con nuestros sistemas internos?',
          answer:
            'Sí, mediante APIs o herramientas acotadas. Empezamos con acceso de solo lectura y ampliamos solo cuando la evidencia lo respalda.',
        },
        {
          question: '¿Y el costo?',
          answer:
            'Los costos de tokens y herramientas son parte del diseño. Fijamos presupuestos, seguimos el uso y dejamos un modelo de costo en el runbook.',
        },
      ],
      ctaTitle: 'Empieza con un flujo, no con una plataforma.',
      ctaBody: 'Trae un proceso que quieras automatizar. Diremos si un agente es la herramienta correcta y qué exige producción.',
    },
  },
  about: {
    eyebrow: 'Sobre Mímir',
    title: 'Un estudio pequeño para trabajo serio de datos e IA.',
    intro:
      'Mímir Software Factory es una consultora senior de ingeniería de datos e IA con base en Sydney y clientes en Australia y América Latina.',
    storyTitle: 'Por qué Mímir',
    story: [
      'El nombre viene de la mitología nórdica: Mímir era el guardián del pozo de la sabiduría. La idea es simple: las buenas decisiones empiezan con una comprensión profunda y honesta de los datos.',
      'Somos deliberadamente pequeños. Trabajas directamente con el ingeniero que construye tu plataforma, no con un equipo de entrega rotativo. Eso significa menos transiciones, decisiones más rápidas y responsabilidad por el resultado.',
      'Nuestro trabajo está donde se encuentran la ingeniería de datos, analytics y machine learning: las bases poco glamorosas que determinan si un sistema de IA sobrevive a producción.',
    ],
    valuesTitle: 'Lo que valoramos',
    values: [
      {
        title: 'Evidencia por encima del hype',
        body: 'Probamos el caso de negocio antes de escribir código de modelo.',
      },
      {
        title: 'Aburrido donde importa',
        body: 'Pipelines confiables, responsabilidad clara y decisiones documentadas vencen a los demos ingeniosos.',
      },
      {
        title: 'Sin dependencia',
        body: 'El código, la infraestructura y el conocimiento son tuyos. Documentamos mientras construimos.',
      },
      {
        title: 'Comunicación directa',
        body: 'Lenguaje simple, trade-offs claros y ninguna capa de gerente de cuenta.',
      },
    ],
    guaranteesTitle: 'Cómo reducimos el riesgo',
    guarantees: [
      'Alcance y honorarios fijos acordados antes del inicio',
      'Demos semanales y registros escritos de decisiones',
      'El código, la infraestructura y la documentación son tuyos',
      'Una transición documentada, no una dependencia',
      'Criterios explícitos de interrupción en cada construcción',
    ],
    founderTitle: 'Con quién trabajas',
    founderName: 'Leandro Alves',
    founderRole: 'Fundador y consultor principal',
    founderBody:
      'Ingeniero de datos e IA con más de 9 años diseñando plataformas de datos en la nube, pipelines en tiempo real y sistemas de ML en producción. Ingeniero graduado de la UFSC, Brasil. Base en Sydney, trabajando con clientes en Australia y América Latina.',
    credentialsTitle: 'Formación',
    credentials: [
      'AWS, Azure y GCP',
      'Ingeniería de datos, analytics y MLOps',
      'Sistemas financieros, retail e industria',
      'Ingeniería graduada de la UFSC, Brasil',
    ],
    languagesTitle: 'Idiomas',
    languagesBody: 'Trabajamos en inglés, portugués y español.',
    ctaTitle: 'Una conversación directa, no un proceso de ventas.',
    ctaBody: 'Cuéntanos qué estás tratando de resolver. Diremos si somos el encaje correcto.',
  },
  lab: {
    eyebrow: 'Laboratorio',
    title: 'Trabajo de referencia que puedes inspeccionar.',
    intro:
      'Publicamos las arquitecturas y los patrones de ingeniería detrás de nuestro trabajo. Es una forma de evaluar el razonamiento antes de un proyecto pago.',
    architecturesTitle: 'Arquitecturas de referencia',
    problemLabel: 'Problema',
    approachLabel: 'Enfoque',
    resultLabel: 'Resultado',
    architectures: [
      {
        title: 'Lakehouse para empresas medianas en AWS',
        tag: 'Arquitectura de referencia',
        problem:
          'Analytics disperso entre bases operativas, planillas y un warehouse legado, sin una definición compartida de verdad.',
        approach:
          'S3 e Iceberg para almacenamiento, dbt para transformación, Athena para exploración, Redshift para servir, orquestación y guardrails de costo.',
        result:
          'Un diseño de referencia para un equipo pequeño de datos que necesita confiabilidad sin un departamento de plataforma.',
      },
      {
        title: 'Harness de evaluación de LLMs',
        tag: 'Patrón de ingeniería',
        problem:
          'Equipos publican cambios de prompt y recuperación sin una forma repetible de medir si la calidad mejoró o regresó.',
        approach:
          'Un conjunto de evaluación específico del negocio, scoring automatizado, controles de regresión y un gate de release ligado a la métrica que importa.',
        result:
          'Un patrón para tratar cambios de LLM como cambios de software, con evidencia en lugar de intuición.',
      },
    ],
    sampleTitle: 'Cómo es una auditoría de ejemplo',
    sampleBody:
      'El resultado de la auditoría es un documento de trabajo, no un deck. Un paquete típico incluye:',
    sampleItems: [
      'Resumen ejecutivo y recomendación',
      'Modelo de puntuación de casos de uso',
      'Hallazgos de madurez de datos',
      'Arquitectura objetivo',
      'Hoja de ruta por fases y puntos de decisión',
      'Riesgos, supuestos y preguntas abiertas',
    ],
    note: 'Estos son diseños de referencia, no casos de estudio de clientes. El trabajo de clientes es confidencial a menos que tengamos permiso escrito para publicarlo.',
    ctaTitle: '¿Quieres poner a prueba el razonamiento?',
    ctaBody: 'Trae un problema real. Mostramos cómo lo abordaríamos antes de que te comprometas con una construcción.',
  },
  insights: {
    eyebrow: 'Artículos',
    title: 'Notas prácticas de trabajo en producción.',
    intro:
      'Textos cortos y específicos sobre plataformas de datos, entrega de IA y las decisiones que determinan si un sistema sobrevive al contacto con la realidad.',
    articles: [
      {
        slug: articleSlugs.pilots.es,
        title: 'Por qué los pilotos de IA se estancan antes de producción',
        excerpt:
          'El modelo rara vez es la razón. El modelo operativo, los contratos de datos y la responsabilidad suelen serlo.',
        date: '2026-11-20',
        readingTime: '7 min de lectura',
        category: 'Entrega de IA',
        intro:
          'La mayoría de los pilotos de IA no fallan porque el modelo sea malo. Fallan porque la organización no puede llevar el modelo a producción.',
        sections: [
          {
            heading: 'El demo es la parte fácil',
            paragraphs: [
              'Un demo funciona porque alguien curó los datos, eligió el camino feliz y eliminó las restricciones operativas. Producción es lo opuesto: entradas desordenadas, fallas parciales, presupuestos de latencia, revisiones de seguridad y un equipo que tiene que responder preguntas a las 9 de la mañana de un lunes.',
              'La brecha no suele ser un algoritmo mejor. Es el trabajo poco glamoroso alrededor del modelo: contratos de datos, evaluación, despliegue, monitoreo y responsabilidad.',
            ],
          },
          {
            heading: 'Punto de falla uno: contratos de datos',
            paragraphs: [
              'Un modelo es tan confiable como los datos que recibe. En un piloto, los datos suelen ser una extracción estática. En producción, llegan de sistemas que cambian sin aviso.',
              'Un contrato de datos hace explícitos los supuestos: schema, frescura, umbrales de calidad, responsables y qué pasa cuando falla un control. Sin eso, cada cambio upstream se convierte en una regresión silenciosa.',
            ],
            bullets: [
              '¿Quién es responsable de cada fuente y a quién se llama cuando falla?',
              '¿Qué frescura y completitud se necesitan para que el modelo sea válido?',
              '¿Qué controles bloquean una ejecución y cuáles solo advierten?',
            ],
          },
          {
            heading: 'Punto de falla dos: responsabilidad',
            paragraphs: [
              'Los pilotos suelen tener un dueño temporal: un científico de datos, un consultor o un pequeño equipo de innovación. Producción necesita uno permanente. Alguien debe ser responsable del modelo, el pipeline, el monitoreo y la decisión de reentrenar o retirar.',
              'Si ese dueño no está claro, el sistema se degrada en silencio. Las alertas van a una bandeja compartida, los dashboards se ignoran y el modelo sigue vivo mucho después de que sus supuestos expiraron.',
            ],
          },
          {
            heading: 'Punto de falla tres: evaluación',
            paragraphs: [
              'Un solo número de precisión no es una estrategia de evaluación. Producción necesita un conjunto representativo, un baseline, resultados por segmento y un vínculo claro con la métrica de negocio.',
              'Para sistemas con LLM, la evaluación es aún más importante porque la salida es abierta. Necesitas detectar regresiones en recuperación, prompts y versiones de modelo antes que los usuarios.',
            ],
            bullets: [
              '¿Cuál es el baseline y qué significa “mejor”?',
              '¿Qué segmentos o casos extremos no pueden regresar?',
              '¿Qué evidencia te haría parar o hacer rollback?',
            ],
          },
          {
            heading: 'Un camino más pequeño a producción',
            paragraphs: [
              'El camino más seguro suele ser más pequeño que la hoja de ruta original: un caso de uso, un responsable, un conjunto de evaluación y una restricción de producción a la vez.',
              'Empieza por la decisión que el sistema apoya, no por el modelo. Define el costo del error. Construye el baseline más simple. Ponlo detrás de una interfaz real. Mídelo donde crea valor.',
            ],
            bullets: [
              'Elige un caso de uso con un resultado de negocio medible.',
              'Escribe el contrato de datos y el conjunto de evaluación antes de optimizar.',
              'Despliega a una audiencia limitada con camino de rollback.',
              'Monitorea calidad, costo y uso desde el primer día.',
              'Haz la transición con runbook y un responsable nombrado.',
            ],
          },
          {
            heading: 'Preguntas antes del próximo piloto',
            paragraphs: [
              'Si una propuesta no responde estas preguntas, es un plan de demo, no un plan de producción.',
            ],
            bullets: [
              '¿Quién es responsable de los datos, el modelo y el servicio después del lanzamiento?',
              '¿Cuál es el conjunto de evaluación y quién lo mantiene?',
              '¿Qué pasa cuando el modelo se equivoca, se vuelve lento o caro?',
              '¿Qué sistema se retirará si esto funciona?',
              '¿Qué nos haría parar?',
            ],
          },
        ],
        takeaway:
          'La IA en producción es tanto un problema de modelo operativo como de modelado. Los equipos que ganan hacen explícitas las partes aburridas desde temprano.',
      },
      {
        slug: articleSlugs.lakehouse.es,
        title: 'Una arquitectura lakehouse pragmática para empresas medianas',
        excerpt:
          'Un equipo pequeño no necesita un departamento de plataforma. Necesita un pequeño número de decisiones bien tomadas.',
        date: '2026-11-12',
        readingTime: '9 min de lectura',
        category: 'Plataformas de datos',
        intro:
          'La mayoría de las plataformas de datos de empresas medianas falla por la misma razón: copia una arquitectura enterprise sin el equipo enterprise para operarla. Un diseño más pequeño y claro suele ser mejor.',
        sections: [
          {
            heading: 'Empieza por las decisiones, no por las herramientas',
            paragraphs: [
              'Una plataforma de datos es un conjunto de decisiones sobre responsabilidad, almacenamiento, modelado, ingestión, calidad, acceso y costo. Las herramientas son cómo se implementan esas decisiones, no un sustituto de tomarlas.',
              'Antes de elegir un warehouse o un formato de tabla, escribe las próximas tres preguntas que el negocio necesita responder. Si la arquitectura no facilita esas preguntas, probablemente está sobredimensionada.',
            ],
          },
          {
            heading: 'Una arquitectura de referencia que cabe en un equipo pequeño',
            paragraphs: [
              'Un lakehouse pragmático para una empresa mediana puede ser pequeño: almacenamiento de objetos, formato de tabla abierto, capa de transformación, capa SQL de serving y un planificador. El objetivo es una plataforma que una o dos personas puedan operar sin un departamento dedicado.',
              'El diseño asume ingestión batch, unas pocas fuentes importantes y una capa de BI que ya existe. Streaming puede agregarse después, cuando haya una necesidad real de latencia.',
            ],
          },
          {
            heading: 'Ingestión: haz explícito el contrato de la fuente',
            paragraphs: [
              'La ingestión es donde empieza la mayor parte de la deuda de una plataforma. Cada fuente debe tener un responsable, un schema, una expectativa de frescura y un camino de falla.',
              'Empieza por las fuentes que alimentan una decisión real. Evita ingerir todo “por si acaso”; los datos no usados igual cuestan dinero, atención y superficie de seguridad.',
            ],
            bullets: [
              'Aterriza datos crudos de forma inmutable antes de transformar.',
              'Registra cambios de schema en lugar de forzarlos silenciosamente.',
              'Separa fallas de ingestión de fallas de transformación.',
              'Haz que los backfills sean una operación normal, no un incidente.',
            ],
          },
          {
            heading: 'Almacenamiento y transformación: mantén las capas honestas',
            paragraphs: [
              'Usa formatos abiertos y capas estilo medallion solo si el equipo entiende por qué. Una capa cruda preserva la verdad de la fuente. Una capa modelada sirve decisiones. Todo lo intermedio debe justificar su lugar.',
              'dbt o una capa de transformación equivalente te da control de versiones, pruebas y documentación. Eso importa más que el warehouse específico.',
            ],
            bullets: [
              'Crudo: zona de aterrizaje inmutable con linaje.',
              'Staging: tipado, deduplicado y ligeramente limpio.',
              'Marts: conceptos de negocio con pruebas y responsables.',
              'Evita un schema “varios”; se convierte en la nueva planilla.',
            ],
          },
          {
            heading: 'Serving: separa el warehouse del espacio de trabajo',
            paragraphs: [
              'Los analistas necesitan una capa semántica estable; los científicos de datos necesitan espacio para explorar. Poner ambos en el mismo warehouse sobredimensionado genera costo y contención.',
              'Usa una capa de serving para métricas gobernadas y dashboards, y un camino separado de exploración para trabajo ad-hoc con guardrails. Las herramientas exactas importan menos que la separación de responsabilidades.',
            ],
          },
          {
            heading: 'Orquestación, observabilidad y costo',
            paragraphs: [
              'Un planificador no es observabilidad. Necesitas saber si los datos llegaron, si son válidos y si alguien los usa.',
              'El costo es una restricción de diseño. El layout de almacenamiento, los patrones de consulta, el dimensionamiento, la retención y el aislamiento de workloads importan. Un modelo de costo que el equipo financiero entienda es parte del entregable.',
            ],
            bullets: [
              'Alertar sobre frescura y calidad, no solo sobre fallas de job.',
              'Seguir el costo por dominio o workload, no solo por cuenta.',
              'Definir retención a propósito y borrar lo que no se necesita.',
              'Revisar las diez consultas más caras cada mes.',
            ],
          },
          {
            heading: 'Qué debe saltarse un equipo pequeño',
            paragraphs: [
              'Sáltate la capa de streaming en tiempo real hasta que una decisión realmente dependa de segundos. Sáltate el catálogo de datos hasta que haya suficientes activos para perder. Sáltate la plataforma multi-tenant hasta que exista un segundo tenant.',
              'La complejidad es un préstamo contra la velocidad futura. Tómala solo cuando los intereses valgan la pena.',
            ],
          },
          {
            heading: 'Una secuencia de 90 días',
            paragraphs: [
              'Una primera fase realista no es un programa de plataforma de seis meses. Es una porción estrecha que prueba el modelo operativo.',
            ],
            bullets: [
              'Semanas 1 a 2: inventariar fuentes, consumidores y decisiones; acordar responsables.',
              'Semanas 3 a 5: aterrizar dos o tres fuentes críticas; agregar controles de frescura y schema.',
              'Semanas 6 a 8: construir los primeros marts gobernados y migrar una decisión desde planillas.',
              'Semanas 9 a 12: agregar reporte de costo, runbook y transición; retirar una extracción legada.',
            ],
          },
        ],
        takeaway:
          'Una buena plataforma para empresas medianas se juzga por lo que el equipo puede operar el próximo trimestre, no por cuánto se parece a un diagrama de conferencia.',
      },
      {
        slug: articleSlugs.contracts.es,
        title: 'Contratos de datos en la práctica',
        excerpt:
          'Un contrato de datos es un acuerdo pequeño que evita fallas silenciosas. Esto es lo que conviene incluir y lo que no.',
        date: '2026-11-26',
        readingTime: '6 min de lectura',
        category: 'Plataformas de datos',
        intro:
          'La mayoría de los incidentes de datos no son dramáticos. Una columna cambia de tipo, una actualización llega tarde y un tablero sigue mostrando un número que ya no es verdad. Un contrato de datos hace visibles esas suposiciones.',
        sections: [
          {
            heading: 'Qué es un contrato de datos',
            paragraphs: [
              'Un contrato de datos es un acuerdo entre el equipo que produce un conjunto de datos y los equipos que lo consumen. Describe el esquema, las expectativas de calidad, la responsabilidad y el proceso de cambio.',
              'No es una herramienta, una plataforma ni un documento legal. Una tabla en un repositorio compartido puede alcanzar. El valor viene de la conversación y de dejar las suposiciones por escrito.',
            ],
          },
          {
            heading: 'Las cuatro partes que importan',
            paragraphs: [
              'La mayoría de los contratos puede ser corta. Cuatro cosas hacen el trabajo: qué significan los datos, qué tan frescos deben estar, quién es el responsable y cómo pueden cambiar.',
            ],
            bullets: [
              'Semántica: columnas, tipos, claves, granularidad, unidades y la definición de campos ambiguos.',
              'Calidad: umbrales de frescura, volumen, unicidad y completitud verificados automáticamente.',
              'Responsabilidad: un equipo y una persona nombrados, más un canal para incidentes.',
              'Cambio: plazo de aviso, ventana de retiro y una ruta de migración.',
            ],
          },
          {
            heading: 'Qué dejar fuera',
            paragraphs: [
              'Un contrato no es la especificación de cada uso aguas abajo. No listes cada tablero, cada consulta o cada preferencia de consumidor. Ese documento quedará desactualizado en un mes.',
              'Evita promesas que el productor no puede cumplir. Si la frescura depende de un proveedor aguas arriba, dilo y define qué pasa cuando se atrasa. Un contrato que siempre se incumple enseña a la gente a ignorar contratos.',
            ],
          },
          {
            heading: 'Cuándo vale la pena',
            paragraphs: [
              'No todo conjunto de datos necesita uno. Empieza donde una falla silenciosa sería costosa: las tablas detrás de reportes financieros, decisiones operativas o un modelo en producción.',
              'Una prueba útil es el radio de impacto. Si una columna cambia y nadie lo nota durante una semana, escribe el contrato. Si un consumidor puede inspeccionar los datos en minutos y recuperarse, un chequeo simple puede bastar.',
            ],
          },
          {
            heading: 'Aplicación sin burocracia',
            paragraphs: [
              'El contrato debe fallar de forma visible y temprana. Conecta las reglas de calidad al pipeline, dirige las fallas al responsable y mantén los resultados visibles donde trabajan los consumidores.',
              'Revisa los contratos cada trimestre, no en un taller anual. La pregunta útil es simple: qué suposición cambió desde la última revisión y alguien lo notó?',
            ],
          },
          {
            heading: 'Una plantilla corta para empezar',
            paragraphs: [
              'Empieza con una página: conjunto de datos, responsable, consumidores, esquema, cuatro reglas de calidad y un proceso de cambio. Agrega detalle solo cuando un incidente real muestre la necesidad.',
            ],
            bullets: [
              'Conjunto de datos y responsable arriba.',
              'Claves y granularidad, no todas las columnas.',
              'Reglas de calidad que se puedan automatizar hoy.',
              'Un contacto nombrado y una expectativa de respuesta.',
              'Una nota de retiro y migración.',
            ],
          },
        ],
        takeaway:
          'Un contrato de datos es barato de escribir y caro de ignorar. Empieza por el conjunto de datos cuya falla sería más difícil de explicar.',
      },
    ],
    ctaTitle: '¿Tienes una decisión de plataforma en camino?',
    ctaBody: 'Podemos revisar la arquitectura y los trade-offs antes de que te comprometas con una construcción.',
  },
  resources: {
    eyebrow: 'Recursos',
    title: 'Plantillas de trabajo, gratis para usar.',
    intro:
      'Las checklists y plantillas que usamos en proyectos reales. Descárgalas, adáptalas y consérvalas. Sin correo electrónico.',
    items: [
      {
        slug: 'audit-readiness-checklist',
        title: 'Checklist de preparación para auditoría de IA y datos',
        description:
          'Las preguntas que hacemos antes de una auditoría para que las dos semanas se dediquen a evidencia, no a descubrimiento.',
        includes: ['Mapa de stakeholders', 'Inventario de fuentes', 'Cronograma de decisión', 'Checklist de acceso'],
        format: 'Excel · editable',
      },
      {
        slug: 'data-platform-readiness',
        title: 'Checklist de preparación de plataforma de datos',
        description:
          'Doce preguntas que indican si un lakehouse o warehouse sobrevivirá su primer año.',
        includes: ['Responsabilidad y presupuesto', 'Decisiones de modelado', 'Calidad y monitoreo', 'Guardrails de costo'],
        format: 'Excel · editable',
      },
      {
        slug: 'ai-use-case-scoring',
        title: 'Plantilla de puntuación de casos de uso de IA',
        description:
          'Una matriz simple de valor, viabilidad y preparación para priorizar candidatos antes de construir.',
        includes: ['Criterios de puntuación', 'Pesos', 'Notas de decisión', 'Filas de ejemplo'],
        format: 'Excel · editable',
      },
      {
        slug: 'llm-evaluation-checklist',
        title: 'Checklist de evaluación de LLM',
        description:
          'Cómo se ve un conjunto de evaluación útil, cómo puntuarlo y cuándo bloquear un release.',
        includes: ['Diseño del conjunto de pruebas', 'Rúbrica de puntuación', 'Chequeos de regresión', 'Gate de release'],
        format: 'Excel · editable',
      },
      {
        slug: 'data-contract-template',
        title: 'Plantilla de contrato de datos',
        description:
          'Un contrato corto para esquema, calidad, responsabilidad y gestión de cambios entre equipos.',
        includes: ['Esquema y semántica', 'Reglas de calidad', 'Responsabilidad', 'Proceso de cambio'],
        format: 'Excel · editable',
      },
      {
        slug: 'architecture-decision-record',
        title: 'Plantilla de registro de decisión de arquitectura',
        description:
          'Un formato de una página para registrar las decisiones caras de revertir.',
        includes: ['Contexto', 'Opciones consideradas', 'Decisión', 'Consecuencias'],
        format: 'Excel · editable',
      },
    ],
    note: 'Estas son plantillas genéricas, no entregables de cliente. Adáptalas a tu contexto y mantén las decisiones registradas.',
    ctaTitle: '¿Quieres ayuda para aplicarlas?',
    ctaBody: 'Una llamada corta alcanza para decir qué plantilla encaja con tu situación.',
  },
  caseStudies: {
    eyebrow: 'Casos de estudio',
    title: 'Trabajo entregado, descrito con honestidad.',
    intro:
      'Notas anonimizadas de proyectos reales: la situación, la intervención, la evidencia y lo que cambió. Los nombres de los clientes se reservan por acuerdo.',
    note: 'Los números citados en cada nota son conteos de artefactos entregados, no resultados de negocio de los clientes.',
    readCaseStudy: 'Leer el caso de estudio',
    backLabel: 'Volver a casos de estudio',
    factLabels: {
      client: 'Cliente',
      industry: 'Industria',
      region: 'Región',
      scope: 'Alcance',
      platform: 'Plataforma',
    },
    items: [
      {
        slug: caseStudySlugs.lender.es,
        title: 'De cuatro sistemas en silos a un lakehouse gobernado',
        excerpt:
          'Una empresa de servicios financieros sin equipo de datos reemplazó los reportes manuales por un lakehouse gobernado como código y un asistente de IA de solo lectura.',
        date: '2026-12-02',
        readingTime: 'Lectura de 8 min',
        category: 'Caso de estudio',
        clientLine: 'Empresa australiana de servicios financieros · confidencial',
        industry: 'Servicios financieros',
        region: 'Australia y Estados Unidos',
        scope: 'Warehouse, capa semántica y asistente de solo lectura',
        platform: 'data-foundation · lane AWS-nativa',
        intro:
          'El cliente ofrece capital de trabajo a pequeñas y medianas empresas, en múltiples productos y dos países. No tenía equipo de datos, su información vivía en cuatro sistemas operacionales y ningún producto coincidía en el saldo. Entregamos la plataforma completa con data-foundation, nuestra plataforma de datos gobernada como código, en la cuenta AWS del cliente, y la abrimos con un asistente de IA de solo lectura sobre métricas gobernadas.',
        sections: [
          {
            heading: 'La situación: cuatro sistemas, sin números compartidos',
            paragraphs: [
              'El cliente ofrece productos de crédito y capital de trabajo a pequeñas y medianas empresas en Australia y Estados Unidos. Los datos operacionales vivían en cuatro sistemas distintos: una plataforma de crédito en la nube, dos bases de datos regionales de crédito, una por país, y un catálogo de productos. Cada sistema tenía sus propias estructuras de cuentas, sus propios códigos de estado y su propia idea de qué es un saldo.',
              'No había equipo de datos. Reportar significaba extracciones manuales, consolidación en hojas de cálculo y largas discusiones sobre qué número era el correcto. Cada producto nuevo sumaba otro silo, y la dirección no tenía una vista única de la exposición del portafolio.',
            ],
            bullets: [
              'Cuatro sistemas operacionales en dos países, sin reconciliar',
              'Reportes manuales en hojas de cálculo, sin definiciones compartidas de métricas',
              'Sin equipo de datos y sin una plataforma que lo sustente',
            ],
          },
          {
            heading: 'La intervención: un lakehouse gobernado, como código',
            paragraphs: [
              'Entregamos la plataforma con data-foundation, nuestra plataforma de datos gobernada como código, en la cuenta AWS del cliente. El repositorio, el estado de la infraestructura y los datos pertenecen al cliente, y cada capa se describe en código y se despliega desde el pipeline.',
              'El repositorio estampado lleva las tres capas integradas que entregamos en toda plataforma: infraestructura como código en Terraform entre desarrollo, UAT y producción; un proyecto dbt completo de lo crudo a lo curado; y pipelines de CI/CD que construyen, prueban y despliegan ambos juntos.',
            ],
            bullets: [
              'Más de 130 tablas crudas de origen consolidadas de cuatro sistemas',
              'Cerca de 250 modelos dbt entre las capas cruda, conformada y curada',
              'Más de 1.000 pruebas de datos en cada build en CI',
              'Un esquema estrella curado con 7 familias de dimensiones y 9 familias de hechos',
            ],
          },
          {
            heading: 'Una definición por métrica',
            paragraphs: [
              'La capa curada da a cada métrica una única definición. Los saldos se modelan como snapshots diarios y se tratan como medidas semiaditivas, de modo que sumar un saldo en el tiempo no infla los números. Amortizaciones, castigos, comisiones e intereses se unifican entre productos, con convenciones de signo estandarizadas una sola vez, en la capa de modelos.',
              'La reconciliación es parte del build, no un informe escrito después. Una capa de auditoría dedicada recalcula sumas acumuladas del libro y las compara con los snapshots diarios de saldo. Cuando los movimientos de caja registrados discrepaban de los cambios de saldo, la auditoría reveló la brecha, y la investigación rastreó un defecto de modelado y una divergencia de definición entre productos. Ambos se corrigieron en la capa curada, con pruebas que mantienen la corrección.',
              'El resultado es un warehouse donde los números son defendibles porque el pipeline los demuestra en cada ejecución.',
            ],
          },
          {
            heading: 'Un asistente que no puede romper nada',
            paragraphs: [
              'Los mismos modelos curados alimentan una capa semántica gobernada: métricas de negocio definidas una sola vez, con dimensiones y medidas que el equipo de datos controla. Un asistente de solo lectura expone esas métricas por el Model Context Protocol, de modo que herramientas como Claude responden preguntas en lenguaje natural sobre las definiciones gobernadas.',
              'El asistente no tiene camino a los datos crudos. Consulta por la capa semántica, nunca escribe SQL, y detrás la conexión corre como un usuario de solo lectura de la base de datos, con una guarda a nivel de aplicación que rechaza cualquier comando que intente cambiar datos. El acceso exige token en una red interna, y cada consulta queda registrada.',
            ],
            bullets: [
              'Respuestas compiladas desde métricas gobernadas, no SQL libre',
              'Solo lectura en la capa de base de datos y en la capa de aplicación',
              'Cada consulta registrada, cada métrica versionada en código',
              'Agregar una métrica es un cambio de código, revisado como cualquier otro',
            ],
          },
          {
            heading: 'Cómo corrió la entrega',
            paragraphs: [
              'El proyecto siguió la secuencia que ejecutamos en toda plataforma: primero una evaluación de preparación y la arquitectura objetivo, luego las capas cruda y conformada, después el esquema estrella curado con validación de reconciliación, y solo entonces el asistente, evaluado contra preguntas acordadas antes del release.',
              'Todo está versionado y es reproducible. Terraform describe los entornos AWS. GitHub Actions construye las imágenes, ejecuta las transformaciones como tareas bajo demanda y falla el pipeline cuando fallan pruebas, lint o chequeos de política. El pipeline, no una persona con un notebook, despliega cada cambio.',
              'El equipo del cliente es dueño del resultado: el código, el estado de la infraestructura, las pruebas y las definiciones. Mantener la plataforma sana no depende de nosotros.',
            ],
          },
          {
            heading: 'Lo que cambió',
            paragraphs: [
              'El ciclo de hojas de cálculo terminó. Las preguntas que empezaban con una exportación ahora empiezan en el warehouse o, cada vez más, con una pregunta en lenguaje natural al asistente.',
            ],
            bullets: [
              'Cuatro sistemas en silos en dos países consolidados en un warehouse gobernado',
              'Reportes manuales reemplazados por pipelines probados con auditoría de reconciliación continua',
              'Saldos, movimientos de caja y castigos definidos una vez y reconciliados por construcción',
              'Preguntas de negocio respondidas en lenguaje natural desde métricas gobernadas, de solo lectura',
              'El cliente es dueño del código, del estado y de las definiciones; expandir es una unidad de trabajo, no una reconstrucción',
            ],
          },
        ],
        stack: [
          'AWS Redshift',
          'dbt',
          'Terraform',
          'GitHub Actions',
          'Capa semántica',
          'Asistente MCP',
          'Claude',
        ],
        architectureTitle: 'La arquitectura que quedó lista',
        architectureIntro:
          'Cuatro sistemas de origen, un camino gobernado, por completo en la cuenta AWS del cliente. La ingesta trae snapshots diarios a una zona cruda, los modelos dbt conforman y curan los datos, y la capa semántica sirve BI y el asistente.',
        architectureCaption:
          'Origen, crudo, conformado, métricas curadas, sirviendo BI y un asistente de solo lectura',
        takeaway:
          'Una plataforma de datos no es un producto que se instala. Es un conjunto de decisiones, escritas en código, que sigue respondiendo al siguiente producto, al siguiente mercado y a la siguiente pregunta.',
        confidentiality:
          'Esta nota describe un proyecto real entregado por Mímir. El nombre del cliente, sus sistemas y sus cifras comerciales se reservan por acuerdo. Los conteos anteriores describen los artefactos entregados, no resultados de negocio del cliente.',
      },
    ],
    ctaTitle: '¿Quieres una plataforma así?',
    ctaBody:
      'Una conversación de 20 minutos alcanza para mapear tus fuentes, sistemas y el primer dominio que vale la pena gobernar.',
  },
  product: {
    eyebrow: 'Producto · data-foundation',
    title: 'Una plataforma de datos gobernada como código.',
    intro:
      'data-foundation de Mímir Software Factory es el producto completo de plataforma de datos: un lakehouse gobernado en tus cuentas de AWS o en tu clúster de Kubernetes, desde la ingestión hasta las métricas gobernadas, BI y un asistente de solo lectura, con orquestación y gobernanza en cada capa.',
    note: 'La plataforma completa · Todos los carriles · Todas las capas',
    chips: [
      'AWS-native',
      'Databricks',
      'Lakehouse abierto',
      'Métricas gobernadas',
      'BI agéntico',
      'Servicio de operación',
    ],
    problemTitle: 'Por qué se estancan las plataformas de datos',
    problemIntro:
      'Las empresas medianas suelen elegir entre armar muchos servicios sin un equipo de datos y contratar un gran programa. Ambos caminos dejan las mismas brechas.',
    problemItems: [
      'Los datos viven en bases de aplicaciones, herramientas SaaS y hojas de cálculo, sin una definición compartida de métrica.',
      'Los tableros existen, pero los pipelines no son confiables y nadie es dueño de la calidad.',
      'El costo, el acceso y la gobernanza del warehouse se degradan después de la primera entrega.',
      'La dirección quiere IA, pero los datos y los controles no están listos.',
      'Las sorpresas de costo aparecen después de la factura, no antes del cambio.',
    ],
    pillarsTitle: 'Lo que entrega el producto',
    pillarsIntro:
      'Cada capacidad está diseñada para ser verificable, operable y propiedad de tu equipo.',
    pillars: [
      {
        title: 'En tus cuentas',
        body: 'La plataforma corre en tus cuentas de AWS o en tu clúster de Kubernetes. Tu repositorio, tu estado, tus datos.',
      },
      {
        title: 'Un archivo de configuración',
        body: 'Cada entorno se configura con un archivo HCL en el layout de Foundation. Todo lo demás es una interfaz tipada.',
      },
      {
        title: 'Costo conocido antes del cambio',
        body: 'Una estimación de costo corre antes del commit y antes del apply. Un recurso que no podemos cotizar se marca, nunca se cuenta como cero.',
      },
      {
        title: 'Una definición por métrica',
        body: 'Modelos curados, pruebas, contratos y reconciliación hacen defendibles los números. La capa curada es la fuente para BI e IA.',
      },
      {
        title: 'IA con guardrails',
        body: 'El asistente responde desde métricas gobernadas. El modelo nunca escribe SQL, y el acceso del agente es de solo lectura por diseño.',
      },
      {
        title: 'Operar, no solo construir',
        body: 'Monitoreo, señales, FinOps y un informe mensual de salud forman parte de la oferta. Puedes operarla tú o podemos operarla nosotros.',
      },
    ],
    promiseTitle: 'Nuestra promesa',
    promiseStatement: 'Una plataforma gobernada. Todos los carriles. Todas las capas.',
    promiseBody:
      'Recibes los mismos módulos detrás de interfaces tipadas, configurados por un archivo por entorno, en tus cuentas y bajo tu propiedad. Entregamos la plataforma completa, no una colección de scripts, y podemos operarla contigo.',
    promisePoints: [
      'Tus cuentas, tu código, tu estado',
      'Un archivo de configuración por entorno',
      'Política, calidad, acceso, residencia y costo en cada capa',
      'Un repositorio generado: infraestructura, dbt y desarrollo agéntico en los mismos gates',
    ],
    visionTitle: 'La versión completa que estamos construyendo',
    visionIntro:
      'data-foundation no es un pipeline aislado ni una entrega puntual. Es la visión completa de la plataforma: todos los carriles, todas las capas y el modelo operativo que la mantiene sana.',
    visionPhases: [
      {
        phase: 'Fundación',
        badge: 'El producto',
        title: 'Un lakehouse gobernado en cada carril',
        body: 'Orígenes, ingestión, capas cruda y curada, métricas gobernadas, BI, política, calidad, acceso, residencia y controles de costo en un producto.',
      },
      {
        phase: 'BI agéntico',
        badge: 'Próximo',
        title: 'Un asistente sobre tus métricas gobernadas',
        body: 'Un asistente de solo lectura con acceso por usuario, evaluado con tus preguntas de referencia antes del release.',
      },
      {
        phase: 'Operaciones',
        badge: 'Visión',
        title: 'MLOps, AIOps y un servicio de operación',
        body: 'Producción de modelos, operaciones de IA, monitoreo y un informe mensual de salud bajo un solo modelo operativo.',
      },
    ],
    visionNote:
      'Las fases describen la dirección completa del producto. La plataforma crece con tu entorno.',
    architectureTitle: 'La arquitectura en una vista',
    architectureIntro:
      'Los orígenes llegan a la zona cruda, se convierten en capa curada y luego en métricas gobernadas. BI y un asistente de solo lectura están encima. La orquestación ejecuta el pipeline, y la gobernanza de datos aplica política, calidad, acceso y costo en cada capa.',
    architectureCaption:
      'Orígenes → ingestión → lakehouse → consumo, con orquestación y gobernanza en cada capa',
    chartTitle: 'Dónde empieza un sprint de preparación',
    chartIntro:
      'Seis dimensiones se puntúan de cero a cinco, más la demanda. El perfil muestra dónde están las brechas antes de cualquier construcción.',
    chartCaption: 'Perfil de preparación ilustrativo',
    chartNote:
      'Solo ilustrativo. Un sprint de preparación lo reemplaza con evidencia de tu entorno.',
    howTitle: 'Cómo ocurre una entrega',
    howIntro: 'Una secuencia fija, con una decisión y un artefacto en cada paso.',
    howSteps: [
      {
        number: '01',
        title: 'Evaluar',
        body: 'Un sprint de preparación puntúa seis dimensiones de capacidad y demanda, luego diseña la configuración objetivo y el alcance del Starter.',
      },
      {
        number: '02',
        title: 'Generar',
        body: 'Una versión de data-foundation se genera en tu repositorio: infraestructura, un proyecto dbt y el pipeline de desarrollo agéntico.',
      },
      {
        number: '03',
        title: 'Configurar',
        body: 'Un archivo HCL por entorno. Los archivos nativos mantienen sus formatos para dbt, métricas y contratos de datos.',
      },
      {
        number: '04',
        title: 'Validar',
        body: 'Política como código, estimación de costo y controles de calidad corren antes de cualquier apply.',
      },
      {
        number: '05',
        title: 'Aplicar',
        body: 'Los agentes proponen, el CI aplica. Los agentes de entrega no tienen credenciales de apply.',
      },
      {
        number: '06',
        title: 'Probar',
        body: 'Criterios de aceptación, reconciliación y una página de preparación muestran lo que es verdad.',
      },
      {
        number: '07',
        title: 'Operar',
        body: 'Monitoreo, señales, FinOps y un informe mensual mantienen la plataforma sana después del go-live.',
      },
      {
        number: '08',
        title: 'Expandir',
        body: 'Unidades cotizadas agregan un origen, un dominio, métricas gobernadas con el asistente o un paquete de gobernanza.',
      },
    ],
    lanesTitle: 'Cuatro carriles, una solución completa',
    lanesIntro:
      'El carril es la elección de tecnología. La solución completa es la misma: una base gobernada, gates de calidad, BI agéntico, MLOps y desarrollo agéntico bajo un modelo operativo.',
    lanes: [
      {
        id: 'aws-native',
        short: 'AWS-native',
        name: 'Lakehouse AWS-native',
        tagline: 'Servicios administrados de AWS; el carril predeterminado.',
        detail: 'S3, Glue, Lake Formation, Athena, Redshift y Bedrock.',
        badge: 'Predeterminado',
        stack: [
          { label: 'Ingestión con Glue', icon: 'logos-aws-glue' },
          { label: 'S3 e Iceberg', icon: 'logos-aws-s3' },
          { label: 'Lake Formation', icon: 'logos-aws-lake-formation' },
          { label: 'Athena y Redshift', icon: 'logos-aws-athena' },
          { label: 'Asistente Bedrock', icon: 'logos-aws-bedrock' },
        ],
      },
      {
        id: 'databricks',
        short: 'Databricks',
        name: 'Lakehouse Databricks en AWS',
        tagline: 'Databricks con Unity Catalog en AWS.',
        detail: 'Para entornos que ya estandarizan en Databricks.',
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
        short: 'Abierto en EKS',
        name: 'Lakehouse abierto en EKS',
        tagline: 'Componentes open source en Amazon EKS en tus cuentas.',
        detail: 'EKS, Trino, Polaris e Iceberg.',
        badge: 'Vista previa técnica',
        stack: [
          { label: 'EKS', icon: 'logos-kubernetes' },
          { label: 'Almacenamiento S3', icon: 'logos-aws-s3' },
          { label: 'Tablas Iceberg', icon: 'mdi-layers' },
          { label: 'Catálogo Polaris', icon: 'mdi-shield-check' },
          { label: 'SQL con Trino', icon: 'mdi-chart-line' },
        ],
      },
      {
        id: 'open',
        short: 'Abierto en Kubernetes',
        name: 'Lakehouse abierto en Kubernetes',
        tagline: 'Open source en cualquier clúster de Kubernetes, sin cuenta de AWS.',
        detail: 'K3s o cualquier Kubernetes, SeaweedFS, Trino y Polaris.',
        badge: 'Vista previa técnica',
        stack: [
          { label: 'K3s o Kubernetes', icon: 'logos-kubernetes' },
          { label: 'SeaweedFS', icon: 'mdi-server' },
          { label: 'Tablas Iceberg', icon: 'mdi-layers' },
          { label: 'Catálogo Polaris', icon: 'mdi-shield-check' },
          { label: 'SQL con Trino', icon: 'mdi-chart-line' },
        ],
      },
    ],
    solutionTitle: 'La solución completa, en conjunto',
    solutionIntro:
      'Cada carril lleva la misma solución completa. La base cambia; los gates de calidad, el BI agéntico, el MLOps, el desarrollo agéntico y el modelo operativo no.',
    solutionLayers: [
      {
        icon: 'mdi-check-decagram',
        title: 'Gates de calidad',
        body: 'Contratos, compatibilidad y reconciliación corren como gates de release, no como informes posteriores.',
        includes: [
          'Compatibilidad de esquema',
          'Frescura y volumen',
          'Reconciliación',
          'Bloquear o poner en cuarentena',
        ],
      },
      {
        icon: 'mdi-chart-line',
        title: 'BI agéntico',
        body: 'Las respuestas vienen de métricas gobernadas, con permisos aplicados cuando se compila la consulta.',
        includes: [
          'Métricas gobernadas',
          'Permisos en tiempo de compilación',
          'Linaje en cada respuesta',
          'Evaluaciones con preguntas de referencia',
        ],
      },
      {
        icon: 'mdi-brain',
        title: 'MLOps y LLMOps',
        body: 'Los modelos y las funciones de LLM pasan por gates de evaluación, con trazas, costo y rollback.',
        includes: [
          'Prompts y modelos versionados',
          'Gates de evaluación',
          'Trazas y costo por tarea',
          'Canario y rollback',
        ],
      },
      {
        icon: 'lucide-git-branch',
        title: 'Desarrollo agéntico',
        body: 'Las personas son dueñas de la especificación y del merge; los agentes planifican, construyen y verifican dentro de los gates.',
        includes: [
          'Especificación y criterios de aceptación',
          'Worktrees aislados',
          'CI y verificaciones independientes',
          'Revisión humana y merge',
        ],
      },
    ],
    operationsLabel: 'En todos los carriles',
    operations: ['Gobernanza de datos', 'FinOps', 'Servicio de operación'],
    solutionNote:
      'Las capas se refuerzan: los gates de calidad hacen confiable al asistente, el MLOps mantiene sanos los modelos, el desarrollo agéntico acelera la entrega sin saltar la revisión, y la gobernanza mantiene responsable a cada carril.',
    repoTitle: 'Un repositorio generado, tres capas integradas',
    repoIntro:
      'Después del assessment, generamos tu repositorio a partir de una versión de data-foundation. Infraestructura, transformación y orquestación de datos, y entrega viven juntas, así que cada cambio sigue los mismos gates.',
    repoLayers: [
      {
        number: '01',
        icon: 'mdi-server',
        title: 'Infraestructura como código',
        body: 'El entorno completo: red, almacenamiento, catálogo, acceso, política, costo y la stack del carril.',
        includes: [
          'Terraform u OpenTofu',
          'Un archivo HCL por entorno',
          'Gates de política y costo',
          'Estado en tus cuentas',
        ],
      },
      {
        number: '02',
        icon: 'mdi-table-large',
        title: 'Un proyecto dbt completo',
        body: 'Un proyecto genérico listo para tu primer dominio: transformación y orquestación, desde staging hasta modelos curados, métricas, pruebas y contratos.',
        includes: [
          'Modelos de transformación y SCD2',
          'Orquestación y agendas',
          'Pruebas y contratos de datos',
          'Reconciliación y métricas',
        ],
      },
      {
        number: '03',
        icon: 'lucide-git-branch',
        title: 'Un pipeline de desarrollo agéntico',
        body: 'Especificaciones, agentes, worktrees aislados, CI y verificaciones independientes, con merge humano.',
        includes: [
          'Especificación y criterios de aceptación',
          'Plan y construcción del agente',
          'CI y verificaciones independientes',
          'Revisión humana y merge',
        ],
      },
    ],
    repoPipelineLabel: 'El mismo ciclo para cada cambio',
    repoPipeline: [
      {
        number: '01',
        title: 'Especificar',
        body: 'Una persona escribe el resultado y los criterios de aceptación; el agente no puede cambiarlos.',
      },
      {
        number: '02',
        title: 'Construir',
        body: 'Los agentes planifican, implementan y verifican en worktrees aislados.',
      },
      {
        number: '03',
        title: 'Validar',
        body: 'El CI corre lint, pruebas unitarias, contratos, política, costo y seguridad.',
      },
      {
        number: '04',
        title: 'Revisar y aplicar',
        body: 'Una persona revisa la evidencia y hace el merge; el CI aplica en tus cuentas.',
      },
    ],
    repoNote:
      'El mismo pipeline cambia infraestructura, modelos dbt, orquestación y comportamiento de agentes. No hay una puerta lateral para trabajo generado por IA.',
    offersTitle: 'Formas de empezar',
    offersIntro:
      'Unidades de alcance fijo. Cada entrega termina con algo que tu equipo puede operar.',
    offers: [
      {
        id: 'readiness',
        name: 'Sprint de preparación',
        outcome: 'Sabe dónde estás y qué construir primero.',
        description:
          'Un assessment corto de seis dimensiones de capacidad y demanda, con arquitectura objetivo y alcance del Starter.',
        includes: ['Puntuación en seis dimensiones', 'Arquitectura objetivo', 'Alcance del Starter', 'Hoja de ruta'],
      },
      {
        id: 'health-check',
        name: 'Diagnóstico de la plataforma de datos',
        outcome: 'Encuentra qué está frenando la plataforma.',
        description:
          'Una revisión priorizada de confiabilidad, costo, acceso y gobernanza, con remediación cotizada.',
        includes: ['Hallazgos priorizados', 'Ganancias rápidas de costo', 'Plan de remediación', 'Propuesta de operación'],
      },
      {
        id: 'starter',
        name: 'Starter de la plataforma de datos',
        outcome: 'Una plataforma gobernada, en marcha.',
        description:
          'La primera plataforma: lake, warehouse, ingestión, un dominio y tableros, con Run Essentials.',
        includes: ['Lake y warehouse', 'Unidades de origen incluidas', 'Un dominio', 'Run Essentials'],
      },
      {
        id: 'expansion',
        name: 'Unidades de expansión',
        outcome: 'Crece una unidad gobernada por vez.',
        description:
          'Un origen más, un dominio más o métricas gobernadas con el asistente.',
        includes: ['Unidad de origen', 'Unidad de dominio', 'Métricas y asistente', 'Alcance fijo'],
      },
      {
        id: 'run',
        name: 'Suscripción de operación',
        outcome: 'Mantén la plataforma sana después del go-live.',
        description:
          'Monitoreo, incidentes en horario laboral, FinOps, informe mensual y revisión trimestral.',
        includes: ['Monitoreo', 'Respuesta a incidentes', 'FinOps', 'Informe de salud'],
      },
      {
        id: 'ai-lab',
        name: 'Laboratorio de prueba de IA',
        outcome: 'Prueba un caso de uso contra criterios firmados.',
        description:
          'Un gate de preparación en la primera semana, un conjunto de evaluación firmado antes de la construcción y opción de detenerse temprano.',
        includes: ['Gate de preparación', 'Conjunto de evaluación', 'Prueba o parada', 'Camino a producción'],
      },
      {
        id: 'governance',
        name: 'Paquete de gobernanza',
        outcome: 'Haz reales el acceso y la evidencia.',
        description:
          'Clasificación, enmascaramiento, revisiones de acceso, linaje y evidencia de auditoría para un conjunto de dominios.',
        includes: ['Clasificación', 'Enmascaramiento', 'Revisiones de acceso', 'Evidencia de auditoría'],
      },
    ],
    offersNote:
      'Cada oferta se dimensiona y cotiza individualmente. No se publica ningún precio; recibes una propuesta escrita después de una conversación corta.',
    notThisTitle: 'Lo que no es',
    notThis: [
      'No es un SaaS. Todo corre en tus cuentas o clúster.',
      'No es una sola tecnología. El carril es la elección; el framework es el código alrededor.',
      'No es un solo componente. La visión cubre toda la plataforma y su operación.',
      'No es asesoramiento legal ni de compliance. Hacemos real la evidencia; tu evaluador certifica.',
      'El lock-in varía por carril. Las elecciones de catálogo y motor se declaran en la propuesta.',
    ],
    faqTitle: 'Preguntas sobre data-foundation',
    faqs: [
      {
        question: '¿Necesitamos migrar a una nueva nube?',
        answer:
          'No. El carril predeterminado corre en la AWS que ya tienes. Los carriles abiertos corren en Kubernetes.',
      },
      {
        question: '¿Quién es dueño del código y del estado?',
        answer:
          'Tú. El repositorio se genera para ti, y el estado de la infraestructura queda en tus cuentas.',
      },
      {
        question: '¿Qué carril deberíamos elegir?',
        answer:
          'Decidimos según el volumen de scan, las habilidades actuales y el entorno que ya operas. El predeterminado es AWS-native; Databricks es un carril, no el único.',
      },
      {
        question: '¿Cómo se controla el costo?',
        answer:
          'Una estimación corre antes del commit y antes del apply. Tú defines los límites, y un recurso que no podemos cotizar se marca, no se cuenta como cero.',
      },
      {
        question: '¿El asistente puede cambiar nuestros datos?',
        answer:
          'No. El modelo nunca escribe SQL, y el acceso del agente es de solo lectura por diseño.',
      },
    ],
    ctaTitle: 'Empieza con un sprint de preparación.',
    ctaBody:
      'Una conversación corta muestra dónde estás, qué construir primero y qué hará falta.',
    crossLink: 'Construido sobre data-foundation',
    seo: {
      title: 'data-foundation: la plataforma completa de datos',
      description:
        'La plataforma completa de datos: lakehouse gobernado, BI y un asistente de solo lectura en tus cuentas, con orquestación y gobernanza en cada capa.',
    },
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Cuéntanos qué estás tratando de resolver.',
    intro:
      'Un mensaje corto alcanza. Respondemos dentro de un día hábil y decimos si tiene sentido conversar.',
    formTitle: 'Enviar mensaje',
    form: {
      name: 'Nombre completo',
      email: 'Correo de trabajo',
      company: 'Empresa',
      country: 'País',
      message: '¿Qué estás tratando de resolver?',
      messagePlaceholder:
        'Una o dos frases sobre el problema, los datos y cómo se ve un buen resultado.',
      consent: 'Acepto la',
      consentLink: 'política de privacidad',
      submit: 'Enviar mensaje',
      submitting: 'Enviando...',
      required: 'Por favor, completa los campos obligatorios.',
      invalidEmail: 'Por favor, ingresa un correo válido.',
      shortMessage: 'Por favor, agrega un poco más de detalle (al menos 20 caracteres).',
      serverError:
        'No pudimos enviar tu mensaje. Escríbenos directamente a mimirsoftwarefactory@gmail.com.',
      emailFallback: 'Enviar correo directamente',
      privacyNote:
        'Usamos tus datos solo para responder a esta consulta. Sin newsletter, sin compartir.',
    },
    infoTitle: 'Contacto directo',
    emailLabel: 'Correo',
    locationLabel: 'Ubicación',
    responseLabel: 'Tiempo de respuesta',
    responseValue: 'Dentro de un día hábil',
    bookingTitle: '¿Prefieres una llamada?',
    bookingBody:
      'Envía un mensaje con dos ventanas de horario y confirmamos una llamada de 20 minutos.',
    bookingCta: 'Pedir un horario',
    nextTitle: 'Qué pasa después',
    nextSteps: [
      {
        number: '01',
        title: 'Respondemos',
        body: 'Dentro de un día hábil, con una respuesta directa sobre el encaje.',
      },
      {
        number: '02',
        title: 'Llamada de 20 minutos',
        body: 'Hablamos del problema, las restricciones, el plazo y quiénes deben estar involucrados.',
      },
      {
        number: '03',
        title: 'Propuesta escrita',
        body: 'Alcance, entregables, cronograma y honorarios fijos. Sin sorpresas.',
      },
    ],
  },
  thankYou: {
    eyebrow: 'Mensaje recibido',
    title: 'Gracias. Recibimos tu mensaje.',
    body: 'Responderemos dentro de un día hábil. Si es urgente, escríbenos directamente.',
    nextTitle: 'Mientras esperas',
    nextSteps: [
      'Lee cómo funciona la auditoría de IA y datos de dos semanas.',
      'Mira las arquitecturas de referencia en el laboratorio.',
      'Sigue a Mímir en LinkedIn.',
    ],
  },
  notFound: {
    title: 'Esta página no está aquí.',
    body: 'El enlace puede ser antiguo o la página puede haberse movido. Prueba una de las rutas de abajo.',
  },
  legal: {
    privacy: {
      title: 'Política de privacidad',
      updated: 'Última actualización: 29 de noviembre de 2026',
      intro:
        'Esta política explica cómo Mímir Software Factory trata la información personal cuando usas este sitio o te comunicas con nosotros.',
      sections: [
        {
          heading: 'Quiénes somos',
          paragraphs: [
            'Mímir Software Factory es una consultoría de ingeniería de datos e IA con base en Sydney, Australia, que trabaja con clientes en Australia y América Latina. Para consultas de privacidad, escríbenos a mimirsoftwarefactory@gmail.com.',
          ],
        },
        {
          heading: 'Información que recopilamos',
          paragraphs: [
            'Recopilamos la información que decides proporcionar mediante el formulario de contacto: nombre, correo electrónico, empresa, país y mensaje. Si nos envías un correo, recibimos su contenido y los archivos adjuntos.',
            'Nuestros proveedores de hosting y analytics pueden recopilar información técnica, como dirección IP, tipo de navegador, páginas visitadas y URL de referencia. Usamos esto para mantener el sitio funcionando y entender qué páginas son útiles.',
          ],
        },
        {
          heading: 'Cómo usamos tu información',
          paragraphs: [
            'Usamos tu información para responder a tu consulta, evaluar si hay encaje, prestar servicios si trabajamos juntos, mejorar el sitio y cumplir obligaciones legales o contables. No vendemos información personal.',
          ],
        },
        {
          heading: 'Bases legales',
          paragraphs: [
            'Según tu ubicación, nos basamos en tu consentimiento, nuestros intereses legítimos en responder consultas y operar el sitio, la ejecución de un contrato o el cumplimiento de obligaciones legales. Esto incluye los Principios Australianos de Privacidad, la LGPD brasileña y las leyes aplicables de protección de datos en América Latina.',
          ],
        },
        {
          heading: 'Compartición y proveedores',
          paragraphs: [
            'Usamos proveedores para operar el sitio y las comunicaciones, incluyendo hosting, procesamiento de formularios, agendamiento y analytics. Estos proveedores procesan información bajo nuestras instrucciones y sus propios términos de privacidad.',
            'También podemos compartir información con asesores profesionales o autoridades cuando la ley lo exija. No vendemos ni alquilamos información personal.',
          ],
        },
        {
          heading: 'Transferencias internacionales',
          paragraphs: [
            'Nuestros proveedores pueden procesar información en Australia, Estados Unidos, la Unión Europea u otros países. Cuando es necesario, usamos salvaguardas contractuales u otras para transferencias internacionales.',
          ],
        },
        {
          heading: 'Retención',
          paragraphs: [
            'Conservamos la información de contacto por hasta 24 meses, a menos que se convierta en una relación de cliente; en ese caso, conservamos registros por el período exigido por la ley y los términos del proyecto. Los datos de analytics se conservan de forma agregada o anonimizada cuando es posible.',
          ],
        },
        {
          heading: 'Seguridad',
          paragraphs: [
            'Usamos controles de acceso, privilegio mínimo y cifrado en tránsito. Ningún método de transmisión o almacenamiento es completamente seguro, por lo que no podemos garantizar seguridad absoluta.',
          ],
        },
        {
          heading: 'Tus derechos',
          paragraphs: [
            'Según tu ubicación, puedes tener derecho a acceder, corregir, eliminar o restringir el uso de tu información, oponerte al procesamiento o solicitar portabilidad. También puedes reclamar ante la autoridad de protección de datos local.',
            'Para ejercer un derecho, escribe a mimirsoftwarefactory@gmail.com. Podemos necesitar verificar tu identidad antes de responder.',
          ],
        },
        {
          heading: 'Cookies y analytics',
          paragraphs: [
            'Este sitio no usa cookies publicitarias. Si se habilita analytics respetuoso de la privacidad, está diseñado para funcionar sin cookies de seguimiento. Nuestro proveedor de hosting puede mantener logs estándar de servidor para seguridad y confiabilidad.',
          ],
        },
        {
          heading: 'Niños',
          paragraphs: [
            'Este sitio está destinado a audiencias de negocios y no está dirigido a niños menores de 16 años. No recopilamos intencionalmente información personal de niños.',
          ],
        },
        {
          heading: 'Cambios',
          paragraphs: [
            'Podemos actualizar esta política a medida que cambie el negocio o la ley. La fecha de actualización en la parte superior muestra la versión más reciente.',
          ],
        },
        {
          heading: 'Contacto',
          paragraphs: [
            'Preguntas o solicitudes: mimirsoftwarefactory@gmail.com. También puedes contactar a la Office of the Australian Information Commissioner (OAIC), a la Autoridad Nacional de Protección de Datos de Brasil (ANPD) o a tu autoridad local.',
          ],
        },
      ],
    },
    terms: {
      title: 'Términos de uso',
      updated: 'Última actualización: 29 de noviembre de 2026',
      intro:
        'Estos términos rigen el uso del sitio de Mímir Software Factory. Al usar el sitio, aceptas estos términos.',
      sections: [
        {
          heading: 'Información del sitio',
          paragraphs: [
            'El contenido de este sitio es información general sobre nuestros servicios y enfoque. No es asesoramiento profesional, legal, financiero o técnico, y no sustituye un contrato de servicios por escrito.',
          ],
        },
        {
          heading: 'Proyectos',
          paragraphs: [
            'Nada en este sitio constituye una oferta capaz de aceptación. Cualquier proyecto se rige por un contrato escrito separado que define alcance, entregables, honorarios, propiedad intelectual y responsabilidad.',
          ],
        },
        {
          heading: 'Propiedad intelectual',
          paragraphs: [
            'Salvo indicación en contrario, el contenido, la marca y el diseño de este sitio pertenecen a Mímir Software Factory. Puedes ver y compartir enlaces al sitio para fines comerciales normales. No puedes copiar, republicar o usar el contenido comercialmente sin permiso escrito.',
            'Las arquitecturas de referencia y ejemplos de código publicados en el laboratorio pueden tener su propia licencia, indicada con el material.',
          ],
        },
        {
          heading: 'Enlaces de terceros',
          paragraphs: [
            'El sitio puede enlazar a sitios y servicios de terceros. No los controlamos y no somos responsables de su contenido, disponibilidad o prácticas de privacidad.',
          ],
        },
        {
          heading: 'Sin garantía de resultados',
          paragraphs: [
            'Los casos de estudio, ejemplos y diseños de referencia describen enfoques, no promesas. Los resultados dependen de tus datos, equipo, sistemas y decisiones. No garantizamos un resultado de negocio específico, a menos que un contrato escrito lo indique.',
          ],
        },
        {
          heading: 'Limitación de responsabilidad',
          paragraphs: [
            'En la medida permitida por la ley, Mímir Software Factory no es responsable de pérdidas indirectas, incidentales o consecuentes derivadas del uso de este sitio. Nada en estos términos excluye derechos que no pueden excluirse por ley.',
          ],
        },
        {
          heading: 'Privacidad',
          paragraphs: [
            'Nuestro tratamiento de información personal se describe en la política de privacidad. Al usar el sitio, reconoces esa política.',
          ],
        },
        {
          heading: 'Ley aplicable',
          paragraphs: [
            'Estos términos se rigen por las leyes de Nueva Gales del Sur, Australia. Los tribunales de Nueva Gales del Sur tienen jurisdicción no exclusiva sobre disputas relacionadas con el sitio.',
          ],
        },
        {
          heading: 'Cambios',
          paragraphs: [
            'Podemos actualizar estos términos periódicamente. La fecha de actualización en la parte superior muestra la versión más reciente. El uso continuo del sitio significa que aceptas los términos actualizados.',
          ],
        },
        {
          heading: 'Contacto',
          paragraphs: [
            'Preguntas sobre estos términos: mimirsoftwarefactory@gmail.com.',
          ],
        },
      ],
    },
  },
  seo: {
    home: {
      title: 'Mímir Software Factory: Ingeniería de datos e IA',
      description:
        'Consultora senior de ingeniería de datos e IA en Sydney, con trabajo en Australia y América Latina. Plataformas de datos, analítica y ML en producción.',
    },
    services: {
      title: 'Servicios de consultoría en datos e IA',
      description:
        'Auditoría de IA y datos, plataformas de datos e ingeniería de IA/ML. Proyectos de alcance fijo diseñados para dejar un sistema que tu equipo puede operar.',
    },
    audit: {
      title: 'Auditoría de IA y Datos',
      description:
        'Una auditoría de dos semanas y alcance fijo que puntúa casos de uso de IA, evalúa la madurez de los datos y produce una hoja de ruta con costos.',
    },
    dataPlatforms: {
      title: 'Consultoría en plataformas de datos',
      description:
        'Diseño pragmático de lakehouse y warehouse, pipelines confiables, calidad de datos y transición para empresas medianas.',
    },
    aiMl: {
      title: 'Ingeniería de IA y ML',
      description:
        'Lleva un caso de uso de ML o LLM de alto valor a producción con evaluación, despliegue, monitoreo y transición documentada.',
    },
    agenticAi: {
      title: 'Ingeniería de IA agéntica',
      description:
        'Pon un agente de IA en producción con herramientas acotadas, guardrails, evaluación y un runbook que tu equipo pueda operar.',
    },
    about: {
      title: 'Sobre Mímir',
      description:
        'Una consultora deliberadamente pequeña, con base en Sydney y clientes en Australia y América Latina.',
    },
    lab: {
      title: 'Laboratorio y arquitecturas de referencia',
      description:
        'Arquitecturas de referencia y patrones de ingeniería para plataformas de datos e IA en producción, publicados para inspección.',
    },
    insights: {
      title: 'Artículos sobre plataformas de datos e IA',
      description:
        'Notas prácticas sobre plataformas de datos, entrega de IA y las decisiones que determinan si un sistema sobrevive a producción.',
    },
    resources: {
      title: 'Plantillas y checklists gratis',
      description:
        'Descarga las checklists y plantillas que usamos en proyectos de plataforma de datos, auditoría de IA y evaluación de LLM.',
    },
    caseStudies: {
      title: 'Casos de estudio: plataformas entregadas',
      description:
        'Notas anonimizadas de proyectos reales de plataformas de datos e IA: la situación, la intervención, la evidencia y lo que cambió.',
    },
    contact: {
      title: 'Contacto Mímir',
      description:
        'Cuéntanos qué estás tratando de resolver. Una conversación de 20 minutos alcanza para saber si hay encaje.',
    },
    privacy: {
      title: 'Política de privacidad',
      description:
        'Cómo Mímir Software Factory recopila, usa y protege la información personal.',
    },
    terms: {
      title: 'Términos de uso',
      description: 'Los términos que rigen el uso del sitio de Mímir Software Factory.',
    },
  },
}
