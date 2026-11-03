/* global document, innerWidth */
import { test, expect } from '@playwright/test'
import { installCustomerFixture } from './visual-fixture.mjs'

const routes = ['/', '/orders', '/orders/1', '/prescriptions', '/profile', '/debt', '/check-in', '/delivery/1']
for (const path of routes) {
  test(`mobile route ${path}`, async ({ page }, testInfo) => {
    await installCustomerFixture(page)
    await page.goto(path)
    await expect(page.locator('h1')).toBeVisible()
    if (path.startsWith('/delivery')) await expect(page.locator('.customer-nav')).toHaveCount(0)
    else await expect(page.locator('.customer-nav')).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await expect(page.getByText('home.title', { exact: true })).toHaveCount(0)
    await page.screenshot({ path: testInfo.outputPath('mobile.png'), fullPage: true })
    await page.setViewportSize({ width: 1280, height: 900 })
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.screenshot({ path: testInfo.outputPath('desktop.png'), fullPage: true })
  })
}

for (const locale of ['uz-latn', 'uz-cyrl', 'ru', 'en']) {
  test(`profile locale ${locale}`, async ({ page }) => {
    await installCustomerFixture(page, locale)
    await page.goto('/profile')
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang', locale)
    await expect(page.getByText('profile.title', { exact: true })).toHaveCount(0)
    await expect(page.getByText('profile.name', { exact: true })).toHaveCount(0)
    await expect(page.locator('input[autocomplete="name"]')).toHaveValue('Visual fixture')
  })
}

test('outside Telegram requires authentication', async ({ page }, testInfo) => {
  await page.goto('/')
  await expect(page.locator('.customer-auth')).toBeVisible()
  await expect(page.locator('.customer-nav')).toHaveCount(0)
  await expect(page.locator('h1')).toHaveCount(0)
  await expect(page.locator('.customer-brand')).toHaveText('OPTIKA.')
  await page.screenshot({ path: testInfo.outputPath('outside-telegram.png'), fullPage: true })
})

test('empty orders and prescriptions remain readable', async ({ page }) => {
  await installCustomerFixture(page, 'en', true)
  for (const path of ['/orders', '/prescriptions']) {
    await page.goto(path)
    await expect(page.locator('.customer-empty')).toBeVisible()
    await expect(page.locator('.customer-card')).toHaveCount(0)
  }
})
