import {test} from '@playwright/test'
import { url } from 'node:inspector';


function validate_withdrawal(amount, balance){
    if(amount > balance) return balance.toString();
    else if(amount < 0) return '0';
    else return amount.toString();
}

test('bank', async({page})=>{

    const URL = 'https://www.globalsqa.com/angularJs-protractor/BankingProject/#/manager';
    const Customer_firstname = "Jorj";
    const Customer_lastname = "George";
    const Customer_fullname = (Customer_firstname + " " + Customer_lastname)

    const Customer_postcode = '173220';
    await page.goto(URL);



    await page.locator('//button[@ng-click="addCust()"]').click();
    await page.getByPlaceholder('First Name').fill(Customer_firstname)
    await page.getByPlaceholder('Last Name').fill(Customer_lastname)
    await page.getByPlaceholder('Post Code').fill(Customer_postcode)

    await page.locator('//button[@type="submit"]').click()

    await page.locator('//button[@ng-click="openAccount()"]').click()
    
    await page.locator('#userSelect').selectOption(Customer_fullname)
    await page.locator('#currency').selectOption('Rupee')
    await page.locator('//button[@type="submit"]').click()
    

    //home

    await page.locator('.btn.home').click()

    await page.locator('//button[@ng-click="customer()"]').click()

    await page.locator('#userSelect').selectOption(Customer_fullname)
    await page.locator('//button[@type="submit"]').click()

    await page.locator('//button[@ng-click="deposit()"]').click()
    await page.getByPlaceholder('amount').fill('2500');
    await page.locator('//button[@type="submit"]').click()

    await page.locator('//button[@ng-click="withdrawl()"]').click()
    const balance = Number(await page.locator('(//div[@ng-hide="noAccount"])[1]/strong[2]').textContent())
    await page.getByPlaceholder('amount').fill(validate_withdrawal(30000, balance));
    await page.locator('//button[@type="submit"]').click()



})