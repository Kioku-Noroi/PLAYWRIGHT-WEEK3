import {test} from '@playwright/test'

test("amazon", async({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://www.amazon.in/");

    await page.getByRole("searchbox").fill("posters");
    await page.keyboard.press('Enter');

    const locatur = '//div[@role="listitem" and @data-index="7"]//h2';

    const [page2] = await Promise.all([
                            page.waitForEvent('popup'),
                            page.locator(locatur).click()
    ])

    const rating = await page2.locator('(//a[@class="a-popover-trigger a-declarative mvt-cm-cr-review-stars-mini-popover"])[1]/i/span').textContent()
    
    await page2.screenshot({path : 'ss/newtab.png'})
    console.log(rating);

})


test.only("multi", async({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://demoapps.qspiders.com/ui/browser/multipleTabs?sublist=3");
    

    const[p1, p2, p3] = await Promise.all([
        page.waitForEvent('popup'),
        page.waitForEvent('popup'),
        page.waitForEvent('popup'),
        page.getByText('Shop Now').click()
    ])
    console.log(await p1.locator('//h1').textContent())
    console.log(await p2.locator('//h1').textContent())
    console.log(await p3.locator('//h1').textContent())
})