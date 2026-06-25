import {expect,test} from '@playwright/test';

// what is getByRole? =>visible text/accessable name of an element 
// (using role and name it can access the element)
// role is a type of element (button, link, textbox, chatbox, radio, heading, combobox, list, row, cell,.. etc.) 
// and name is the visible text or accessible name of the element.

// <button role="button">Primary Action</button>
// <tagname attributename ="attribute value">text </tagname> 
// => here text primary action is the visibile text

// syntax: page.getByRole(role, {name: 'visible text/accessable name of an element'})
// Ex:
// <button id ='123'>login</button>
// await page.getByRole('role',{name:'login'}).click();
    // <a href="/home">Home</a>
    // await page.getByRole('link',{name:'Home'}).click();
    //<input type="text">
    // await page.getByRole('textbox',{name:'text'}).fill('content');
// mappings => button = button, a-link, input-textbox, textarea-textbox,radio - radio, heading-h1/h2/h3/h4/h5/h6 = heading, li -list, span

// Exact Match in optional parameter => {exact:true} => it will match the exact text of the element
// await page.getByRole('button',{name:'login',exact:true}).click(); // it will click the button with text login only if it is exact match

// Examples practice:
test('GetByRole Program practice',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  let PlaywrightHeader = page.getByRole('heading', {name: 'PlaywrightPractice'});
//   let getbyroleHeader = page.getByRole('textbox', {name: 'getByRole'}); 
  let primaryActionButton = page.getByRole('button',{name:'Primary Action'});
  let toggleButton = page.getByRole('button',{name:'Toggle Button'});
 let userName = page.getByRole('textbox',{name:'username'});
//  let linkHome = page.getByText('Home');
let linkHome = page.locator("(//a[text()='Home'])[2]");
let playwrightpractice = page.locator("//a[text()='PlaywrightPractice']");
  let Products = page.locator("(//a[text()='Products'])[1]");
  let Contact = page.locator("(//a[text()='Contact'])[1]");
let acceptTerms = page.getByRole('textbox',{name:'Accept terms'});
let checkboxacceptTerms=page.getByRole('textbox',{name:'checkbox'});
let messagealert = page.getByRole('alert',{name:'This is an important alert message'});  
let rolebutton = page.getByRole('button',{name:'Div with button role'})
await expect(PlaywrightHeader).toBeVisible();
//   await expect(getbyroleHeader).toBeVisible();
  await primaryActionButton.click();
  await toggleButton.click();
  await userName.fill('APIQA');
  await linkHome.click();
  await playwrightpractice.click();
  await Products.click();
  await Contact.click();
 await expect(acceptTerms).toBeVisible();
  await checkboxacceptTerms.click();
 await expect(messagealert).toBeVisible();
 await expect(rolebutton).toBeVisible();









});
  