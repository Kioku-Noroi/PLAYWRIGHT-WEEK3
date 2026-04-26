import {test} from "@playwright/test"


test("block1" , async({browserName,page}) => {
    await page.goto("https://www.amazon.com");
    console.log(browserName)
})

test("brow" , async({browserName, browser}) =>{
    const context = await browser.newContext();
    const page1 = await context.newPage();
    const page2 = await context.newPage();

    await page1.goto("https://www.google.com")
    await page2.goto("https://www.formula1.com")
    console.log(browserName)
})
