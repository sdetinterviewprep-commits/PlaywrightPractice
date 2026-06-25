import {expect,test} from 'playwright/test';

// this is only used for the forms - controls 
// <label>, <area-labelledby>, <area-label> == these are the attributes it will identify the element by using getByLabel

// syntax
// page.getByLabel('label name of the element');

test('GetByLable Program practice', async({page})=>{

   await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

   let getByLabelHeader = page.getByLabel('getByLabel()');
   let emailaddress = page.getByLabel('Email Address:');
   let password = page.getByLabel('Password');
   let age = page.getByLabel('Your Age:');
   let shippingmethod = page.getByLabel('Shipping Method');
   let Standardbutton = page.getByLabel('Standard');
   let  Expressbutton = page.getByLabel('Express');

   await expect(getByLabelHeader).toBeVisible();
   await emailaddress.fill('dinesh.amineni@gmail.com');
   await password.fill('welcome@123');
   await age.fill('33');
   await expect(shippingmethod).toBeVisible();
   await Standardbutton.click();
   await Expressbutton.click();

});



