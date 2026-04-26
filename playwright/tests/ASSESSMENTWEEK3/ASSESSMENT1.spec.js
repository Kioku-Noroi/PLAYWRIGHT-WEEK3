import {test,expect} from '@playwright/test'
import excel from 'exceljs'
import path from 'path'

test("assessment", async({page})=>{
    await page.goto('https://www.flipkart.com/')
    await page.waitForTimeout(5000)
    await page.keyboard.press('Escape')
    await page.locator('//div[text()="Home"]').click();

    const bundledeal_loc = '(//div[text()="Bundle deals"]/parent::div/parent::div/parent::div/following-sibling::div/div/div)[2]//picture'
    await page.locator(bundledeal_loc).click()

    await page.locator('//div[text()="Price -- Low to High"]').click()
    await page.waitForTimeout(1000)
    const [newpage] = await Promise.all([
        page.waitForEvent('popup'),
        page.locator('(//a[@class="pIpigb"])[5]').click()
    ]);

    await newpage.waitForTimeout(2000)
    await newpage.locator('(//div[text()="more"])[1]').click()
    const title = await newpage.locator('//div[@class="CTTtEa"]//h1').textContent()
    const price = await newpage.locator('//div[@class="OmE16y"]//div[@class="v1zwn21l v1zwn20 _1psv1zeb9 _1psv1ze0"]').textContent()
    const rating = await newpage.locator('(//div[@class="css-146c3p1" and contains(text(), ".")])[1]').textContent()

    await newpage.locator('//div[text()="Add to cart"]').click()


    const book = new excel.Workbook()
    let sheet = book.getWorksheet("Sheet1")
    if(!sheet){
        sheet = book.addWorksheet("Sheet1");
    }

    sheet.getRow(1).getCell(1).value = "title";
    sheet.getRow(1).getCell(2).value = "price";
    sheet.getRow(1).getCell(3).value = "rating";

    sheet.getRow(2).getCell(1).value = title;
    sheet.getRow(2).getCell(2).value = price;
    sheet.getRow(2).getCell(3).value = rating;

    const pathy = path.join(__dirname, "crazyfolder/excellent.xlsx")
    await book.xlsx.writeFile(pathy)

    console.log(`
                title : ${title}
                price : ${price}
                rating : ${rating}`)
    
})