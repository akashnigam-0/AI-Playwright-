const { expect } = require('@playwright/test');
const Logger = require('./logger');

class WaitUtils {
  /**
   * Wait for element to be visible
   */
  static async waitForElement(locator, timeout = 10000, message = '') {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      Logger.debug(`✓ Element visible: ${message}`);
    } catch (error) {
      Logger.error(`Element not visible within ${timeout}ms: ${message}`, error);
      throw error;
    }
  }

  /**
   * Wait for element to be hidden
   */
  static async waitForElementHidden(locator, timeout = 10000, message = '') {
    try {
      await locator.waitFor({ state: 'hidden', timeout });
      Logger.debug(`✓ Element hidden: ${message}`);
    } catch (error) {
      Logger.error(`Element not hidden within ${timeout}ms: ${message}`, error);
      throw error;
    }
  }

  /**
   * Wait for URL to match pattern
   */
  static async waitForURL(page, urlPattern, timeout = 30000) {
    try {
      await page.waitForURL(urlPattern, { timeout });
      Logger.debug(`✓ URL matched: ${urlPattern}`);
    } catch (error) {
      Logger.error(`URL did not match ${urlPattern}`, error);
      throw error;
    }
  }

  /**
   * Retry function with exponential backoff
   */
  static async retry(fn, maxAttempts = 3, delayMs = 1000, message = '') {
    let lastError = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        Logger.debug(`Attempt ${attempt}/${maxAttempts}: ${message}`);
        return await fn();
      } catch (error) {
        lastError = error;
        if (attempt < maxAttempts) {
          const wait = delayMs * attempt;
          Logger.warn(`Attempt ${attempt} failed, retrying in ${wait}ms...`);
          await new Promise((resolve) => setTimeout(resolve, wait));
        }
      }
    }

    Logger.error(`All ${maxAttempts} attempts failed: ${message}`, lastError);
    throw lastError;
  }

  /**
   * Wait for condition to be true
   */
  static async waitForCondition(condition, timeout = 10000, pollInterval = 500, message = '') {
    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      try {
        if (await condition()) {
          Logger.debug(`✓ Condition met: ${message}`);
          return;
        }
      } catch (error) {
        // Condition check failed, will retry
      }
      await new Promise((resolve) => setTimeout(resolve, pollInterval));
    }

    Logger.error(`Condition not met within ${timeout}ms: ${message}`);
    throw new Error(`Timeout waiting for condition: ${message}`);
  }

  /**
   * Sleep for specified time
   */
  static async sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

module.exports = WaitUtils;