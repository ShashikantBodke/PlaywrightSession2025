import { Browser, chromium, firefox, webkit, Locator, Page, selectors, expect } from "@playwright/test";

//IIFE
(async () => {

    //selectors.setTestIdAttribute('data-testid');

    let browser: Browser = await chromium.launch(
        {
            headless: false,
            channel: 'chrome',
        });
    let page: Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');

    let userlist: Locator = await page.locator('input[id*="ohrmList_chkSelectRecord"]');
    let checkBoxCount = await userlist.count(); //25
    console.log("total number of checbox is: "+checkBoxCount);

        let checkedcount=0;
    for (let i = 0; i < checkBoxCount; i++) {
        await userlist.nth(i).check();
      //  console.log(await userlist.nth(i).isChecked());
        await page.waitForTimeout(100);
        checkedcount++;
    }
    console.log("Checkbox selected count is :"+checkedcount);

    let uncheckedCount=0;
    for (let i = 0; i < checkBoxCount; i++) {
        await userlist.nth(i).uncheck();
     //   console.log(await userlist.nth(i).isChecked());
        await page.waitForTimeout(100);
        uncheckedCount++;
    }
    console.log("Checkbox unchecked count is :"+uncheckedCount);


})();