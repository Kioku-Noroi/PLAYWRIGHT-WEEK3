import {expect, test} from '@playwright/test'
import data from '../DDT/data.json';




test('demoqa', async({page})=>{
    for(let user of data){
        await page.goto('https://demoqa.com/automation-practice-form');

    if (user.firstName)
      await page.getByPlaceholder('First Name').fill(user.firstName);

    if (user.lastName)
      await page.getByPlaceholder('Last Name').fill(user.lastName);

    if (user.email)
      await page.getByPlaceholder('name@example.com').fill(user.email);

    if (user.gender)
      await page.locator(`//input[@value="${user.gender}"]`).check();

    if (user.mobile)
      await page.getByPlaceholder('Mobile Number').fill(user.mobile);

    await page.locator('#dateOfBirthInput').fill(user.dob);

    if (user.subjects.length > 0) {
      await page.locator('#subjectsInput').click();
      for (const subject of user.subjects) {
        await page.keyboard.type(subject);
        await page.keyboard.press('Tab');
      }
    }

    for (const hobby of user.hobbies) {
      await page.locator(`//label[text()="${hobby}"]/preceding-sibling::input`).check();
    }

    if (user.address)
      await page.getByPlaceholder('Current Address').fill(user.address);

    await page.locator('#state').click();
    await page.getByText(user.state).click();

    await page.locator('#city').click();
    await page.getByText(user.city).click();

    await page.keyboard.press('Enter');

    }

})