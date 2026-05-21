const { expect } = require('@playwright/test');
const Logger = require('../utils/logger');
const WaitUtils = require('../utils/wait-utils');
const Config = require('../config/config');

class BasePage {
  constructor(page) {
    this.page = page;
    this.baseURL = Config.BASE_URL;
  }

  /**
   * Navigate to URL
   */
  async goto(url) {
    Logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'networkidle' });
    Logger.pass(`Successfully navigated to: ${url}`);
  }

  /**
   * Navigate to path
   */
  async navigateTo(path) {
    const fullURL = `${this.baseURL}${path}`;
    await this.goto(fullURL);
  }

  /**
   * Click element
   */
  async click(locator, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    Logger.debug(`Clicking element: ${message}`);
    await locator.click();
  }

  /**
   * Fill text input
   */
  async fill(locator, value, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    Logger.debug(`Filling text: ${message} with value: ${value}`);
    await locator.fill(value);
  }

  /**
   * Type text character by character
   */
  async type(locator, value, message = '', delay = 50) {
    await WaitUtils.waitForElement(locator, 10000, message);
    Logger.debug(`Typing text: ${message}`);
    await locator.type(value, { delay });
  }

  /**
   * Clear input
   */
  async clear(locator, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    Logger.debug(`Clearing input: ${message}`);
    await locator.clear();
  }

  /**
   * Get element text
   */
  async getText(locator, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    const text = await locator.textContent();
    Logger.debug(`Retrieved text: ${text} - ${message}`);
    return text?.trim() || '';
  }

  /**
   * Get input value
   */
  async getInputValue(locator, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    const value = await locator.inputValue();
    Logger.debug(`Retrieved input value: ${value} - ${message}`);
    return value;
  }

  /**
   * Check if element is visible
   */
  async isVisible(locator) {
    try {
      return await locator.isVisible({ timeout: 5000 });
    } catch {
      return false;
    }
  }

  /**
   * Check if element is enabled
   */
  async isEnabled(locator) {
    try {
      return await locator.isEnabled({ timeout: 5000 });
    } catch {
      return false;
    }
  }

  /**
   * Get element count
   */
  async getCount(locator) {
    return await locator.count();
  }

  /**
   * Verify element is visible
   */
  async verifyElementVisible(locator, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    await expect(locator).toBeVisible();
    Logger.pass(`Element is visible: ${message}`);
  }

  /**
   * Verify element is hidden
   */
  async verifyElementHidden(locator, message = '') {
    await expect(locator).not.toBeVisible({ timeout: 5000 });
    Logger.pass(`Element is hidden: ${message}`);
  }

  /**
   * Verify text content
   */
  async verifyText(locator, expectedText, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    await expect(locator).toContainText(expectedText);
    Logger.pass(`Text verified: "${expectedText}" - ${message}`);
  }

  /**
   * Verify exact text
   */
  async verifyExactText(locator, expectedText, message = '') {
    const actualText = await this.getText(locator);
    expect(actualText).toBe(expectedText);
    Logger.pass(`Exact text match: "${expectedText}" - ${message}`);
  }

  /**
   * Verify element is enabled
   */
  async verifyElementEnabled(locator, message = '') {
    await expect(locator).toBeEnabled({ timeout: 5000 });
    Logger.pass(`Element is enabled: ${message}`);
  }

  /**
   * Verify element is disabled
   */
  async verifyElementDisabled(locator, message = '') {
    await expect(locator).toBeDisabled({ timeout: 5000 });
    Logger.pass(`Element is disabled: ${message}`);
  }

  /**
   * Check checkbox
   */
  async check(locator, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    if (!(await locator.isChecked())) {
      await locator.check();
      Logger.debug(`Checked: ${message}`);
    }
  }

  /**
   * Uncheck checkbox
   */
  async uncheck(locator, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    if (await locator.isChecked()) {
      await locator.uncheck();
      Logger.debug(`Unchecked: ${message}`);
    }
  }

  /**
   * Hover over element
   */
  async hover(locator, message = '') {
    await WaitUtils.waitForElement(locator, 10000, message);
    Logger.debug(`Hovering over: ${message}`);
    await locator.hover();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name) {
    const path = `test-results/screenshots/${name}.png`;
    await this.page.screenshot({ path });
    Logger.info(`Screenshot saved: ${path}`);
  }

  /**
   * Get current URL
   */
  async getCurrentURL() {
    return this.page.url();
  }

  /**
   * Verify URL
   */
  async verifyURL(expectedURL) {
    await WaitUtils.waitForURL(this.page, expectedURL, 10000);
    Logger.pass(`URL verified: ${expectedURL}`);
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Refresh page
   */
  async refresh() {
    Logger.debug('Refreshing page');
    await this.page.reload();
  }

  /**
   * Go back
   */
  async goBack() {
    Logger.debug('Going back in history');
    await this.page.goBack();
  }
}

module.exports = BasePage;