import { Browser, chromium, firefox, webkit, Locator, Page, selectors } from "@playwright/test";

//IIFE
(async () => {
    let browser: Browser = await chromium.launch(
        {
            headless: false,
            channel: 'chrome',
        });
    let page: Page = await browser.newPage();
    await page.goto('https://www.flipkart.com/');

    //total links on the page 
    let totalLinks:string[] =await page.locator('a').allInnerTexts();
    console.log('Total links are : '+totalLinks.length);

    // let allImages:string[]=await page.locator('//img[@alt]').allInnerTexts();
    // console.log('Total number of images are : ' +allImages.length);    

    let allImage:Locator[]=await page.locator('//img[@alt]').all();
    console.log('Total number of images are : ' +allImage.length);    

    for (let e of allImage){
        console.log(await e.getAttribute('alt'));
    }        



})();