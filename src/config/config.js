// Load environment variables
require('dotenv').config();

class Config {
  // URLs
  static BASE_URL = process.env.BASE_URL || 'https://staging.example.com';
  static API_BASE_URL = process.env.API_BASE_URL || 'https://api.staging.example.com';

  // Test Data
  static TEST_USERNAME = process.env.TEST_USERNAME || 'testuser@example.com';
  static TEST_PASSWORD = process.env.TEST_PASSWORD || 'TestPassword@123';
  static TEST_INVALID_PASSWORD = 'InvalidPassword@123';

  // Browser Settings
  static HEADLESS = process.env.HEADLESS !== 'false';
  static SLOW_MO = parseInt(process.env.SLOW_MO) || 0;

  // AI Settings
  static USE_AI = process.env.USE_AI_GENERATION === 'true';
  static USE_AUTO_HEAL = process.env.USE_AUTO_HEALING === 'true';
  static CLAUDE_API_KEY = process.env.CLAUDE_API_KEY;

  // Timeouts
  static DEFAULT_TIMEOUT = 30000;
  static ELEMENT_TIMEOUT = 10000;
  static NAVIGATION_TIMEOUT = 30000;

  static getURL(env = 'staging') {
    const urls = {
      dev: 'http://localhost:3000',
      staging: this.BASE_URL,
      prod: 'https://app.example.com',
    };
    return urls[env] || this.BASE_URL;
  }

  static printConfig() {
    console.log('\n=== Configuration ===');
    console.log(`Base URL: ${this.BASE_URL}`);
    console.log(`Headless: ${this.HEADLESS}`);
    console.log(`AI Enabled: ${this.USE_AI}`);
    console.log(`Auto Heal: ${this.USE_AUTO_HEAL}`);
    console.log('====================\n');
  }
}

module.exports = Config;