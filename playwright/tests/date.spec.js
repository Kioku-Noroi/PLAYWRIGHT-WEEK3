import {test} from '@playwright/test'

test.skip("makemytrip", async({page})=>{
    await page.goto('https://www.easemytrip.com/');
    await page.locator(`[onclick="getTextboxName('ddate')"]`).click()
    
    await page.locator("#frth_6_25\\/04\\/2026").click()

})

test("zepto", async({page})=>{
    await page.goto('https://www.zepto.com/');

    await page.locator('//section[@class="embla"]//span[text()="Cafe"]').click()
    await page.locator('//span[text()="Protinex Hot Chocolate"]/parent::div').click()

    console.log("name : ", await page.locator('//div[@id="product-features-wrapper"]//h1').textContent())
    console.log("price : ", await page.locator('//div[@id="product-features-wrapper"]//span[text()="₹"]/parent::div').textContent());

})

test("blinkit", async({page})=>{
    await page.goto('https://blinkit.com/');

    await page.locator('//div[contains(@class, "LocationBar__Container")]').click();
    await page.locator('//input[contains(@class, "LocationSearchBox__InputSelect")]').fill("mohali");
    await page.locator('(//div[@class="address-container-v1"]/div)[1]').click();
    await page.locator('//div[contains(@class, "MultiImage__Grid")]/div').last().click();
    await page.locator('//div[@id="plpContainer"]/div/div/div')[last()-1].click();
    
    
    await page.waitForTimeout(2000);

})