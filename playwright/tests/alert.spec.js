import {test} from '@playwright/test'

test("alert", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/iframe");

    await page.locator('//button[@id="confirmBtn"]').click();

    await page.pause()
})

test("notification", async({browser})=>{
    const context = await browser.newContext({permission : ["notification"]})
    let page = await context.newPage()

})
