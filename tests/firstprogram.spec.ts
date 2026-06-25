import {test,chromium} from '@playwright/test';

// test("firsttest",()=>{})

test('first test',async()=>{
// creating the browser
    let browser = await chromium.launch({headless:false});
    //creating browser context
    let browserContext = await browser.newContext();
    //creating a new page in the brower
let page = await browserContext.newPage();
    await page.goto("https:playwright.dev/");
    let title = await page.title()
    // expect(title).toEqual("| Playwright");
    console.log(title)  ;
    await page.close();

});