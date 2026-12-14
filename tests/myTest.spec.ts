import { expect, test } from '@playwright/test';

// fixture: global variable (page, browser)
// we need the page fixture to access the page object in our test
// for example we can use the page fixture to navigate to a URL and verify the title of the page...
// Here we are using the async and await keywords to wait for the page to load before verifying the title of the page
// async is used to define an asynchronous function, and await is used to wait for a promise to resolve before moving on to the next line of code
test("verify the title of the page", async({page})=>{
    await page.goto("https://www.playwright.dev/");
    let title = await page.title();
    console.log(title);
    await expect(page).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");

})
