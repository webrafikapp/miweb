import { expect, test } from '@playwright/test'

const pages = [
  { path: '/', h1: 'Je crée des sites web et des applications pour les entreprises, les associations et les particuliers.' },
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
  await page.locator('label', { hasText: 'E-commerce' }).click()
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

test('going back and forth to the home page does not pile up WebGL contexts', async ({ page }) => {
  test.setTimeout(120_000)
  const warnings: string[] = []
  page.on('console', (m) => /WebGL/i.test(m.text()) && /too many|lost/i.test(m.text()) && warnings.push(m.text()))
  await page.goto('/')
  for (let i = 0; i < 18; i++) {
    await page.getByRole('navigation', { name: 'Navigation principale' }).getByRole('link', { name: 'Contact' }).click()
    await page.waitForTimeout(150)
    await page.getByRole('navigation', { name: 'Navigation principale' }).getByRole('link', { name: 'Accueil' }).click()
    await page.waitForTimeout(1500)
  }
  expect(warnings).toEqual([])
})

test('hero shape label is not hidden under the floating WhatsApp button', async ({ page }) => {
  await page.goto('/')
  const label = page.getByTestId('shape-label')
  const btn = page.getByRole('link', { name: 'Écrire sur WhatsApp' })
  const a = await label.boundingBox()
  const b = await btn.boundingBox()
  expect(a && b).toBeTruthy()
  const overlap = a!.x < b!.x + b!.width && a!.x + a!.width > b!.x && a!.y < b!.y + b!.height && a!.y + a!.height > b!.y
  expect(overlap).toBe(false)
})

test('small phone: the hero title is below the galaxy, not on top of it', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await page.goto('/')
  const canvasBox = await page.locator('section canvas, [data-testid="galaxy-fallback"]').first().boundingBox()
  const titleBox = await page.getByRole('heading', { level: 1 }).boundingBox()
  expect(canvasBox && titleBox).toBeTruthy()
  expect(titleBox!.y).toBeGreaterThanOrEqual(canvasBox!.y + canvasBox!.height - 1)
})
