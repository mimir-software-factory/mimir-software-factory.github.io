import type { SurveyOutcomeKey } from '@/lib/i18n/types'

export interface SurveyAnswer {
  questionId: string
  choiceId: string
}

export interface SurveyRecommendation {
  key: SurveyOutcomeKey
  scores: Record<SurveyOutcomeKey, number>
}

export const surveyOutcomeKeys: readonly SurveyOutcomeKey[] = [
  'audit',
  'dataPlatforms',
  'aiMl',
  'agenticAi',
  'product',
]

/**
 * Weight table keyed by `${questionId}:${choiceId}`. The ids mirror the
 * `home.survey.questions` entries in the dictionaries, and the unit suite
 * cross-checks that every declared choice has an entry here (and vice versa)
 * so the copy and the logic cannot drift apart.
 */
export const SURVEY_WEIGHTS: Readonly<
  Record<string, Readonly<Partial<Record<SurveyOutcomeKey, number>>>>
> = {
  'stage:exploring': { audit: 2 },
  'stage:useCase': { aiMl: 2 },
  'stage:fragile': { dataPlatforms: 2 },
  'stage:lost': { audit: 3 },
  'data:scattered': { dataPlatforms: 2, product: 1 },
  'data:breaking': { dataPlatforms: 2, audit: 1 },
  'data:solid': { aiMl: 1, agenticAi: 1 },
  'data:unknown': { audit: 3 },
  'goal:roadmap': { audit: 3 },
  'goal:foundation': { dataPlatforms: 2, product: 1 },
  'goal:model': { aiMl: 3 },
  'goal:agent': { agenticAi: 3 },
  'path:packaged': { product: 3 },
  'path:custom': { dataPlatforms: 1, aiMl: 1, agenticAi: 1 },
  'path:advise': { audit: 1 },
}

/**
 * Tie-break priority. When two outcomes score the same, the earlier stage of
 * the engagement journey wins: the audit is always the safest starting point,
 * and the productized Data Foundation package outranks a custom platform
 * build because it is the smaller commitment.
 */
export const SURVEY_TIE_BREAK: readonly SurveyOutcomeKey[] = [
  'audit',
  'product',
  'dataPlatforms',
  'aiMl',
  'agenticAi',
]

export function surveyAnswerId(answer: SurveyAnswer): string {
  return `${answer.questionId}:${answer.choiceId}`
}

function emptyScores(): Record<SurveyOutcomeKey, number> {
  return { audit: 0, dataPlatforms: 0, aiMl: 0, agenticAi: 0, product: 0 }
}

/**
 * Sums the answer weights and returns the winning outcome. Unknown or missing
 * answers are ignored, and an all-zero score falls back to the audit, which is
 * the recommendation a new customer can always act on.
 */
export function recommend(answers: readonly SurveyAnswer[]): SurveyRecommendation {
  const scores = emptyScores()

  for (const answer of answers) {
    const weights = SURVEY_WEIGHTS[surveyAnswerId(answer)]
    if (!weights) continue
    for (const key of surveyOutcomeKeys) {
      scores[key] += weights[key] ?? 0
    }
  }

  let key: SurveyOutcomeKey = 'audit'
  let best = -1
  for (const candidate of SURVEY_TIE_BREAK) {
    if (scores[candidate] > best) {
      best = scores[candidate]
      key = candidate
    }
  }

  return { key, scores }
}
