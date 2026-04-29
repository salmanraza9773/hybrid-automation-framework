 const {test} = require('@playwright/test')

 test('TC_01', async({page})=>{
await page.goto('https://www.accenture.com/in-en/careers/jobdetails?id=ATCI-5053925-S1871678_en&title=Quality+Engineer+%28Tester%29');
const url = await page.url()
console.log(url)
 })