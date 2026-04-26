import {expect, test} from '@playwright/test'

test("academy", async({page})=>{
    await page.goto('https://vinothqaacademy.com/demo-site/')

    const firstname = 'jorj'
    const lastname = 'George'
    const address = 'pta ni me kaha hu'
    const address_apt = 'mig 35'
    const city = 'parwanoo'
    const state = 'himachal'
    const postalcode = '173220'
    const country = 'india'
    const email = 'jorj@gmail.com'
    const date = '04/17/2026'
    const mobile = '9876543210'
    const query = 'dont have any queryyyy'
    
    await page.locator('#vfb-5').fill(firstname);
    await page.locator('#vfb-7').fill(lastname);
    await page.locator('#vfb-31-2').click();
    await page.locator('#vfb-20-5').click();

    await page.locator('#vfb-13-address-2').fill(address_apt)
    await page.locator('#vfb-13-address').fill(address)
    await page.locator('#vfb-13-city').fill(city)
    await page.locator('#vfb-13-state').fill(state)
    await page.locator('#vfb-13-zip').fill(postalcode)
    await page.locator("//span[@aria-controls='select2-vfb-13-country-container']").click();

    await page.keyboard.type(country);
    await page.keyboard.press('Tab');

    await page.locator('#vfb-14').fill(email)
    await page.locator('#vfb-18').fill(date)
    
    await page.locator('(//li[@id="item-vfb-16"]/span)[1]').click()
    await page.keyboard.type('23')
    await page.keyboard.press('Tab')

    await page.locator('(//li[@id="item-vfb-16"]/span)[2]').click()
    await page.keyboard.type('55')
    await page.keyboard.press('Tab')

    await page.locator('#vfb-19').fill(mobile)
    await page.locator('#vfb-23').fill(query)
    await page.locator('#vfb-19').fill(mobile)

    const verifdata = await page.locator('//li[@class="vfb-item vfb-item-secret"]/span/label').textContent();
    const verificationcode = verifdata[9] + verifdata[10]

    await page.locator('#vfb-3').fill(verificationcode);


    //ASSERTIONSSSSSSssssssssssssssssssMEOWWW

    await expect(page.locator('#vfb-5')).toHaveValue(firstname);

    await expect(page.locator('#vfb-14')).toBeEnabled();

    const submitBtn = page.locator('#vfb-4');
    await expect(submitBtn).toBeVisible();
    await expect(submitBtn).toBeEnabled();

    await expect(page.locator('#select2-vfb-13-country-container')).toContainText(/india/i);

    await expect(page.locator('#vfb-19')).toHaveValue(mobile);




    await page.locator('#vfb-4').click()

    await page.screenshot({ path : "ss/ss2.png"})
    await expect(page).toHaveScreenshot({path : "ss/ss2.png", maxDiffPixelRatio : 0.01})
})