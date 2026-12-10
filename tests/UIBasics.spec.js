const {test, expect} = require('@playwright/test');



test('Browser context', async ({browser})=> {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());


});

test('Page Context', async ({page}) => {
    await page.goto('https://google.com');
    await expect(page).toHaveTitle("Google");

});

test('Login Failure', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const username = page.locator('#username');
    const password = page.locator('[type="password"]');
    const signInBtn = page.locator('#signInBtn');
    const cardTitles = page.locator('.card-body a');
    await username.fill('rahulshetty');
    await password.fill('Learning@830$3mK2');
    await signInBtn.click();
    await expect(page.locator('[style*="block"]')).toBeVisible();
    console.log(await page.locator('[style*="block"]').textContent());
    await expect(page.locator('[style*="block"]')).toContainText('Incorrect');

    await username.fill("");
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");

    await signInBtn.click();

    // console.log(await cardTitles.first().textContent());
    // console.log(await cardTitles.nth(1).textContent());

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

});
