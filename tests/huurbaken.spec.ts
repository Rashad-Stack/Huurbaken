import { expect, test } from '@playwright/test'

test.describe('Huurbaken website', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('homepage redirects to Dutch and shows the main content', async ({ page }) => {
    await page.goto('/')
    await page.waitForURL('**/nl')

    await expect(page).toHaveTitle(/Huurbaken/)
    await expect(
      page.getByRole('banner').getByRole('link', { name: 'Huurbaken' })
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Gratis bod aanvragen', exact: true })
    ).toBeVisible()
  })

  test('switches language from Dutch to English', async ({ page }) => {
    await page.goto('/nl')
    await page.getByRole('button', { name: 'EN', exact: true }).click()
    await page.waitForURL('**/en')

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Sell your rented property directly with certainty',
      })
    ).toBeVisible()
    await expect(
      page.getByRole('banner').getByRole('link', { name: 'Get free offer' })
    ).toBeVisible()
  })

  test('switches language from English to Dutch', async ({ page }) => {
    await page.goto('/en')
    await page.getByRole('button', { name: 'NL', exact: true }).click()
    await page.waitForURL('**/nl')

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Verkoop uw verhuurde woning direct en met zekerheid',
      })
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Gratis bod aanvragen', exact: true })
    ).toBeVisible()
  })

  test('shows required-field errors when submitting an empty form', async ({ page }) => {
    await page.goto('/nl')
    await expect.soft(
      page.getByRole('link', { name: 'Gratis bod aanvragen', exact: true })
    ).toBeVisible({ timeout: 1_000 })
    await page.locator('a[href="/nl#contact"]').first().click()
    await page.waitForSelector('#contact form')

    const form = page.locator('#contact form')
    await expect.soft(
      form.getByRole('button', { name: 'Aanvraag versturen', exact: true })
    ).toBeVisible({ timeout: 1_000 })
    await form.locator('button[type="submit"]').click()

    await expect(page.getByText('Vul een voornaam van minimaal 2 tekens.')).toBeVisible()
    await expect(page.getByText('Vul een achternaam van minimaal 2 tekens.')).toBeVisible()
    await expect(page.getByText('Vul een geldig e-mailadres in.')).toBeVisible()
    await expect(page.getByText('Vul een telefoonnummer van 10 tot 20 tekens in.')).toBeVisible()
    await expect(page.getByText('Vul een pandadres van minimaal 5 tekens in.')).toBeVisible()
    await expect(page.getByText('Selecteer een type pand.')).toBeVisible()
    await expect(page).toHaveURL(/\/nl(?:#contact)?$/)
  })

  test('shows an email validation error and does not submit an invalid email', async ({ page }) => {
    await page.goto('/nl')
    await page.getByLabel('Voornaam').fill('Test')
    await page.getByLabel('Achternaam').fill('Playwright')
    await page.getByLabel('E-mailadres').fill('notanemail')
    await page.getByLabel('Telefoonnummer').fill('0612345678')
    await page.getByLabel('Adres van het pand').fill('Keizersgracht 1, Amsterdam')
    await page.getByLabel('Type pand').click()
    await page.getByRole('option', { name: 'Verhuurd appartement' }).click()
    await page.locator('#contact form button[type="submit"]').click()

    await expect(page.getByText('Vul een geldig e-mailadres in.')).toBeVisible()
    await expect(page).toHaveURL(/\/nl$/)
    await expect(page).not.toHaveURL(/thank-you/)
  })

  test('submits a valid form and displays the thank-you page', async ({ page }) => {
    await page.goto('/nl')
    await page.getByLabel('Voornaam').fill('Test')
    await page.getByLabel('Achternaam').fill('Playwright')
    await page.getByLabel('E-mailadres').fill('test@example.com')
    await page.getByLabel('Telefoonnummer').fill('0612345678')
    await page.getByLabel('Adres van het pand').fill('Keizersgracht 1, Amsterdam')
    await page.getByLabel('Type pand').click()
    await page.getByRole('option', { name: 'Verhuurd appartement' }).click()
    await page.locator('#contact form button[type="submit"]').click()
    await page.waitForURL('**/nl/thank-you')

    await expect(
      page.getByRole('heading', { name: 'Bedankt voor uw aanvraag' })
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Terug naar home' })
    ).toBeVisible()
  })

  test('returns home from the thank-you page', async ({ page }) => {
    await page.goto('/nl/thank-you')
    await page.getByRole('link', { name: 'Terug naar home' }).click()
    await page.waitForURL('**/nl')

    await expect(page).toHaveURL(/\/nl$/)
  })

  test('keeps the navbar usable on a 375px mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/nl')

    const navbar = page.getByRole('banner')
    await expect(navbar).toBeVisible()
    await expect(navbar.getByRole('link', { name: 'Huurbaken' })).toBeVisible()

    const documentWidth = await page.locator('html').evaluate((element) => element.scrollWidth)
    expect(documentWidth).toBeLessThanOrEqual(375)
  })

  test('renders all homepage sections and their expected cards and steps', async ({ page }) => {
    await page.goto('/nl')
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Verkoop uw verhuurde woning direct en met zekerheid',
      })
    ).toBeVisible()

    const trustSection = page.locator('section').filter({
      has: page.getByRole('heading', {
        level: 2,
        name: 'Waarom vastgoedeigenaren kiezen voor Huurbaken',
      }),
    })
    await expect(trustSection.getByRole('heading', { level: 3 })).toHaveCount(4)

    const howItWorks = page.locator('#how-it-works')
    await expect(howItWorks.getByRole('heading', { level: 2, name: 'Hoe het werkt' })).toBeVisible()
    await expect(howItWorks.getByRole('heading', { level: 3 })).toHaveCount(3)

    const leadForm = page.locator('#contact')
    await expect(leadForm.getByRole('heading', { level: 2 })).toBeVisible()
    await page.getByRole('contentinfo').scrollIntoViewIfNeeded()
    await expect(page.getByRole('contentinfo')).toBeVisible()
  })
})

test('validates the leads API for empty, invalid, and valid submissions', async ({ request }) => {
  const emptyResponse = await request.post('/api/leads', { data: {} })
  expect(emptyResponse.status()).toBe(400)

  const invalidEmailResponse = await request.post('/api/leads', {
    data: {
      firstName: 'Test',
      lastName: 'Playwright',
      email: 'notanemail',
      phone: '0612345678',
      propertyAddress: 'Keizersgracht 1, Amsterdam',
      propertyType: 'APARTMENT',
      locale: 'nl',
    },
  })
  expect(invalidEmailResponse.status()).toBe(400)

  const validResponse = await request.post('/api/leads', {
    data: {
      firstName: 'Test',
      lastName: 'Playwright',
      email: `playwright-${Date.now()}@example.com`,
      phone: '0612345678',
      propertyAddress: 'Keizersgracht 1, Amsterdam',
      propertyType: 'APARTMENT',
      locale: 'nl',
    },
  })
  expect(validResponse.status()).toBe(201)
})
