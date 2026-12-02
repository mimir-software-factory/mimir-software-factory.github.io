import type { SiteContent } from '../types'
import { articleSlugs, caseStudySlugs } from '../routes'

export const pt: SiteContent = {
  locale: 'pt',
  brand: {
    name: 'Mímir Software Factory',
    descriptor: 'Engenharia de dados e IA',
    tagline: 'Dados e IA feitos para produção.',
  },
  nav: {
    services: 'Serviços',
    product: 'Produto',
    about: 'Sobre',
    lab: 'Laboratório',
    insights: 'Artigos',
    caseStudies: 'Estudos de caso',
    resources: 'Recursos',
    contact: 'Contato',
    cta: 'Iniciar conversa',
    menu: 'Abrir menu',
    close: 'Fechar menu',
    language: 'Idioma',
    home: 'Início',
    primaryLabel: 'Navegação principal',
    footerLabel: 'Navegação do rodapé',
  },
  common: {
    skipToContent: 'Pular para o conteúdo',
    startConversation: 'Iniciar conversa',
    exploreAudit: 'Conhecer a auditoria',
    seeServices: 'Ver serviços',
    readMore: 'Ler artigo',
    readAll: 'Ler todos os artigos',
    backToInsights: 'Voltar para artigos',
    talkToFounder: 'Mais sobre nós',
    viewLab: 'Ver o laboratório',
    emailUs: 'Enviar e-mail',
    basedIn: 'Sydney, Austrália · Brasil (remoto)',
    responseTime: 'Respondemos em até um dia útil.',
    learnMore: 'Saiba mais',
    takeaway: 'Conclusão',
    download: 'Baixar',
    browseResources: 'Ver recursos',
    locations: 'Sydney · Brasil · América Latina',
  },
  footer: {
    blurb:
      'Uma consultoria de engenharia de dados e IA com base em Sydney. Construímos as plataformas, pipelines e modelos que fazem a IA funcionar fora do demo.',
    explore: 'Explorar',
    services: 'Serviços',
    company: 'Empresa',
    legal: 'Legal',
    contact: 'Contato',
    location: 'Sydney, Austrália · Brasil (remoto)',
    rights: 'Todos os direitos reservados.',
    privacy: 'Política de privacidade',
    terms: 'Termos de uso',
    linkedin: 'LinkedIn',
    instagram: 'Instagram',
    github: 'GitHub',
  },
  home: {
    hero: {
      eyebrow: 'Engenharia de dados e IA · Sydney e América Latina',
      title: 'IA que chega à produção.',
      intro:
        'A Mímir Software Factory projeta e constrói plataformas de dados, pipelines e modelos que transformam pilotos de IA em sistemas confiáveis para empresas em crescimento na Austrália e na América Latina.',
      note: 'Engenharia sênior · 9+ anos · AWS, Azure e GCP',
    ticker: [
      'plan: 14 recursos · estimativa ok',
      'política: 15/15 regras ok',
      'apply: 22/22 etapas verdes',
      'transição: runbook pronto',
    ],
    stackLabel: 'Componentes usados nas trilhas',
    },
    proof: [
      'Engenharia de Dados',
      'Engenharia de Plataforma',
      'Machine Learning',
      'IA Agêntica',
    ],
    diagram: {
      caption: 'Um caminho de produção, não um demo.',
      nodes: ['Fontes', 'Ingestão', 'Lakehouse', 'Modelos', 'Produção', 'Monitoramento'],
    },
    survey: {
      eyebrow: 'Questionário guiado',
      title: 'Não sabe por onde começar?',
      intro:
        'Responda a quatro perguntas e o assistente sugere o projeto que cabe na sua situação, com o racional por trás da indicação. A conversa inteira acontece aqui na página.',
      notes: [
        'Quatro perguntas de múltipla escolha, cerca de um minuto',
        'Nada é preciso para começar; o e-mail é opcional no final',
        'Você termina com um ponto de partida específico e o porquê',
      ],
      advisorName: 'Assistente Mímir',
      statusLabel: 'Online agora',
      transcriptLabel: 'Conversa com o assistente',
      greeting:
        'Olá. Eu sou o assistente da Mímir. São quatro perguntas, cerca de um minuto, e eu sugiro o melhor lugar para você começar. Podemos começar?',
      startLabel: 'Começar o questionário',
      questionLabel: 'Pergunta',
      questionOfLabel: 'de',
      typingLabel: 'O assistente está digitando',
      botLabel: 'Assistente Mímir',
      userLabel: 'Você',
      resultIntro: 'Obrigado. Com base nas suas respostas, é por aqui que eu começaria.',
      resultEyebrow: 'Seu ponto de partida',
      discussLabel: 'Falar com o nosso time',
      exploreAllLabel: 'Ver todos os serviços',
      restartLabel: 'Recomeçar',
      questions: [
        {
          id: 'stage',
          question: 'Primeiro, onde você está hoje com dados e IA?',
          choices: [
            { id: 'exploring', label: 'Explorando. Nada em produção ainda.' },
            { id: 'useCase', label: 'Temos um caso de uso em mente, nada construído.' },
            { id: 'fragile', label: 'Algo foi construído, mas é frágil.' },
            { id: 'lost', label: 'Sinceramente, não sei. Por isso estou aqui.' },
          ],
        },
        {
          id: 'data',
          question: 'Quão sólidos estão seus dados hoje?',
          choices: [
            { id: 'scattered', label: 'Espalhados entre ferramentas e planilhas.' },
            { id: 'breaking', label: 'Já existem pipelines, mas eles falham.' },
            { id: 'solid', label: 'Uma plataforma governada em que confiamos.' },
            { id: 'unknown', label: 'Sinceramente, não sabemos.' },
          ],
        },
        {
          id: 'goal',
          question: 'Que resultado tornaria isso um sucesso?',
          choices: [
            { id: 'roadmap', label: 'Um plano claro e orçado antes de investir.' },
            { id: 'foundation', label: 'Uma base em que análises e IA possam confiar.' },
            { id: 'model', label: 'Um modelo de alto valor em produção.' },
            { id: 'agent', label: 'Um agente rodando uma operação real.' },
          ],
        },
        {
          id: 'path',
          question: 'Última pergunta. Como você quer chegar lá?',
          choices: [
            { id: 'packaged', label: 'Um pacote fixo, pronto para usar.' },
            { id: 'custom', label: 'Uma construção sob medida para nosso stack e time.' },
            { id: 'advise', label: 'Nos aconselhe primeiro, depois decidimos.' },
          ],
        },
      ],
      results: {
        audit: {
          headline: 'Seu melhor ponto de partida: a Auditoria de IA e Dados',
          reason:
            'Você quer clareza antes de comprometer orçamento, e o estado dos seus dados ainda é a questão aberta. A auditoria pontua as oportunidades, expõe as lacunas de dados e entrega um plano com custos que você pode executar ou deixar para depois.',
          bullets: [
            'Casos de uso pontuados por valor, viabilidade e risco',
            'Diagnóstico de maturidade de dados com prioridades',
            'Plano de entrega com fases e pontos de decisão',
          ],
          meta: '2 semanas · escopo fixo · leitura executiva',
          cta: 'Ver a Auditoria de IA e Dados',
        },
        dataPlatforms: {
          headline: 'Seu melhor ponto de partida: um projeto de Plataformas de Dados',
          reason:
            'A ambição está clara, mas a base é o que continua quebrando. Um projeto de escopo fixo entrega um lakehouse ou warehouse pragmático, pipelines confiáveis e responsabilidades que seu time consegue sustentar depois da transição.',
          bullets: [
            'Decisões de arquitetura registradas por escrito',
            'Pipelines de ingestão e transformação',
            'Verificações de qualidade e observabilidade desde o início',
          ],
          meta: 'Escopo fixo · desenhado para a transição',
          cta: 'Ver Plataformas de Dados',
        },
        aiMl: {
          headline: 'Seu melhor ponto de partida: um sprint de IA/ML',
          reason:
            'Você tem um caso de uso e dados em que confia, exatamente o que um build focado precisa. Um modelo de alto valor levado à produção com avaliação, monitoramento e um runbook que seu time domina.',
          bullets: [
            'Um conjunto de avaliação acordado antes de construir',
            'Um pipeline de modelo ou LLM, em produção',
            'Monitoramento e runbook para a transição',
          ],
          meta: 'Um modelo · produção, não um demo',
          cta: 'Ver Engenharia de IA/ML',
        },
        agenticAi: {
          headline: 'Seu melhor ponto de partida: um projeto de IA Agêntica',
          reason:
            'A operação que você quer automatizar é o alvo certo para um primeiro agente. Um projeto de escopo fixo entrega um agente com ferramentas delimitadas, guardrails e um modelo operacional que seu time consegue operar.',
          bullets: [
            'Enquadramento do caso de uso e dos riscos primeiro',
            'Um agente com ferramentas delimitadas e guardrails',
            'Avaliação e runbook para a operação',
          ],
          meta: 'Um agente · desenhado para ser operado',
          cta: 'Ver IA Agêntica',
        },
        product: {
          headline: 'Seu melhor ponto de partida: o produto data-foundation',
          reason:
            'Você prefere um pacote fixo a uma construção sob medida, e a prioridade é uma base em que análises e IA possam confiar. O data-foundation entrega esse lakehouse governado nas suas próprias contas, configurado por um arquivo por ambiente.',
          bullets: [
            'Um lakehouse governado nas suas contas',
            'Pipelines e governança em todas as camadas',
            'Custo estimado antes de cada mudança',
          ],
          meta: 'Produto · escopo fixo · nas suas contas',
          cta: 'Ver o data-foundation',
        },
      },
      email: {
        question:
          'Uma última coisa. Você quer receber essa recomendação por e-mail? Deixe seu nome e seu endereço que nós enviamos e damos continuidade a partir daí.',
        nameInputLabel: 'Seu nome',
        namePlaceholder: 'Seu nome',
        nameRequiredLabel: 'Por favor, diga seu nome.',
        inputLabel: 'Seu e-mail',
        placeholder: 'voce@empresa.com',
        sendLabel: 'Enviar',
        skipLabel: 'Não, obrigado',
        invalidLabel: 'Esse não parece um endereço de e-mail válido.',
        pendingLabel: 'Enviando',
        doneMessage:
          'Pronto, obrigado. Sua recomendação foi enviada para o nosso time e nós retornamos a partir daí.',
        errorMessage:
          'O envio não deu certo. Tente de novo em instantes ou fale diretamente com o nosso time.',
        skippedMessage:
          'Sem problema. A recomendação acima é sua para guardar, e você pode recomeçar quando quiser.',
        privacyNote:
          'Seu nome e seu e-mail são usados apenas para dar continuidade a essa recomendação.',
        privacyLinkLabel: 'Política de privacidade',
      },
    },
    gap: {
      eyebrow: 'A lacuna',
      title: 'A maioria dos projetos de IA trava entre o demo e a produção.',
      intro:
        'O modelo raramente é o problema. A base de dados, a transição e o modelo operacional costumam ser.',
      items: [
        {
          number: '01',
          title: 'Pilotos sem caminho para produção',
          body: 'Um notebook promissor vira uma iniciativa parada porque ninguém é responsável pelos pipelines, pela avaliação, pelo deploy ou pelo monitoramento.',
        },
        {
          number: '02',
          title: 'Bases de dados que não sustentam a carga',
          body: 'Fontes fragmentadas, extrações manuais e responsabilidades pouco claras tornam cada modelo mais difícil de construir e de confiar.',
        },
        {
          number: '03',
          title: 'Transições que perdem o contexto',
          body: 'Agências saem, consultores rodam e o time herda um sistema que ninguém consegue operar ou explicar.',
        },
      ],
    },
    audit: {
      eyebrow: 'Comece aqui',
      title: 'Uma auditoria de IA e dados em duas semanas.',
      intro:
        'Um projeto de escopo fixo para encontrar os casos de uso que valem a pena, expor lacunas de dados e entregar um plano com custos que você pode executar.',
      duration: '2 semanas · escopo fixo',
      deliverablesTitle: 'O que você recebe',
      deliverables: [
        'Mapa de oportunidades: casos de uso pontuados por valor, viabilidade e risco',
        'Diagnóstico de maturidade de dados: lacunas, responsáveis e prioridades de correção',
        'Arquitetura de referência: um alvo pragmático para seu stack e seu time',
        'Plano de entrega: fases, dependências e pontos de decisão',
        'Apresentação executiva: uma recomendação clara, não um monte de slides',
      ],
      cta: 'Conversar sobre a auditoria',
      note: 'Cada projeto é dimensionado e orçado individualmente. Você recebe uma proposta por escrito após uma conversa de 20 minutos.',
    },
    services: {
      eyebrow: 'Serviços',
      title: 'Da ambição com dados a um sistema funcionando.',
      intro:
        'Comece com uma auditoria, construa a base, leve um modelo para produção ou coloque um agente para trabalhar. Cada projeto tem escopo fixo e é desenhado para deixar algo que seu time consiga operar.',
      items: [
        {
          key: 'audit',
          number: '01',
          title: 'Auditoria de IA e Dados',
          outcome: 'Encontre os casos de uso que valem a pena.',
          description:
            'Uma auditoria de duas semanas, com escopo fixo, que pontua oportunidades, expõe lacunas de dados e produz um plano com custos.',
          deliverables: ['Mapa de oportunidades', 'Diagnóstico de dados', 'Arquitetura alvo', 'Plano de entrega'],
        },
        {
          key: 'dataPlatforms',
          number: '02',
          title: 'Plataformas de Dados',
          outcome: 'Construa a base da qual analytics e IA dependem.',
          description:
            'Um lakehouse ou warehouse pragmático, pipelines confiáveis e responsabilidades claras, desenhado para o time que vai operar.',
          deliverables: ['Decisões de arquitetura', 'Ingestão e transformação', 'Qualidade e observabilidade', 'Transição'],
        },
        {
          key: 'aiMl',
          number: '03',
          title: 'Engenharia de IA e ML',
          outcome: 'Leve um modelo de alto valor para produção.',
          description:
            'Um sprint focado com avaliação, implantação, monitoramento e um runbook que seu time pode assumir.',
          deliverables: ['Conjunto de avaliação', 'Pipeline de modelo ou LLM', 'Deploy e monitoramento', 'Runbook'],
        },
        {
          key: 'agenticAi',
          number: '04',
          title: 'IA Agêntica',
          outcome: 'Coloque agentes para trabalhar em operações reais.',
          description:
            'Desenhe e implante um agente de IA com ferramentas restritas, guardrails, avaliação e um modelo operacional que seu time consiga executar.',
          deliverables: ['Caso de uso e riscos', 'Arquitetura do agente', 'Guardrails e avaliação', 'Runbook'],
        },
      ],
    },
    founder: {
      eyebrow: 'Com quem você trabalha',
      title: 'Profissionais sênior, acesso direto.',
      quote:
        'Você não precisa de mais uma camada de gerentes de conta. Precisa de alguém que já construiu e operou o sistema.',
      body: 'A Mímir é uma consultoria sênior de engenharia de dados e IA liderada por Leandro Alves, engenheiro com mais de 9 anos projetando plataformas de dados em nuvem, pipelines em tempo real e sistemas de ML em produção nas áreas financeira, varejo e industrial. Você trabalha diretamente com o engenheiro que constrói sua plataforma, da primeira conversa à transição.',
      name: 'Leandro Alves',
      role: 'Fundador e consultor principal',
      credentials: [
        '9+ anos em engenharia de dados, analytics e ML',
        'Multi-cloud: AWS, Azure e GCP',
        'Sistemas financeiros, varejo e indústria',
        'Base em Sydney, atendendo Austrália e América Latina',
      ],
      languages: 'Trabalhamos em inglês, português e espanhol.',
      cta: 'Ler a história completa',
    },
    approach: {
      eyebrow: 'Como trabalhamos',
      title: 'Pequeno, sênior e responsável.',
      intro: 'Um modelo operacional simples, desenhado para reduzir risco e deixar seu time mais forte.',
      steps: [
        {
          number: '01',
          title: 'Diagnosticar',
          body: 'Mapeamos o problema, os dados e as restrições antes de propor uma construção.',
        },
        {
          number: '02',
          title: 'Desenhar',
          body: 'Concordamos no menor sistema capaz de provar valor, com trade-offs explícitos.',
        },
        {
          number: '03',
          title: 'Construir',
          body: 'Entregamos em ciclos curtos, com software funcionando, demos semanais e decisões por escrito.',
        },
        {
          number: '04',
          title: 'Operar',
          body: 'Documentamos, monitoramos e fazemos a transição. O código, a infraestrutura e o conhecimento são seus.',
        },
      ],
    },
    lab: {
      eyebrow: 'Laboratório',
      title: 'Trabalho de referência, não promessas de catálogo.',
      intro:
        'Publicamos as arquiteturas e os padrões de engenharia que usamos, para você avaliar o raciocínio antes de nos contratar.',
      items: [
        {
          title: 'Lakehouse para médio porte na AWS',
          body: 'S3 e Iceberg, transformações com dbt, Athena para exploração, Redshift para servir, orquestração e controle de custos.',
          tag: 'Arquitetura de referência',
        },
        {
          title: 'Harness de avaliação de LLMs',
          body: 'Uma forma repetível de testar recuperação, prompts e mudanças de modelo contra um conjunto de avaliação específico do negócio antes de publicar.',
          tag: 'Padrão de engenharia',
        },
      ],
      cta: 'Ver o laboratório',
    },
    insights: {
      eyebrow: 'Artigos',
      title: 'Notas práticas de trabalho em produção.',
      intro:
        'Textos curtos e específicos sobre plataformas de dados, entrega de IA e as decisões que determinam se um sistema sobrevive ao contato com a realidade.',
    },
    caseStudy: {
      eyebrow: 'Trabalho entregue',
      title: 'De quatro silos a um lakehouse governado.',
      intro:
        'Quatro sistemas de crédito em dois países, sem time de dados e sem números compartilhados. Entregamos uma plataforma governada como código, com um assistente de IA somente leitura sobre métricas governadas, na conta AWS do cliente.',
      meta: 'Serviços financeiros · Austrália e EUA · lane AWS-nativa',
      stackLabel: 'Stack',
      stack: [
        'AWS Redshift',
        'dbt',
        'Terraform',
        'GitHub Actions',
        'Camada semântica',
        'Assistente MCP',
      ],
      cta: 'Ler o estudo de caso',
    },
    faq: {
      eyebrow: 'Perguntas',
      title: 'O que os compradores costumam perguntar.',
      items: [
        {
          question: 'Como é um projeto típico?',
          answer:
            'A maioria começa com a auditoria de IA e dados de duas semanas. Se o caso for forte, avançamos para um sprint de construção com escopo fixo. Também apoiamos times de forma contínua em MLOps ou liderança de dados fracionada.',
        },
        {
          question: 'Quanto custa?',
          answer:
            'Cada projeto é dimensionado individualmente. Após uma conversa de 20 minutos, você recebe uma proposta por escrito com entregáveis, cronograma e valor fixo. Sem surpresas.',
        },
        {
          question: 'Vocês trabalham com nosso time e fornecedores atuais?',
          answer:
            'Sim. Trabalhamos ao lado de engenheiros internos, times de analytics e fornecedores de nuvem ou BI. Documentamos decisões e evitamos dependência.',
        },
        {
          question: 'Como lidam com segurança de dados e propriedade intelectual?',
          answer:
            'Acordamos acessos, ambientes e tratamento de dados antes do início. O código, a infraestrutura e a documentação são seus. Podemos trabalhar dentro da sua conta de nuvem e das suas políticas de segurança.',
        },
        {
          question: 'Não temos certeza se temos dados para IA. Isso é um problema?',
          answer:
            'Muitas vezes esse é o achado real. A auditoria expõe lacunas cedo, para você corrigir a base antes de gastar com modelos.',
        },
        {
          question: 'Vocês trabalham remotamente?',
          answer:
            'Sim. Atendemos clientes na Austrália e na América Latina, com comunicação assíncrona e sobreposição agendada. Nossa base é Sydney.',
        },
      ],
    },
    cta: {
      title: 'Traga o problema, não um briefing polido.',
      body: 'Uma conversa de 20 minutos basta para saber se faz sentido. Se não fizer, diremos.',
      primary: 'Iniciar conversa',
      secondary: 'Ler sobre a auditoria',
    },
  },
  services: {
    hub: {
      eyebrow: 'Serviços',
      title: 'Quatro formas de sair da ambição com dados para um sistema funcionando.',
      intro:
        'Comece com uma auditoria, construa a base, leve um modelo para produção ou coloque um agente para trabalhar. Cada projeto tem escopo fixo e é desenhado para deixar algo que seu time consiga operar.',
      items: [
        {
          key: 'audit',
          number: '01',
          title: 'Auditoria de IA e Dados',
          outcome: 'Encontre os casos de uso que valem a pena.',
          description:
            'Uma auditoria de duas semanas, com escopo fixo, que pontua oportunidades, expõe lacunas de dados e produz um plano com custos.',
          deliverables: ['Mapa de oportunidades', 'Diagnóstico de dados', 'Arquitetura alvo', 'Plano de entrega'],
        },
        {
          key: 'dataPlatforms',
          number: '02',
          title: 'Plataformas de Dados',
          outcome: 'Construa a base da qual analytics e IA dependem.',
          description:
            'Um lakehouse ou warehouse pragmático, pipelines confiáveis e responsabilidades claras, desenhado para o time que vai operar.',
          deliverables: ['Decisões de arquitetura', 'Ingestão e transformação', 'Qualidade e observabilidade', 'Transição'],
        },
        {
          key: 'aiMl',
          number: '03',
          title: 'Engenharia de IA e ML',
          outcome: 'Leve um modelo de alto valor para produção.',
          description:
            'Um sprint focado com avaliação, implantação, monitoramento e um runbook que seu time pode assumir.',
          deliverables: ['Conjunto de avaliação', 'Pipeline de modelo ou LLM', 'Deploy e monitoramento', 'Runbook'],
        },
        {
          key: 'agenticAi',
          number: '04',
          title: 'IA Agêntica',
          outcome: 'Coloque agentes para trabalhar em operações reais.',
          description:
            'Um agente em produção com ferramentas restritas, guardrails, avaliação e um runbook que seu time pode assumir.',
          deliverables: ['Caso de uso e riscos', 'Arquitetura do agente', 'Guardrails e avaliação', 'Runbook'],
        },
      ],
      processTitle: 'Como definimos o escopo',
      processIntro: 'Cada projeto é dimensionado individualmente. Uma conversa curta basta para definir o trabalho corretamente.',
      process: [
        {
          number: '01',
          title: 'Conversa de 20 minutos',
          body: 'Discutimos o problema, as restrições, o prazo e quem precisa estar envolvido.',
        },
        {
          number: '02',
          title: 'Proposta por escrito',
          body: 'Em até dois dias úteis você recebe escopo, entregáveis, cronograma e valor fixo.',
        },
        {
          number: '03',
          title: 'Contrato de escopo fixo',
          body: 'Concordamos nos critérios de sucesso, acessos e data de início. Sem surpresas por hora.',
        },
      ],
      faqTitle: 'Perguntas frequentes',
      faqs: [
        {
          question: 'Vocês fazem alocação de profissionais?',
          answer:
            'Não como padrão. Preferimos resultados com escopo fixo. Para trabalho contínuo, oferecemos um acordo mensal de MLOps ou liderança de dados fracionada.',
        },
        {
          question: 'Podemos começar com algo pequeno?',
          answer:
            'Sim. A auditoria foi desenhada como um primeiro passo de baixo risco. Ela produz um plano que você pode executar conosco ou com outro time.',
        },
        {
          question: 'Quais indústrias vocês conhecem melhor?',
          answer:
            'Financeiro, varejo e operações industriais, com experiência adicional em consultoria e times de tecnologia. Os padrões de engenharia se transferem; o contexto do domínio faz parte do diagnóstico.',
        },
      ],
      ctaTitle: 'Não sabe qual projeto faz sentido?',
      ctaBody: 'Conte o que você está tentando resolver. Recomendamos o menor próximo passo útil.',
    },
    audit: {
      eyebrow: 'Auditoria de IA e Dados',
      title: 'Encontre os casos de uso que valem a pena.',
      intro:
        'Uma auditoria de duas semanas, com escopo fixo, para times que precisam de uma resposta clara sobre onde IA e dados podem gerar valor, e o que será necessário para chegar lá.',
      forWhoTitle: 'Para quem é',
      forWho: [
        'Lideranças avaliando um investimento em IA',
        'Times de dados com fontes fragmentadas e prioridades pouco claras',
        'Empresas que já rodaram um piloto e precisam de um caminho para produção',
      ],
      problemTitle: 'O problema',
      problem:
        'Propostas de IA muitas vezes começam com uma tecnologia procurando um problema. A auditoria começa pelo resultado de negócio e depois testa se os dados, o modelo operacional e a economia sustentam a ideia.',
      deliverablesTitle: 'Entregáveis',
      deliverables: [
        {
          title: 'Mapa de oportunidades',
          body: 'Casos de uso pontuados por valor de negócio, maturidade de dados, esforço e risco.',
        },
        {
          title: 'Diagnóstico de maturidade de dados',
          body: 'Inventário de fontes, lacunas de qualidade, responsáveis e prioridades de correção.',
        },
        {
          title: 'Arquitetura alvo',
          body: 'Uma arquitetura de referência pragmática que caiba no seu stack, time e restrições.',
        },
        {
          title: 'Plano de entrega',
          body: 'Um plano por fases, com dependências, pontos de decisão e a primeira construção recomendada.',
        },
        {
          title: 'Apresentação executiva',
          body: 'Uma recomendação clara e os trade-offs por trás dela.',
        },
      ],
      processTitle: 'Como as duas semanas funcionam',
      process: [
        {
          number: '01',
          title: 'Enquadrar',
          body: 'Entrevistas com stakeholders de negócio e tecnologia. Critérios de sucesso, restrições e prazo de decisão.',
        },
        {
          number: '02',
          title: 'Inspecionar',
          body: 'Dados, sistemas, acessos e iniciativas existentes. Procuramos evidências, não opiniões.',
        },
        {
          number: '03',
          title: 'Pontuar',
          body: 'Casos de uso avaliados por valor, viabilidade, risco e tempo até a evidência.',
        },
        {
          number: '04',
          title: 'Recomendar',
          body: 'Um plano por escrito e uma apresentação executiva. Você sai com uma decisão, não com um deck.',
        },
      ],
      outcomesTitle: 'O que muda',
      outcomes: [
        'Uma lista priorizada de casos de uso',
        'Uma visão realista da maturidade dos dados',
        'Uma arquitetura alvo e a primeira construção',
        'Um plano que seu time pode assumir',
      ],
      faqTitle: 'Perguntas sobre a auditoria',
      faqs: [
        {
          question: 'É uma auditoria técnica ou de negócio?',
          answer:
            'As duas coisas. Avaliamos valor de negócio e viabilidade técnica juntos, porque cada um isolado leva a decisões ruins.',
        },
        {
          question: 'Precisamos ter dados limpos primeiro?',
          answer:
            'Não. Esperamos lacunas. A auditoria mostra quais lacunas importam e quais podem esperar.',
        },
        {
          question: 'O que vocês precisam de nós?',
          answer:
            'Um patrocinador, acesso às pessoas que conhecem os dados e sistemas, e algumas horas de tempo dos stakeholders ao longo de duas semanas.',
        },
        {
          question: 'O que acontece depois da auditoria?',
          answer:
            'Você pode executar o plano com seu time, conosco ou com outro fornecedor. Se construirmos juntos, o valor da auditoria é abatido da implementação.',
        },
      ],
      ctaTitle: 'Comece com uma decisão clara.',
      ctaBody: 'Uma conversa de 20 minutos basta para saber se uma auditoria é o próximo passo certo.',
    },
    dataPlatforms: {
      eyebrow: 'Plataformas de Dados',
      title: 'Construa a base da qual analytics e IA dependem.',
      intro:
        'Projete e entregue uma plataforma de dados pragmática, seja lakehouse ou warehouse, batch ou streaming, que seu time consiga operar, pagar e estender.',
      forWhoTitle: 'Para quem é',
      forWho: [
        'Empresas que cresceram além de planilhas e extrações manuais',
        'Times com warehouses, lakes e ferramentas de BI fragmentados',
        'Organizações se preparando para IA, mas travadas por qualidade e acesso a dados',
      ],
      problemTitle: 'O problema',
      problem:
        'Uma plataforma não é uma compra de ferramenta. É um conjunto de decisões sobre responsabilidade, modelagem, ingestão, qualidade, custo e acesso. Se essas decisões estiverem erradas, todo projeto seguinte paga a conta.',
      deliverablesTitle: 'Entregáveis',
      deliverables: [
        {
          title: 'Arquitetura e registro de decisões',
          body: 'Um desenho alvo com os trade-offs escritos, não implícitos.',
        },
        {
          title: 'Ingestão e transformação',
          body: 'Pipelines para as fontes que importam, com schemas, testes e responsáveis claros.',
        },
        {
          title: 'Modelagem e qualidade de dados',
          body: 'Um modelo em que seus analistas possam confiar, com checagens que falham de forma visível.',
        },
        {
          title: 'Orquestração e observabilidade',
          body: 'Agendas, retries, alertas e os pequenos detalhes operacionais que decidem se uma plataforma sobrevive.',
        },
        {
          title: 'Documentação e transição',
          body: 'Runbooks, diagramas e uma passagem de conhecimento com o time que vai operar.',
        },
      ],
      processTitle: 'Como construímos',
      process: [
        {
          number: '01',
          title: 'Diagnosticar',
          body: 'Inventariar fontes, consumidores, dores atuais e as decisões já restritas.',
        },
        {
          number: '02',
          title: 'Desenhar',
          body: 'Escolher a menor arquitetura que atende os próximos 12 meses, não os próximos cinco anos.',
        },
        {
          number: '03',
          title: 'Construir',
          body: 'Entregar em fatias verticais com dados funcionando, testes e demos semanais.',
        },
        {
          number: '04',
          title: 'Transição',
          body: 'Documentar, monitorar e treinar o time. A plataforma não deve depender de nós.',
        },
      ],
      outcomesTitle: 'O que muda',
      outcomes: [
        'Uma plataforma que seu time consegue operar',
        'Menos extrações manuais e falhas silenciosas',
        'Responsabilidades e checagens de qualidade claras',
        'Um modelo de custo que você consegue defender',
      ],
      faqTitle: 'Perguntas sobre plataformas',
      faqs: [
        {
          question: 'Com qual nuvem vocês trabalham?',
          answer:
            'AWS, Azure e GCP. Escolhemos com base nos seus investimentos, time e restrições atuais, não em uma parceria.',
        },
        {
          question: 'Vocês trabalham com nosso stack atual?',
          answer:
            'Sim. Preferimos melhorar o que você tem antes de adicionar ferramentas. Trocar tudo raramente é o caminho mais barato.',
        },
        {
          question: 'Vocês constroem dashboards?',
          answer:
            'Construímos os modelos e, quando necessário, a camada semântica e os dashboards. Não somos uma fábrica de dashboards; o objetivo é uma camada de decisão confiável.',
        },
        {
          question: 'Como vocês controlam o custo de nuvem?',
          answer:
            'Custo é uma restrição de projeto desde o primeiro dia: layout de armazenamento, padrões de consulta, dimensionamento do warehouse, retenção e isolamento de workloads. Deixamos um modelo de custo, não uma fatura surpresa.',
        },
      ],
      ctaTitle: 'Corrija a base antes do próximo modelo.',
      ctaBody: 'Conte o que está quebrando. Diremos se é um problema de plataforma ou algo menor.',
    },
    aiMl: {
      eyebrow: 'Engenharia de IA e ML',
      title: 'Leve um modelo de alto valor para produção.',
      intro:
        'Um sprint de construção focado que transforma um caso de uso validado em um sistema monitorado e documentado que seu time consegue operar.',
      forWhoTitle: 'Para quem é',
      forWho: [
        'Times com um protótipo promissor e nenhum caminho para produção',
        'Empresas que precisam de um processo repetível de avaliação e implantação',
        'Times de produto e dados adicionando recursos de ML ou LLM a um produto existente',
      ],
      problemTitle: 'O problema',
      problem:
        'Um notebook não é um produto. Produção exige avaliação, contratos de dados, implantação, monitoramento, rollback e um responsável claro. Construímos essas peças em torno de um caso de uso.',
      deliverablesTitle: 'Entregáveis',
      deliverables: [
        {
          title: 'Enquadramento do problema e métricas de sucesso',
          body: 'Uma definição mensurável do que é bom, incluindo o custo de errar.',
        },
        {
          title: 'Baseline e conjunto de avaliação',
          body: 'Um baseline simples primeiro, depois um conjunto de avaliação representativo que você pode reutilizar.',
        },
        {
          title: 'Pipeline de modelo ou LLM',
          body: 'O menor pipeline que atende ao padrão de qualidade, com contratos de dados e prompts.',
        },
        {
          title: 'Implantação e monitoramento',
          body: 'Um caminho de produção com rollback, checagens de qualidade e visibilidade de custo.',
        },
        {
          title: 'Runbook e transição',
          body: 'O que observar, o que mudar e como investigar uma regressão.',
        },
      ],
      processTitle: 'Como construímos',
      process: [
        {
          number: '01',
          title: 'Enquadrar',
          body: 'Definir o usuário, a decisão, a métrica e os modos de falha aceitáveis.',
        },
        {
          number: '02',
          title: 'Baseline',
          body: 'Construir o baseline mais simples e crível, e um conjunto de avaliação antes de otimizar.',
        },
        {
          number: '03',
          title: 'Construir',
          body: 'Iterar no modelo ou pipeline com evidência semanal, não com opinião.',
        },
        {
          number: '04',
          title: 'Operar',
          body: 'Implantar, monitorar, documentar e fazer a transição. Deixar o time capaz de operar.',
        },
      ],
      outcomesTitle: 'O que muda',
      outcomes: [
        'Um sistema funcionando com qualidade mensurável',
        'Um conjunto de avaliação que você pode reutilizar',
        'Monitoramento e rollback',
        'Um time que entende o sistema',
      ],
      faqTitle: 'Perguntas sobre entrega de IA/ML',
      faqs: [
        {
          question: 'Vocês constroem aplicações com LLM?',
          answer:
            'Sim, quando é a ferramenta certa. Focamos em recuperação, avaliação, custo e confiabilidade, não em demos.',
        },
        {
          question: 'Vocês oferecem suporte contínuo?',
          answer:
            'Sim, por meio de um acordo mensal de MLOps ou liderança de dados fracionada quando faz sentido.',
        },
        {
          question: 'Quem é dono do modelo e do código?',
          answer:
            'Você. Documentamos e transferimos tudo o que construímos, incluindo conjuntos de avaliação e runbooks.',
        },
        {
          question: 'E se o modelo não atingir a meta?',
          answer:
            'Acordamos critérios de interrupção antes da construção. Se a evidência disser para parar, paramos e entregamos os achados em vez de estender o projeto.',
        },
      ],
      ctaTitle: 'Um caso de uso, levado a sério.',
      ctaBody: 'Traga o protótipo ou o problema. Diremos o que produção realmente exige.',
    },
    agenticAi: {
      eyebrow: 'IA Agêntica',
      title: 'Coloque agentes para trabalhar em operações reais.',
      intro:
        'Um projeto focado para desenhar, construir e operar um agente de IA que usa suas ferramentas e dados, com os guardrails e a avaliação que um sistema de produção exige.',
      forWhoTitle: 'Para quem é',
      forWho: [
        'Times explorando agentes para atendimento, operações ou conhecimento interno',
        'Empresas com um caso de uso validado e sem uma forma segura de implantar',
        'Times de plataforma que precisam de uma arquitetura de agentes governável',
      ],
      problemTitle: 'O problema',
      problem:
        'Um demo de agente é fácil. Produção não é. Agentes precisam de ferramentas com escopo, permissões, retentativas, escalonamento humano, avaliação, controle de custos e um responsável quando algo dá errado. A maioria dos pilotos pula essas partes e trava.',
      deliverablesTitle: 'Entregáveis',
      deliverables: [
        {
          title: 'Caso de uso e riscos',
          body: 'Um fluxo que vale automatizar, as decisões que o agente pode tomar e as que não pode.',
        },
        {
          title: 'Arquitetura do agente',
          body: 'Orquestração, ferramentas, memória e recuperação, com limites claros entre elas.',
        },
        {
          title: 'Guardrails e permissões',
          body: 'Acesso restrito a ferramentas, etapas de confirmação, escalonamento humano e logs de auditoria.',
        },
        {
          title: 'Harness de avaliação',
          body: 'Um conjunto de testes do negócio, checagens de regressão e um gate de release.',
        },
        {
          title: 'Deploy e runbook',
          body: 'Monitoramento, limites de custo, rollback e uma transição documentada.',
        },
      ],
      processTitle: 'Como construímos',
      process: [
        {
          number: '01',
          title: 'Enquadrar',
          body: 'Defina o fluxo, as decisões e o custo de uma ação errada.',
        },
        {
          number: '02',
          title: 'Delimitar',
          body: 'Dê ao agente o menor conjunto de ferramentas e dados de que ele precisa, com permissões explícitas.',
        },
        {
          number: '03',
          title: 'Avaliar',
          body: 'Construa o conjunto de testes antes de ajustar o agente, depois itere com evidências.',
        },
        {
          number: '04',
          title: 'Operar',
          body: 'Implante com monitoramento, escalonamento e um runbook que o time consiga seguir.',
        },
      ],
      outcomesTitle: 'O que muda',
      outcomes: [
        'Um agente em produção, não dez demos',
        'Permissões e caminhos de escalonamento claros',
        'Evidência de que a qualidade se mantém ao longo do tempo',
        'Visibilidade de custo e falhas',
      ],
      faqTitle: 'Perguntas sobre IA agêntica',
      faqs: [
        {
          question: 'Precisamos de um modelo ou fornecedor específico?',
          answer:
            'Não. Escolhemos modelos e frameworks com base na tarefa, residência dos dados, custo e stack atual.',
        },
        {
          question: 'Como vocês impedem que um agente faça algo errado?',
          answer:
            'Limitando ferramentas e permissões, adicionando confirmação para ações irreversíveis e monitorando resultados. Autonomia se conquista, não se assume.',
        },
        {
          question: 'Isso conecta aos nossos sistemas internos?',
          answer:
            'Sim, por APIs ou ferramentas com escopo. Começamos com acesso somente leitura e ampliamos apenas com evidência.',
        },
        {
          question: 'E o custo?',
          answer:
            'Custos de tokens e ferramentas fazem parte do design. Definimos orçamentos, acompanhamos o uso e deixamos um modelo de custo no runbook.',
        },
      ],
      ctaTitle: 'Comece com um fluxo, não com uma plataforma.',
      ctaBody: 'Traga um processo que você quer automatizar. Diremos se um agente é a ferramenta certa e o que produção exige.',
    },
  },
  about: {
    eyebrow: 'Sobre a Mímir',
    title: 'Um estúdio pequeno para trabalho sério de dados e IA.',
    intro:
      'A Mímir Software Factory é uma consultoria sênior de engenharia de dados e IA com base em Sydney e clientes na Austrália e na América Latina.',
    storyTitle: 'Por que Mímir',
    story: [
      'O nome vem da mitologia nórdica: Mímir era o guardião do poço da sabedoria. A ideia é simples: boas decisões começam com uma compreensão profunda e honesta dos dados.',
      'Somos deliberadamente pequenos. Você trabalha diretamente com o engenheiro que constrói sua plataforma, não com um time de entrega rotativo. Isso significa menos transições, decisões mais rápidas e responsabilidade pelo resultado.',
      'Nosso trabalho fica onde engenharia de dados, analytics e machine learning se encontram: as fundações pouco glamourosas que determinam se um sistema de IA sobrevive à produção.',
    ],
    valuesTitle: 'O que valorizamos',
    values: [
      {
        title: 'Evidência acima de hype',
        body: 'Testamos o caso de negócio antes de escrever código de modelo.',
      },
      {
        title: 'Chato onde importa',
        body: 'Pipelines confiáveis, responsabilidade clara e decisões documentadas vencem demos espertos.',
      },
      {
        title: 'Sem dependência',
        body: 'O código, a infraestrutura e o conhecimento são seus. Documentamos enquanto construímos.',
      },
      {
        title: 'Comunicação direta',
        body: 'Linguagem simples, trade-offs claros e nenhuma camada de gerente de conta.',
      },
    ],
    guaranteesTitle: 'Como reduzimos o risco',
    guarantees: [
      'Escopo e valor fixos acordados antes do início',
      'Demos semanais e registros escritos de decisão',
      'O código, a infraestrutura e a documentação são seus',
      'Uma transição documentada, não uma dependência',
      'Critérios explícitos de interrupção em cada construção',
    ],
    founderTitle: 'Com quem você trabalha',
    founderName: 'Leandro Alves',
    founderRole: 'Fundador e consultor principal',
    founderBody:
      'Engenheiro de dados e IA com mais de 9 anos projetando plataformas de dados em nuvem, pipelines em tempo real e sistemas de ML em produção. Formado em Engenharia pela UFSC, Brasil. Base em Sydney, atendendo clientes na Austrália e na América Latina.',
    credentialsTitle: 'Formação',
    credentials: [
      'AWS, Azure e GCP',
      'Engenharia de dados, analytics e MLOps',
      'Sistemas financeiros, varejo e indústria',
      'Graduação em Engenharia pela UFSC, Brasil',
    ],
    languagesTitle: 'Idiomas',
    languagesBody: 'Trabalhamos em inglês, português e espanhol.',
    ctaTitle: 'Uma conversa direta, não um processo de vendas.',
    ctaBody: 'Conte o que você está tentando resolver. Diremos se somos o encaixe certo.',
  },
  lab: {
    eyebrow: 'Laboratório',
    title: 'Trabalho de referência que você pode inspecionar.',
    intro:
      'Publicamos as arquiteturas e os padrões de engenharia por trás do nosso trabalho. É uma forma de avaliar o raciocínio antes de um projeto pago.',
    architecturesTitle: 'Arquiteturas de referência',
    problemLabel: 'Problema',
    approachLabel: 'Abordagem',
    resultLabel: 'Resultado',
    architectures: [
      {
        title: 'Lakehouse para médio porte na AWS',
        tag: 'Arquitetura de referência',
        problem:
          'Analytics espalhado entre bancos operacionais, planilhas e um warehouse legado, sem uma definição compartilhada de verdade.',
        approach:
          'S3 e Iceberg para armazenamento, dbt para transformação, Athena para exploração, Redshift para servir, orquestração e guardrails de custo.',
        result:
          'Um desenho de referência para um time pequeno de dados que precisa de confiabilidade sem um departamento de plataforma.',
      },
      {
        title: 'Harness de avaliação de LLMs',
        tag: 'Padrão de engenharia',
        problem:
          'Times publicam mudanças de prompt e recuperação sem uma forma repetível de medir se a qualidade melhorou ou regrediu.',
        approach:
          'Um conjunto de avaliação específico do negócio, pontuação automatizada, checagens de regressão e um gate de release ligado à métrica que importa.',
        result:
          'Um padrão para tratar mudanças de LLM como mudanças de software, com evidência em vez de intuição.',
      },
    ],
    sampleTitle: 'Como é uma auditoria de exemplo',
    sampleBody:
      'O resultado da auditoria é um documento de trabalho, não um deck. Um pacote típico inclui:',
    sampleItems: [
      'Sumário executivo e recomendação',
      'Modelo de pontuação de casos de uso',
      'Achados de maturidade de dados',
      'Arquitetura alvo',
      'Plano por fases e pontos de decisão',
      'Riscos, premissas e questões abertas',
    ],
    note: 'Estes são desenhos de referência, não estudos de caso de clientes. Trabalhos de clientes são confidenciais, a menos que tenhamos permissão escrita para publicar.',
    ctaTitle: 'Quer testar o raciocínio?',
    ctaBody: 'Traga um problema real. Mostramos como abordaríamos antes de você se comprometer com uma construção.',
  },
  insights: {
    eyebrow: 'Artigos',
    title: 'Notas práticas de trabalho em produção.',
    intro:
      'Textos curtos e específicos sobre plataformas de dados, entrega de IA e as decisões que determinam se um sistema sobrevive ao contato com a realidade.',
    articles: [
      {
        slug: articleSlugs.pilots.pt,
        title: 'Por que pilotos de IA param antes da produção',
        excerpt:
          'O modelo raramente é o motivo. O modelo operacional, os contratos de dados e a responsabilidade costumam ser.',
        date: '2026-11-20',
        readingTime: '7 min de leitura',
        category: 'Entrega de IA',
        intro:
          'A maioria dos pilotos de IA não falha porque o modelo é ruim. Falha porque a organização não consegue levar o modelo para produção.',
        sections: [
          {
            heading: 'O demo é a parte fácil',
            paragraphs: [
              'Um demo funciona porque alguém curou os dados, escolheu o caminho feliz e removeu as restrições operacionais. Produção é o oposto: entradas bagunçadas, falhas parciais, orçamentos de latência, revisões de segurança e um time que precisa responder perguntas às 9h de segunda-feira.',
              'A lacuna geralmente não é um algoritmo melhor. É o trabalho pouco glamouroso ao redor do modelo: contratos de dados, avaliação, implantação, monitoramento e responsabilidade.',
            ],
          },
          {
            heading: 'Ponto de falha um: contratos de dados',
            paragraphs: [
              'Um modelo é tão confiável quanto os dados que recebe. Em um piloto, os dados costumam ser uma extração estática. Em produção, chegam de sistemas que mudam sem aviso.',
              'Um contrato de dados torna as premissas explícitas: schema, frescor, limites de qualidade, responsáveis e o que acontece quando uma checagem falha. Sem isso, cada mudança upstream vira uma regressão silenciosa.',
            ],
            bullets: [
              'Quem é responsável por cada fonte e quem é chamado quando ela quebra?',
              'Qual frescor e completude são necessários para o modelo ser válido?',
              'Quais checagens bloqueiam uma execução e quais apenas alertam?',
            ],
          },
          {
            heading: 'Ponto de falha dois: responsabilidade',
            paragraphs: [
              'Pilotos muitas vezes têm um dono temporário: um cientista de dados, um consultor ou um pequeno time de inovação. Produção precisa de um dono permanente. Alguém precisa ser responsável pelo modelo, pelo pipeline, pelo monitoramento e pela decisão de retreinar ou aposentar.',
              'Se esse dono não está claro, o sistema se degrada em silêncio. Alertas vão para uma caixa compartilhada, dashboards são ignorados e o modelo continua no ar muito depois de suas premissas terem expirado.',
            ],
          },
          {
            heading: 'Ponto de falha três: avaliação',
            paragraphs: [
              'Um único número de acurácia não é uma estratégia de avaliação. Produção precisa de um conjunto representativo, um baseline, resultados por segmento e uma ligação clara com a métrica de negócio.',
              'Para sistemas com LLM, a avaliação é ainda mais importante porque a saída é aberta. Você precisa detectar regressões em recuperação, prompts e versões de modelo antes dos usuários.',
            ],
            bullets: [
              'Qual é o baseline e o que significa “melhor”?',
              'Quais segmentos ou casos extremos não podem regredir?',
              'Que evidência faria você parar ou fazer rollback?',
            ],
          },
          {
            heading: 'Um caminho menor para produção',
            paragraphs: [
              'O caminho mais seguro costuma ser menor do que o roadmap original: um caso de uso, um responsável, um conjunto de avaliação e uma restrição de produção por vez.',
              'Comece pela decisão que o sistema apoia, não pelo modelo. Defina o custo do erro. Construa o baseline mais simples. Coloque atrás de uma interface real. Meça no lugar onde gera valor.',
            ],
            bullets: [
              'Escolha um caso de uso com resultado de negócio mensurável.',
              'Escreva o contrato de dados e o conjunto de avaliação antes de otimizar.',
              'Implante para um público limitado com caminho de rollback.',
              'Monitore qualidade, custo e uso desde o primeiro dia.',
              'Faça a transição com runbook e um responsável nomeado.',
            ],
          },
          {
            heading: 'Perguntas antes do próximo piloto',
            paragraphs: [
              'Se uma proposta não responde a estas perguntas, é um plano de demo, não um plano de produção.',
            ],
            bullets: [
              'Quem é responsável pelos dados, pelo modelo e pelo serviço depois do lançamento?',
              'Qual é o conjunto de avaliação e quem o mantém?',
              'O que acontece quando o modelo erra, fica lento ou fica caro?',
              'Qual sistema será desativado se isso funcionar?',
              'O que faria a gente parar?',
            ],
          },
        ],
        takeaway:
          'IA em produção é tanto um problema de modelo operacional quanto de modelagem. Os times que vencem tornam as partes chatas explícitas cedo.',
      },
      {
        slug: articleSlugs.lakehouse.pt,
        title: 'Uma arquitetura lakehouse pragmática para empresas de médio porte',
        excerpt:
          'Um time pequeno não precisa de um departamento de plataforma. Precisa de um pequeno número de decisões bem tomadas.',
        date: '2026-11-12',
        readingTime: '9 min de leitura',
        category: 'Plataformas de dados',
        intro:
          'A maioria das plataformas de dados de médio porte falha pelo mesmo motivo: copia uma arquitetura enterprise sem o time enterprise para operá-la. Um desenho menor e mais claro costuma ser melhor.',
        sections: [
          {
            heading: 'Comece pelas decisões, não pelas ferramentas',
            paragraphs: [
              'Uma plataforma de dados é um conjunto de decisões sobre responsabilidade, armazenamento, modelagem, ingestão, qualidade, acesso e custo. Ferramentas são como essas decisões são implementadas, não um substituto para tomá-las.',
              'Antes de escolher um warehouse ou formato de tabela, escreva as próximas três perguntas que o negócio precisa responder. Se a arquitetura não facilita essas perguntas, provavelmente está superdimensionada.',
            ],
          },
          {
            heading: 'Uma arquitetura de referência que cabe em um time pequeno',
            paragraphs: [
              'Um lakehouse pragmático para médio porte pode ser pequeno: armazenamento de objetos, formato de tabela aberto, camada de transformação, camada SQL de serving e um agendador. O objetivo é uma plataforma que uma ou duas pessoas consigam operar sem um departamento dedicado.',
              'O desenho abaixo assume ingestão batch, poucas fontes importantes e uma camada de BI que já existe. Streaming pode entrar depois, quando houver uma necessidade real de latência.',
            ],
          },
          {
            heading: 'Ingestão: torne o contrato da fonte explícito',
            paragraphs: [
              'A ingestão é onde começa a maior parte da dívida de uma plataforma. Cada fonte deve ter um responsável, um schema, uma expectativa de frescor e um caminho de falha.',
              'Comece pelas fontes que alimentam uma decisão real. Evite ingerir tudo “por via das dúvidas”; dados não usados ainda custam dinheiro, atenção e superfície de segurança.',
            ],
            bullets: [
              'Aterrisse dados brutos de forma imutável antes de transformar.',
              'Registre mudanças de schema em vez de forçar silenciosamente.',
              'Separe falhas de ingestão de falhas de transformação.',
              'Faça backfills serem uma operação normal, não um incidente.',
            ],
          },
          {
            heading: 'Armazenamento e transformação: mantenha as camadas honestas',
            paragraphs: [
              'Use formatos abertos e camadas estilo medallion apenas se o time entender por quê. Uma camada bruta preserva a verdade da fonte. Uma camada modelada serve decisões. Tudo no meio precisa justificar seu lugar.',
              'dbt ou uma camada de transformação equivalente dá controle de versão, testes e documentação. Isso importa mais do que o warehouse específico.',
            ],
            bullets: [
              'Bruto: zona de aterrissagem imutável com linhagem.',
              'Staging: tipado, deduplicado e levemente limpo.',
              'Marts: conceitos de negócio com testes e responsáveis.',
              'Evite um schema “diversos”; ele vira a nova planilha.',
            ],
          },
          {
            heading: 'Serving: separe o warehouse do espaço de trabalho',
            paragraphs: [
              'Analistas precisam de uma camada semântica estável; cientistas de dados precisam de espaço para explorar. Colocar os dois no mesmo warehouse superdimensionado gera custo e disputa.',
              'Use uma camada de serving para métricas governadas e dashboards, e um caminho separado de exploração para trabalho ad-hoc com guardrails. As ferramentas exatas importam menos do que a separação de responsabilidades.',
            ],
          },
          {
            heading: 'Orquestração, observabilidade e custo',
            paragraphs: [
              'Um agendador não é observabilidade. Você precisa saber se os dados chegaram, se são válidos e se alguém os usa.',
              'Custo é uma restrição de projeto. Layout de armazenamento, padrões de consulta, dimensionamento, retenção e isolamento de workloads importam. Um modelo de custo que o time financeiro entende faz parte do entregável.',
            ],
            bullets: [
              'Alertar sobre frescor e qualidade, não só sobre falha de job.',
              'Acompanhar custo por domínio ou workload, não só por conta.',
              'Definir retenção de propósito e apagar o que não precisa.',
              'Revisar as dez consultas mais caras todo mês.',
            ],
          },
          {
            heading: 'O que um time pequeno deve pular',
            paragraphs: [
              'Pule a camada de streaming em tempo real até uma decisão realmente depender de segundos. Pule o catálogo de dados até haver ativos suficientes para se perder. Pule a plataforma multi-tenant até existir um segundo tenant.',
              'Complexidade é um empréstimo contra a velocidade futura. Só faça se os juros valerem a pena.',
            ],
          },
          {
            heading: 'Uma sequência de 90 dias',
            paragraphs: [
              'Uma primeira fase realista não é um programa de plataforma de seis meses. É uma fatia estreita que prova o modelo operacional.',
            ],
            bullets: [
              'Semanas 1 a 2: inventariar fontes, consumidores e decisões; acordar responsáveis.',
              'Semanas 3 a 5: aterrissar duas ou três fontes críticas; adicionar checagens de frescor e schema.',
              'Semanas 6 a 8: construir os primeiros marts governados e migrar uma decisão das planilhas.',
              'Semanas 9 a 12: adicionar relatório de custo, runbook e transição; aposentar uma extração legada.',
            ],
          },
        ],
        takeaway:
          'Uma boa plataforma de médio porte é julgada pelo que o time consegue operar no próximo trimestre, não por quão parecida é com um diagrama de conferência.',
      },
      {
        slug: articleSlugs.contracts.pt,
        title: 'Contratos de dados na prática',
        excerpt:
          'Um contrato de dados é um acordo pequeno que evita falhas silenciosas. Veja o que incluir e o que deixar de fora.',
        date: '2026-11-26',
        readingTime: '6 min de leitura',
        category: 'Plataformas de dados',
        intro:
          'A maioria dos incidentes de dados não é dramática. Uma coluna muda de tipo, uma atualização chega atrasada e um painel continua mostrando um número que já não é verdade. Um contrato de dados torna essas premissas visíveis.',
        sections: [
          {
            heading: 'O que é um contrato de dados',
            paragraphs: [
              'Um contrato de dados é um acordo entre o time que produz um conjunto de dados e os times que o consomem. Ele descreve o schema, as expectativas de qualidade, a responsabilidade e o processo de mudança.',
              'Não é uma ferramenta, uma plataforma nem um documento jurídico. Uma tabela em um repositório compartilhado pode bastar. O valor vem da conversa e de registrar as premissas por escrito.',
            ],
          },
          {
            heading: 'As quatro partes que importam',
            paragraphs: [
              'A maioria dos contratos pode ser curta. Quatro coisas fazem o trabalho: o que o dado significa, quão atual ele precisa estar, quem é o responsável e como ele pode mudar.',
            ],
            bullets: [
              'Semântica: colunas, tipos, chaves, granularidade, unidades e a definição de campos ambíguos.',
              'Qualidade: limites de atualidade, volume, unicidade e completude verificados automaticamente.',
              'Responsabilidade: um time e uma pessoa nomeados, além de um canal para incidentes.',
              'Mudança: prazo de aviso, janela de descontinuação e um caminho de migração.',
            ],
          },
          {
            heading: 'O que deixar de fora',
            paragraphs: [
              'Um contrato não é a especificação de todo uso a jusante. Não liste cada painel, cada consulta ou cada preferência de consumidor. Esse documento ficará desatualizado em um mês.',
              'Evite promessas que o produtor não consegue cumprir. Se a atualidade depende de um fornecedor a montante, diga isso e defina o que acontece quando ele atrasa. Um contrato sempre violado ensina as pessoas a ignorar contratos.',
            ],
          },
          {
            heading: 'Quando vale a pena',
            paragraphs: [
              'Nem todo conjunto de dados precisa de um. Comece onde uma falha silenciosa seria caro: as tabelas por trás de relatórios financeiros, decisões operacionais ou um modelo em produção.',
              'Um teste útil é o raio de impacto. Se uma coluna muda e ninguém percebe por uma semana, escreva o contrato. Se um consumidor consegue inspecionar os dados em minutos e se recuperar, uma checagem simples pode bastar.',
            ],
          },
          {
            heading: 'Aplicação sem burocracia',
            paragraphs: [
              'O contrato deve falhar de forma visível e cedo. Conecte as regras de qualidade ao pipeline, direcione as falhas ao responsável e mantenha os resultados visíveis onde os consumidores trabalham.',
              'Revise os contratos trimestralmente, não em um workshop anual. A pergunta útil é simples: qual premissa mudou desde a última revisão e alguém percebeu?',
            ],
          },
          {
            heading: 'Um modelo curto para começar',
            paragraphs: [
              'Comece com uma página: conjunto de dados, responsável, consumidores, schema, quatro regras de qualidade e um processo de mudança. Adicione detalhe apenas quando um incidente real mostrar a necessidade.',
            ],
            bullets: [
              'Conjunto de dados e responsável no topo.',
              'Chaves e granularidade, não todas as colunas.',
              'Regras de qualidade que podem ser automatizadas hoje.',
              'Um contato nomeado e uma expectativa de resposta.',
              'Uma nota de descontinuação e migração.',
            ],
          },
        ],
        takeaway:
          'Um contrato de dados é barato de escrever e caro de ignorar. Comece pelo conjunto de dados cuja falha seria mais difícil de explicar.',
      },
    ],
    ctaTitle: 'Tem uma decisão de plataforma chegando?',
    ctaBody: 'Podemos revisar a arquitetura e os trade-offs antes de você se comprometer com uma construção.',
  },
  resources: {
    eyebrow: 'Recursos',
    title: 'Modelos de trabalho, gratuitos para usar.',
    intro:
      'As checklists e os modelos que usamos em projetos reais. Baixe, adapte e mantenha. Sem necessidade de e-mail.',
    items: [
      {
        slug: 'audit-readiness-checklist',
        title: 'Checklist de preparação para auditoria de IA e dados',
        description:
          'As perguntas que fazemos antes de uma auditoria para que as duas semanas sejam gastas em evidências, não em descoberta.',
        includes: ['Mapa de stakeholders', 'Inventário de fontes', 'Cronograma de decisão', 'Checklist de acesso'],
        format: 'Excel · editável',
      },
      {
        slug: 'data-platform-readiness',
        title: 'Checklist de prontidão de plataforma de dados',
        description:
          'Doze perguntas que indicam se um lakehouse ou warehouse sobreviverá ao primeiro ano.',
        includes: ['Responsabilidade e orçamento', 'Decisões de modelagem', 'Qualidade e monitoramento', 'Guardrails de custo'],
        format: 'Excel · editável',
      },
      {
        slug: 'ai-use-case-scoring',
        title: 'Modelo de pontuação de casos de uso de IA',
        description:
          'Uma matriz simples de valor, viabilidade e prontidão para ranquear candidatos antes de construir.',
        includes: ['Critérios de pontuação', 'Pesos', 'Notas de decisão', 'Linhas de exemplo'],
        format: 'Excel · editável',
      },
      {
        slug: 'llm-evaluation-checklist',
        title: 'Checklist de avaliação de LLMs',
        description:
          'Como é um conjunto de avaliação útil, como pontuar e quando bloquear um release.',
        includes: ['Design do conjunto de testes', 'Rubrica de pontuação', 'Checagens de regressão', 'Gate de release'],
        format: 'Excel · editável',
      },
      {
        slug: 'data-contract-template',
        title: 'Modelo de contrato de dados',
        description:
          'Um contrato curto para schema, qualidade, responsabilidade e gestão de mudanças entre times.',
        includes: ['Schema e semântica', 'Regras de qualidade', 'Responsabilidade', 'Processo de mudança'],
        format: 'Excel · editável',
      },
      {
        slug: 'architecture-decision-record',
        title: 'Modelo de registro de decisão de arquitetura',
        description:
          'Um formato de uma página para registrar as decisões caras de reverter.',
        includes: ['Contexto', 'Opções consideradas', 'Decisão', 'Consequências'],
        format: 'Excel · editável',
      },
    ],
    note: 'Estes são modelos genéricos, não entregáveis de cliente. Adapte ao seu contexto e mantenha as decisões registradas.',
    ctaTitle: 'Quer ajuda para aplicar?',
    ctaBody: 'Uma conversa curta basta para dizer qual modelo se encaixa na sua situação.',
  },
  caseStudies: {
    eyebrow: 'Estudos de caso',
    title: 'Trabalho entregue, descrito com honestidade.',
    intro:
      'Notas anonimizadas de projetos reais: a situação, a intervenção, as evidências e o que mudou. Os nomes dos clientes são preservados por acordo.',
    note: 'Os números citados em cada nota são contagens de artefatos entregues, não resultados de negócio dos clientes.',
    readCaseStudy: 'Ler o estudo de caso',
    backLabel: 'Voltar para estudos de caso',
    factLabels: {
      client: 'Cliente',
      industry: 'Setor',
      region: 'Região',
      scope: 'Escopo',
      platform: 'Plataforma',
    },
    items: [
      {
        slug: caseStudySlugs.lender.pt,
        title: 'De quatro sistemas em silos a um lakehouse governado',
        excerpt:
          'Uma empresa de serviços financeiros sem time de dados trocou relatórios manuais por um lakehouse governado como código e um assistente de IA somente leitura.',
        date: '2026-12-02',
        readingTime: 'Leitura de 8 min',
        category: 'Estudo de caso',
        clientLine: 'Empresa australiana de serviços financeiros · confidencial',
        industry: 'Serviços financeiros',
        region: 'Austrália e Estados Unidos',
        scope: 'Warehouse, camada semântica e assistente somente leitura',
        platform: 'data-foundation · lane AWS-nativa',
        intro:
          'O cliente oferece crédito de capital de giro para pequenas e médias empresas, em múltiplos produtos e dois países. Não havia time de dados, a informação vivia em quatro sistemas operacionais e nenhum produto concordava com o saldo. Entregamos a plataforma completa com data-foundation, nossa plataforma de dados governada como código, na conta AWS do cliente, e a abrimos com um assistente de IA somente leitura sobre métricas governadas.',
        sections: [
          {
            heading: 'A situação: quatro sistemas, nenhum número compartilhado',
            paragraphs: [
              'O cliente oferece produtos de crédito e capital de giro para pequenas e médias empresas na Austrália e nos Estados Unidos. Os dados operacionais viviam em quatro sistemas distintos: uma plataforma de crédito em nuvem, dois bancos de dados regionais de crédito, um por país, e um catálogo de produtos. Cada sistema tinha suas próprias estruturas de contas, seus próprios códigos de status e sua própria ideia do que é um saldo.',
              'Não havia time de dados. Relatórios significavam extrações manuais, consolidação em planilhas e longas discussões sobre qual número estava certo. Cada produto novo criava outro silo, e a liderança não tinha uma visão única da exposição do portfólio.',
            ],
            bullets: [
              'Quatro sistemas operacionais em dois países, sem reconciliação',
              'Relatórios manuais em planilhas, sem definições compartilhadas de métricas',
              'Sem time de dados e sem uma plataforma para sustentar um',
            ],
          },
          {
            heading: 'A intervenção: um lakehouse governado, como código',
            paragraphs: [
              'Entregamos a plataforma com data-foundation, nossa plataforma de dados governada como código, na conta AWS do cliente. O repositório, o estado da infraestrutura e os dados pertencem ao cliente, e cada camada é descrita em código e implantada pelo pipeline.',
              'O repositório carimbado traz as três camadas integradas que entregamos em toda plataforma: infraestrutura como código em Terraform entre dev, UAT e produção; um projeto dbt completo, do bruto ao curado; e pipelines de CI/CD que constroem, testam e implantam ambos juntos.',
            ],
            bullets: [
              'Mais de 130 tabelas brutas de origem consolidadas de quatro sistemas',
              'Perto de 250 modelos dbt entre as camadas bruta, conformada e curada',
              'Mais de 1.000 testes de dados executados a cada build no CI',
              'Um star schema curado com 7 famílias de dimensões e 9 famílias de fatos',
            ],
          },
          {
            heading: 'Uma definição por métrica',
            paragraphs: [
              'A camada curada dá a cada métrica uma única definição. Saldos são modelados como snapshots diários e tratados como medidas semi-aditivas, então somar um saldo ao longo do tempo não infla os números. Amortizações, baixas, tarifas e juros são unificados entre produtos, com convenções de sinal padronizadas uma vez, na camada de modelos.',
              'A reconciliação faz parte do build, não de um relatório escrito depois. Uma camada de auditoria dedicada recalcula somas acumuladas do razão e as compara com os snapshots diários de saldo. Quando movimentos de caixa registrados divergiram das variações de saldo, a auditoria revelou a diferença, e a investigação rastreou um defeito de modelagem e uma divergência de definição entre produtos. Ambos foram corrigidos na camada curada, com testes que mantêm a correção.',
              'O resultado é um warehouse em que os números são defensáveis porque o pipeline os comprova a cada execução.',
            ],
          },
          {
            heading: 'Um assistente que não pode quebrar nada',
            paragraphs: [
              'Os mesmos modelos curados alimentam uma camada semântica governada: métricas de negócio definidas uma única vez, com dimensões e medidas que o time de dados controla. Um assistente somente leitura expõe essas métricas pelo Model Context Protocol, então ferramentas como o Claude respondem perguntas em linguagem natural sobre as definições governadas.',
              'O assistente não tem caminho para os dados brutos. Ele consulta pela camada semântica, nunca escreve SQL, e por trás a conexão roda como um usuário somente leitura do banco, com uma guarda em nível de aplicação que rejeita qualquer comando que tente alterar dados. O acesso exige token em uma rede interna, e cada consulta é registrada.',
            ],
            bullets: [
              'Respostas compiladas de métricas governadas, não SQL livre',
              'Somente leitura na camada do banco e na camada da aplicação',
              'Cada consulta registrada, cada métrica versionada em código',
              'Adicionar uma métrica é uma mudança de código, revisada como qualquer outra',
            ],
          },
          {
            heading: 'Como a entrega correu',
            paragraphs: [
              'O projeto seguiu a sequência que executamos em toda plataforma: primeiro uma avaliação de prontidão e a arquitetura-alvo, depois as camadas bruta e conformada, então o star schema curado com validação de reconciliação, e só então o assistente, avaliado contra perguntas acordadas antes do release.',
              'Tudo é versionado e reproduzível. O Terraform descreve os ambientes AWS. O GitHub Actions constrói as imagens, executa as transformações como tarefas sob demanda e falha o pipeline quando testes, lint ou checagens de política falham. O pipeline, não uma pessoa com um notebook, implanta cada mudança.',
              'O time do cliente é dono do resultado: o código, o estado da infraestrutura, os testes e as definições. Manter a plataforma saudável não depende de nós.',
            ],
          },
          {
            heading: 'O que mudou',
            paragraphs: [
              'O ciclo de planilhas acabou. Perguntas que começavam com uma exportação agora começam no warehouse ou, cada vez mais, com uma pergunta em linguagem natural ao assistente.',
            ],
            bullets: [
              'Quatro sistemas em silos em dois países consolidados em um warehouse governado',
              'Relatórios manuais substituídos por pipelines testados com auditoria de reconciliação contínua',
              'Saldos, movimentos de caixa e baixas definidos uma vez e reconciliados por construção',
              'Perguntas de negócio respondidas em linguagem natural a partir de métricas governadas, somente leitura',
              'O cliente é dono do código, do estado e das definições; expandir é uma unidade de trabalho, não uma reconstrução',
            ],
          },
        ],
        stack: [
          'AWS Redshift',
          'dbt',
          'Terraform',
          'GitHub Actions',
          'Camada semântica',
          'Assistente MCP',
          'Claude',
        ],
        architectureTitle: 'A arquitetura que ficou pronta',
        architectureIntro:
          'Quatro sistemas de origem, um caminho governado, inteiramente na conta AWS do cliente. A ingestão traz snapshots diários para uma zona bruta, os modelos dbt conformam e curam os dados, e a camada semântica serve BI e o assistente.',
        architectureCaption:
          'Origem, bruto, conformado, métricas curadas, servindo BI e um assistente somente leitura',
        takeaway:
          'Uma plataforma de dados não é um produto que se instala. É um conjunto de decisões, escritas em código, que continua respondendo ao próximo produto, ao próximo mercado e à próxima pergunta.',
        confidentiality:
          'Esta nota descreve um projeto real entregue pela Mímir. O nome do cliente, seus sistemas e valores comerciais são preservados por acordo. As contagens acima descrevem os artefatos entregues, não resultados de negócio do cliente.',
      },
    ],
    ctaTitle: 'Quer uma plataforma assim?',
    ctaBody:
      'Uma conversa de 20 minutos basta para mapear suas fontes, sistemas e o primeiro domínio que vale a pena governar.',
  },
  product: {
    eyebrow: 'Produto · data-foundation',
    title: 'Uma plataforma de dados governada como código.',
    intro:
      'O data-foundation da Mímir Software Factory é o produto completo de plataforma de dados: um lakehouse governado nas suas contas AWS ou no seu cluster Kubernetes, da ingestão às métricas governadas, BI e um assistente somente leitura, com orquestração e governança em todas as camadas.',
    note: 'A plataforma completa · Todas as trilhas · Todas as camadas',
    chips: [
      'AWS-native',
      'Databricks',
      'Lakehouse aberto',
      'Métricas governadas',
      'BI agêntico',
      'Serviço de operação',
    ],
    problemTitle: 'Por que plataformas de dados travam',
    problemIntro:
      'Empresas de médio porte normalmente escolhem entre montar muitos serviços sem um time de dados e contratar um grande programa. Os dois caminhos deixam as mesmas lacunas.',
    problemItems: [
      'Os dados vivem em bancos de aplicação, ferramentas SaaS e planilhas, sem uma definição compartilhada de métrica.',
      'Os painéis existem, mas os pipelines não são confiáveis e ninguém é responsável pela qualidade.',
      'Custo, acesso e governança do warehouse se degradam após a primeira entrega.',
      'A liderança quer IA, mas os dados e os controles não estão prontos.',
      'Surpresas de custo aparecem depois da fatura, não antes da mudança.',
    ],
    pillarsTitle: 'O que o produto entrega',
    pillarsIntro:
      'Cada capacidade é desenhada para ser verificável, operável e de propriedade do seu time.',
    pillars: [
      {
        title: 'Nas suas contas',
        body: 'A plataforma roda nas suas contas AWS ou no seu cluster Kubernetes. Seu repositório, seu estado, seus dados.',
      },
      {
        title: 'Um arquivo de configuração',
        body: 'Cada ambiente é configurado por um arquivo HCL no layout do Foundation. Todo o resto é uma interface tipada.',
      },
      {
        title: 'Custo conhecido antes da mudança',
        body: 'Uma estimativa de custo roda antes do commit e antes do apply. Um recurso que não conseguimos precificar é sinalizado, nunca contado como zero.',
      },
      {
        title: 'Uma definição por métrica',
        body: 'Modelos curados, testes, contratos e reconciliação tornam os números defensáveis. A camada curada é a fonte para BI e IA.',
      },
      {
        title: 'IA com guardrails',
        body: 'O assistente responde a partir de métricas governadas. O modelo nunca escreve SQL, e o acesso do agente é somente leitura por design.',
      },
      {
        title: 'Operar, não apenas construir',
        body: 'Monitoramento, sinais, FinOps e um relatório mensal de saúde fazem parte da oferta. Você opera ou nós operamos.',
      },
    ],
    promiseTitle: 'Nossa promessa',
    promiseStatement: 'Uma plataforma governada. Todas as trilhas. Todas as camadas.',
    promiseBody:
      'Você recebe os mesmos módulos atrás de interfaces tipadas, configurados por um arquivo por ambiente, nas suas contas e sob sua propriedade. Entregamos a plataforma completa, não uma coleção de scripts, e podemos operá-la com você.',
    promisePoints: [
      'Suas contas, seu código, seu estado',
      'Um arquivo de configuração por ambiente',
      'Política, qualidade, acesso, residência e custo em todas as camadas',
      'Um repositório gerado: infraestrutura, dbt e desenvolvimento agêntico nos mesmos gates',
    ],
    visionTitle: 'A versão completa que estamos construindo',
    visionIntro:
      'O data-foundation não é um pipeline isolado nem uma entrega pontual. É a visão completa da plataforma: todas as trilhas, todas as camadas e o modelo operacional que a mantém saudável.',
    visionPhases: [
      {
        phase: 'Fundação',
        badge: 'O produto',
        title: 'Um lakehouse governado em cada trilha',
        body: 'Origens, ingestão, camadas bruta e curada, métricas governadas, BI, política, qualidade, acesso, residência e controles de custo em um produto.',
      },
      {
        phase: 'BI agêntico',
        badge: 'Próximo',
        title: 'Um assistente sobre suas métricas governadas',
        body: 'Um assistente somente leitura com acesso por usuário, avaliado nas suas perguntas de referência antes do release.',
      },
      {
        phase: 'Operações',
        badge: 'Visão',
        title: 'MLOps, AIOps e um serviço de operação',
        body: 'Produção de modelos, operações de IA, monitoramento e um relatório mensal de saúde sob um único modelo operacional.',
      },
    ],
    visionNote:
      'As fases descrevem a direção completa do produto. A plataforma cresce com o seu ambiente.',
    architectureTitle: 'A arquitetura em uma visão',
    architectureIntro:
      'As origens chegam à zona bruta, viram camada curada e então métricas governadas. BI e um assistente somente leitura ficam no topo. A orquestração executa o pipeline, e a governança de dados aplica política, qualidade, acesso e custo em todas as camadas.',
    architectureCaption:
      'Origens → ingestão → lakehouse → consumo, com orquestração e governança em todas as camadas',
    chartTitle: 'Onde um sprint de prontidão começa',
    chartIntro:
      'Seis dimensões são pontuadas de zero a cinco, além da demanda. O perfil mostra onde estão as lacunas antes de qualquer construção.',
    chartCaption: 'Perfil de prontidão ilustrativo',
    chartNote:
      'Apenas ilustrativo. Um sprint de prontidão o substitui por evidências do seu ambiente.',
    howTitle: 'Como uma entrega acontece',
    howIntro: 'Uma sequência fixa, com uma decisão e um artefato em cada etapa.',
    howSteps: [
      {
        number: '01',
        title: 'Avaliar',
        body: 'Um sprint de prontidão pontua seis dimensões de capacidade e demanda, depois desenha a configuração alvo e o escopo do Starter.',
      },
      {
        number: '02',
        title: 'Gerar',
        body: 'Uma versão do data-foundation é gerada no seu repositório: infraestrutura, um projeto dbt e o pipeline de desenvolvimento agêntico.',
      },
      {
        number: '03',
        title: 'Configurar',
        body: 'Um arquivo HCL por ambiente. Arquivos nativos mantêm seus formatos para dbt, métricas e contratos de dados.',
      },
      {
        number: '04',
        title: 'Validar',
        body: 'Política como código, estimativa de custo e checagens de qualidade rodam antes de qualquer apply.',
      },
      {
        number: '05',
        title: 'Aplicar',
        body: 'Agentes propõem, o CI aplica. Agentes de entrega não têm credenciais de apply.',
      },
      {
        number: '06',
        title: 'Provar',
        body: 'Critérios de aceite, reconciliação e uma página de prontidão mostram o que é verdade.',
      },
      {
        number: '07',
        title: 'Operar',
        body: 'Monitoramento, sinais, FinOps e um relatório mensal mantêm a plataforma saudável após o go-live.',
      },
      {
        number: '08',
        title: 'Expandir',
        body: 'Unidades precificadas adicionam uma origem, um domínio, métricas governadas com o assistente ou um pacote de governança.',
      },
    ],
    lanesTitle: 'Quatro trilhas, uma solução completa',
    lanesIntro:
      'A trilha é a escolha de tecnologia. A solução completa é a mesma: uma base governada, gates de qualidade, BI agêntico, MLOps e desenvolvimento agêntico sob um modelo operacional.',
    lanes: [
      {
        id: 'aws-native',
        short: 'AWS-native',
        name: 'Lakehouse AWS-native',
        tagline: 'Serviços gerenciados da AWS; a trilha padrão.',
        detail: 'S3, Glue, Lake Formation, Athena, Redshift e Bedrock.',
        badge: 'Padrão',
        stack: [
          { label: 'Ingestão com Glue', icon: 'logos-aws-glue' },
          { label: 'S3 e Iceberg', icon: 'logos-aws-s3' },
          { label: 'Lake Formation', icon: 'logos-aws-lake-formation' },
          { label: 'Athena e Redshift', icon: 'logos-aws-athena' },
          { label: 'Assistente Bedrock', icon: 'logos-aws-bedrock' },
        ],
      },
      {
        id: 'databricks',
        short: 'Databricks',
        name: 'Lakehouse Databricks na AWS',
        tagline: 'Databricks com Unity Catalog na AWS.',
        detail: 'Para ambientes que já padronizam em Databricks.',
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
        short: 'Aberto no EKS',
        name: 'Lakehouse aberto no EKS',
        tagline: 'Componentes open source no Amazon EKS nas suas contas.',
        detail: 'EKS, Trino, Polaris e Iceberg.',
        badge: 'Prévia técnica',
        stack: [
          { label: 'EKS', icon: 'logos-kubernetes' },
          { label: 'Armazenamento S3', icon: 'logos-aws-s3' },
          { label: 'Tabelas Iceberg', icon: 'mdi-layers' },
          { label: 'Catálogo Polaris', icon: 'mdi-shield-check' },
          { label: 'SQL com Trino', icon: 'mdi-chart-line' },
        ],
      },
      {
        id: 'open',
        short: 'Aberto no Kubernetes',
        name: 'Lakehouse aberto no Kubernetes',
        tagline: 'Open source em qualquer cluster Kubernetes, sem conta AWS.',
        detail: 'K3s ou qualquer Kubernetes, SeaweedFS, Trino e Polaris.',
        badge: 'Prévia técnica',
        stack: [
          { label: 'K3s ou Kubernetes', icon: 'logos-kubernetes' },
          { label: 'SeaweedFS', icon: 'mdi-server' },
          { label: 'Tabelas Iceberg', icon: 'mdi-layers' },
          { label: 'Catálogo Polaris', icon: 'mdi-shield-check' },
          { label: 'SQL com Trino', icon: 'mdi-chart-line' },
        ],
      },
    ],
    solutionTitle: 'A solução completa, junta',
    solutionIntro:
      'Cada trilha carrega a mesma solução completa. A base muda; os gates de qualidade, o BI agêntico, o MLOps, o desenvolvimento agêntico e o modelo operacional não.',
    solutionLayers: [
      {
        icon: 'mdi-check-decagram',
        title: 'Gates de qualidade',
        body: 'Contratos, compatibilidade e reconciliação rodam como gates de release, não como relatórios posteriores.',
        includes: [
          'Compatibilidade de schema',
          'Atualidade e volume',
          'Reconciliação',
          'Bloquear ou quarentenar',
        ],
      },
      {
        icon: 'mdi-chart-line',
        title: 'BI agêntico',
        body: 'As respostas vêm de métricas governadas, com permissões aplicadas quando a consulta é compilada.',
        includes: [
          'Métricas governadas',
          'Permissões em tempo de compilação',
          'Linhagem em cada resposta',
          'Avaliações com perguntas de referência',
        ],
      },
      {
        icon: 'mdi-brain',
        title: 'MLOps e LLMOps',
        body: 'Modelos e recursos de LLM passam por gates de avaliação, com traces, custo e rollback.',
        includes: [
          'Prompts e modelos versionados',
          'Gates de avaliação',
          'Tracing e custo por tarefa',
          'Canário e rollback',
        ],
      },
      {
        icon: 'lucide-git-branch',
        title: 'Desenvolvimento agêntico',
        body: 'Pessoas são donas da especificação e do merge; agentes planejam, constroem e verificam dentro dos gates.',
        includes: [
          'Especificação e critérios de aceite',
          'Worktrees isolados',
          'CI e checagens independentes',
          'Revisão humana e merge',
        ],
      },
    ],
    operationsLabel: 'Em todas as trilhas',
    operations: ['Governança de dados', 'FinOps', 'Serviço de operação'],
    solutionNote:
      'As camadas se reforçam: os gates de qualidade tornam o assistente confiável, o MLOps mantém os modelos saudáveis, o desenvolvimento agêntico acelera a entrega sem pular revisão, e a governança mantém cada trilha responsável.',
    repoTitle: 'Um repositório gerado, três camadas integradas',
    repoIntro:
      'Após o assessment, geramos seu repositório a partir de uma versão do data-foundation. Infraestrutura, transformação e orquestração de dados, e entrega vivem juntas, então toda mudança segue os mesmos gates.',
    repoLayers: [
      {
        number: '01',
        icon: 'mdi-server',
        title: 'Infraestrutura como código',
        body: 'O ambiente completo: rede, armazenamento, catálogo, acesso, política, custo e a stack da trilha.',
        includes: [
          'Terraform ou OpenTofu',
          'Um arquivo HCL por ambiente',
          'Gates de política e custo',
          'Estado nas suas contas',
        ],
      },
      {
        number: '02',
        icon: 'mdi-table-large',
        title: 'Um projeto dbt completo',
        body: 'Um projeto genérico pronto para o seu primeiro domínio: transformação e orquestração, da staging aos modelos curados, métricas, testes e contratos.',
        includes: [
          'Modelos de transformação e SCD2',
          'Orquestração e agendas',
          'Testes e contratos de dados',
          'Reconciliação e métricas',
        ],
      },
      {
        number: '03',
        icon: 'lucide-git-branch',
        title: 'Um pipeline de desenvolvimento agêntico',
        body: 'Especificações, agentes, worktrees isolados, CI e checagens independentes, com merge humano.',
        includes: [
          'Especificação e critérios de aceite',
          'Plano e construção pelo agente',
          'CI e checagens independentes',
          'Revisão humana e merge',
        ],
      },
    ],
    repoPipelineLabel: 'O mesmo ciclo para toda mudança',
    repoPipeline: [
      {
        number: '01',
        title: 'Especificar',
        body: 'Uma pessoa escreve o resultado e os critérios de aceite; o agente não pode alterá-los.',
      },
      {
        number: '02',
        title: 'Construir',
        body: 'Agentes planejam, implementam e verificam em worktrees isolados.',
      },
      {
        number: '03',
        title: 'Validar',
        body: 'O CI roda lint, testes unitários, contratos, política, custo e segurança.',
      },
      {
        number: '04',
        title: 'Revisar e aplicar',
        body: 'Uma pessoa revisa a evidência e faz o merge; o CI aplica nas suas contas.',
      },
    ],
    repoNote:
      'O mesmo pipeline muda infraestrutura, modelos dbt, orquestração e comportamento de agentes. Não há porta lateral para trabalho gerado por IA.',
    offersTitle: 'Formas de começar',
    offersIntro:
      'Unidades de escopo fixo. Toda entrega termina com algo que seu time consegue operar.',
    offers: [
      {
        id: 'readiness',
        name: 'Sprint de prontidão',
        outcome: 'Saiba onde você está e o que construir primeiro.',
        description:
          'Um assessment curto de seis dimensões de capacidade e demanda, com arquitetura alvo e escopo do Starter.',
        includes: ['Pontuação em seis dimensões', 'Arquitetura alvo', 'Escopo do Starter', 'Roadmap'],
      },
      {
        id: 'health-check',
        name: 'Diagnóstico da plataforma de dados',
        outcome: 'Descubra o que está desacelerando a plataforma.',
        description:
          'Uma revisão priorizada de confiabilidade, custo, acesso e governança, com remediação precificada.',
        includes: ['Achados priorizados', 'Ganhos rápidos de custo', 'Plano de remediação', 'Proposta de operação'],
      },
      {
        id: 'starter',
        name: 'Starter da plataforma de dados',
        outcome: 'Uma plataforma governada, no ar.',
        description:
          'A primeira plataforma: lake, warehouse, ingestão, um domínio e painéis, com Run Essentials.',
        includes: ['Lake e warehouse', 'Unidades de origem incluídas', 'Um domínio', 'Run Essentials'],
      },
      {
        id: 'expansion',
        name: 'Unidades de expansão',
        outcome: 'Cresça uma unidade governada por vez.',
        description:
          'Mais uma origem, mais um domínio ou métricas governadas com o assistente.',
        includes: ['Unidade de origem', 'Unidade de domínio', 'Métricas e assistente', 'Escopo fixo'],
      },
      {
        id: 'run',
        name: 'Assinatura de operação',
        outcome: 'Mantenha a plataforma saudável após o go-live.',
        description:
          'Monitoramento, incidentes em horário comercial, FinOps, relatório mensal e revisão trimestral.',
        includes: ['Monitoramento', 'Resposta a incidentes', 'FinOps', 'Relatório de saúde'],
      },
      {
        id: 'ai-lab',
        name: 'Laboratório de prova de IA',
        outcome: 'Teste um caso de uso contra critérios assinados.',
        description:
          'Um gate de prontidão na primeira semana, um conjunto de avaliação assinado antes da construção e opção de parar cedo.',
        includes: ['Gate de prontidão', 'Conjunto de avaliação', 'Prova ou parada', 'Caminho para produção'],
      },
      {
        id: 'governance',
        name: 'Pacote de governança',
        outcome: 'Torne acesso e evidência reais.',
        description:
          'Classificação, mascaramento, revisões de acesso, linhagem e evidência de auditoria para um conjunto de domínios.',
        includes: ['Classificação', 'Mascaramento', 'Revisões de acesso', 'Evidência de auditoria'],
      },
    ],
    offersNote:
      'Cada oferta é dimensionada e orçada individualmente. Nenhum preço é publicado; você recebe uma proposta por escrito após uma conversa curta.',
    notThisTitle: 'O que não é',
    notThis: [
      'Não é um SaaS. Tudo roda nas suas contas ou cluster.',
      'Não é uma única tecnologia. A trilha é a escolha; o framework é o código ao redor.',
      'Não é um único componente. A visão cobre a plataforma inteira e sua operação.',
      'Não é aconselhamento jurídico ou de compliance. Tornamos a evidência real; seu avaliador atesta.',
      'O lock-in varia por trilha. Escolhas de catálogo e engine são declaradas na proposta.',
    ],
    faqTitle: 'Perguntas sobre o data-foundation',
    faqs: [
      {
        question: 'Precisamos migrar para uma nova nuvem?',
        answer:
          'Não. A trilha padrão roda na AWS que você já tem. As trilhas abertas rodam em Kubernetes.',
      },
      {
        question: 'Quem é dono do código e do estado?',
        answer:
          'Você. O repositório é gerado para você, e o estado da infraestrutura fica nas suas contas.',
      },
      {
        question: 'Qual trilha devemos escolher?',
        answer:
          'Decidimos com base no volume de scan, nas habilidades atuais e no ambiente que você já opera. O padrão é AWS-native; Databricks é uma trilha, não a única.',
      },
      {
        question: 'Como o custo é controlado?',
        answer:
          'Uma estimativa roda antes do commit e antes do apply. Você define os limites, e um recurso que não conseguimos precificar é sinalizado, não contado como zero.',
      },
      {
        question: 'O assistente pode alterar nossos dados?',
        answer:
          'Não. O modelo nunca escreve SQL, e o acesso do agente é somente leitura por design.',
      },
    ],
    ctaTitle: 'Comece com um sprint de prontidão.',
    ctaBody:
      'Uma conversa curta mostra onde você está, o que construir primeiro e o que será necessário.',
    crossLink: 'Construído sobre o data-foundation',
    seo: {
      title: 'data-foundation: a plataforma completa de dados',
      description:
        'A plataforma completa de dados: lakehouse governado, BI e um assistente somente leitura nas suas contas, com orquestração e governança em todas as camadas.',
    },
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Conte o que você está tentando resolver.',
    intro:
      'Uma mensagem curta basta. Respondemos em até um dia útil e dizemos se faz sentido conversar.',
    formTitle: 'Enviar mensagem',
    form: {
      name: 'Nome completo',
      email: 'E-mail de trabalho',
      company: 'Empresa',
      country: 'País',
      message: 'O que você está tentando resolver?',
      messagePlaceholder:
        'Uma ou duas frases sobre o problema, os dados e como seria um bom resultado.',
      consent: 'Concordo com a',
      consentLink: 'política de privacidade',
      submit: 'Enviar mensagem',
      submitting: 'Enviando...',
      required: 'Por favor, preencha os campos obrigatórios.',
      invalidEmail: 'Por favor, informe um e-mail válido.',
      shortMessage: 'Por favor, adicione um pouco mais de detalhe (pelo menos 20 caracteres).',
      serverError:
        'Não conseguimos enviar sua mensagem. Envie um e-mail diretamente para mimirsoftwarefactory@gmail.com.',
      emailFallback: 'Enviar e-mail diretamente',
      privacyNote:
        'Usamos seus dados apenas para responder a este contato. Sem newsletter, sem compartilhamento.',
    },
    infoTitle: 'Contato direto',
    emailLabel: 'E-mail',
    locationLabel: 'Localização',
    responseLabel: 'Tempo de resposta',
    responseValue: 'Em até um dia útil',
    bookingTitle: 'Prefere uma conversa?',
    bookingBody:
      'Envie uma mensagem com duas janelas de horário e confirmamos uma conversa de 20 minutos.',
    bookingCta: 'Pedir um horário',
    nextTitle: 'O que acontece a seguir',
    nextSteps: [
      {
        number: '01',
        title: 'Respondemos',
        body: 'Em até um dia útil, com uma resposta direta sobre encaixe.',
      },
      {
        number: '02',
        title: 'Conversa de 20 minutos',
        body: 'Discutimos o problema, as restrições, o prazo e quem precisa estar envolvido.',
      },
      {
        number: '03',
        title: 'Proposta por escrito',
        body: 'Escopo, entregáveis, cronograma e valor fixo. Sem surpresas.',
      },
    ],
  },
  thankYou: {
    eyebrow: 'Mensagem recebida',
    title: 'Obrigado. Recebemos sua mensagem.',
    body: 'Responderemos em até um dia útil. Se for urgente, envie um e-mail diretamente.',
    nextTitle: 'Enquanto isso',
    nextSteps: [
      'Leia como funciona a auditoria de IA e dados de duas semanas.',
      'Veja as arquiteturas de referência no laboratório.',
      'Siga a Mímir no LinkedIn.',
    ],
  },
  notFound: {
    title: 'Esta página não está aqui.',
    body: 'O link pode estar antigo ou a página pode ter mudado. Tente uma das rotas abaixo.',
  },
  legal: {
    privacy: {
      title: 'Política de privacidade',
      updated: 'Última atualização: 29 de novembro de 2026',
      intro:
        'Esta política explica como a Mímir Software Factory trata informações pessoais quando você usa este site ou entra em contato.',
      sections: [
        {
          heading: 'Quem somos',
          paragraphs: [
            'A Mímir Software Factory é uma consultoria de engenharia de dados e IA com base em Sydney, Austrália, atendendo clientes na Austrália e na América Latina. Para questões de privacidade, fale com a gente em mimirsoftwarefactory@gmail.com.',
          ],
        },
        {
          heading: 'Informações que coletamos',
          paragraphs: [
            'Coletamos as informações que você escolhe fornecer pelo formulário de contato: nome, e-mail, empresa, país e mensagem. Se você enviar um e-mail, recebemos o conteúdo e os anexos.',
            'Nossos provedores de hospedagem e analytics podem coletar informações técnicas, como endereço IP, tipo de navegador, páginas visitadas e URL de origem. Usamos isso para manter o site funcionando e entender quais páginas são úteis.',
          ],
        },
        {
          heading: 'Como usamos suas informações',
          paragraphs: [
            'Usamos suas informações para responder ao contato, avaliar se há encaixe, prestar serviços se trabalharmos juntos, melhorar o site e cumprir obrigações legais ou contábeis. Não vendemos informações pessoais.',
          ],
        },
        {
          heading: 'Bases legais',
          paragraphs: [
            'Dependendo da sua localização, usamos seu consentimento, nossos interesses legítimos em responder contatos e operar o site, a execução de um contrato ou o cumprimento de obrigações legais. Isso inclui os Princípios Australianos de Privacidade, a LGPD brasileira e leis aplicáveis de proteção de dados na América Latina.',
          ],
        },
        {
          heading: 'Compartilhamento e operadores',
          paragraphs: [
            'Usamos provedores para operar o site e as comunicações, incluindo hospedagem, processamento de formulários, agendamento e analytics. Esses provedores processam informações sob nossas instruções e seus próprios termos de privacidade.',
            'Também podemos compartilhar informações com consultores profissionais ou autoridades quando exigido por lei. Não vendemos nem alugamos informações pessoais.',
          ],
        },
        {
          heading: 'Transferências internacionais',
          paragraphs: [
            'Nossos provedores podem processar informações na Austrália, nos Estados Unidos, na União Europeia ou em outros países. Quando necessário, usamos salvaguardas contratuais ou outras para transferências internacionais.',
          ],
        },
        {
          heading: 'Retenção',
          paragraphs: [
            'Mantemos informações de contato por até 24 meses, a menos que se torne uma relação de cliente; nesse caso, mantemos registros pelo período exigido por lei e pelos termos do projeto. Dados de analytics são mantidos de forma agregada ou anonimizada quando possível.',
          ],
        },
        {
          heading: 'Segurança',
          paragraphs: [
            'Usamos controles de acesso, privilégio mínimo e criptografia em trânsito. Nenhum método de transmissão ou armazenamento é completamente seguro, então não podemos garantir segurança absoluta.',
          ],
        },
        {
          heading: 'Seus direitos',
          paragraphs: [
            'Dependendo da sua localização, você pode ter direito de acessar, corrigir, excluir ou restringir o uso das suas informações, se opor ao processamento ou solicitar portabilidade. Também pode reclamar com a autoridade de proteção de dados local.',
            'Para exercer um direito, envie e-mail para mimirsoftwarefactory@gmail.com. Podemos precisar verificar sua identidade antes de responder.',
          ],
        },
        {
          heading: 'Cookies e analytics',
          paragraphs: [
            'Este site não usa cookies de publicidade. Se analytics respeitando a privacidade estiver habilitado, ele foi desenhado para funcionar sem cookies de rastreamento. Nosso provedor de hospedagem pode manter logs padrão de servidor para segurança e confiabilidade.',
          ],
        },
        {
          heading: 'Crianças',
          paragraphs: [
            'Este site é destinado a públicos de negócios e não é direcionado a crianças menores de 16 anos. Não coletamos intencionalmente informações pessoais de crianças.',
          ],
        },
        {
          heading: 'Mudanças',
          paragraphs: [
            'Podemos atualizar esta política conforme o negócio ou a lei mudarem. A data de atualização no topo mostra a versão mais recente.',
          ],
        },
        {
          heading: 'Contato',
          paragraphs: [
            'Dúvidas ou solicitações: mimirsoftwarefactory@gmail.com. Você também pode contatar o Office of the Australian Information Commissioner (OAIC), a Autoridade Nacional de Proteção de Dados (ANPD) ou sua autoridade local.',
          ],
        },
      ],
    },
    terms: {
      title: 'Termos de uso',
      updated: 'Última atualização: 29 de novembro de 2026',
      intro:
        'Estes termos regem o uso do site da Mímir Software Factory. Ao usar o site, você concorda com eles.',
      sections: [
        {
          heading: 'Informações do site',
          paragraphs: [
            'O conteúdo deste site é informação geral sobre nossos serviços e abordagem. Não é aconselhamento profissional, jurídico, financeiro ou técnico, e não substitui um contrato de prestação de serviços por escrito.',
          ],
        },
        {
          heading: 'Projetos',
          paragraphs: [
            'Nada neste site constitui uma oferta capaz de aceitação. Qualquer projeto é regido por um contrato escrito separado que define escopo, entregáveis, honorários, propriedade intelectual e responsabilidade.',
          ],
        },
        {
          heading: 'Propriedade intelectual',
          paragraphs: [
            'Salvo indicação em contrário, o conteúdo, a marca e o design deste site pertencem à Mímir Software Factory. Você pode visualizar e compartilhar links para o site em atividades normais de negócio. Não pode copiar, republicar ou usar o conteúdo comercialmente sem permissão por escrito.',
            'Arquiteturas de referência e exemplos de código publicados no laboratório podem ter licença própria, indicada com o material.',
          ],
        },
        {
          heading: 'Links de terceiros',
          paragraphs: [
            'O site pode linkar para sites e serviços de terceiros. Não os controlamos e não somos responsáveis por conteúdo, disponibilidade ou práticas de privacidade.',
          ],
        },
        {
          heading: 'Sem garantia de resultados',
          paragraphs: [
            'Estudos de caso, exemplos e desenhos de referência descrevem abordagens, não promessas. Resultados dependem dos seus dados, time, sistemas e decisões. Não garantimos um resultado de negócio específico, a menos que um contrato escrito diga isso.',
          ],
        },
        {
          heading: 'Limitação de responsabilidade',
          paragraphs: [
            'Na medida permitida por lei, a Mímir Software Factory não é responsável por perdas indiretas, incidentais ou consequenciais decorrentes do uso deste site. Nada nestes termos exclui direitos que não podem ser excluídos por lei.',
          ],
        },
        {
          heading: 'Privacidade',
          paragraphs: [
            'Nosso tratamento de informações pessoais está descrito na política de privacidade. Ao usar o site, você reconhece essa política.',
          ],
        },
        {
          heading: 'Lei aplicável',
          paragraphs: [
            'Estes termos são regidos pelas leis de New South Wales, Austrália. Os tribunais de New South Wales têm jurisdição não exclusiva sobre disputas relacionadas ao site.',
          ],
        },
        {
          heading: 'Mudanças',
          paragraphs: [
            'Podemos atualizar estes termos periodicamente. A data de atualização no topo mostra a versão mais recente. O uso contínuo do site significa que você aceita os termos atualizados.',
          ],
        },
        {
          heading: 'Contato',
          paragraphs: [
            'Dúvidas sobre estes termos: mimirsoftwarefactory@gmail.com.',
          ],
        },
      ],
    },
  },
  seo: {
    home: {
      title: 'Mímir Software Factory: Engenharia de dados e IA',
      description:
        'Consultoria sênior de engenharia de dados e IA em Sydney, com atuação na Austrália e América Latina. Plataformas de dados, analytics e ML em produção.',
    },
    services: {
      title: 'Serviços de consultoria em dados e IA',
      description:
        'Auditoria de IA e dados, plataformas de dados e engenharia de IA/ML. Projetos de escopo fixo desenhados para deixar um sistema que seu time consegue operar.',
    },
    audit: {
      title: 'Auditoria de IA e Dados',
      description:
        'Uma auditoria de duas semanas e escopo fixo que pontua casos de uso de IA, avalia a maturidade dos dados e produz um plano de entrega com custos.',
    },
    dataPlatforms: {
      title: 'Consultoria em plataformas de dados',
      description:
        'Desenho pragmático de lakehouse e warehouse, pipelines confiáveis, qualidade de dados e transição para empresas de médio porte.',
    },
    aiMl: {
      title: 'Engenharia de IA e ML',
      description:
        'Leve um caso de uso de ML ou LLM de alto valor para produção com avaliação, implantação, monitoramento e transição documentada.',
    },
    agenticAi: {
      title: 'Engenharia de IA agêntica',
      description:
        'Coloque um agente de IA em produção com ferramentas restritas, guardrails, avaliação e um runbook que seu time consiga operar.',
    },
    about: {
      title: 'Sobre a Mímir',
      description:
        'Uma consultoria deliberadamente pequena, com base em Sydney e clientes na Austrália e América Latina.',
    },
    lab: {
      title: 'Laboratório e arquiteturas de referência',
      description:
        'Arquiteturas de referência e padrões de engenharia para plataformas de dados e IA em produção, publicados para inspeção.',
    },
    insights: {
      title: 'Artigos sobre plataformas de dados e IA',
      description:
        'Notas práticas sobre plataformas de dados, entrega de IA e as decisões que determinam se um sistema sobrevive à produção.',
    },
    resources: {
      title: 'Modelos e checklists gratuitos',
      description:
        'Baixe as checklists e os modelos que usamos em projetos de plataforma de dados, auditoria de IA e avaliação de LLMs.',
    },
    caseStudies: {
      title: 'Estudos de caso: plataformas entregues',
      description:
        'Notas anonimizadas de projetos reais de plataformas de dados e IA: a situação, a intervenção, as evidências e o que mudou.',
    },
    contact: {
      title: 'Contato Mímir',
      description:
        'Conte o que você está tentando resolver. Uma conversa de 20 minutos basta para saber se faz sentido.',
    },
    privacy: {
      title: 'Política de privacidade',
      description:
        'Como a Mímir Software Factory coleta, usa e protege informações pessoais.',
    },
    terms: {
      title: 'Termos de uso',
      description: 'Os termos que regem o uso do site da Mímir Software Factory.',
    },
  },
}
