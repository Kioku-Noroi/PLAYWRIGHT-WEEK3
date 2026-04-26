import {chromium, test} from "@playwright/test"

test.only("meowser ctrl", async({browser})=>{
    browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://practicetestautomation.com/logged-in-successfully/");

    // let size = page.viewportSize();
    // console.log(size);
})

test("browser", async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www..com")
    let cookiez = await context.cookies()
    console.log(cookiez);
    await page.goto("https://www.amazon.in")
    cookiez = await context.cookies()
    console.log(cookiez);
})
