import { expect, test } from '@playwright/test'

const pages = [
  { path: '/', h1: "Du site vitrine à l'application de gestion." },
  { path: '/webmaster', h1: 'Des sites web qui travaillent pour votre entreprise.' },
  { path: '/applications', h1: 'Des applications pour gérer votre activité.' },
  { path: '/contact', h1: 'Parlons de votre projet.' },
  { path: '/xyz', h1: 'Cette page est sortie de son orbite.' },
]

for (const p of pages) {
  test(`direct load of ${p.path}: right page, no errors, no horizontal scroll on a 360px phone`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.setViewportSize({ width: 360, height: 780 })
    await page.goto(p.path)
    await expect(page.getByRole('heading', { level: 1, name: p.h1 })).toBeVisible()
    await page.waitForTimeout(1500)
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(scrollWidth).toBeLessThanOrEqual(360)
    expect(errors).toEqual([])
  })
}

test('calculator: choosing e-commerce shows 8 000 MAD', async ({ page }) => {
  await page.goto('/webmaster')
  await page.locator('label', { hasText: 'Vendre en ligne' }).click()
  await expect(page.getByTestId('devis-amount')).toHaveText(/8\s000\sMAD/)
})

test('mobile menu opens and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('navigation', { name: 'Navigation mobile' }).getByRole('link', { name: 'Contact' }).click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Parlons de votre projet.' })).toBeVisible()
})
