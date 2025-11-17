import { test, expect } from '@playwright/test';
import fs from 'fs';

const config = JSON.parse(fs.readFileSync('./config.json', 'utf8'));

test('LOGIN', async ({ page }) => {
  await page.pause()
  await page.goto('https://clientui-qa.oai.accentureanalytics.com/oai/');
  await page.locator('#AccentureExchange').click();
  await page.locator('#i0116').fill(config.credentials.username);
  await page.locator('text=Next').click();
  await page.locator('#accesspass').fill(config.credentials.password);
  await page.locator('text=Sign in').click();

  await page.locator('xpath=//*[@id="root"]/div[1]/div[2]/div[1]/div/ul/li[3]/div/div[1]').click();
  await page.locator('xpath = //*[@id="root"]/div[1]/div[2]/div[1]/div/ul/li[4]/div/div[1]').click();

 
});

