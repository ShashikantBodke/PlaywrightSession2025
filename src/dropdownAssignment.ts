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
    await page.goto('https://naveenautomationlabs.com/opencart/ui/selectdropdowns.html');

    let country = page.getByLabel('Country/Region');
    // await country.selectOption({ label: 'India' });

    let pgrmExplvl = page.getByLabel('Programming Experience Level');
    //await pgrmExplvl.selectOption({ label: 'Expert (9+ years)' });

    let industry = page.locator('select#industry');
    //await industry.selectOption({ value: 'technology' });

    let project = page.locator('[name="project-size"]');
    //await project.selectOption({ value: 'enterprise' });

    let communication = page.locator('[id="communication"]');
    // await communication.selectOption({ label: 'Technical and precise' });

    let timezone = page.getByText('Timezone', { exact: true });
    // await timezone.selectOption({ value: 'ist' });


    selectDropDownUsingLabel(country, 'India');
    selectDropDownUsingLabel(pgrmExplvl, 'Expert (9+ years)');
    selectDropDownUsingLabel(communication, 'Technical and precise');

    selectDropDownUsingValue(industry, 'technology');
    selectDropDownUsingValue(project, 'enterprise');
    selectDropDownUsingValue(timezone, 'ist');
})();

async function selectDropDownUsingLabel(element: Locator, labelvalue: string): Promise<void> {
    await element.selectOption(labelvalue);
    let selectedValue = await element.inputValue();
    await expect(element).toHaveValue(selectedValue);
}

async function selectDropDownUsingValue(element: Locator, value: string): Promise<void> {
    await element.selectOption(value);
    await expect(element).toHaveValue(value);
}