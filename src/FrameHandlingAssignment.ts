import { Browser, chromium, firefox, webkit, Locator, Page, selectors, expect, FrameLocator } from "@playwright/test";

//IIFE
(async () => {

    //selectors.setTestIdAttribute('data-testid');

    let browser: Browser = await chromium.launch(
        {
            headless: false,
            channel: 'chrome',
        });
    let page: Page = await browser.newPage();
    await page.goto('https://classic.crmpro.com/index.html');

    //Login to CRM PRO 
    await page.getByPlaceholder('Username').fill("admin2025");
    await page.getByPlaceholder('Password').fill("admin2025");
    await page.getByRole("button", { name: 'Login' }).click();

    //Switch to Frame - MainPanel     
    let frame: FrameLocator = page.frameLocator(`frame[name="mainpanel"]`);
    // Mouse Hover on Contact Links
    await frame.getByTitle(`Contacts`).hover();
    //Click on New Contact Page    
    await frame.getByTitle(`New Contact`).click();

    //Fill out the >> Contact Information
    await frame.locator(`select[name="title"]`).selectOption({ label: 'Mr.' });
   //  await page.keyboard.press('Tab');
    await frame.locator(`input#first_name`).fill('Test');
    //    await page.keyboard.press('Tab');
    await frame.locator(`[name="middle_initial"]`).fill('User');
    //    await page.keyboard.press('Tab');
    await frame.locator(`input[name="surname"]`).fill('01')

    await frame.locator(`select[name="suffix"]`).selectOption({ value: "Sr." })

    await frame.locator(`input[name="nickname"]`).fill('Tester');

    await frame.locator(`input[name="client_lookup"]`).fill('SachinTestingGuide');

    await frame.locator(`input#company_position`).fill('Mumbai');

    await frame.locator(`input#department`).fill('QA');

    await frame.locator(`input[name="contact_lookup_sup"]`).fill('Kumar');

    await frame.locator(`input[name="contact_lookup_ass"]`).fill('Sameer');

    await frame.locator(`input[name="contact_lookup_ref"]`).fill('Sachin');

    let ownerID: string = await frame.locator(`select#owner_user_id`).innerText();
    console.log(ownerID);

    await frame.locator(`select[name="category"]`).selectOption({ label: 'Prospect' });

    await frame.locator(`select[name="status"]`).selectOption({ label: 'New' });

    await frame.locator(`input#phone`).fill('070');

    await frame.locator(`input#mobile`).fill('12345');

    await frame.locator(`input#home_phone`).fill('789');

    await frame.locator(`input#fax`).fill('012');

    await frame.locator(`input#email`).fill('test@test.in');

    await frame.locator(`input#email_alt`).fill('testUser123@test.in');

    await frame.locator(`//input[@name="receive_email" and @value="N"]`).click();

    await frame.locator(`//input[@name="receive_sms" and @value="N"]`).click();

    await frame.locator(`//input[@name="allows_call" and @value="N"]`).click();

    await frame.locator(`input#im_id`).fill('test_01');

    await frame.locator(`select[name="im_netowrk"]`).selectOption({value:'Google Talk'});

    await frame.locator(`input#skype_id`).fill('Tester7');


})();