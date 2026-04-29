const {test, expect} = require('@playwright/test');
const { report } = require('process');

test('TC_01 : Launch Application', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
await page.goto('https://vinothqaacademy.com/demo-site/');
})

test('TC_02 : Handling the browser commands', async({page})=>{

   const url =  await page.goto('https://vinothqaacademy.com/demo-site/')
   // validate page url
   const expectedUrl = 'https://vinothqaacademy.com/demo-site/'
   const actualPageUrl = await page.url()
   console.log('Actual Page URL is : ' + actualPageUrl)
   await expect(page).toHaveURL(expectedUrl)
   
   // validate page Title
   const expectedPageTitle = 'Demo Site – Registration Form – Vinoth Tech Solutions'
   const actualPageTitle = await page.title()
   console.log('The Page Title is : ' + actualPageTitle)
   await expect(page).toHaveTitle(expectedPageTitle)

} )

test('TC_03 : NavigateToBackAndForward', async({page})=>{
const actualURL = await page.goto('https://vinothqaacademy.com/demo-site/')
console.log('Actual URL : ', actualURL)

const expectedURL = expect(page).toHaveURL('https://vinothqaacademy.com/demo-site/')
console.log('Expected URL : ', expectedURL)

if(actualURL==true){
 console.log('The URL has been validated')
}
await page.locator(xpath = '//*[@id="header"]/div[2]/div/div/div[3]/div[2]/div[2]/ul/li[4]/a')

await page.goBack();
await expect(page).toHaveURL('')
await page.goForward();

})

test('TC_04 : Register For AN Account', async({page}) =>{
  await page.goto('https://vinothqaacademy.com/demo-site/');
  await page.getByRole('textbox', { name: 'First Name *' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name *' }).fill('S');
  await page.getByRole('textbox', { name: 'First Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name *' }).fill('Salman ');
  await page.getByRole('textbox', { name: 'First Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name *' }).fill('Salman R');
  await page.getByRole('textbox', { name: 'First Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'First Name *' }).fill('Salman Raza');
  await page.getByRole('textbox', { name: 'Last Name *' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).click();
  await page.getByRole('textbox', { name: 'First Name *' }).fill('Salman');
  await page.getByRole('textbox', { name: 'First Name *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Last Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Last Name *' }).fill('R');
  await page.getByRole('textbox', { name: 'Last Name *' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Last Name *' }).fill('Raza');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByText('Gender *').click();
  await expect(page.getByText('First Name *')).toBeVisible();
  await page.getByText('Last Name *').click();
  await page.getByRole('textbox', { name: 'Last Name *' }).click();
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByText('Male', { exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Last Name *' })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Male', exact: true })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Selenium WebDriver' })).toBeVisible();
  await page.getByRole('checkbox', { name: 'Selenium WebDriver' }).check();
  await page.getByRole('textbox', { name: 'Street Address' }).click();
  await page.getByRole('textbox', { name: 'Street Address' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Street Address' }).fill('S');
  await page.getByRole('textbox', { name: 'Street Address' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Street Address' }).fill('Siwan,');
  await page.getByRole('textbox', { name: 'Street Address' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Street Address' }).fill('Siwan,B');
  await page.getByRole('textbox', { name: 'Street Address' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Street Address' }).fill('Siwan,Bihar');
  await page.getByRole('textbox', { name: 'Apt, Suite, Bldg. (optional)' }).click();
  await page.getByRole('textbox', { name: 'Apt, Suite, Bldg. (optional)' }).fill('near jimmy sales');
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'State / Province / Region' }).click();
  await page.getByRole('textbox', { name: 'State / Province / Region' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'State / Province / Region' }).fill('B');
  await page.getByRole('textbox', { name: 'State / Province / Region' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'State / Province / Region' }).fill('Bihar');
  await page.getByRole('textbox', { name: 'Postal / Zip Code' }).click();
  await page.getByRole('textbox', { name: 'Postal / Zip Code' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Postal / Zip Code' }).fill('S');
  await page.getByRole('textbox', { name: 'Postal / Zip Code' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Postal / Zip Code' }).fill('Siwan');
  await page.getByLabel('', { exact: true }).click();
  await page.getByRole('searchbox', { name: 'Search' }).fill('indi');
  await page.getByRole('option', { name: 'India' }).click();
  await page.getByText('(Fields names are mentioned below the text box)Street AddressApt, Suite, Bldg').click();
  await page.getByText('Postal / Zip Code').click();
  await page.getByText('(Fields names are mentioned below the text box)Street AddressApt, Suite, Bldg').click();
  await page.getByRole('textbox', { name: 'Email *' }).click();
  await page.getByRole('textbox', { name: 'Email *' }).click();
  await page.getByRole('textbox', { name: 'Email *' }).fill('rsalman.sr.sr@gmail.como');
  await page.getByRole('textbox', { name: 'Email *' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email *' }).click();
  await page.getByRole('textbox', { name: 'Email *' }).fill('rsalman.sr.sr@gmail.com');
  await page.getByRole('textbox', { name: 'Date of Demo' }).click();
  await page.getByRole('link', { name: '11' }).click();
  await page.locator('.vfb-time > .select2 > .selection > .select2-selection > .select2-selection__arrow').first().click();
  await page.getByRole('option', { name: '01' }).click();
  await page.getByRole('combobox', { name: '00' }).locator('span').nth(1).click();
  await page.getByRole('option', { name: '10' }).click();
  await page.getByRole('textbox', { name: 'Mobile Number' }).click();
  await page.getByRole('textbox', { name: 'Mobile Number' }).press('PageUp');
  await page.getByRole('textbox', { name: 'Mobile Number' }).press('Home');
  await page.getByRole('textbox', { name: 'Mobile Number' }).press('Home');
  await page.getByRole('textbox', { name: 'Mobile Number' }).press('PageDown');
  await page.getByRole('textbox', { name: 'Mobile Number' }).press('Home');
  await page.getByRole('textbox', { name: 'Mobile Number' }).press('ArrowUp');
  await page.getByRole('textbox', { name: 'Mobile Number' }).press('NumLock');
  await page.getByRole('textbox', { name: 'Mobile Number' }).fill('9773782031');
  await page.getByRole('textbox', { name: 'Enter your query' }).click();
  await page.getByRole('textbox', { name: 'Enter your query' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Enter your query' }).fill('I');
  await page.getByRole('textbox', { name: 'Enter your query' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Enter your query' }).fill('I am testing the record and generate test feature.');
  await page.getByRole('textbox', { name: 'Please enter two digits as' }).click();
  await page.getByRole('textbox', { name: 'Please enter two digits as' }).fill('33');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.locator('#messageContainer')).toContainText('Registration Form is Successfully Submitted. The Transaction ID : 2533840433');
  await page.getByRole('link', { name: 'Home' }).click();
  await expect(page.getByRole('link', { name: 'Vinoth Tech Solutions' })).toBeVisible();
  await page.getByRole('link', { name: 'E-Commerce Demo Application' }).click();
  await page.getByRole('link', { name: 'Samsung Galaxy S23 Ultra' }).click();
  await expect(page.getByRole('heading')).toContainText('Samsung Galaxy S23 Ultra');
  await page.getByRole('button', { name: 'Add to Cart' }).click();
  await page.getByRole('link', { name: 'Proceed to Payment' }).click();
  await page.getByRole('textbox', { name: 'Card Number' }).click();
  await page.getByRole('textbox', { name: 'Expiry (MM/YY)' }).click();
  await page.getByRole('textbox', { name: 'CVC' }).click();
  await page.getByRole('textbox', { name: 'Name on Card' }).click();
});

