import {test} from '@playwright/test'
import path from 'path'

test('upload', async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#singleFileInput').setInputFiles(
        path.join(__dirname, '../random_files/meow.txt')
    );

    await page.locator('//button[text()="Upload Single File"]').click()
})