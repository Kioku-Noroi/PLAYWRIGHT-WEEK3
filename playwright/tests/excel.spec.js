import {test, expect} from '@playwright/test'
import excel, { Workbook } from 'exceljs'
import path from 'path'

test.skip("read xlsx", async({page})=>{
    let book = new excel.Workbook()
    let pathh = path.join(__dirname, '../DDT/demo.xlsx')
    await book.xlsx.readFile(pathh);
    let sheet = await book.getWorksheet("Sheet1")
    let data = await sheet.getRow(1).getCell(1).value
    console.log(data)
})

test.skip('excel', async({page})=>{
    let book = new excel.Workbook()
    let pathy = path.join(__dirname, '../DDT/demo.xlsx')
    await book.xlsx.readFile(pathy)

    let sheet = await book.getWorksheet("Sheet2");
    let url = await sheet.getRow(2).getCell(1).toString();

    for (let row = 2; row <= sheet.rowCount; row++){
        let currentrow = sheet.getRow(row);

        let usn = currentrow.getCell(2).toString()
        let psw = currentrow.getCell(3).toString()

        await page.goto(url);
        await page.locator('input#username').fill(usn)
        await page.locator('input#password').fill(psw)
        await page.locator('.btn').click()
    }

    let mysheet = await book.getWorksheet('Sheet3')
    if(!mysheet){
        mysheet = book.addWorksheet('Sheet3');
    }

    mysheet.getRow(1).getCell(1).value = "something";

    await book.xlsx.writeFile(pathy);
})

test.skip('save', async({page})=>{
    let book = new excel.Workbook()
    let pathy = path.join(__dirname, '../DDT/demo.xlsx')
    let url = 'https://www.amazon.in/'
    await book.xlsx.readFile(pathy)

    let sheet = await book.getWorksheet("Sheet4");
    if(!sheet){
        sheet = book.addWorksheet('Sheet4');
    }



    sheet.getRow(1).getCell(1).value = "poster";
    sheet.getRow(2).getCell(1).value = "books";
    sheet.getRow(3).getCell(1).value = "shoes";
    sheet.getRow(4).getCell(1).value = "balls";

    // await book.xlsx.writeFile(pathy)

    for(let row = 1; row < sheet.rowCount; row++){
        await page.goto(url)
        await page.getByPlaceholder('Search Amazon.in').fill(await sheet.getRow(row).getCell(1).value);
        let suggestionloc = await page.locator('//div[@class="left-pane-results-container"]')
        await suggestionloc.first().waitFor();

        let suggestion = await suggestionloc.allTextContents()
        
        console.log(suggestion)
        for (let i = 0; i < suggestion.length; i++){
            sheet.getRow(row).getCell(i + 2).value = await suggestion[i];
            console.log(suggestion[i])
        }
    }

    await book.xlsx.writeFile(pathy);

    
})

test('problem', async({page})=>{
    const url = 'https://www.amazon.in/';
    let pathy = path.join(__dirname, '../DDT/demo.xlsx')


    let book = new excel.Workbook()
    await book.xlsx.readFile(pathy);
    
    let sheet = await book.getWorksheet('Sheet3');


    const firstproduct_xpath = '(//span[@data-component-type="s-search-results"]/div/div[@role="listitem" and not(contains(@class, "AdHolder"))])[1]'
    const firstproductname_xpath = '((//span[@data-component-type="s-search-results"]/div/div[@role="listitem" and not(contains(@class, "AdHolder"))])[1]//div[@data-cy="title-recipe"]//h2/span)[2]'
    for(let row = 1; row <= sheet.actualRowCount; row++){
        await page.goto(url)
        await page.getByPlaceholder('Search Amazon.in').fill(await sheet.getRow(row).getCell(1).value);
        await page.keyboard.press('Enter');

        let productName = await page.locator(firstproductname_xpath).textContent()


        let [newpage] = await Promise.all([
            page.waitForEvent('popup'),
            page.locator(firstproductname_xpath).click()
        ])

        // await expect('//div[@class="a-fixed-right-grid"]//span[@id="productTitle"]').toContainText(productName);
        let fullproductName = await newpage.locator('//span[@id="productTitle"]').textContent();
        let productRating = await newpage.locator('(//div[@id="averageCustomerReviews"]//a/span)[1]').textContent()
        let productPrice = await newpage.locator('(//span[@class="a-price-symbol"])[1]/parent::span').textContent()

        

        await newpage.close()
        console.log(`
                    name : ${productName}\n
                    fullname : ${fullproductName}\n
                    price : ${productPrice}\n
                    rating : ${productRating}\n
            `)

    }
})