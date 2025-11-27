import { Browser, chromium, firefox, webkit, Locator, Page, selectors } from "@playwright/test";

//IIFE
(async () => {
    let browser: Browser = await chromium.launch(
        {
            headless: false,
            channel: 'chrome',
        });
    let page: Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let rightPanelLinks:string[]=await page.locator('.list-group-item').allInnerTexts();
    console.log(rightPanelLinks.length);
    console.log(rightPanelLinks);

    for(let e of rightPanelLinks){
        console.log(e);
        if(e==='Forgotten Password'){
            await page.getByText(e).first().click();
            break;
        }

    }

    console.log("--------------------------------------------");

    for(let i=0; i < rightPanelLinks.length; i++){
        console.log(rightPanelLinks[i]);
    }

    console.log("--------------------------------------------");

    //Capture all footers 
    let fotterlinksLocator :Locator[]=await page.locator('footer a').all();
    console.log(fotterlinksLocator.length);
    
    let allfooterlinks=[];
    for(let e of fotterlinksLocator){
        // console.log(await e.innerText());
        // console.log(await e.getAttribute('href'));
    
        let linkText:string=await e.innerText();
        allfooterlinks.push(linkText);
    }
    console.log(allfooterlinks.length);
    console.log(allfooterlinks);

})();
