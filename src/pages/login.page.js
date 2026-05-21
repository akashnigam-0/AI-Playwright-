const BasePage = require('./base.page');
const Logger = require('../utils/logger');
const Config = require('../config/config');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // Locators with auto-healing (multiple selectors)
    this.emailInput = page.locator(
      'input[name="email"], input[id="email"], input[placeholder*="Email"]'
    );

    this.passwordInput = page.locator(
      'input[name="password"], input[id="password"], input[type="password"]'
    );

    this.loginButton = page.locator(
      'button:has-text("Login"), button:has-text("Sign In"), button[type="submit"]'
    );

    this.rememberMeCheckbox = page.locator(
      'input[type="checkbox"][name="remember"], input[id="remember"]'
    );

    this.forgotPasswordLink = page.locator('a:has-text("Forgot"), a[href*="forgot"]');

    this.signUpLink = page.locator('a:has-text("Sign Up"), a[href*="signup"]');

    this.errorMessage = page.locator('[role="alert"], .error, .alert-error');

    this.successMessage = page.locator('[role="status"], .success, .alert-success');

    this.pageTitle = page.locator('h1:has-text("Login"), h1:has-text("Sign In")');
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    Logger.section('Navigating to Login Page');
    await this.navigateTo('/login');
    await this.verifyLoginPageLoaded();
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageLoaded() {
    Logger.step(1, 'Verify Login Page Loaded');
    await this.verifyElementVisible(this.emailInput, 'Email input');
    await this.verifyElementVisible(this.passwordInput, 'Password input');
    await this.verifyElementVisible(this.loginButton, 'Login button');
    Logger.pass('Login page loaded successfully');
  }

  /**
   * Login with credentials
   */
  async login(email, password) {
    Logger.section('Performing Login');

    Logger.step(1, `Enter email: ${email}`);
    await this.fill(this.emailInput, email, 'Email input');

    Logger.step(2, 'Enter password');
    await this.fill(this.passwordInput, password, 'Password input');

    Logger.step(3, 'Click login button');
    await this.click(this.loginButton, 'Login button');

    Logger.pass('Login action completed');
  }

  /**
   * Login with valid credentials
   */
  async loginWithValidCredentials() {
    await this.login(Config.TEST_USERNAME, Config.TEST_PASSWORD);
  }

  /**
   * Login with invalid password
   */
  async loginWithInvalidPassword() {
    await this.login(Config.TEST_USERNAME, Config.TEST_INVALID_PASSWORD);
  }

  /**
   * Get error message
   */
  async getErrorMessage() {
    return await this.getText(this.errorMessage, 'Error message');
  }

  /**
   * Verify error message displayed
   */
  async verifyErrorMessageDisplayed(expectedText = '') {
    Logger.step(1, 'Verify error message');
    await this.verifyElementVisible(this.errorMessage, 'Error message');

    if (expectedText) {
      await this.verifyText(this.errorMessage, expectedText, 'Error message text');
    }
  }

  /**
   * Verify success message displayed
   */
  async verifySuccessMessageDisplayed(expectedText = '') {
    Logger.step(1, 'Verify success message');
    await this.verifyElementVisible(this.successMessage, 'Success message');

    if (expectedText) {
      await this.verifyText(this.successMessage, expectedText, 'Success message text');
    }
  }

  /**
   * Check remember me
   */
  async checkRememberMe() {
    Logger.step(1, 'Check Remember Me');
    await this.check(this.rememberMeCheckbox, 'Remember Me checkbox');
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    Logger.step(1, 'Click Forgot Password');
    await this.click(this.forgotPasswordLink, 'Forgot Password link');
  }

  /**
   * Click sign up link
   */
  async clickSignUp() {
    Logger.step(1, 'Click Sign Up');
    await this.click(this.signUpLink, 'Sign Up link');
  }
}

module.exports = LoginPage;