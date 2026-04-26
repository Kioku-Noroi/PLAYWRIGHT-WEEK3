import {test} from "@playwright/test"

test.skip("mew", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    await page.getByText("Name").fill("jojr");
    await page.getByText("Email Id", {exact : true}).fill("jorj@gmail.com");
    await page.getByLabel("Password", {exact : true}).fill("Aa@1234567");
    

})

// https://practicetestautomation.com/

test("mew2", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1/");
    await page.getByLabel("Name").fill("jojr");
    await page.getByLabel("Email Id", {exact : true}).fill("jorj@gmail.com");
    // await page.get
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');

    await page.keyboard.press('Control+V');
    await page.mouse.click()
    // await page.mouse.click('//button[@type="submit"]');
    // await page.getByText("Password", {exact : true}).fill("Aa@1234567");
    

})

test.skip("sauce", async({page})=>{
    await page.goto("https://www.amazon.in/");
    // await page.getByLabel()
    await page.getByTestId('title-recipe').click()

})