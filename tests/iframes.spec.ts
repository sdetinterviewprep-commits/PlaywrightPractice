import {expect,test} from 'playwright/test';

test('GetByLable Program practice', async({page})=>{

   await page.goto('https://www.w3schools.com/html/tryit.asp?filename=tryhtml_iframe');

  let outerFrame = page.frameLocator('//iframe[@id="iframeResult"]');
  let innerFrame = outerFrame.frameLocator('//iframe[@src="demo_iframe.htm"]');
  let text =await innerFrame.locator('//h1').innerText();
console.log(text);

// using object
let outerFrameobj = page.frame({name:"iframeResult"});
let text2 = await outerFrameobj?.frameLocator('//iframe[@src="demo_iframe.htm"]').locator('//h1').innerText();
console.log(text2);

})