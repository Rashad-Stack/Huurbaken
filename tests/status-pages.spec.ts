import { expect, test } from '@playwright/test'

for (const locale of ['nl', 'en']) {
  test(`unknown ${locale} route displays the 404 page`, async ({ page }) => {
    const response = await page.goto(`/${locale}/route-that-does-not-exist`)

    expect(response?.status()).toBe(404)
    await expect(
      page.getByRole('heading', { name: 'Pagina niet gevonden / Page not found' }),
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Terug naar Huurbaken / Back to Huurbaken' }),
    ).toHaveAttribute('href', '/nl')
  })
}
