import {test} from "@playwright/test"

test.skip("login", async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await page.locator('input#username').fill("student")
    await page.locator('input#password').fill("Password123")
    // await page.locator('.btn').click()
    await page.locator('button.btn#submit').click()

    await page.locator('.wp-block-button__link.has-text-color.has-background.has-very-dark-gray-background-color').click()

    
})

test.skip("login xpath", async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await page.locator('//input[@id="username"]').fill("student")
    await page.locator('//input[@id="password"]').fill("Password123")
    // await page.locator('.btn').click()
    await page.locator('//button[@class="btn" and @id="submit"]').click()

    await page.locator('//a[text()="Log out"]').click()

    
})

test.skip("register", async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

    await page.locator('input#name').fill("student")
    await page.locator('input#email').fill("cat@gmail.com")
    await page.locator('input#password').fill("Password123")
    await page.locator('[type=submit]').click()


    
})

test.skip("findshit", async({page})=>{
    await page.goto("https://www.amazon.in/");

    await page.locator('//input[@placeholder="Search Amazon.in"]').fill("samsung s24");
    await page.locator('//input[@id="nav-search-submit-button"]').click()
    await page.locator('//span[text()="Brands"]/parent::div/parent::div//a[@aria-label="Apply the filter Samsung to narrow results"]//i').click()

    await page.screenshot({path : 'ss/screenshot.png'})
    
})

test.skip("shoes", async({page})=>{
    await page.goto("https://www.amazon.in/");

    await page.locator('//input[@placeholder="Search Amazon.in"]').fill("shoes");
    await page.locator('//input[@id="nav-search-submit-button"]').click();

    await page.locator('//div[@role="listitem" and @data-index="13"]//div[@data-cy="title-recipe"]/a').click()

})

test.skip("crik", async({page})=>{
    await page.goto("https://www.cricbuzz.com/");
    await page.locator('//a[@title="Live Cricket Score"]').click();
    await page.locator('//a[@href="/live-cricket-scorecard/142087/warks-vs-sus-7th-match-county-championship-division-one-2026"]').click();
    const texty = await page.locator('(//div[@class="mb-2 wb:mb-4 tb:mb-4"]//a[@title="View Profile Of Tom Haines"])[8]').textContent();
    console.log(texty);
})

test.only("book", async({page})=>{
    await page.goto("https://www.amazon.in/");

    await page.locator('//input[@placeholder="Search Amazon.in"]').fill("fyodor");
    await page.locator('//input[@id="nav-search-submit-button"]').click();
    await page.waitForTimeout(5000);
    const x = await page.locator(`(//div[@role="listitem" and @data-index="5"]//h2/span | //div[@role="listitem" and @data-index="5"]//span[@class="a-price-whole"]/parent::span)`).allTextContents();

    console.log(`Title : ${x[0]}\nPrice : ${x[1]}`)
})
