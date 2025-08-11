import {test,expect} from '@playwright/test'

test("sign up",async ({page})=>{

    await page.goto("https://freelance-learn-automation.vercel.app/signup")
    await page.waitForTimeout(3000)
    await page.locator("#name").fill("Karan")
    await page.locator("#email").fill("abcdef@abcddasccc.com")
    await page.locator("#password").fill("qwerty")
    await page.locator("//input[@name='685dfc80cee8824e17336e2a']").check()
    await page.locator("//input[@name='688c2a4f4ad9b5a8d76438cb']").check()
    await page.locator("//input[@name='687a9c85c64b89eeaa8afe1a']").check()
    await page.locator("#gender1").check()
     const stateSelect = page.locator("#state")
    await stateSelect.selectOption({value:'Uttarakhand'})
    const multiSelectdd = page.locator("#hobbies")
    await multiSelectdd.selectOption(['Playing','Reading','Swimming'])
    await page.waitForTimeout(2000)
    await page.locator("//button[@class='submit-btn']").click();
    await page.waitForTimeout(2000)
    await expect(page).toHaveURL(/login/);
    // await expect(await page.locator("//h2").innerText()).toContain("Sign In")
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible();


    await page.waitForTimeout(3000)
    

})