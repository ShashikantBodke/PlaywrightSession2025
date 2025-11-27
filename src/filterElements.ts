import { Browser, chromium, firefox, webkit, Locator, Page, selectors } from "@playwright/test";

//IIFE
(async () => {
    let browser: Browser = await chromium.launch(
        {
            headless: false,
            channel: 'chrome',
        });
     let page: Page = await browser.newPage();
    
    // Use Case 1
    // await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    // let footerEle:Locator=await page.locator('footer a');
    // footerEle.filter({hasText:'Privacy Policy',visible:true}).click();       

    //Use Case 2 - search scenario
    // await page.goto('https://www.google.com');
    // await page.getByTitle('Search').fill('Playwright Testing');
    
    // //ul ---unordered list, 
    // //li --- list

    // await page.locator(`ul[role='listbox'] li div[role='option']`).filter({hasText:'framework'}).click();

    //Use Case 3 - Flipkart    
    // await page.goto('https://flipkart.com/');
    // await page.getByPlaceholder('Search for Products, Brands and More').fill('mackbook');
    
    // //ul ---unordered list, 
    // //li --- list

    // await page.locator('a.oleBil').filter({hasText:'air m4'}).click();

    

       //Use Case 4 - Amazon    
    await page.goto('https://www.amazon.co.in/');
    await page.getByLabel('Search Amazon.in').fill('mackbook');
    
    //ul ---unordered list, 
    //li --- list

   await page.locator('span.s-heavy').filter({hasText:'pro m4'}).click();


})();