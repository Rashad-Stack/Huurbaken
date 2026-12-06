import { devices, expect, test, type Page } from '@playwright/test'
import { createLeadInput, fillLeadForm } from './helpers/lead-form'

async function checkResponsiveLayout(page: Page, viewport: { width: number; height: number }) {
  await page.goto('/nl')

  const navbar = page.getByRole('banner')
  await expect(navbar).toBeVisible()
  await expect(navbar.getByRole('link', { name: 'Huurbaken' })).toBeVisible()

  if (viewport.width < 768) {
    await expect(navbar.getByRole('button', { name: 'Menu openen' })).toBeVisible()
  } else {
    await expect(page.getByRole('navigation', { name: 'Hoofdnavigatie' })).toBeVisible()
  }

  const hero = page.locator('main > section').first()
  await expect(hero.getByRole('heading', { level: 1 })).toBeVisible()

  const formSection = page.locator('#contact')
  await formSection.scrollIntoViewIfNeeded()
  const form = formSection.locator('form')
  await expect(form).toBeVisible()
  await fillLeadForm(page, createLeadInput())
  await expect(form.getByRole('button', { name: 'Vraag gratis bod aan' })).toBeEnabled()

  const footer = page.getByRole('contentinfo')
  await footer.scrollIntoViewIfNeeded()
  await expect(footer).toBeInViewport()

  const dimensions = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: Math.max(
      document.documentElement.scrollWidth,
      document.body.scrollWidth,
    ),
  }))
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth)
  expect(dimensions.viewportWidth).toBe(viewport.width)

  const overflowingText = await page
    .locator('h1, h2, h3, h4, p, a, button, label')
    .evaluateAll((elements) =>
      elements.flatMap((element) => {
        if (!(element instanceof HTMLElement)) return []

        const text = element.textContent?.trim()
        if (!text) return []

        const style = window.getComputedStyle(element)
        const rect = element.getBoundingClientRect()
        if (style.display === 'none' || style.visibility === 'hidden' || !rect.width || !rect.height) {
          return []
        }

        return element.scrollWidth > element.clientWidth + 1 ||
          element.scrollHeight > element.clientHeight + 1
          ? [text]
          : []
      }),
    )
  expect(overflowingText).toEqual([])
}

test.describe('Mobile 375x812 — iPhone SE', () => {
  const iPhoneSE = devices['iPhone SE']

  test.use({
    userAgent: iPhoneSE.userAgent,
    deviceScaleFactor: iPhoneSE.deviceScaleFactor,
    isMobile: iPhoneSE.isMobile,
    hasTouch: iPhoneSE.hasTouch,
    viewport: { width: 375, height: 812 },
  })

  test('keeps the homepage usable without overflow', async ({ page }) => {
    await checkResponsiveLayout(page, { width: 375, height: 812 })
  })
})

test.describe('Tablet 768x1024 — iPad', () => {
  const iPad = devices['iPad'] ?? devices['iPad (gen 7)']

  test.use({
    userAgent: iPad.userAgent,
    deviceScaleFactor: iPad.deviceScaleFactor,
    isMobile: iPad.isMobile,
    hasTouch: iPad.hasTouch,
    viewport: { width: 768, height: 1024 },
  })

  test('keeps the homepage usable without overflow', async ({ page }) => {
    await checkResponsiveLayout(page, { width: 768, height: 1024 })
  })
})

test.describe('Desktop 1280x800 — Laptop', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('keeps the homepage usable without overflow', async ({ page }) => {
    await checkResponsiveLayout(page, { width: 1280, height: 800 })
  })
})
