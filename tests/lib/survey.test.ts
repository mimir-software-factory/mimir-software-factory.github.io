import { describe, expect, it } from 'vitest'
import { dictionaries } from '@/lib/i18n'
import { locales } from '@/lib/i18n/config'
import type { SurveyOutcomeKey } from '@/lib/i18n/types'
import {
  recommend,
  surveyAnswerId,
  surveyOutcomeKeys,
  SURVEY_WEIGHTS,
} from '@/lib/survey'
import type { SurveyAnswer } from '@/lib/survey'

function answersFrom(map: Record<string, string>): SurveyAnswer[] {
  return Object.entries(map).map(([questionId, choiceId]) => ({ questionId, choiceId }))
}

describe('survey weight table', () => {
  it('maps every dictionary choice to a weight entry', () => {
    for (const locale of locales) {
      const survey = dictionaries[locale].home.survey
      for (const question of survey.questions) {
        for (const choice of question.choices) {
          const id = surveyAnswerId({ questionId: question.id, choiceId: choice.id })
          expect(SURVEY_WEIGHTS[id], `${locale} ${id}`).toBeDefined()
        }
      }
    }
  })

  it('declares no weight for an unknown choice', () => {
    const known = new Set(
      dictionaries.en.home.survey.questions.flatMap((question) =>
        question.choices.map((choice) =>
          surveyAnswerId({ questionId: question.id, choiceId: choice.id }),
        ),
      ),
    )
    const unknown = Object.keys(SURVEY_WEIGHTS).filter((id) => !known.has(id))
    expect(unknown).toEqual([])
  })

  it('ships a result card for every outcome in every locale', () => {
    for (const locale of locales) {
      const results = dictionaries[locale].home.survey.results
      for (const key of surveyOutcomeKeys) {
        expect(results[key].headline.length, `${locale} ${key} headline`).toBeGreaterThan(0)
        expect(results[key].reason.length, `${locale} ${key} reason`).toBeGreaterThan(0)
        expect(results[key].bullets).toHaveLength(3)
        expect(results[key].cta.length, `${locale} ${key} cta`).toBeGreaterThan(0)
      }
    }
  })
})

describe('recommend', () => {
  const paths: { key: SurveyOutcomeKey; answers: SurveyAnswer[] }[] = [
    {
      key: 'audit',
      answers: answersFrom({ stage: 'lost', data: 'unknown', goal: 'roadmap', path: 'advise' }),
    },
    {
      key: 'dataPlatforms',
      answers: answersFrom({
        stage: 'fragile',
        data: 'breaking',
        goal: 'foundation',
        path: 'custom',
      }),
    },
    {
      key: 'aiMl',
      answers: answersFrom({ stage: 'useCase', data: 'solid', goal: 'model', path: 'custom' }),
    },
    {
      key: 'agenticAi',
      answers: answersFrom({ stage: 'useCase', data: 'solid', goal: 'agent', path: 'custom' }),
    },
    {
      key: 'product',
      answers: answersFrom({
        stage: 'exploring',
        data: 'scattered',
        goal: 'foundation',
        path: 'packaged',
      }),
    },
  ]

  for (const run of paths) {
    it(`recommends ${run.key} for the matching answer path`, () => {
      const result = recommend(run.answers)
      expect(result.key).toBe(run.key)
      const top = Math.max(...surveyOutcomeKeys.map((key) => result.scores[key]))
      expect(result.scores[run.key]).toBe(top)
    })
  }

  it('falls back to the audit when nothing scores', () => {
    expect(recommend([]).key).toBe('audit')
  })

  it('ignores answers it does not recognise', () => {
    expect(recommend([{ questionId: 'stage', choiceId: 'nope' }]).key).toBe('audit')
    expect(recommend([{ questionId: 'nope', choiceId: 'nope' }]).key).toBe('audit')
  })

  it('breaks ties by engagement stage, audit first', () => {
    // stage:lost gives audit 3, while foundation plus custom give
    // dataPlatforms 3. The audit is the safer starting point.
    const result = recommend(answersFrom({ stage: 'lost', goal: 'foundation', path: 'custom' }))
    expect(result.scores.audit).toBe(3)
    expect(result.scores.dataPlatforms).toBe(3)
    expect(result.key).toBe('audit')
  })
})
