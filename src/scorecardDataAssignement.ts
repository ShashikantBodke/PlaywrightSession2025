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
    await page.goto('https://www.espncricinfo.com/series/men-s-t20-asia-cup-2025-1496919/india-vs-pakistan-final-1496938/full-scorecard');
    //await page.waitForSelector('img');
    await page.waitForLoadState('load');
    //  let playerName1 = await page.locator(`//a[@title='Shubman Gill']/ancestor::td/following-sibling::td//span/span`).textContent()
    //  console.log(playerName1);

    //  let playerName2 = await page.locator(`//a[@title='Salman Agha']/ancestor::td/following-sibling::td//span/span`).textContent()
    //  console.log(playerName2);
    // wicketTakerDetails(page,'Shubman Gill');
    //wicketTakerDetails(page,'Salman Agha');

    // let playerinfo:string[]=await page.locator(`//a[@title="Salman Agha"]//ancestor::td/following-sibling::td`).allInnerTexts();
    // console.log(playerinfo);

    await getwicketTakerName(page, 'Abhishek Sharma')
    await getPlayerScoreCardDetails(page, 'Abhishek Sharma');


})();

async function getwicketTakerName(page: Page, playerName: string): Promise<string | null> {
    return await page.locator(`//a[@title='${playerName}']/ancestor::td/following-sibling::td//span/span`).textContent();
}

async function getPlayerScoreCardDetails(page: Page, playerName: string): Promise<String[]> {
    return await page.locator(`//a[@title='${playerName}']/ancestor::td/following-sibling::td`).allInnerTexts();
}
