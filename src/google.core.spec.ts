import { Browser, chromium, firefox, webkit, Locator, Page } from "@playwright/test";

//IIFE ---immediately invoked function expression
(async () => {
   let browser: Browser = await chromium.launch(   //chromium,firefox,webkit
    { headless: false ,
      //channel: 'opera', //chrome,msedge
      //executablePath:`C:\Users\Shashikant Bodke\AppData\Local\Programs\Opera`
    });
    let page: Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login');
    
    let title:string = await page.title(); //10secs  
    console.log('page title : ' + title);
    
    let url: string =  page.url();
    console.log('page url : ' + url);

    let emailID: Locator = page.locator('#input-email');
    await emailID.fill('naveen@gmail.com');

    await page.close();

})();
