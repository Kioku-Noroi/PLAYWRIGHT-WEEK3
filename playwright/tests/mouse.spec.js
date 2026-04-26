import {expect, test} from '@playwright/test'

test.skip('hold', async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/clickHold?sublist=0')

    await page.locator('#circle').click({delay : 3000});
})

test.skip('drag', async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2');

    const leftside = await page.locator('(//div[@class="draggable-column bg-slate-100 p-2 min-h-[400px]"]/div)[1]');
    const mobileside = await page.locator('//div[text()="Mobile Accessories"]');
    const laptopside = await page.locator('//div[text()="Laptop Accessories"]');

    for(let i = 0; i < 4; i++){

        await leftside.hover()
        await page.mouse.down();

        const temp = await leftside.textContent()


        if(temp.includes("Mobile"))
            await mobileside.hover();
        else if (temp.includes("Laptop"))
            await laptopside.hover();

        await page.mouse.up();

    }
})

test('dragndrop', async({page})=>{
    await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=3');

    const leftside = await page.locator('(//div[@class="draggable-column bg-slate-100 p-2 min-h-[400px]"]/div)').all();
    const mobileside = await page.locator('//div[text()="Mobile Accessories"]');
    const laptopside = await page.locator('//div[text()="Laptop Accessories"]');

    for (let x of leftside){
        await x.hover()
        await page.mouse.down();

        const temp = await x.textContent()


        if(temp.includes("Mobile"))
            await mobileside.hover();
        else if (temp.includes("Laptop"))
            await laptopside.hover();

        await page.mouse.up();
    }
})

test.skip('frame', async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/')

    const framu = page.frame({url : "https://ui.vision/demo/webtest/frames/frame_3.html"})

})

test.only('frames', async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/iframe");

    // const framu = await page.frame({url : "https://the-internet.herokuapp.com/iframe"});

    const frame = await page.frameLocator('#mce_0_ifr');
    const locator = await frame.locator(".mce-content-body");
    
    await expect(locator).toBeEditable();
    await expect(locator).toBeEnabled();
    await expect(locator).toBeVisible();
    await expect(locator).toContainText("Your content goes here.");
    await expect(locator).toHaveId("tinymce");
    await expect(locator).toHaveClass("mce-content-body ");

    const msg = locator.textContent()
    console.log(msg)
})