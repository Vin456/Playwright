const {test, expect} = require('@playwright/test');

test('Client Login', async ({page}) => {
    const username = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const signInBtn = page.locator('[type*="submit"]');
    const cardTitles = page.locator('(//div[@class="card"]//b)')
    await page.goto('https://rahulshettyacademy.com/client');
    await username.fill('jhon30@gmail.com');
    await password.fill('Jhon@123');
    await signInBtn.click();

    // await page.waitForLoadState('networkidle');
    // Alternate
    await cardTitles.first().waitFor();
    console.log(await cardTitles.first().textContent());
});
