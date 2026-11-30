import type { Locale } from '@/lib/i18n/types'
import { AgentDiagram } from './AgentDiagram'
import { DataPlatformDiagram } from './DataPlatformDiagram'
import { EvaluationDiagram } from './EvaluationDiagram'

type ServiceKey = 'audit' | 'dataPlatforms' | 'aiMl' | 'agenticAi'

const captions: Record<Locale, Record<Exclude<ServiceKey, 'audit'>, string>> = {
  en: {
    dataPlatforms: 'A reference flow your team can operate.',
    aiMl: 'Evidence before release, every time.',
    agenticAi: 'Permissions, guardrails and evaluation built in.',
  },
  pt: {
    dataPlatforms: 'Um fluxo de referência que seu time consegue operar.',
    aiMl: 'Evidência antes do release, sempre.',
    agenticAi: 'Permissões, guardrails e avaliação desde o início.',
  },
  es: {
    dataPlatforms: 'Un flujo de referencia que tu equipo puede operar.',
    aiMl: 'Evidencia antes del release, siempre.',
    agenticAi: 'Permisos, guardrails y evaluación desde el inicio.',
  },
}

export function ServiceDiagram({
  serviceKey,
  locale,
}: {
  serviceKey: ServiceKey
  locale: Locale
}) {
  if (serviceKey === 'audit') return null

  return (
    <div className="bg-bone">
      <div className="container-page py-10 sm:py-12">
        <div className="border border-line bg-paper p-6 sm:p-8">
          {serviceKey === 'dataPlatforms' ? <DataPlatformDiagram locale={locale} /> : null}
          {serviceKey === 'aiMl' ? <EvaluationDiagram locale={locale} /> : null}
          {serviceKey === 'agenticAi' ? <AgentDiagram locale={locale} /> : null}
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
            {captions[locale][serviceKey]}
          </p>
        </div>
      </div>
    </div>
  )
}
