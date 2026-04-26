# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ASSESSMENTWEEK3\ASSESSMENT1.spec.js >> assessment
- Location: tests\ASSESSMENTWEEK3\ASSESSMENT1.spec.js:5:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('//div[text()="Add to cart"]')

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | import excel from 'exceljs'
  3  | import path from 'path'
  4  | 
  5  | test("assessment", async({page})=>{
  6  |     await page.goto('https://www.flipkart.com/')
  7  |     await page.waitForTimeout(5000)
  8  |     await page.keyboard.press('Escape')
  9  |     await page.locator('//div[text()="Home"]').click();
  10 | 
  11 |     const bundledeal_loc = '(//div[text()="Bundle deals"]/parent::div/parent::div/parent::div/following-sibling::div/div/div)[2]//picture'
  12 |     await page.locator(bundledeal_loc).click()
  13 | 
  14 |     await page.locator('//div[text()="Price -- Low to High"]').click()
  15 |     await page.waitForTimeout(1000)
  16 |     const [newpage] = await Promise.all([
  17 |         page.waitForEvent('popup'),
  18 |         page.locator('(//a[@class="pIpigb"])[5]').click()
  19 |     ]);
  20 | 
  21 |     await newpage.waitForTimeout(2000)
  22 |     await newpage.locator('(//div[text()="more"])[1]').click()
  23 |     const title = await newpage.locator('//div[@class="CTTtEa"]//h1').textContent()
  24 |     const price = await newpage.locator('//div[@class="OmE16y"]//div[@class="v1zwn21l v1zwn20 _1psv1zeb9 _1psv1ze0"]').textContent()
  25 |     const rating = await newpage.locator('(//div[@class="css-146c3p1" and contains(text(), ".")])[1]').textContent()
  26 | 
> 27 |     await newpage.locator('//div[text()="Add to cart"]').click()
     |                                                          ^ Error: locator.click: Target page, context or browser has been closed
  28 | 
  29 | 
  30 |     const book = new excel.Workbook()
  31 |     let sheet = book.getWorksheet("Sheet1")
  32 |     if(!sheet){
  33 |         sheet = book.addWorksheet("Sheet1");
  34 |     }
  35 | 
  36 |     sheet.getRow(1).getCell(1).value = "title";
  37 |     sheet.getRow(1).getCell(2).value = "price";
  38 |     sheet.getRow(1).getCell(3).value = "rating";
  39 | 
  40 |     sheet.getRow(2).getCell(1).value = title;
  41 |     sheet.getRow(2).getCell(2).value = price;
  42 |     sheet.getRow(2).getCell(3).value = rating;
  43 | 
  44 |     const pathy = path.join(__dirname, "crazyfolder/excellent.xlsx")
  45 |     await book.xlsx.writeFile(pathy)
  46 | 
  47 |     console.log(`
  48 |                 title : ${title}
  49 |                 price : ${price}
  50 |                 rating : ${rating}`)
  51 |     
  52 | })
```