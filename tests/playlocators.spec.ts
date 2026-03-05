
import { test, expect } from '@playwright/test';

test('Automation Practice Page - All Elements', async ({ page }) => {

  await page.goto("https://testautomationpractice.blogspot.com/");

  // Name
  await page.locator("#name").fill("Pradeep");

  // Email
  await page.locator("#email").fill("pradeep@gmail.com");

  // Phone
  await page.locator("#phone").fill("9999999999");

  // Address
  await page.locator("#textarea").fill("Hyderabad");

  // Radio Button
  await page.locator("#male").check();

  // Checkbox
  await page.locator("#sunday").check();
  await page.locator("#monday").check();

  // Dropdown
  await page.selectOption("#country", "india");

  // Date Picker
  await page.locator("#datepicker").fill("03/05/2026");

  // Alert Handling
  page.on('dialog', async dialog => {
    console.log(dialog.message());
    await dialog.accept();
  });

  await page.locator("button[onclick='myFunctionAlert()']").click();

  // Web Table
  const rows = await page.locator("//table[@name='BookTable']//tr").count();
  console.log("Total rows:", rows);

  const cell = await page.locator("//table[@name='BookTable']//tr[2]/td[1]").textContent();
  console.log("Cell Value:", cell);

});