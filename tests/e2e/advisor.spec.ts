import { expect, test } from './support/fixtures'

// A full advisor run under reduced motion: every turn renders instantly, so
// the flow is fast and deterministic in every locale.
test.describe('advisor flows (reduced motion)', () => {
  test.use({ reducedMotion: 'reduce' })

  const runs = [
    {
      path: '/',
      sectionTitle: 'Not sure where to start?',
      startLabel: 'Start the survey',
      answers: [
        'Honestly, not sure. That is why I am here.',
        'We genuinely do not know.',
        'A clear, costed roadmap before we invest.',
        'Advise us first, then decide.',
      ],
      resultHeadline: 'Your best starting point: the AI & Data Audit',
      resultCta: 'See the AI & Data Audit',
      resultHref: '/services/ai-data-audit/',
      restartLabel: 'Start over',
      email: {
        nameLabel: 'Your name',
        emailLabel: 'Your email',
        sendLabel: 'Send',
        invalid: 'That does not look like a valid email address.',
        done: 'Done, thank you. Your recommendation is on its way to our team and we will be in touch from there.',
      },
    },
    {
      path: '/pt/',
      sectionTitle: 'Não sabe por onde começar?',
      startLabel: 'Começar o questionário',
      answers: [
        'Sinceramente, não sei. Por isso estou aqui.',
        'Sinceramente, não sabemos.',
        'Um plano claro e orçado antes de investir.',
        'Nos aconselhe primeiro, depois decidimos.',
      ],
      resultHeadline: 'Seu melhor ponto de partida: a Auditoria de IA e Dados',
      resultCta: 'Ver a Auditoria de IA e Dados',
      resultHref: '/pt/servicos/auditoria-de-ia-e-dados/',
      restartLabel: 'Recomeçar',
      skip: {
        label: 'Não, obrigado',
        skipped:
          'Sem problema. A recomendação acima é sua para guardar, e você pode recomeçar quando quiser.',
      },
    },
    {
      path: '/es/',
      sectionTitle: '¿No sabes por dónde empezar?',
      startLabel: 'Comenzar el cuestionario',
      answers: [
        'Sinceramente, no lo sé. Por eso estoy aquí.',
        'Sinceramente, no lo sabemos.',
        'Una hoja de ruta clara y con costos antes de invertir.',
        'Aconséjanos primero, luego decidimos.',
      ],
      resultHeadline: 'Tu mejor punto de partida: la Auditoría de IA y Datos',
      resultCta: 'Ver la Auditoría de IA y Datos',
      resultHref: '/es/servicios/auditoria-de-ia-y-datos/',
      restartLabel: 'Empezar de nuevo',
      skip: {
        label: 'No, gracias',
        skipped:
          'Sin problema. La recomendación de arriba es tuya, y puedes empezar de nuevo cuando quieras.',
      },
    },
  ]

  for (const run of runs) {
    test(`advisor guides a new customer to a starting point (${run.path})`, async ({
      page,
    }) => {
      await page.goto(run.path)
      await expect(
        page.getByRole('heading', { name: run.sectionTitle, exact: true }),
      ).toBeVisible()

      // The advisor wakes up when its panel scrolls into view.
      await page.locator('#advisor').scrollIntoViewIfNeeded()
      const start = page.getByRole('button', { name: run.startLabel, exact: true })
      await expect(start).toBeVisible()
      await start.click()

      for (const answer of run.answers) {
        await page.getByRole('button', { name: answer, exact: true }).click()
      }

      const headline = page.getByRole('heading', { name: run.resultHeadline, exact: true })
      await expect(headline).toBeVisible()

      const cta = page.getByRole('link', { name: run.resultCta, exact: true })
      await expect(cta).toHaveAttribute('href', run.resultHref)
      await expect(cta).toHaveAttribute('data-track', 'survey_result_cta')
      await expect(cta).toHaveAttribute('data-track-value', 'audit')

      // The final step asks for a name and email so the team receives the
      // full recommendation. Nothing is sent while the fields are invalid.
      if (run.email) {
        // Intercept the Formspree endpoint: the browser run must not
        // deliver a real email.
        await page.route('**/f/**', (route) =>
          route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ ok: 'true' }),
          }),
        )

        await page.getByLabel(run.email.nameLabel).fill('Ana Silva')
        await page.getByLabel(run.email.emailLabel).fill('not-an-email')
        await page.getByRole('button', { name: run.email.sendLabel, exact: true }).click()
        await expect(page.getByText(run.email.invalid)).toBeVisible()

        await page.getByLabel(run.email.emailLabel).fill('ana@example.com')
        await page.getByRole('button', { name: run.email.sendLabel, exact: true }).click()
        await expect(page.getByRole('log').getByText(run.email.done)).toBeVisible()
      } else if (run.skip) {
        await page.getByRole('button', { name: run.skip.label, exact: true }).click()
        await expect(page.getByRole('log').getByText(run.skip.skipped)).toBeVisible()
      }

      // Starting over brings the visitor back to the greeting.
      await page.getByRole('button', { name: run.restartLabel, exact: true }).click()
      await expect(
        page.getByRole('button', { name: run.startLabel, exact: true }),
      ).toBeVisible()
      await expect(page.getByRole('heading', { name: run.resultHeadline, exact: true })).toHaveCount(
        0,
      )
    })
  }
})

test('advisor types its greeting when motion is allowed', async ({ page }) => {
  await page.goto('/')

  await page.locator('#advisor').scrollIntoViewIfNeeded()

  // Thinking dots, then a blinking caret next to the partially typed text.
  await expect(page.locator('.typing-dots').first()).toBeVisible()
  await expect(page.locator('.typing-caret').first()).toBeVisible()

  // The greeting lands and the survey becomes available.
  await expect(
    page.getByRole('button', { name: 'Start the survey', exact: true }),
  ).toBeVisible({ timeout: 15_000 })
})
