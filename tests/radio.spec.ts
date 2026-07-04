import { test, expect } from '@playwright/test';

test.beforeEach('go to', async ({ page }) => {
  await page.goto('http://localhost:4200');

})
test.describe('Forms Layout page', () => {
  test.beforeEach(async ({ page }) => {
    await page.getByText('Forms').click();
    await page.getByText('Form Layouts').click();
  })
  test('Radio button check assertion', async ({ page }) => {
    const usingTheGridForm = page.locator('nb-card', { hasText: 'Using the Grid' })
    await usingTheGridForm.getByRole('radio', { name: 'Option 1' }).check({force: true})
    const radioStatus = await usingTheGridForm.getByRole('radio', { name: 'Option 1' }).isChecked()
    console.log('Radio button status is: ' + radioStatus)
    expect(radioStatus).toBeTruthy()
    await page.waitForTimeout(3000)
  })
})
