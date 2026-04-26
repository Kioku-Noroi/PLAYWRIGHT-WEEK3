import {expect, test} from '@playwright/test'


test('demoqa', async({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form');
    await page.getByPlaceholder('First Name').fill('jorj');
    await page.getByPlaceholder('Last Name').fill('George');
    await page.getByPlaceholder('name@example.com').fill('jorj@yahoo.com');
    await page.locator('//div[@id="genterWrapper"]//input[@value="Female"]').click();

    await page.getByPlaceholder('Mobile Number').fill('9876543210');
    await page.locator('//div[@id="dateOfBirth"]//input').fill('01 Apr 2010');
    await page.locator('//div[@id="subjectsWrapper"]//input').click()
    await page.keyboard.type("Social")
    await page.keyboard.press("Tab");
    // await page.keyboard.type("Engl")
    // await page.keyboard.press("Tab");
    // await page.keyboard.type("Eco")
    // await page.keyboard.press("Tab");

    await page.locator('//div[@id="hobbiesWrapper"]//label[text()="Sports"]//preceding-sibling::input').click()
    await page.locator('//div[@id="hobbiesWrapper"]//label[text()="Reading"]//preceding-sibling::input').click()

    await page.getByPlaceholder('Current Address').fill("mig 35, inside fighter jet, pentagon, Arlington county, US")

    await page.locator('//div[@id="state"]').click()
    await page.locator('//div[@id="state"]//div[text()="Haryana"]').click()
    await page.locator('//div[@id="city"]').click()
    await page.locator('//div[@id="city"]//div[text()="Panipat"]').click()



    await page.keyboard.press('Enter');

    // ASSERTIONSSSSSSSSSsssssssssss......

    await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');

    const table = page.locator('.table');

    await expect(table).toContainText('jorj George');
    await expect(table).toContainText('jorj@yahoo.com');
    await expect(table).toContainText('Female');
    await expect(table).toContainText('9876543210');
    await expect(table).toContainText('01 April,2010');
    await expect(table).toContainText('Sports, Reading');
    await expect(table).toContainText('mig 35, inside fighter jet');

    await expect(table).toContainText('Haryana Panipat');


    await page.screenshot({path : 'ss/ss1.png'})
    // await expect(page).toHaveScreenshot({path : "ss/ss1.png", maxDiffPixelRatio : 0.01})


})